import React, { useState } from 'react';
import { GiftIcon, RulerPencilIcon, TruckIcon, ShieldCheckIcon, ArrowRightIcon } from './Icons';
import { OUTDOOR_CAROUSEL_SLIDES } from '../data/catalog';

export default function PromoBannersSection({ onOpenSignup, onSelectCategory, onOpenCustom }) {
  // Default index 2 matches the PDF state where the 3rd dot is active ("Outdoor Collection")
  const [bannerIdx, setBannerIdx] = useState(2);
  const currentSlide = OUTDOOR_CAROUSEL_SLIDES[bannerIdx];

  return (
    <section id="signup-benefits" className="promo-banners-section">
      {/* Signup & Unlock Exclusive Benefits */}
      <div className="container-content">
        <div className="signup-strip-card" data-reveal="up" data-parallax>
          <img
            src="/images/signup-leaves.png"
            alt=""
            aria-hidden="true"
            className="signup-leaves-overlay parallax-leaves-drift"
          />

          <div className="signup-strip-heading">
            Signup &amp; Unlock <span>Exclusive Benefits</span>
          </div>

          <div className="signup-strip-row">
            <div className="signup-benefits-grid">
              <div className="signup-benefit-item" data-reveal="up" style={{ '--delay': '60ms' }}>
                <div className="signup-icon-circle">
                  <GiftIcon size={21} color="#c85f12" />
                </div>
                <div className="signup-benefit-text">
                  <strong>10% OFF</strong>
                  <span>For New User</span>
                </div>
              </div>

              <div className="signup-benefit-item" data-reveal="up" style={{ '--delay': '130ms' }}>
                <div className="signup-icon-circle">
                  <RulerPencilIcon size={21} color="#c85f12" />
                </div>
                <div className="signup-benefit-text">
                  <strong>Customisation</strong>
                  <span>As Per Your Choice</span>
                </div>
              </div>

              <div className="signup-benefit-item" data-reveal="up" style={{ '--delay': '200ms' }}>
                <div className="signup-icon-circle">
                  <TruckIcon size={21} color="#c85f12" />
                </div>
                <div className="signup-benefit-text">
                  <strong>Free Delivery</strong>
                  <span>Across India*</span>
                </div>
              </div>

              <div className="signup-benefit-item" data-reveal="up" style={{ '--delay': '270ms' }}>
                <div className="signup-icon-circle">
                  <ShieldCheckIcon size={21} strokeWidth={1.5} color="#c85f12" />
                </div>
                <div className="signup-benefit-text">
                  <strong>5-Year</strong>
                  <span>Craftsmanship Warranty</span>
                </div>
              </div>
            </div>

            <button type="button" className="signup-cta-btn" data-reveal="up" style={{ '--delay': '320ms' }} onClick={onOpenSignup}>
              SIGN UP
            </button>
          </div>
        </div>

        {/* Banner 1: Make It Yours — Customizable Furniture For Your Space */}
        <div
          id="make-it-yours"
          className="banner-make-yours"
          data-reveal="up"
          data-parallax
          role="button"
          tabIndex={0}
          onClick={onOpenCustom}
          onKeyDown={(e) => e.key === 'Enter' && onOpenCustom()}
        >
          <img
            src="/images/banner-make-it-yours-bg.jpg"
            alt="Customizable teak armchair in sunlit olive room"
            className="banner-bg-cover parallax-banner-depth"
          />

          <div className="banner-yours-left">
            <img
              src="/images/teakasso-logo-white.png"
              alt="Teakasso — Furniture Crafted in Teak"
              className="banner-yours-logo"
            />
            <div className="banner-yours-script-wrap">
              <span className="banner-yours-script">Make It Yours</span>
              <svg className="banner-yours-arc" viewBox="0 0 260 12" fill="none">
                <path
                  d="M6 9C84 2 176 2 254 9"
                  stroke="url(#yoursGold)"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                />
                <defs>
                  <linearGradient id="yoursGold" x1="6" y1="0" x2="254" y2="0" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#ebbc5e" stopOpacity="0" />
                    <stop offset="25%" stopColor="#ebbc5e" stopOpacity="0.95" />
                    <stop offset="75%" stopColor="#ebbc5e" stopOpacity="0.95" />
                    <stop offset="100%" stopColor="#ebbc5e" stopOpacity="0" />
                  </linearGradient>
                </defs>
              </svg>
            </div>
          </div>

          <div className="banner-yours-right">
            <span className="banner-yours-vline" aria-hidden="true" />
            <div className="banner-yours-kicker">
              <div>CUSTOMIZABLE</div>
              <div>FURNITURE</div>
              <div>
                FOR <strong>YOUR SPACE</strong>
              </div>
            </div>
          </div>
        </div>

        {/* Banner 2: Outdoor Collection — Timeless Teak For Open Spaces */}
        <div id="outdoor-banner" className="banner-outdoor-wrap" data-reveal="up" style={{ '--delay': '80ms' }}>
          <div className="banner-outdoor" data-parallax>
            <img
              key={currentSlide.id}
              src={currentSlide.bgImage}
              alt={currentSlide.title}
              className={`banner-bg-cover parallax-banner-depth banner-slide-fade ${bannerIdx < 2 ? 'is-shifted-left' : ''}`}
            />
            {bannerIdx < 2 && <div className="banner-outdoor-cream-overlay" />}

            <div className="banner-outdoor-center">
              <img
                src="/images/teakasso-logo.png"
                alt="Teakasso — Furniture Crafted in Teak"
                className="banner-outdoor-logo"
              />
              <h2 className="banner-outdoor-title">{currentSlide.title}</h2>
              <p className="banner-outdoor-sub">{currentSlide.subtitle}</p>
              <span className="banner-outdoor-accent" aria-hidden="true" />
            </div>

            <button
              type="button"
              className="banner-outdoor-btn"
              onClick={() => {
                if (currentSlide.targetCategory === 'CUSTOM') {
                  onOpenCustom();
                } else {
                  onSelectCategory(currentSlide.targetCategory);
                  const el = document.getElementById('collections');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }
              }}
            >
              <span>{currentSlide.cta}</span>
              <ArrowRightIcon size={15} strokeWidth={1.6} />
            </button>
          </div>

          {/* 4 Carousel Indicator Dots */}
          <div className="banner-outdoor-dots" role="tablist" aria-label="Featured collection banners">
            {OUTDOOR_CAROUSEL_SLIDES.map((s, idx) => (
              <button
                key={s.id}
                type="button"
                role="tab"
                aria-selected={idx === bannerIdx}
                aria-label={s.title}
                className={`outdoor-dot ${idx === bannerIdx ? 'is-active' : ''}`}
                onClick={() => setBannerIdx(idx)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
