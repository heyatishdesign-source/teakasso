import React from 'react';
import { COLLECTIONS, countIn } from '../data/catalog';
import Img from './Img';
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
                className={`collection-card ${isSelected ? 'is-highlighted' : ''}`}
                onClick={() => {
                  if (col.category === 'CUSTOM') {
                    onOpenCustom();
                  } else {
                    onOpenCollection(col);
                  }
                }}
              >
                <span className="collection-card-photo">
                  <Img
                    name={col.cover}
                    sizes="(max-width: 767px) 50vw, 25vw"
                    max={960}
                    className="collection-card-img"
                  />
                </span>
                <span className="collection-card-foot">
                  <span>
                    <span className="collection-card-name">{col.title}</span>
                    <span className="collection-card-count">
                      {col.category === 'CUSTOM'
                        ? 'Made to your size'
                        : `${countIn(col.category)} ${countIn(col.category) === 1 ? 'piece' : 'pieces'}`}
                    </span>
                  </span>
                  <ArrowRightIcon size={18} strokeWidth={1.45} color="#26291e" />
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
