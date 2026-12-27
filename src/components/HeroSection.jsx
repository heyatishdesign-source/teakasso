import React, { useState, useEffect } from 'react';
import { HERO_SLIDES, IMG_DIR } from '../data/catalog';
import {
  ChevronLeftIcon,
  ChevronRightIcon,
  ArrowRightIcon,
  LeafIcon,
  ChairOutlineIcon,
  LayersIcon,
  SofaOutlineIcon,
  RosetteIcon,
  TagIcon,
} from './Icons';

const SUB_TABS = [
  { id: 'our-story', label: 'Our Story', target: 'about', Icon: ChairOutlineIcon },
  { id: 'new-arrivals', label: '2026 Collection', target: 'collections', Icon: LayersIcon },
  { id: 'best-sellers', label: 'Featured Pieces', target: 'bestsellers', Icon: SofaOutlineIcon },
  { id: 'custom-made', label: 'Custom Made', target: 'make-it-yours', Icon: RosetteIcon },
  { id: 'offers', label: 'Offers', target: 'signup-benefits', Icon: TagIcon },
  { id: 'sustainable', label: 'Sustainable Living', target: 'about', Icon: LeafIcon },
];

export default function HeroSection({ onCopyCode, onScrollTo, onSelectCategory }) {
  const [slideIdx, setSlideIdx] = useState(0);
  const [activeSubTab, setActiveSubTab] = useState('new-arrivals');
  const [isPaused, setIsPaused] = useState(false);

  // Auto-slide every 6 seconds, unless the visitor prefers reduced motion
  useEffect(() => {
    const still = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (isPaused || still) return undefined;
    const timer = setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [isPaused, slideIdx]);

  const prevSlide = () => setSlideIdx((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  const nextSlide = () => setSlideIdx((prev) => (prev + 1) % HERO_SLIDES.length);

  return (
    <section id="hero" className="hero-section">
      <div
        className="hero-carousel"
        data-parallax
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        {/* Horizontal Sliding Track */}
        <div
          className="hero-slider-track"
          style={{ transform: `translate3d(-${slideIdx * 100}%, 0, 0)` }}
        >
          {HERO_SLIDES.map((slide, idx) => {
            const isDark = slide.theme === 'dark';
            return (
              <div
                key={slide.id}
                className="hero-slide-item"
                style={{ '--hero-panel': slide.panel }}
                aria-hidden={idx !== slideIdx}
                inert={idx !== slideIdx}
              >
                <div className="hero-media-frame parallax-hero-bg">
                  {/* Phones and tablets get a taller crop so the whole set stays in view */}
                  <picture>
                    <source
                      media="(max-width: 1024px)"
                      srcSet={`${IMG_DIR}/${slide.image}-tall-1200.webp`}
                    />
                    <img
                      src={`${IMG_DIR}/${slide.image}-1600.webp`}
                      srcSet={[800, 1600, 2400]
                        .map((w) => `${IMG_DIR}/${slide.image}-${w}.webp ${w}w`)
                        .join(', ')}
                      sizes="(min-width: 1660px) 1060px, 64vw"
                      alt={slide.alt}
                      className="hero-bg-img"
                      style={{ '--tall-focus': slide.tallFocus, '--wide-focus': slide.wideFocus }}
                      fetchPriority={idx === 0 ? 'high' : 'low'}
                    />
                  </picture>
                </div>

                <div className={`hero-slide-overlay ${isDark ? 'is-dark-theme' : 'is-light-theme'}`}>
                  <div className="hero-slide-eyebrow-row">
                    <span className="hero-slide-eyebrow-line" />
                    <span className="hero-slide-eyebrow-text">{slide.eyebrow}</span>
                    <span className="hero-slide-eyebrow-line" />
                  </div>

                  <h1 className="hero-slide-heading">
                    {slide.titleLine1}
                    <br />
                    {slide.titleLine2}
                  </h1>

                  {slide.subtitle && <p className="hero-slide-sub">{slide.subtitle}</p>}

                  {slide.offerBox && (
                    <div className="hero-slide-offer-wrap">
                      <button
                        type="button"
                        className="hero-slide-offer-box"
                        onClick={() => onCopyCode && onCopyCode(slide.promoCode || 'TEAK10')}
                        title="Click to apply 10% OFF code"
                      >
                        <span className="hs-offer-flat">Flat</span>
                        <span className="hs-offer-num">10%</span>
                        <span className="hs-offer-off">OFF</span>
                      </button>
                      <div className="hero-slide-offer-cap">{slide.offerCaption}</div>
                    </div>
                  )}

                  {slide.ctaLabel && (
                    <button
                      type="button"
                      className={`hero-slide-cta ${slide.ctaStyle}`}
                      onClick={() => onSelectCategory(slide.targetCategory)}
                    >
                      <span>{slide.ctaLabel}</span>
                      <ArrowRightIcon size={15} strokeWidth={1.6} />
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Carousel Arrows */}
        <button
          type="button"
          className="hero-arrow-btn hero-arrow-left"
          onClick={prevSlide}
          aria-label="Previous slide"
        >
          <ChevronLeftIcon size={20} color="#1c1e16" />
        </button>

        <button
          type="button"
          className="hero-arrow-btn hero-arrow-right"
          onClick={nextSlide}
          aria-label="Next slide"
        >
          <ChevronRightIcon size={20} color="#1c1e16" />
        </button>

        {/* Bottom Indicator Bars */}
        <div className="hero-dots-row" role="tablist" aria-label="Hero slides">
          {HERO_SLIDES.map((s, idx) => (
            <button
              key={s.id}
              type="button"
              role="tab"
              aria-selected={idx === slideIdx}
              aria-label={`Slide ${idx + 1}`}
              className={`hero-dot-bar ${idx === slideIdx ? 'is-active' : ''}`}
              onClick={() => setSlideIdx(idx)}
            />
          ))}
        </div>
      </div>

      {/* Quick Category Sub-navigation Strip */}
      <div className="subnav-strip" data-reveal="fade">
        <div className="container-wide subnav-inner">
          {SUB_TABS.map(({ id, label, target, Icon }) => {
            const isActive = activeSubTab === id;
            return (
              <button
                key={id}
                type="button"
                className={`subnav-tab ${isActive ? 'is-active' : ''}`}
                onClick={() => {
                  setActiveSubTab(id);
                  onScrollTo(target);
                }}
              >
                <Icon size={18} strokeWidth={1.35} color="#26291e" />
                <span>{label}</span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
