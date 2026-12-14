import React, { useState, useMemo, useRef } from 'react';
import { ALL_PRODUCTS, BESTSELLERS, CATEGORY_META } from '../data/catalog';
import {
  HeartIcon,
  ArrowRightIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  CloseIcon,
} from './Icons';

const WOOD_FINISHES = [
  { label: 'Natural Teak', color: '#a5622a' },
  { label: 'Warm Honey', color: '#c88b4b' },
  { label: 'Deep Walnut', color: '#5c3a21' },
  { label: 'Clear Matte', color: '#d8b384' },
];

const CUSHION_COLORS = [
  { label: 'Oatmeal', color: '#e8dfd0' },
  { label: 'Olive Moss', color: '#5c6632' },
  { label: 'Sandstone', color: '#cfc2ae' },
  { label: 'All Solid Wood', color: '#9c6434' },
];

const PRICE_BUCKETS = [
  { id: 'under-25k', label: 'Under ₹25,000', min: 0, max: 24999 },
  { id: '25k-50k', label: '₹25,000 – ₹50,000', min: 25000, max: 50000 },
  { id: '50k-80k', label: '₹50,000 – ₹80,000', min: 50001, max: 80000 },
  { id: 'above-80k', label: 'Above ₹80,000', min: 80001, max: Infinity },
];

export default function CategoryPage({
  categoryKey,
  wishlistIds,
  onToggleWishlist,
  onAddToCart,
  onSelectProduct,
  onNavigateHome,
  onOpenCustom,
  onSelectCategory,
}) {
  const normalizedKey = (categoryKey || 'ALL').toUpperCase();
  const meta = CATEGORY_META[normalizedKey] || CATEGORY_META.ALL;

  // Base products for this category
  const categoryProducts = useMemo(() => {
    if (normalizedKey === 'ALL') return ALL_PRODUCTS;
    if (normalizedKey === 'SALE') {
      return ALL_PRODUCTS.filter((p) => p.badge === '10% Off' || p.badge === 'Best Seller');
    }
    if (normalizedKey === 'LIVING') {
      return ALL_PRODUCTS.filter(
        (p) => p.category === 'LIVING' || p.category === 'SOFA' || p.placement === 'Indoor / Outdoor'
      );
    }
    return ALL_PRODUCTS.filter((p) => p.category === normalizedKey);
  }, [normalizedKey]);

  const subTypes = useMemo(
    () => Array.from(new Set(categoryProducts.map((p) => p.subType).filter(Boolean))),
    [categoryProducts]
  );

  // Filters & UI State
  const [sortBy, setSortBy] = useState('popularity');
  const [deliveryTab, setDeliveryTab] = useState('all'); // 'all' | 'Standard Delivery' | 'Express Delivery'
  const [selectedAvailability, setSelectedAvailability] = useState([]);
  const [selectedPrices, setSelectedPrices] = useState([]);
  const [selectedFinishes, setSelectedFinishes] = useState([]);
  const [selectedColors, setSelectedColors] = useState([]);
  const [selectedPlacements, setSelectedPlacements] = useState([]);
  const [selectedSeats, setSelectedSeats] = useState([]);
  const [selectedTypes, setSelectedTypes] = useState([]);

  const [openGroups, setOpenGroups] = useState({
    availability: true,
    price: true,
    finish: true,
    color: true,
    placement: false,
    seating: false,
    type: false,
  });

  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [compareMode, setCompareMode] = useState(false);
  const [compareIds, setCompareIds] = useState([]);
  const [showCompareModal, setShowCompareModal] = useState(false);

  const favScrollRef = useRef(null);

  const toggleGroup = (key) => {
    setOpenGroups((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const toggleFilterVal = (setter, val) => {
    setter((prev) => (prev.includes(val) ? prev.filter((v) => v !== val) : [...prev, val]));
  };

  const clearAllFilters = () => {
    setDeliveryTab('all');
    setSelectedAvailability([]);
    setSelectedPrices([]);
    setSelectedFinishes([]);
    setSelectedColors([]);
    setSelectedPlacements([]);
    setSelectedSeats([]);
    setSelectedTypes([]);
  };

  const activeFilterCount =
    (deliveryTab !== 'all' ? 1 : 0) +
    selectedAvailability.length +
    selectedPrices.length +
    selectedFinishes.length +
    selectedColors.length +
    selectedPlacements.length +
    selectedSeats.length +
    selectedTypes.length;

  const filteredProducts = useMemo(() => {
    let list = categoryProducts.filter((p) => {
      if (deliveryTab !== 'all' && p.deliveryType !== deliveryTab) return false;
      if (selectedAvailability.length > 0 && !selectedAvailability.includes(p.availability)) {
        return false;
      }
      if (selectedPrices.length > 0) {
        const matchesBucket = selectedPrices.some((bid) => {
          const b = PRICE_BUCKETS.find((x) => x.id === bid);
          return b && p.price >= b.min && p.price <= b.max;
        });
        if (!matchesBucket) return false;
      }
      if (selectedFinishes.length > 0 && !selectedFinishes.includes(p.woodFinish)) return false;
      if (selectedColors.length > 0 && !selectedColors.includes(p.cushionColor)) return false;
      if (selectedPlacements.length > 0 && !selectedPlacements.includes(p.placement)) return false;
      if (selectedSeats.length > 0 && !selectedSeats.includes(p.seatingCapacity)) return false;
      if (selectedTypes.length > 0 && !selectedTypes.includes(p.subType)) return false;
      return true;
    });

    const sorted = [...list];
    if (sortBy === 'price-asc') sorted.sort((a, b) => a.price - b.price);
    else if (sortBy === 'price-desc') sorted.sort((a, b) => b.price - a.price);
    else if (sortBy === 'rating') sorted.sort((a, b) => (b.rating || 0) - (a.rating || 0));
    else if (sortBy === 'newest') {
      sorted.sort((a, b) => (b.badge === 'New Arrival' ? 1 : 0) - (a.badge === 'New Arrival' ? 1 : 0));
    } else {
      sorted.sort((a, b) => (b.popularity || 0) - (a.popularity || 0));
    }
    return sorted;
  }, [
    categoryProducts,
    deliveryTab,
    selectedAvailability,
    selectedPrices,
    selectedFinishes,
    selectedColors,
    selectedPlacements,
    selectedSeats,
    selectedTypes,
    sortBy,
  ]);

  const toggleCompareItem = (product) => {
    setCompareIds((prev) => {
      if (prev.includes(product.id)) return prev.filter((id) => id !== product.id);
      if (prev.length >= 3) return [...prev.slice(1), product.id];
      return [...prev, product.id];
    });
  };

  const compareProducts = ALL_PRODUCTS.filter((p) => compareIds.includes(p.id));

  const scrollFavs = (dir) => {
    if (favScrollRef.current) {
      favScrollRef.current.scrollBy({ left: dir * 280, behavior: 'smooth' });
    }
  };

  const renderProductCard = (product) => {
    const isWished = wishlistIds.includes(product.id);
    const isCompared = compareIds.includes(product.id);

    return (
      <article key={product.id} className="plp-product-card">
        <div className="plp-card-media">
          <button
            type="button"
            className="plp-card-img-btn"
            onClick={() => onSelectProduct(product)}
            aria-label={`View ${product.name}`}
          >
            <img src={product.image} alt={product.name} />
          </button>

          {product.badge && (
            <span
              className={`plp-card-badge ${
                product.badge === '10% Off' ? 'is-offer' : 'is-olive'
              }`}
            >
              {product.badge}
            </span>
          )}

          <button
            type="button"
            className={`wishlist-circle-btn ${isWished ? 'is-wished' : ''}`}
            onClick={(e) => {
              e.stopPropagation();
              onToggleWishlist(product);
            }}
            aria-label={isWished ? 'Remove from wishlist' : 'Save to wishlist'}
          >
            <HeartIcon size={15} filled={isWished} color={isWished ? '#c85f12' : '#26291e'} />
          </button>

          {compareMode && (
            <label className="plp-compare-check" onClick={(e) => e.stopPropagation()}>
              <input
                type="checkbox"
                checked={isCompared}
                onChange={() => toggleCompareItem(product)}
              />
              <span>Compare</span>
            </label>
          )}

          <button
            type="button"
            className="quick-add-pill"
            onClick={(e) => {
              e.stopPropagation();
              onAddToCart(product);
            }}
          >
            + Add to Cart
          </button>
        </div>

        <div
          className="plp-card-body"
          role="button"
          tabIndex={0}
          onClick={() => onSelectProduct(product)}
          onKeyDown={(e) => e.key === 'Enter' && onSelectProduct(product)}
        >
          <div className="plp-rating-chip">
            <span className="plp-star">★</span>
            <strong>{product.rating}</strong>
            <span className="plp-rev-sep">|</span>
            <span>{product.reviewCount}</span>
          </div>

          <div className="plp-card-sub">
            Teakasso • {product.subType || product.category}
          </div>
          <h3 className="plp-card-title">{product.name}</h3>

          <div className="plp-card-price-row">
            <span className="plp-card-price">{product.priceFormatted}</span>
            <span className="plp-card-finish-dot" title={product.woodFinish}>
              {product.woodFinish}
            </span>
          </div>

          <div
            className={`plp-avail-tag ${
              product.availability === 'In Stock' ? 'is-ready' : 'is-order'
            }`}
          >
            ● {product.availability === 'In Stock' ? 'In Stock • Ready to Ship' : 'Made to Order'}
          </div>
        </div>
      </article>
    );
  };

  // Split products around inline spotlight banner (after item 6 when available)
  const topSlice = filteredProducts.slice(0, 6);
  const bottomSlice = filteredProducts.slice(6);

  return (
    <div className="plp-page">
      <div className="container-wide">
        {/* Top Breadcrumb + Result Count */}
        <div className="plp-top-meta">
          <nav className="pdp-breadcrumbs" aria-label="Breadcrumb">
            <button type="button" onClick={() => onNavigateHome()}>
              Home
            </button>
            <span aria-hidden="true">/</span>
            <button type="button" onClick={() => onSelectCategory('ALL')}>
              Collections
            </button>
            {normalizedKey !== 'ALL' && (
              <>
                <span aria-hidden="true">/</span>
                <span className="pdp-crumb-current">{meta.title}</span>
              </>
            )}
          </nav>

          <div className="plp-count-bar">
            <strong>{filteredProducts.length} items</strong>
            <span>|</span>
            <h1>{meta.title}</h1>
          </div>
        </div>

        {/* Quick Category Switcher Pills */}
        <div className="plp-cat-pills-row">
          {[
            { key: 'ALL', label: 'All Teak' },
            { key: 'LIVING', label: 'Living' },
            { key: 'SOFA', label: 'Sofas' },
            { key: 'BEDROOM', label: 'Bedroom' },
            { key: 'DINING', label: 'Dining' },
            { key: 'HOME OFFICE', label: 'Home Office' },
            { key: 'STORAGE', label: 'Storage' },
            { key: 'OUTDOOR', label: 'Outdoor' },
          ].map((c) => (
            <button
              key={c.key}
              type="button"
              className={`plp-cat-pill ${normalizedKey === c.key ? 'is-active' : ''}`}
              onClick={() => onSelectCategory(c.key)}
            >
              {c.label}
            </button>
          ))}
        </div>

        {/* Main 2-Column Sidebar + Grid Layout */}
        <div className="plp-layout">
          {mobileFiltersOpen && (
            <div
              className="plp-sidebar-backdrop"
              onClick={() => setMobileFiltersOpen(false)}
              aria-hidden="true"
            />
          )}

          {/* Left Filter Sidebar */}
          <aside className={`plp-sidebar ${mobileFiltersOpen ? 'is-open' : ''}`} data-lenis-prevent>
            <div className="plp-mobile-filter-head">
              <strong>Filters</strong>
              <button type="button" onClick={() => setMobileFiltersOpen(false)}>
                <CloseIcon size={18} />
              </button>
            </div>

            {/* Sort By Dropdown */}
            <div className="plp-sort-box">
              <label htmlFor="plp-sort-select">SORT BY:</label>
              <select
                id="plp-sort-select"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
              >
                <option value="popularity">Popularity</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="rating">Customer Rating</option>
                <option value="newest">Newest Arrivals</option>
              </select>
            </div>

            <div className="plp-filter-head">
              <span>Filter By {activeFilterCount > 0 ? `(${activeFilterCount})` : ''}</span>
              {activeFilterCount > 0 && (
                <button type="button" onClick={clearAllFilters}>
                  Clear All
                </button>
              )}
            </div>

            {/* 1. Availability */}
            <div className="plp-filter-group">
              <button
                type="button"
                className="plp-group-toggle"
                onClick={() => toggleGroup('availability')}
              >
                <span>Availability</span>
                <span>{openGroups.availability ? '−' : '+'}</span>
              </button>
              {openGroups.availability && (
                <div className="plp-group-options">
                  {['In Stock', 'Made to Order'].map((val) => (
                    <label key={val} className="plp-check-opt">
                      <input
                        type="checkbox"
                        checked={selectedAvailability.includes(val)}
                        onChange={() => toggleFilterVal(setSelectedAvailability, val)}
                      />
                      <span>{val === 'In Stock' ? 'In Stock (Ready to Ship)' : 'Made to Order'}</span>
                    </label>
                  ))}
                </div>
              )}
            </div>

            {/* 2. Price Range */}
            <div className="plp-filter-group">
              <button
                type="button"
                className="plp-group-toggle"
                onClick={() => toggleGroup('price')}
              >
                <span>Price</span>
                <span>{openGroups.price ? '−' : '+'}</span>
              </button>
              {openGroups.price && (
                <div className="plp-group-options">
                  {PRICE_BUCKETS.map((b) => (
                    <label key={b.id} className="plp-check-opt">
                      <input
                        type="checkbox"
                        checked={selectedPrices.includes(b.id)}
                        onChange={() => toggleFilterVal(setSelectedPrices, b.id)}
                      />
                      <span>{b.label}</span>
                    </label>
                  ))}
                </div>
              )}
            </div>

            {/* 3. Wood Finish */}
            <div className="plp-filter-group">
              <button
                type="button"
                className="plp-group-toggle"
                onClick={() => toggleGroup('finish')}
              >
                <span>Teak Wood Finish</span>
                <span>{openGroups.finish ? '−' : '+'}</span>
              </button>
              {openGroups.finish && (
                <div className="plp-group-options">
                  {WOOD_FINISHES.map((wf) => (
                    <label key={wf.label} className="plp-check-opt">
                      <input
                        type="checkbox"
                        checked={selectedFinishes.includes(wf.label)}
                        onChange={() => toggleFilterVal(setSelectedFinishes, wf.label)}
                      />
                      <span className="plp-swatch-mini" style={{ backgroundColor: wf.color }} />
                      <span>{wf.label}</span>
                    </label>
                  ))}
                </div>
              )}
            </div>

            {/* 4. Upholstery / Cushion Color */}
            <div className="plp-filter-group">
              <button
                type="button"
                className="plp-group-toggle"
                onClick={() => toggleGroup('color')}
              >
                <span>Upholstery &amp; Color</span>
                <span>{openGroups.color ? '−' : '+'}</span>
              </button>
              {openGroups.color && (
                <div className="plp-group-options">
                  {CUSHION_COLORS.map((cc) => (
                    <label key={cc.label} className="plp-check-opt">
                      <input
                        type="checkbox"
                        checked={selectedColors.includes(cc.label)}
                        onChange={() => toggleFilterVal(setSelectedColors, cc.label)}
                      />
                      <span className="plp-swatch-mini" style={{ backgroundColor: cc.color }} />
                      <span>{cc.label}</span>
                    </label>
                  ))}
                </div>
              )}
            </div>

            {/* 5. Furniture Type */}
            <div className="plp-filter-group">
              <button
                type="button"
                className="plp-group-toggle"
                onClick={() => toggleGroup('type')}
              >
                <span>Furniture Type</span>
                <span>{openGroups.type ? '−' : '+'}</span>
              </button>
              {openGroups.type && (
                <div className="plp-group-options">
                  {subTypes.map((st) => (
                    <label key={st} className="plp-check-opt">
                      <input
                        type="checkbox"
                        checked={selectedTypes.includes(st)}
                        onChange={() => toggleFilterVal(setSelectedTypes, st)}
                      />
                      <span>{st}</span>
                    </label>
                  ))}
                </div>
              )}
            </div>

            {/* 6. Placement */}
            <div className="plp-filter-group">
              <button
                type="button"
                className="plp-group-toggle"
                onClick={() => toggleGroup('placement')}
              >
                <span>Placement</span>
                <span>{openGroups.placement ? '−' : '+'}</span>
              </button>
              {openGroups.placement && (
                <div className="plp-group-options">
                  {['Indoor', 'Outdoor', 'Indoor / Outdoor'].map((pl) => (
                    <label key={pl} className="plp-check-opt">
                      <input
                        type="checkbox"
                        checked={selectedPlacements.includes(pl)}
                        onChange={() => toggleFilterVal(setSelectedPlacements, pl)}
                      />
                      <span>{pl}</span>
                    </label>
                  ))}
                </div>
              )}
            </div>

            {/* 7. Seating / Size */}
            <div className="plp-filter-group">
              <button
                type="button"
                className="plp-group-toggle"
                onClick={() => toggleGroup('seating')}
              >
                <span>Seating &amp; Scale</span>
                <span>{openGroups.seating ? '−' : '+'}</span>
              </button>
              {openGroups.seating && (
                <div className="plp-group-options">
                  {['1-Seater', '2–3 Seater', '4–6 Seater', 'Tables & Storage'].map((sc) => (
                    <label key={sc} className="plp-check-opt">
                      <input
                        type="checkbox"
                        checked={selectedSeats.includes(sc)}
                        onChange={() => toggleFilterVal(setSelectedSeats, sc)}
                      />
                      <span>{sc}</span>
                    </label>
                  ))}
                </div>
              )}
            </div>

            <div className="plp-mobile-filter-apply">
              {activeFilterCount > 0 && (
                <button type="button" className="plp-mobile-clear-btn" onClick={clearAllFilters}>
                  Clear
                </button>
              )}
              <button
                type="button"
                className="plp-mobile-apply-btn"
                onClick={() => setMobileFiltersOpen(false)}
              >
                Show {filteredProducts.length} Pieces
              </button>
            </div>
          </aside>

          {/* Right Content Column */}
          <div className="plp-main">
            {/* Slim Top Promo Banner */}
            <div className="plp-top-banner">
              <img
                src="/images/banner-outdoor-bg.jpg"
                alt=""
                aria-hidden="true"
                className="plp-top-banner-bg"
              />
              <div className="plp-top-banner-content">
                <div>
                  <span className="plp-banner-eyebrow">{meta.eyebrow}</span>
                  <p>{meta.description}</p>
                </div>
                <button type="button" className="plp-banner-cta" onClick={onOpenCustom}>
                  Customise Size &amp; Finish →
                </button>
              </div>
            </div>

            {/* Delivery Tabs + Mobile Filter Toggle + Compare Switch */}
            <div className="plp-toolbar">
              <div className="plp-toolbar-left">
                <button
                  type="button"
                  className="plp-mobile-filter-btn"
                  onClick={() => setMobileFiltersOpen(true)}
                >
                  Filters {activeFilterCount > 0 ? `(${activeFilterCount})` : ''}
                </button>

                <label className="plp-mobile-sort-wrap">
                  <select
                    aria-label="Sort products"
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                  >
                    <option value="popularity">Sort: Popularity</option>
                    <option value="price-asc">Price: Low to High</option>
                    <option value="price-desc">Price: High to Low</option>
                    <option value="rating">Rating</option>
                    <option value="newest">Newest</option>
                  </select>
                </label>

                <div className="plp-delivery-tabs" role="tablist">
                  {[
                    { id: 'all', label: 'All Pieces' },
                    { id: 'Standard Delivery', label: 'Standard Delivery' },
                    { id: 'Express Delivery', label: 'Express Dispatch' },
                  ].map((tab) => (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={deliveryTab === tab.id}
                      className={`plp-delivery-tab ${deliveryTab === tab.id ? 'is-active' : ''}`}
                      onClick={() => setDeliveryTab(tab.id)}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="plp-compare-toggle-wrap">
                {compareIds.length >= 2 && (
                  <button
                    type="button"
                    className="plp-compare-open-btn"
                    onClick={() => setShowCompareModal(true)}
                  >
                    Compare ({compareIds.length})
                  </button>
                )}
                <label className="plp-switch-label">
                  <span>Compare</span>
                  <input
                    type="checkbox"
                    checked={compareMode}
                    onChange={(e) => {
                      setCompareMode(e.target.checked);
                      if (!e.target.checked) setCompareIds([]);
                    }}
                  />
                  <span className="plp-switch-slider" />
                </label>
              </div>
            </div>

            {/* Active Filter Chips */}
            {activeFilterCount > 0 && (
              <div className="plp-active-chips">
                {selectedAvailability.map((v) => (
                  <button key={v} type="button" onClick={() => toggleFilterVal(setSelectedAvailability, v)}>
                    {v} ×
                  </button>
                ))}
                {selectedPrices.map((bid) => {
                  const b = PRICE_BUCKETS.find((x) => x.id === bid);
                  return (
                    <button key={bid} type="button" onClick={() => toggleFilterVal(setSelectedPrices, bid)}>
                      {b?.label} ×
                    </button>
                  );
                })}
                {selectedFinishes.map((v) => (
                  <button key={v} type="button" onClick={() => toggleFilterVal(setSelectedFinishes, v)}>
                    {v} ×
                  </button>
                ))}
                {selectedColors.map((v) => (
                  <button key={v} type="button" onClick={() => toggleFilterVal(setSelectedColors, v)}>
                    {v} ×
                  </button>
                ))}
                {selectedPlacements.map((v) => (
                  <button key={v} type="button" onClick={() => toggleFilterVal(setSelectedPlacements, v)}>
                    {v} ×
                  </button>
                ))}
                {selectedSeats.map((v) => (
                  <button key={v} type="button" onClick={() => toggleFilterVal(setSelectedSeats, v)}>
                    {v} ×
                  </button>
                ))}
                {selectedTypes.map((v) => (
                  <button key={v} type="button" onClick={() => toggleFilterVal(setSelectedTypes, v)}>
                    {v} ×
                  </button>
                ))}
              </div>
            )}

            {/* Main Product Grid */}
            {filteredProducts.length === 0 ? (
              <div className="plp-empty-state">
                <h3>No matching teak furniture found</h3>
                <p>Try clearing one or more filters to view all pieces in {meta.title}.</p>
                <button type="button" className="btn-olive-solid" onClick={clearAllFilters}>
                  Reset All Filters
                </button>
              </div>
            ) : (
              <>
                <div className="plp-grid">
                  {topSlice.map(renderProductCard)}

                  {/* Inline 2-Column Brand Spotlight Card */}
                  {filteredProducts.length >= 3 && (
                    <div
                      className="plp-inline-spotlight"
                      role="button"
                      tabIndex={0}
                      onClick={onOpenCustom}
                      onKeyDown={(e) => e.key === 'Enter' && onOpenCustom()}
                    >
                      <img
                        src="/images/banner-make-it-yours-bg.jpg"
                        alt="Make It Yours custom teak furniture"
                        className="plp-spotlight-bg"
                      />
                      <div className="plp-spotlight-overlay">
                        <span className="plp-spotlight-eyebrow">TAILORED CRAFT</span>
                        <h3>Make It Yours — Custom Dimensions</h3>
                        <p>
                          Adjust lengths, upholstery weaves, or natural teak oils to suit your
                          architectural floor plan.
                        </p>
                        <span className="plp-spotlight-cta">
                          Explore Custom Orders <ArrowRightIcon size={14} />
                        </span>
                      </div>
                    </div>
                  )}

                  {bottomSlice.map(renderProductCard)}
                </div>
              </>
            )}

            {/* Customer Favourites Strip */}
            <div className="plp-favs-section">
              <div className="plp-favs-head">
                <h3>Customer Favourites</h3>
                <div className="plp-favs-arrows">
                  <button type="button" onClick={() => scrollFavs(-1)} aria-label="Scroll left">
                    <ChevronLeftIcon size={16} />
                  </button>
                  <button type="button" onClick={() => scrollFavs(1)} aria-label="Scroll right">
                    <ChevronRightIcon size={16} />
                  </button>
                </div>
              </div>

              <div className="plp-favs-strip" ref={favScrollRef}>
                {BESTSELLERS.map((item) => (
                  <button
                    key={`fav-${item.id}`}
                    type="button"
                    className="plp-fav-card"
                    onClick={() => onSelectProduct(item)}
                  >
                    <div className="plp-fav-media">
                      <img src={item.image} alt={item.name} />
                    </div>
                    <div className="plp-fav-meta">
                      <div className="plp-rating-chip">
                        <span className="plp-star">★</span>
                        <strong>{item.rating}</strong>
                      </div>
                      <h4>{item.name}</h4>
                      <strong>{item.priceFormatted}</strong>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Side-by-Side Comparison Modal */}
      {showCompareModal && compareProducts.length >= 2 && (
        <div className="modal-backdrop" onClick={() => setShowCompareModal(false)}>
          <div className="modal-card modal-wide" onClick={(e) => e.stopPropagation()} data-lenis-prevent>
            <button
              type="button"
              className="modal-close-btn"
              onClick={() => setShowCompareModal(false)}
              aria-label="Close comparison"
            >
              <CloseIcon size={18} />
            </button>
            <span className="modal-tag">SIDE-BY-SIDE COMPARISON</span>
            <h2 className="plp-compare-title">Compare Teak Pieces</h2>

            <div className="plp-compare-table-wrap">
              <table className="plp-compare-table">
                <thead>
                  <tr>
                    <th>Specification</th>
                    {compareProducts.map((p) => (
                      <th key={p.id}>
                        <img src={p.image} alt={p.name} className="plp-cmp-thumb" />
                        <div>{p.name}</div>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Price</td>
                    {compareProducts.map((p) => (
                      <td key={p.id}><strong>{p.priceFormatted}</strong></td>
                    ))}
                  </tr>
                  <tr>
                    <td>Dimensions</td>
                    {compareProducts.map((p) => (
                      <td key={p.id}>{p.dimensions}</td>
                    ))}
                  </tr>
                  <tr>
                    <td>Teak Finish</td>
                    {compareProducts.map((p) => (
                      <td key={p.id}>{p.woodFinish} ({p.finish})</td>
                    ))}
                  </tr>
                  <tr>
                    <td>Upholstery</td>
                    {compareProducts.map((p) => (
                      <td key={p.id}>{p.cushionColor}</td>
                    ))}
                  </tr>
                  <tr>
                    <td>Placement</td>
                    {compareProducts.map((p) => (
                      <td key={p.id}>{p.placement}</td>
                    ))}
                  </tr>
                  <tr>
                    <td>Availability</td>
                    {compareProducts.map((p) => (
                      <td key={p.id}>{p.availability}</td>
                    ))}
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
