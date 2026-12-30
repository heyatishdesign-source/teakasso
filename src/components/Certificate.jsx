import React from 'react';

/** One growth ring: a circle with a slow wobble, so the set reads as a cut trunk */
const ring = (cx, cy, r, wobble) => {
  const pts = Array.from({ length: 73 }, (_, i) => {
    const a = (i / 72) * Math.PI * 2;
    const k = r * (1 + wobble * (Math.sin(3 * a + r * 0.05) * 0.6 + Math.sin(5 * a - r * 0.03) * 0.4));
    return `${(cx + Math.cos(a) * k).toFixed(1)} ${(cy + Math.sin(a) * k).toFixed(1)}`;
  });
  return `M${pts.join('L')}Z`;
};
/** Keeps words like "Grade-A" and "5-Year" on one line */
export const keepWhole = (text) =>
  text.split(/([^\s-]+(?:-[^\s-]+)+)/).map((part, i) =>
    i % 2 ? (
      <span key={i} style={{ whiteSpace: 'nowrap' }}>
        {part}
      </span>
    ) : (
      part
    )
  );

const gap = (i) => 9 + 4 * Math.sin(i * 1.9) + (i % 5 === 0 ? 3 : 0);
const RINGS = Array.from({ length: 34 }).reduce((all, _, i) => [...all, (all[i - 1] || 4) + gap(i)], []);
/** The scalloped edge of the seal */
const SCALLOP = `M${Array.from({ length: 217 }, (_, i) => {
  const a = (i / 216) * Math.PI * 2;
  const r = 57 + 1.9 * Math.cos(36 * a);
  return `${(60 + Math.cos(a) * r).toFixed(2)} ${(60 + Math.sin(a) * r).toFixed(2)}`;
}).join('L')}Z`;

export default function Certificate({ kicker, title, titleAccent, text, issuerLabel, issuer, seal }) {
  return (
    <figure className="cert-scene" aria-label={`${title} ${titleAccent}. ${issuerLabel} ${issuer}`}>
      <div className="cert-paper">
        <svg className="cert-rings" viewBox="0 0 400 540" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          {RINGS.map((r) => (
            <path key={r} d={ring(318, 408, r, 0.035)} />
          ))}
        </svg>
        <div className="cert-frame">
          <img src="/images/teakasso-logo.png" alt="Teakasso" className="cert-logo" />
          <p className="cert-kicker">{kicker}</p>
          <p className="cert-title">
            {title}
            <em>{titleAccent}</em>
          </p>
          <p className="cert-text">{keepWhole(text)}</p>
          <div className="cert-foot">
            <p className="cert-issuer">
              <span>{issuerLabel}</span>
              <strong>{issuer}</strong>
            </p>
            <svg className="cert-seal" viewBox="0 0 120 120" aria-hidden="true">
              <defs>
                <path id="cert-seal-line" d="M60 60m-43 0a43 43 0 1 1 86 0a43 43 0 1 1-86 0" />
              </defs>
              <path d={SCALLOP} className="cert-seal-base" />
              <circle cx="60" cy="60" r="52" />
              <circle cx="60" cy="60" r="35" />
              {[29, 23.5, 18.5, 13, 8, 3.5].map((r) => (
                <path key={r} d={ring(60, 60, r, 0.05)} />
              ))}
              <text>
                <textPath href="#cert-seal-line" textLength="268" lengthAdjust="spacing">
                  {seal}
                </textPath>
              </text>
            </svg>
          </div>
        </div>
      </div>
      <img src="/images/about-certificate-shade.webp" alt="" className="cert-shade" loading="lazy" />
    </figure>
  );
}
