import React from 'react';
import { COLLECTIONS } from '../data/catalog';
import { ArrowRightIcon } from './Icons';

export default function CollectionsSection({ activeCategory, onOpenCollection, onOpenCustom }) {
  return (
    <section id="collections" className="collections-section">
      <div className="container-collections">
        <div className="collections-header" data-reveal="up">
          <div className="collections-eyebrow-row">
            <span className="collections-eyebrow-line" />
            <span className="collections-eyebrow-text">COLLECTION</span>
            <span className="collections-eyebrow-line" />
          </div>
          <h2 className="collections-heading">
            Explore Our <em>Collections</em>
          </h2>
        </div>

        <div className="collections-grid" data-parallax>
          {COLLECTIONS.map((col, idx) => {
            const isSelected = activeCategory === col.category;
            return (
              <button
                key={col.id}
                type="button"
                data-reveal="up"
                style={{ '--delay': `${(idx % 4) * 75 + Math.floor(idx / 4) * 90}ms`, '--col-dir': idx % 2 === 0 ? 1 : -1 }}
                className={`collection-card parallax-card-subtle ${isSelected ? 'is-highlighted' : ''}`}
                onClick={() => {
                  if (col.category === 'CUSTOM') {
                    onOpenCustom();
                  } else {
                    onOpenCollection(col);
                  }
                }}
              >
                <img
                  src={col.image}
                  alt={`${col.titleTop} ${col.titleBottom}`}
                  className="collection-card-img"
                />

                <div className="collection-card-top">
                  <div className="collection-card-label">
                    <span>{col.titleTop}</span>
                    <span>{col.titleBottom}</span>
                  </div>
                  <span className="collection-card-arrow">
                    <ArrowRightIcon size={18} strokeWidth={1.45} color="#26291e" />
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
