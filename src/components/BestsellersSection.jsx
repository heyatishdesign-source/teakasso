import React, { useState } from 'react';
import { FEATURED, CATEGORY_META } from '../data/catalog';
import Img from './Img';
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
          <h2 className="bestsellers-title">Featured pieces</h2>
          <button
            type="button"
            className="view-all-link"
            onClick={onViewAllBestsellers}
          >
            <span>VIEW ALL PIECES</span>
            <ArrowRightIcon size={15} strokeWidth={1.5} />
          </button>
        </div>

        {/* Every range is represented */}
        <div className="bestsellers-grid" data-parallax>
          {FEATURED.map((product, idx) => {
            const isWished = wishlistIds.includes(product.id);
            const isAdded = addedId === product.id;
            const isWishPopped = poppedWishId === product.id;
            return (
              <article
                key={product.id}
                className="product-card"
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
                    <Img
                      name={product.id}
                      alt={product.name}
                      sizes="(max-width: 767px) 50vw, 25vw"
                      max={960}
                      className="product-img"
                      style={{ objectPosition: product.focus }}
                    />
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
                  <p className="product-subtitle">{CATEGORY_META[product.category].title}</p>
                  <div className="product-price">{product.priceFormatted}</div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Two Side-by-Side Collection Highlight Cards */}
        <div className="split-promos-grid">
          {[
            { key: 'LIVING', image: 'promo-living', line: 'Warm teak frames, neutral upholstery.' },
            { key: 'DINING', image: 'promo-dining', line: 'Solid teak character, clean lines.' },
          ].map((promo) => (
            <button
              key={promo.key}
              type="button"
              className="split-promo-card"
              data-reveal="up"
              onClick={() => onSelectCategory(promo.key)}
            >
              <Img
                name={promo.image}
                sizes="(max-width: 767px) 100vw, 50vw"
                className="split-promo-photo"
              />
              <span className="split-promo-foot">
                <span>
                  <span className="split-promo-name">{CATEGORY_META[promo.key].title}</span>
                  <span className="split-promo-line">{promo.line}</span>
                </span>
                <span className="split-promo-cta">
                  <span>Explore {CATEGORY_META[promo.key].title}</span>
                  <ArrowRightIcon size={15} strokeWidth={1.5} />
                </span>
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
