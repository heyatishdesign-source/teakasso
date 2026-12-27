import { useCallback, useRef, useState } from 'react';

/** Shortest time the loader stays on screen. Change this one number to speed it up or slow it down. */
export const LOADER_MIN_MS = 2700;
/** After this the message says the connection is slow. */
const SLOW_MS = 5000;
/** The page is shown after this even if some photos are still arriving. */
const GIVE_UP_MS = 12000;

const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const nextFrame = () => new Promise((r) => requestAnimationFrame(() => r()));

/** Resolves once every photo the visitor can see on the new screen has arrived. */
async function visiblePhotosReady() {
  await nextFrame();
  await nextFrame();
  await wait(60);
  const pending = [...document.images].filter((img) => {
    if (img.complete || !img.getClientRects().length) return false;
    const r = img.getBoundingClientRect();
    return r.bottom > 0 && r.top < window.innerHeight && r.right > 0 && r.left < window.innerWidth;
  });
  await Promise.all(
    pending.map(
      (img) =>
        new Promise((done) => {
          img.addEventListener('load', done, { once: true });
          img.addEventListener('error', done, { once: true });
        })
    )
  );
}

/**
 * run(message, work): shows the chair loader, does the work behind the blur, then waits for the
 * real thing (network reply and photos), but never less than LOADER_MIN_MS.
 */
export function useLoader() {
  const [loader, setLoader] = useState(null); // { message, leaving }
  const busy = useRef(false);

  const run = useCallback(async (message, work) => {
    if (busy.current) return undefined;
    busy.current = true;
    const started = performance.now();
    const cameFrom = window.location.href;
    setLoader({ message, leaving: false });
    const slow = setTimeout(
      () => setLoader((l) => l && { ...l, message: 'Still loading, your connection looks slow' }),
      SLOW_MS
    );
    try {
      await wait(260); // let the blur settle before the page underneath changes
      if (window.location.href !== cameFrom) return undefined; // the visitor pressed Back meanwhile
      const result = await work?.();
      await Promise.race([visiblePhotosReady(), wait(GIVE_UP_MS)]);
      await wait(Math.max(0, LOADER_MIN_MS - (performance.now() - started)));
      return result;
    } finally {
      clearTimeout(slow);
      setLoader((l) => l && { ...l, leaving: true });
      await wait(300);
      setLoader(null);
      busy.current = false;
    }
  }, []);

  return { loader, run };
}
