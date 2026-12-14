import React, { useEffect, useState } from 'react';
import { LOGO_PATHS } from '../data/logoPaths';

export default function Preloader({ onFinish }) {
  const [exiting, setExiting] = useState(false);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      setDone(true);
      if (onFinish) onFinish();
      return undefined;
    }

    document.body.style.overflow = 'hidden';

    const exitTimer = setTimeout(() => {
      setExiting(true);
      document.body.style.overflow = '';
    }, 2250);

    const doneTimer = setTimeout(() => {
      setDone(true);
      if (onFinish) onFinish();
    }, 2950);

    return () => {
      clearTimeout(exitTimer);
      clearTimeout(doneTimer);
      document.body.style.overflow = '';
    };
  }, [onFinish]);

  const handleSkip = () => {
    setExiting(true);
    document.body.style.overflow = '';
    setTimeout(() => {
      setDone(true);
      if (onFinish) onFinish();
    }, 450);
  };

  if (done) return null;

  return (
    <div
      className={`preloader-screen ${exiting ? 'is-exiting' : ''}`}
      role="status"
      aria-label="Loading Teakasso"
      onClick={handleSkip}
    >
      <div className="preloader-ambient-glow" aria-hidden="true" />

      <div className="preloader-stage">
        <div className="preloader-logo-box">
          {/* Crisp Original PNG Crossfade Lockup */}
          <img
            src="/images/teakasso-logo.png"
            alt="Teakasso — Furniture Crafted in Teak"
            className="preloader-logo-crisp"
          />

          {/* Animated Vector Path Drawing Layer */}
          <svg
            className="preloader-logo-svg"
            viewBox={LOGO_PATHS.viewBox}
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Dark Olive Wordmark + Sweeping k Loop + Chaise Base */}
            <g>
              {LOGO_PATHS.oliveMain.map((d, idx) => (
                <path
                  key={`ol-${idx}`}
                  d={d}
                  pathLength="1"
                  fillRule="evenodd"
                  clipRule="evenodd"
                  className="pre-path pre-path-olive"
                  style={{ '--p-delay': `${idx * 65}ms` }}
                />
              ))}
            </g>

            {/* Bright Orange Sun Circle & Lounger Cushion */}
            <g>
              {LOGO_PATHS.orange.map((d, idx) => (
                <path
                  key={`or-${idx}`}
                  d={d}
                  pathLength="1"
                  fillRule="evenodd"
                  clipRule="evenodd"
                  className="pre-path pre-path-orange"
                  style={{ '--p-delay': `${460 + idx * 120}ms` }}
                />
              ))}
            </g>
          </svg>
        </div>

        {/* Minimal Centered Hairline Progress */}
        <div className="preloader-progress-track" aria-hidden="true">
          <span className="preloader-progress-fill" />
        </div>
      </div>

      <button
        type="button"
        className="preloader-skip-btn"
        onClick={(e) => {
          e.stopPropagation();
          handleSkip();
        }}
      >
        Skip
      </button>
    </div>
  );
}
