import React, { useEffect, useRef, useState, startTransition } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const TEAKASSO_STORY_TEXTS = [
  'Crafted from kiln-dried Grade-A solid teak, every Teakasso silhouette balances quiet architectural poise with heirloom warmth—designed to elevate contemporary residences and refined hospitality spaces.',
  'Our master joiners hand-shape each gentle curve and mortise-and-tenon joint, finishing every surface in natural hand-rubbed oils so the rich golden grain deepens gracefully over decades.',
  'Whether anchoring a sunlit living sanctuary or an open-air terrace, Teakasso unites bespoke proportions, tactile linen upholstery, and enduring craftsmanship made to live with you for generations.',
];

function AnimatedStoryText({ text, index, total, scrollYProgress }) {
  const segment = 1 / total;
  const start = index * segment;
  const end = (index + 1) * segment;

  // Keep first slide visible immediately on entry, and last slide visible smoothly to exit
  const inputRange =
    index === 0
      ? [0, end * 0.72, end]
      : index === total - 1
        ? [Math.max(0, start - 0.04), start + segment * 0.26, 1]
        : [Math.max(0, start - 0.04), start + segment * 0.28, end - segment * 0.28, end];

  const opacityOutput =
    index === 0
      ? [1, 1, 0]
      : index === total - 1
        ? [0, 1, 1]
        : [0, 1, 1, 0];

  const yOutput =
    index === 0
      ? [0, 0, -28]
      : index === total - 1
        ? [28, 0, 0]
        : [28, 0, 0, -28];

  const opacity = useTransform(scrollYProgress, inputRange, opacityOutput);
  const y = useTransform(scrollYProgress, inputRange, yOutput);

  return (
    <motion.div className="sticky-story-slide-text" style={{ opacity, y }}>
      {text}
    </motion.div>
  );
}

export default function StickyScrollStory({ onOpenCustom }) {
  const sectionRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end'],
  });

  useEffect(() => {
    return scrollYProgress.on('change', (latest) => {
      const next = Math.min(Math.floor(latest * TEAKASSO_STORY_TEXTS.length), TEAKASSO_STORY_TEXTS.length - 1);
      startTransition(() => {
        setActiveIndex(Math.max(next, 0));
      });
    });
  }, [scrollYProgress]);

  return (
    <section
      id="teakasso-story"
      ref={sectionRef}
      className="sticky-story-track"
      aria-label="Teakasso Craftsmanship Story"
    >
      <div className="sticky-story-viewport">
        {/* Top-Right Peeking Chair — one-time reveal on scroll into section, stays still */}
        <motion.img
          src="/images/story-chair.png"
          alt=""
          aria-hidden="true"
          className="sticky-story-chair-tr"
          initial={{ opacity: 0, x: 28, y: -28 }}
          whileInView={{ opacity: 1, x: 0, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
        />

        {/* Bottom-Left Peeking Chair — one-time reveal on scroll into section, stays still */}
        <motion.img
          src="/images/story-chair.png"
          alt=""
          aria-hidden="true"
          className="sticky-story-chair-bl"
          initial={{ opacity: 0, x: -28, y: 28 }}
          whileInView={{ opacity: 1, x: 0, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
        />

        {/* Left Vertical Progress Dots */}
        <div className="sticky-story-dots" aria-hidden="true">
          {TEAKASSO_STORY_TEXTS.map((_, idx) => (
            <span
              key={idx}
              className={`sticky-story-dot ${idx === activeIndex ? 'is-active' : ''}`}
            />
          ))}
        </div>

        {/* Center Smooth Scroll-Transitioning Copy */}
        <div
          className="sticky-story-copy-box"
          role="button"
          tabIndex={0}
          onClick={onOpenCustom}
          onKeyDown={(e) => e.key === 'Enter' && onOpenCustom && onOpenCustom()}
          title="Explore custom frame & collection options"
        >
          {TEAKASSO_STORY_TEXTS.map((text, idx) => (
            <AnimatedStoryText
              key={idx}
              text={text}
              index={idx}
              total={TEAKASSO_STORY_TEXTS.length}
              scrollYProgress={scrollYProgress}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
