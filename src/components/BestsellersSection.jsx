import React, { useState } from 'react';
import { BESTSELLERS } from '../data/catalog';
import { HeartIcon, ArrowRightIcon } from './Icons';

export default function BestsellersSection({
  wishlistIds,
  onToggleWishlist,
  onSelectProduct,
  onAddToCart,
  onSelectCategory,
  onViewAllBestsellers,
}) {
  const [addedId, setAddedId] = useState(null);
  const [poppedWishId, setPoppedWishId] = useState(null);

  const handleQuickAdd = (e, product) => {
    e.stopPropagation();
    onAddToCart(product);
    setAddedId(product.id);
    setTimeout(() => {
      setAddedId((cur) => (cur === product.id ? null : cur));
    }, 950);
  };

  const handleWish = (e, product) => {
    e.stopPropagation();
    onToggleWishlist(product);
    setPoppedWishId(product.id);
    setTimeout(() => {
      setPoppedWishId((cur) => (cur === product.id ? null : cur));
    }, 450);
  };

  return (
    <section id="bestsellers" className="bestsellers-section">
      <div className="container-wide">
        <div className="bestsellers-header" data-reveal="up">
          <h2 className="bestsellers-title">Bestsellers</h2>
          <button
            type="button"
            className="view-all-link"
            onClick={onViewAllBestsellers}
          >
            <span>VIEW ALL BESTSELLERS</span>
            <ArrowRightIcon size={15} strokeWidth={1.5} />
          </button>
        </div>

        {/* 6-Column Product Cards */}
        <div className="bestsellers-grid" data-parallax>
          {BESTSELLERS.map((product, idx) => {
            const isWished = wishlistIds.includes(product.id);
            const isAdded = addedId === product.id;
            const isWishPopped = poppedWishId === product.id;
            return (
              <article
                key={product.id}
                className="product-card parallax-card-subtle"
                data-reveal="up"
                style={{ '--delay': `${idx * 65}ms`, '--col-dir': idx % 2 === 0 ? 1 : -1 }}
              >
                <div className="product-media-box">
                  <button
                    type="button"
                    className="product-img-trigger"
                    onClick={() => onSelectProduct(product)}
                    aria-label={`View ${product.name}`}
                  >
                    <img src={product.image} alt={product.name} className="product-img" />
                  </button>

                  <button
                    type="button"
                    className={`wishlist-circle-btn ${isWished ? 'is-wished' : ''} ${isWishPopped ? 'is-popping' : ''}`}
                    onClick={(e) => handleWish(e, product)}
                    aria-label={isWished ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
                  >
                    <HeartIcon
                      size={16}
                      filled={isWished}
                      color={isWished ? '#c85f12' : '#26291e'}
                    />
                  </button>

                  <button
                    type="button"
                    className={`quick-add-pill ${isAdded ? 'is-added' : ''}`}
                    onClick={(e) => handleQuickAdd(e, product)}
                  >
                    {isAdded ? 'Added to Cart ✓' : '+ Add to Cart'}
                  </button>
                </div>

                <div
                  className="product-info"
                  role="button"
                  tabIndex={0}
                  onClick={() => onSelectProduct(product)}
                  onKeyDown={(e) => e.key === 'Enter' && onSelectProduct(product)}
                >
                  <h3 className="product-name">{product.name}</h3>
                  <p className="product-subtitle">{product.subtitle}</p>
                  <div className="product-price">{product.priceFormatted}</div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Two Side-by-Side Collection Highlight Cards */}
        <div className="split-promos-grid">
          <div
            className="split-promo-card"
            data-reveal="left"
            data-parallax
            role="button"
            tabIndex={0}
            onClick={() => {
              onSelectCategory('LIVING');
              const el = document.getElementById('collections');
              if (el) el.scrollIntoView({ behavior: 'smooth' });
            }}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                onSelectCategory('LIVING');
              }
            }}
          >
            <img
              src="/images/promo-living-bg.jpg"
              alt="Living Collection teak sofa with cushions"
              className="split-promo-bg parallax-banner-depth"
            />
            <div className="split-promo-content">
              <span className="split-promo-eyebrow">LIVING COLLECTION</span>
              <span className="split-promo-dash" />
              <h3 className="split-promo-title">
                LIVING
                <br />
                COLLECTION
              </h3>
              <p className="split-promo-copy">
                Timeless Teak Furniture
                <br />
                for Modern Living
              </p>
              <span className="split-promo-cta">
                <span>EXPLORE LIVING</span>
                <ArrowRightIcon size={15} strokeWidth={1.5} />
              </span>
            </div>
          </div>

          <div
            className="split-promo-card"
            data-reveal="right"
            data-parallax
            role="button"
            tabIndex={0}
            onClick={() => {
              onSelectCategory('DINING');
              const el = document.getElementById('collections');
              if (el) el.scrollIntoView({ behavior: 'smooth' });
            }}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                onSelectCategory('DINING');
              }
            }}
          >
            <img
              src="/images/promo-dining-bg.jpg"
              alt="Dining Collection solid teak dining table and chairs"
              className="split-promo-bg parallax-banner-depth"
            />
            <div className="split-promo-content">
              <span className="split-promo-eyebrow">DINING COLLECTION</span>
              <span className="split-promo-dash" />
              <h3 className="split-promo-title">
                DINING
                <br />
                COLLECTION
              </h3>
              <p className="split-promo-copy">
                Gather, Dine
                <br />
                and Create Memories
              </p>
              <span className="split-promo-cta">
                <span>EXPLORE DINING</span>
                <ArrowRightIcon size={15} strokeWidth={1.5} />
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
