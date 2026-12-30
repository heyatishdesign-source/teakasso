import React from 'react';
import { ABOUT } from '../data/about';
import { IMG_DIR } from '../data/catalog';
import Certificate, { keepWhole } from './Certificate';
import { ArrowRightIcon, LeafIcon } from './Icons';

function TextLink({ children, onClick }) {
  return (
    <button type="button" className="ab-link" onClick={onClick}>
      <span>{children}</span>
      <ArrowRightIcon size={17} strokeWidth={1.5} />
    </button>
  );
}

function Block({ label, lead, text = [], link, onLink }) {
  return (
    <section className="ab-block" data-reveal="up">
      <h2 className="ab-label">{label}</h2>
      {lead && <p className="ab-lead">{lead}</p>}
      {text.map((t) => (
        <p key={t} className="ab-text">
          {keepWhole(t)}
        </p>
      ))}
      {link && <TextLink onClick={onLink}>{link}</TextLink>}
    </section>
  );
}

export default function AboutPage({ onExplore, onOpenCustom, onOpenContact }) {
  const { banner, closing } = ABOUT;
  const photo = (w) => `${IMG_DIR}/${banner.image}-${w}.webp`;
  return (
    <div className="ab-page">
      <div className="container-content">
        <h1 className="ab-title">{ABOUT.title}</h1>
        <div className="ab-banner">
          <img
            src={photo(1600)}
            srcSet={[800, 1600, 2400].map((w) => `${photo(w)} ${w}w`).join(', ')}
            sizes="(max-width: 1256px) 100vw, 1256px"
            alt={banner.alt}
          />
        </div>

        <div className="ab-intro" data-reveal="up">
          <p className="ab-statement">{ABOUT.statement}</p>
          <p className="ab-text">{ABOUT.statementNote}</p>
        </div>

        <div className="ab-grid">
          <Block {...ABOUT.whatWeDo} />
          <Block {...ABOUT.ourTeak} />
          <Block {...ABOUT.madeForYou} onLink={onOpenCustom} />
          <Block {...ABOUT.ourTeam} onLink={onExplore} />
          <div className="ab-cert" data-reveal="up">
            <Certificate {...ABOUT.certificate} />
          </div>
        </div>
      </div>

      <section className="ab-closing">
        <div className="container-content" data-reveal="up">
          <LeafIcon size={26} strokeWidth={1.2} color="#8c931d" />
          <p>{closing.text}</p>
          <TextLink onClick={onOpenContact}>{closing.link}</TextLink>
        </div>
      </section>
    </div>
  );
}
