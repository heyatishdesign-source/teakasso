import React, { useState, useEffect } from 'react';
import { ALL_PRODUCTS, CATEGORY_META } from '../data/catalog';
import Img from './Img';
import { HeartIcon, ArrowRightIcon, LeafIcon, ShieldCheckIcon } from './Icons';

export default function ProductDetailPage({
  product,
  isWished,
  onToggleWishlist,
  onAddToCart,
  onCheckout,
  onSelectProduct,
  onNavigateHome,
  onSelectCategory,
  onViewAllProducts,
}) {
  const { gallery } = product;
  const range = CATEGORY_META[product.category];

  const [activeImgIdx, setActiveImgIdx] = useState(0);
  const [qty, setQty] = useState(1);
  const [openAccordion, setOpenAccordion] = useState('details');
  const [addedFeedback, setAddedFeedback] = useState(false);

  // Reset local gallery/qty when switching between products
  useEffect(() => {
    setActiveImgIdx(0);
    setQty(1);
    setAddedFeedback(false);
  }, [product.id]);

  // Same range first, then the rest of the collection
  const others = ALL_PRODUCTS.filter((p) => p.id !== product.id);
  const relatedProducts = [
    ...(product.indoor ? others.filter((p) => p.indoor) : []),
    ...others.filter((p) => p.category === product.category && !(product.indoor && p.indoor)),
    ...others.filter((p) => p.category !== product.category && p.featured && !(product.indoor && p.indoor)),
  ].slice(0, 4);

  const specs = [
    ['Includes', product.includes],
    ['Seating', product.seatsNote || (product.seats === 1 ? 'One person' : product.seats ? `Up to ${product.seats} people` : null)],
    ['Shape', product.shape],
    product.indoor
      ? ['Material', `${product.look}, confirmed with your order`]
      : ['Weave and surface', product.look],
    ['Frame', product.frame],
    ['Cushions', product.cushion],
    ['Size', product.dimensions || 'Shared with your order'],
  ].filter(([, value]) => value);

  const handleAdd = () => {
    onAddToCart(product, qty);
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
              {range.title}
            </button>
            <span aria-hidden="true">/</span>
            <span className="pdp-crumb-current">{product.name}</span>
          </nav>

          {/* 2-Column Showcase */}
          <div className="pdp-main-grid">
            {/* Left Column: Gallery */}
            <div className="pdp-gallery-col">
              <div className={`pdp-main-stage ${product.plain ? 'is-plain' : ''}`}>
                <Img
                  key={gallery[activeImgIdx]}
                  name={gallery[activeImgIdx]}
                  alt={activeImgIdx === 0 ? product.name : `${product.name}, close-up ${activeImgIdx}`}
                  sizes="(max-width: 992px) 100vw, 52vw"
                  max={activeImgIdx === 0 ? 1600 : 960}
                  eager
                  className="pdp-main-img"
                />
              </div>

              {gallery.length > 1 && (
                <div className="pdp-thumbs-grid">
                  {gallery.map((name, idx) => (
                    <button
                      key={name}
                      type="button"
                      className={`pdp-thumb-card ${idx === activeImgIdx ? 'is-active' : ''}`}
                      onClick={() => setActiveImgIdx(idx)}
                      aria-label={idx === 0 ? 'Show full photo' : `Show close-up ${idx}`}
                      aria-pressed={idx === activeImgIdx}
                    >
                      <Img name={name} sizes="200px" max={480} />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Right Column: Title, Price, Qty, Specs */}
            <div className="pdp-info-col">
              <h1 className="pdp-title">{product.name}</h1>

              <div className={`pdp-price ${product.price ? '' : 'is-request'}`}>
                {product.priceFormatted}
              </div>

              <p className="pdp-description">{product.description}</p>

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
                    onClick={() => setQty((q) => Math.min(99, q + 1))}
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
                  {addedFeedback ? 'Added ✓' : 'Add to Cart'}
                </button>
              </div>

              <button
                type="button"
                className="pdp-buy-now"
                onClick={() => onCheckout(product, qty, 'buy')}
              >
                Buy now
              </button>

              <p className="pdp-bulk">
                Buying for a business or in bulk?{' '}
                <button
                  type="button"
                  onClick={() => onCheckout(product, qty, 'business')}
                >
                  Enquire now
                </button>
              </p>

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
                    aria-expanded={openAccordion === 'details'}
                    onClick={() =>
                      setOpenAccordion((cur) => (cur === 'details' ? null : 'details'))
                    }
                  >
                    <span>Product details</span>
                    <span className={`pdp-acc-caret ${openAccordion === 'details' ? 'is-open' : ''}`}>
                      ▾
                    </span>
                  </button>
                  {openAccordion === 'details' && (
                    <div className="pdp-accordion-panel">
                      <dl className="pdp-specs">
                        {specs.map(([label, value]) => (
                          <div key={label}>
                            <dt>{label}</dt>
                            <dd>{value}</dd>
                          </div>
                        ))}
                      </dl>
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
            <h2 className="pdp-more-title">You may also like</h2>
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
                <div className={`pdp-more-media ${item.wide ? 'is-wide' : ''}`}>
                  <Img
                    name={item.id}
                    alt={item.name}
                    sizes="(max-width: 767px) 50vw, 24vw"
                    max={960}
                    style={{ objectPosition: item.focus }}
                  />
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
