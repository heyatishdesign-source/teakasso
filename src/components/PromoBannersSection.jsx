import React, { useState } from 'react';
import { GiftIcon, RulerPencilIcon, TruckIcon, ShieldCheckIcon, ArrowRightIcon } from './Icons';
import { RANGE_BANNERS } from '../data/catalog';
import Img from './Img';

export default function PromoBannersSection({ onOpenSignup, onSelectCategory, onOpenCustom }) {
  const [bannerIdx, setBannerIdx] = useState(0);
  const currentSlide = RANGE_BANNERS[bannerIdx];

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
            src="/images/banner-make-it-yours-bg.webp"
            alt="Customizable teak armchair in sunlit olive room"
            loading="lazy"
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

        {/* Range banner: photo beside a solid title panel */}
        <div id="outdoor-banner" className="banner-outdoor-wrap" data-reveal="up" style={{ '--delay': '80ms' }}>
          <div className="banner-outdoor" data-parallax>
            <Img
              key={currentSlide.id}
              name={currentSlide.image}
              alt=""
              sizes="(max-width: 767px) 100vw, 830px"
              className="range-banner-img banner-slide-fade"
            />

            <div className="range-banner-copy">
              <h2 className="banner-outdoor-title">{currentSlide.title}</h2>
              <button
                type="button"
                className="range-banner-btn"
                onClick={() => onSelectCategory(currentSlide.targetCategory)}
              >
                <span>{currentSlide.cta}</span>
                <ArrowRightIcon size={15} strokeWidth={1.6} />
              </button>
            </div>
          </div>

          {/* Carousel indicator dots */}
          <div className="banner-outdoor-dots" role="tablist" aria-label="Featured collection banners">
            {RANGE_BANNERS.map((s, idx) => (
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
