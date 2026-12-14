import React, { useState, useEffect } from 'react';
import { ALL_PRODUCTS } from '../data/catalog';
import { HeartIcon, ArrowRightIcon, LeafIcon, ShieldCheckIcon } from './Icons';

const FINISH_SWATCHES = [
  { id: 'natural-teak', label: 'Natural Teak • Oatmeal', color: '#a5622a' },
  { id: 'warm-honey', label: 'Warm Honey • Sand', color: '#d8cfc0' },
  { id: 'deep-walnut', label: 'Deep Walnut • Olive', color: '#5c4128' },
];

function StarRatingRow({ rating = 4.9, count = 42 }) {
  return (
    <div className="pdp-rating-row" aria-label={`Rated ${rating} out of 5 based on ${count} reviews`}>
      <div className="pdp-stars" aria-hidden="true">
        {[0, 1, 2, 3, 4].map((i) => (
          <svg key={i} width="15" height="15" viewBox="0 0 24 24" fill="#d8972b">
            <path d="M12 2.4l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.3l-5.9 3.1 1.2-6.5L2.5 9.3l6.6-.9L12 2.4z" />
          </svg>
        ))}
      </div>
      <span className="pdp-review-count">({count} reviews)</span>
    </div>
  );
}

export default function ProductDetailPage({
  product,
  isWished,
  onToggleWishlist,
  onAddToCart,
  onSelectProduct,
  onNavigateHome,
  onSelectCategory,
  onViewAllProducts,
}) {
  const gallery = product.gallery && product.gallery.length > 0 ? product.gallery : [product.image];

  const [activeImgIdx, setActiveImgIdx] = useState(0);
  const [selectedSwatch, setSelectedSwatch] = useState(FINISH_SWATCHES[0]);
  const [qty, setQty] = useState(1);
  const [expandedDesc, setExpandedDesc] = useState(false);
  const [openAccordion, setOpenAccordion] = useState('dimensions');
  const [addedFeedback, setAddedFeedback] = useState(false);

  // Reset local gallery/qty when switching between products
  useEffect(() => {
    setActiveImgIdx(0);
    setQty(1);
    setExpandedDesc(false);
    setAddedFeedback(false);
  }, [product.id]);

  const relatedProducts = ALL_PRODUCTS.filter((p) => p.id !== product.id).slice(0, 4);

  const handleAdd = () => {
    onAddToCart(product, qty, selectedSwatch.label);
    setAddedFeedback(true);
    setTimeout(() => setAddedFeedback(false), 1200);
  };

  return (
    <div className="pdp-page">
      {/* Upper Soft Cream Canvas — Main Product View */}
      <div className="pdp-hero-band">
        <div className="container-content">
          {/* Breadcrumbs */}
          <nav className="pdp-breadcrumbs" aria-label="Breadcrumb">
            <button type="button" onClick={() => onNavigateHome()}>
              Home
            </button>
            <span aria-hidden="true">/</span>
            <button
              type="button"
              onClick={() =>
                onSelectCategory ? onSelectCategory(product.category) : onNavigateHome('collections')
              }
            >
              {product.category.charAt(0) + product.category.slice(1).toLowerCase()}
            </button>
            <span aria-hidden="true">/</span>
            <span className="pdp-crumb-current">{product.name}</span>
          </nav>

          {/* 2-Column Showcase */}
          <div className="pdp-main-grid">
            {/* Left Column: Gallery Stage + 3 Thumbnails */}
            <div className="pdp-gallery-col">
              <div className="pdp-main-stage">
                <img
                  key={gallery[activeImgIdx]}
                  src={gallery[activeImgIdx]}
                  alt={`${product.name} view ${activeImgIdx + 1}`}
                  className="pdp-main-img"
                />
              </div>

              <div className="pdp-thumbs-grid">
                {gallery.map((src, idx) => (
                  <button
                    key={`${product.id}-thumb-${idx}`}
                    type="button"
                    className={`pdp-thumb-card ${idx === activeImgIdx ? 'is-active' : ''}`}
                    onClick={() => setActiveImgIdx(idx)}
                    aria-label={`View image ${idx + 1} of ${product.name}`}
                  >
                    <img src={src} alt="" />
                  </button>
                ))}
              </div>
            </div>

            {/* Right Column: Title, Price, Rating, Swatches, Qty + Add to Cart, Accordions */}
            <div className="pdp-info-col">
              <div className="pdp-eyebrow">{product.subtitle}</div>
              <h1 className="pdp-title">{product.name}</h1>

              <div className="pdp-price-rating-row">
                <span className="pdp-price">{product.priceFormatted}</span>
                <StarRatingRow rating={product.rating} count={product.reviewCount} />
              </div>

              <p className="pdp-description">
                {product.description}{' '}
                {expandedDesc && product.extendedDescription && (
                  <span className="pdp-extended-copy">{product.extendedDescription} </span>
                )}
                <button
                  type="button"
                  className="pdp-more-toggle"
                  onClick={() => setExpandedDesc((v) => !v)}
                >
                  {expandedDesc ? '(less)' : '...(more)'}
                </button>
              </p>

              {/* Teak Finish / Upholstery Swatches */}
              <div className="pdp-swatch-block">
                <div className="pdp-swatch-label">
                  Wood &amp; Cushion Finish: <strong>{selectedSwatch.label}</strong>
                </div>
                <div className="pdp-swatches-row">
                  {FINISH_SWATCHES.map((sw) => {
                    const isActive = sw.id === selectedSwatch.id;
                    return (
                      <button
                        key={sw.id}
                        type="button"
                        aria-label={sw.label}
                        title={sw.label}
                        className={`pdp-swatch-circle ${isActive ? 'is-active' : ''}`}
                        onClick={() => setSelectedSwatch(sw)}
                      >
                        <span style={{ backgroundColor: sw.color }} />
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Quantity Stepper + Olive Add to Cart */}
              <div className="pdp-actions-row">
                <div className="pdp-qty-stepper" aria-label="Quantity">
                  <button
                    type="button"
                    onClick={() => setQty((q) => Math.max(1, q - 1))}
                    aria-label="Decrease quantity"
                  >
                    −
                  </button>
                  <span>{qty}</span>
                  <button
                    type="button"
                    onClick={() => setQty((q) => Math.min(10, q + 1))}
                    aria-label="Increase quantity"
                  >
                    +
                  </button>
                </div>

                <button
                  type="button"
                  className={`pdp-add-cart-btn ${addedFeedback ? 'is-added' : ''}`}
                  onClick={handleAdd}
                >
                  {addedFeedback ? 'Added to Cart ✓' : 'Add to Cart'}
                </button>
              </div>

              {/* Wishlist Toggle */}
              <button
                type="button"
                className={`pdp-wishlist-link ${isWished ? 'is-wished' : ''}`}
                onClick={() => onToggleWishlist(product)}
              >
                <HeartIcon
                  size={17}
                  filled={isWished}
                  color={isWished ? '#c85f12' : '#6b6e64'}
                />
                <span>{isWished ? 'Saved in Wishlist' : 'Wishlist'}</span>
              </button>

              {/* Expandable Specifications & Shipping Accordions */}
              <div className="pdp-accordions">
                <div className="pdp-accordion-item">
                  <button
                    type="button"
                    className="pdp-accordion-trigger"
                    aria-expanded={openAccordion === 'dimensions'}
                    onClick={() =>
                      setOpenAccordion((cur) => (cur === 'dimensions' ? null : 'dimensions'))
                    }
                  >
                    <span>Dimensions &amp; Craftsmanship</span>
                    <span className={`pdp-acc-caret ${openAccordion === 'dimensions' ? 'is-open' : ''}`}>
                      ▾
                    </span>
                  </button>
                  {openAccordion === 'dimensions' && (
                    <div className="pdp-accordion-panel">
                      <div>
                        <span>Dimensions:</span> <strong>{product.dimensions}</strong>
                      </div>
                      <div>
                        <span>Timber:</span> <strong>Kiln-Dried Grade-A Solid Teak</strong>
                      </div>
                      <div>
                        <span>Finish:</span> <strong>{product.finish}</strong>
                      </div>
                      <div>
                        <span>Joinery:</span> <strong>Handcrafted Mortise &amp; Tenon</strong>
                      </div>
                    </div>
                  )}
                </div>

                <div className="pdp-accordion-item">
                  <button
                    type="button"
                    className="pdp-accordion-trigger"
                    aria-expanded={openAccordion === 'shipping'}
                    onClick={() =>
                      setOpenAccordion((cur) => (cur === 'shipping' ? null : 'shipping'))
                    }
                  >
                    <span>Shipping &amp; Returns</span>
                    <span className={`pdp-acc-caret ${openAccordion === 'shipping' ? 'is-open' : ''}`}>
                      ▾
                    </span>
                  </button>
                  {openAccordion === 'shipping' && (
                    <div className="pdp-accordion-panel">
                      <p>
                        Complimentary pan-India white-glove delivery and on-site installation in 5–7
                        business days. Includes our 14-day home inspection window and 5-Year
                        Craftsmanship Warranty.
                      </p>
                    </div>
                  )}
                </div>
              </div>

              <div className="pdp-trust-strip">
                <span>
                  <LeafIcon size={15} color="#343f14" /> Free Delivery Across India*
                </span>
                <span>
                  <ShieldCheckIcon size={15} color="#343f14" /> 5-Year Craftsmanship Warranty
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Lower White Band — More Products (4 Cards) */}
      <section className="pdp-more-section">
        <div className="container-content">
          <div className="pdp-more-header">
            <h2 className="pdp-more-title">More Products</h2>
            <button type="button" className="pdp-view-all-link" onClick={onViewAllProducts}>
              <span>View all</span>
              <ArrowRightIcon size={14} strokeWidth={1.6} />
            </button>
          </div>

          <div className="pdp-more-grid">
            {relatedProducts.map((item) => (
              <button
                key={item.id}
                type="button"
                className="pdp-more-card"
                onClick={() => onSelectProduct(item)}
              >
                <div className="pdp-more-media">
                  <img src={item.image} alt={item.name} />
                </div>
                <div className="pdp-more-meta">
                  <h3>{item.name}</h3>
                  <p>{item.subtitle}</p>
                  <strong>{item.priceFormatted}</strong>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
