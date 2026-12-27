import React from 'react';
import { ArrowRightIcon, LeafIcon, ShieldCheckIcon, TreeRingsIcon } from './Icons';

export default function AboutSection({ onOpenStory }) {
  return (
    <section id="about" className="about-section">
      <div className="container-content about-grid">
        {/* Left Story Column */}
        <div className="about-left" data-reveal="left">
          <div className="section-eyebrow">ABOUT TEAKASSO</div>
          <div className="eyebrow-dash" />
          <h2 className="about-heading">
            Furniture Crafted
            <br />
            in <em>Teak</em>
          </h2>
          <p className="about-body">
            Teakasso brings timeless teak furniture to modern homes — crafted with care, built to
            last, and designed for everyday living.
          </p>
          <button type="button" className="pill-outline-btn" onClick={onOpenStory}>
            <span>OUR STORY</span>
            <ArrowRightIcon size={15} strokeWidth={1.45} />
          </button>
        </div>

        {/* Center Architectural Leaf-Masked Photo */}
        <div className="about-center" data-reveal="scale" data-parallax>
          <div className="about-leaf-frame parallax-about-float">
            <img
              src="/images/about-teak-armrest.webp"
              alt="Macro detail of curved solid teak furniture armrest and woven linen cushion"
              className="about-leaf-img"
            />
            <svg
              className="about-outer-arc"
              viewBox="0 0 460 500"
              fill="none"
              aria-hidden="true"
            >
              <path
                className="about-arc-path"
                d="M275 8 L334 8 C406 8 448 52 448 124 L448 205"
                stroke="#434c24"
                strokeWidth="1"
                strokeLinecap="round"
              />
            </svg>
          </div>
        </div>

        {/* Right Advantages Column */}
        <div className="about-right" data-reveal="right">
          <div className="section-eyebrow">THE TEAK ADVANTAGE</div>
          <div className="eyebrow-dash" />

          <div className="advantage-list">
            <div className="advantage-row" data-reveal="up" style={{ '--delay': '80ms' }}>
              <div className="advantage-icon-tile">
                <LeafIcon size={21} strokeWidth={1.35} color="#343f14" />
              </div>
              <span className="advantage-vsep" aria-hidden="true" />
              <div className="advantage-copy">
                <h3>Naturally Durable</h3>
                <p>Resists wear, weather and time.</p>
              </div>
            </div>

            <div className="advantage-row" data-reveal="up" style={{ '--delay': '170ms' }}>
              <div className="advantage-icon-tile">
                <ShieldCheckIcon size={21} strokeWidth={1.35} color="#343f14" />
              </div>
              <span className="advantage-vsep" aria-hidden="true" />
              <div className="advantage-copy">
                <h3>Moisture &amp; Pest Resistant</h3>
                <p>Built to perform in every season.</p>
              </div>
            </div>

            <div className="advantage-row" data-reveal="up" style={{ '--delay': '260ms' }}>
              <div className="advantage-icon-tile">
                <TreeRingsIcon size={22} color="#343f14" />
              </div>
              <span className="advantage-vsep" aria-hidden="true" />
              <div className="advantage-copy">
                <h3>Ages Beautifully</h3>
                <p>Develops a rich, lasting character.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
