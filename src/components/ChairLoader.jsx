import React, { useEffect, useRef } from 'react';

/**
 * A teak lounge chair that builds itself: posts, seat rail, slats, top rail, cushion, pillow.
 * Once complete, light travels across the slats until the page is ready.
 * Every part is a plain element moved with transform and opacity only, so it stays smooth
 * while the next page is being drawn behind it.
 */
export default function ChairLoader({ loader }) {
  return loader ? <Loader loader={loader} /> : null;
}

function Loader({ loader }) {
  const root = useRef(null);

  // While it shows, the page behind cannot be used by keyboard either
  useEffect(() => {
    const behind = [...root.current.parentElement.children].filter((el) => el !== root.current && !el.inert);
    behind.forEach((el) => {
      el.inert = true;
    });
    return () =>
      behind.forEach((el) => {
        el.inert = false;
      });
  });

  return (
    <div
      ref={root}
      className={`chair-loader ${loader.leaving ? 'is-leaving' : ''}`} 
      role="status"
      aria-live="polite"
    >
      <div className="chair-loader-inner">
        <div className="chair" aria-hidden="true">
          <i className="chair-shadow" />
          <i className="chair-back-post is-left" />
          <i className="chair-back-post is-right" />
          {[0, 1, 2, 3, 4, 5, 6].map((n) => (
            <i key={n} className="chair-slat" style={{ '--n': n }} />
          ))}
          <i className="chair-top-rail" />
          <i className="chair-post is-left" />
          <i className="chair-post is-right" />
          <i className="chair-seat-rail" />
          <i className="chair-pillow" />
          <i className="chair-cushion" />
          <i className="chair-arm is-left" />
          <i className="chair-arm is-right" />
        </div>
        <p>{loader.message}</p>
      </div>
    </div>
  );
}
