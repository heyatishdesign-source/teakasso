import React, { useState } from 'react';
import { TESTIMONIALS, AVATAR_LIST } from '../data/testimonials';
import { ArrowLeftIcon, ArrowRightIcon } from './Icons';

export default function TestimonialsSection() {
  const [activeIdx, setActiveIdx] = useState(0);
  const active = TESTIMONIALS[activeIdx];

  const handlePrev = () =>
    setActiveIdx((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  const handleNext = () =>
    setActiveIdx((prev) => (prev + 1) % TESTIMONIALS.length);

  // Keep the 5-avatar visual ring centered on the active testimonial
  const orderedAvatars = (() => {
    if (activeIdx === 0) return AVATAR_LIST; // Exact default order matching PDF!
    const others = AVATAR_LIST.filter((a) => a.src !== active.avatar);
    return [others[0], others[1], { id: 'active', src: active.avatar, testimonialIdx: activeIdx }, others[2], others[3]];
  })();

  return (
    <section id="testimonials" className="testimonials-section">
      <div className="container-testimonial" data-parallax>
        {/* 5 Circular Avatars Overlapping the Top Edge */}
        <div className="testimonial-avatars-row parallax-avatar-float" data-reveal="up">
          {orderedAvatars.map((av, slotIdx) => {
            const isCenter = slotIdx === 2;
            const sizeClass = isCenter
              ? 'is-center'
              : slotIdx === 1 || slotIdx === 3
                ? 'is-inner'
                : 'is-outer';
            return (
              <button
                key={`${av.id}-${slotIdx}`}
                type="button"
                className={`testimonial-avatar-btn ${sizeClass}`}
                onClick={() => !isCenter && setActiveIdx(av.testimonialIdx)}
                aria-label={isCenter ? active.name : `View testimonial ${av.testimonialIdx + 1}`}
              >
                <img src={av.src} alt="" className="testimonial-avatar-img" />
              </button>
            );
          })}
        </div>

        {/* Dark Olive Quote Card */}
        <div className="testimonial-card" data-reveal="up" style={{ '--delay': '90ms' }}>
          <img
            src="/images/testimonial-leaves.png"
            alt=""
            aria-hidden="true"
            className="testimonial-leaves-overlay parallax-leaves-drift"
          />

          <div key={`author-${active.id}`} className="testimonial-content-swap">
            <div className="testimonial-author-name">{active.name}</div>
            <div className="testimonial-author-role">{active.role}</div>

            <blockquote className="testimonial-quote">
              <span className="quote-mark quote-open" aria-hidden="true">“</span>
              <span className="quote-text">{active.quote}</span>
              <span className="quote-mark quote-close" aria-hidden="true">”</span>
            </blockquote>
          </div>

          <div className="testimonial-card-dash" />
        </div>

        {/* Interactive Counter Switcher */}
        <div className="testimonial-controls" data-reveal="fade" style={{ '--delay': '160ms' }}>
          <button
            type="button"
            className="testimonial-arrow-btn"
            onClick={handlePrev}
            aria-label="Previous testimonial"
          >
            <ArrowLeftIcon size={17} strokeWidth={1.45} />
          </button>

          <span className="testimonial-counter">
            <strong className="counter-current">{activeIdx + 1}</strong>
            <span className="counter-total">/{TESTIMONIALS.length}</span>
          </span>

          <button
            type="button"
            className="testimonial-arrow-btn"
            onClick={handleNext}
            aria-label="Next testimonial"
          >
            <ArrowRightIcon size={17} strokeWidth={1.45} />
          </button>
        </div>
      </div>
    </section>
  );
}
