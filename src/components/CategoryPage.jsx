import React, { useState, useMemo, useEffect } from 'react';
import {
  ALL_PRODUCTS,
  CATEGORY_KEYS,
  CATEGORY_META,
  FEATURED,
  HAS_PRICES,
} from '../data/catalog';
import { HeartIcon, ArrowRightIcon, CloseIcon } from './Icons';
import Img from './Img';

/** Filters are built from the products themselves, so an option never leads to an empty page. */
const FILTERS = [
  { id: 'subType', label: 'Type' },
  { id: 'seatGroup', label: 'Seats', order: ['Single', '2 to 3', '4 to 5', '6 or more'] },
  { id: 'look', label: 'Weave and surface' },
  { id: 'frameGroup', label: 'Frame colour' },
];

const FRAME_DOTS = {
  'Walnut tones': '#5b3823',
  'Warm teak tones': '#a5622a',
  'Light and natural': '#d8b384',
  'White and pale': '#eeeae0',
  'Charcoal and dark': '#3b3a37',
};

const COMPARE_ROWS = [
  ['Price', 'priceFormatted'],
  ['Includes', 'includes'],
  ['Weave and surface', 'look'],
  ['Frame', 'frame'],
  ['Cushions', 'cushion'],
  ['Shape', 'shape'],
];

const optionsFor = (products, filter) => {
  const values = [...new Set(products.map((p) => p[filter.id]).filter(Boolean))];
  return filter.order ? filter.order.filter((v) => values.includes(v)) : values.sort();
};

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
  const key = CATEGORY_META[categoryKey] ? categoryKey : 'ALL';
  const meta = CATEGORY_META[key];

  const products = useMemo(
    () => (key === 'ALL' ? ALL_PRODUCTS : ALL_PRODUCTS.filter((p) => p.category === key)),
    [key]
  );

  const [picked, setPicked] = useState({});
  const [sortBy, setSortBy] = useState('range');
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [compareMode, setCompareMode] = useState(false);
  const [compareIds, setCompareIds] = useState([]);
  const [showCompareModal, setShowCompareModal] = useState(false);

  useEffect(() => {
    setPicked({});
    setMobileFiltersOpen(false);
  }, [key]);

  const toggle = (filterId, value) =>
    setPicked((prev) => {
      const cur = prev[filterId] || [];
      const next = cur.includes(value) ? cur.filter((v) => v !== value) : [...cur, value];
      return { ...prev, [filterId]: next };
    });

  const chips = FILTERS.flatMap((f) => (picked[f.id] || []).map((value) => ({ id: f.id, value })));
  const clearAll = () => setPicked({});

  const visible = useMemo(() => {
    const list = products.filter((p) =>
      FILTERS.every((f) => !picked[f.id]?.length || picked[f.id].includes(p[f.id]))
    );
    if (sortBy === 'name') list.sort((a, b) => a.name.localeCompare(b.name));
    if (sortBy === 'seats') list.sort((a, b) => (b.seats || 0) - (a.seats || 0));
    if (sortBy === 'price-asc') list.sort((a, b) => (a.price ?? Infinity) - (b.price ?? Infinity));
    if (sortBy === 'price-desc') list.sort((a, b) => (b.price ?? -1) - (a.price ?? -1));
    return list;
  }, [products, picked, sortBy]);

  const activeFilters = FILTERS.map((f) => ({ ...f, options: optionsFor(products, f) })).filter(
    (f) => f.options.length > 1
  );
  const hasFilters = products.length > 1 && activeFilters.length > 0;
  const coverIsWide = meta.coverIsWide || ALL_PRODUCTS.some((p) => p.id === meta.cover && p.wide);
  const elsewhere = CATEGORY_KEYS.filter((k) => k !== key).map((k) =>
    FEATURED.find((p) => p.category === k)
  );

  const toggleCompareItem = (id) =>
    setCompareIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev.slice(-2), id]
    );
  const compareProducts = ALL_PRODUCTS.filter((p) => compareIds.includes(p.id));

  const sortOptions = (
    <>
      <option value="range">Collection order</option>
      <option value="name">Name, A to Z</option>
      <option value="seats">Most seats first</option>
      {HAS_PRICES && <option value="price-asc">Price, low to high</option>}
      {HAS_PRICES && <option value="price-desc">Price, high to low</option>}
    </>
  );

  const renderCard = (product) => {
    const isWished = wishlistIds.includes(product.id);
    return (
      <article key={product.id} className={`plp-product-card ${product.wide ? 'is-wide' : ''}`}>
        <div className={`plp-card-media ${product.plain ? 'is-plain' : ''}`}>
          <button
            type="button"
            className="plp-card-img-btn"
            onClick={() => onSelectProduct(product)}
            aria-label={`View ${product.name}`}
          >
            <Img
              name={product.id}
              alt={product.name}
              sizes={
                product.wide
                  ? '(max-width: 767px) 100vw, 52vw'
                  : '(max-width: 767px) 50vw, (max-width: 1200px) 34vw, 26vw'
              }
              max={product.wide ? 1600 : 960}
              style={{ objectPosition: product.focus }}
            />
          </button>

          <button
            type="button"
            className={`wishlist-circle-btn ${isWished ? 'is-wished' : ''}`}
            onClick={() => onToggleWishlist(product)}
            aria-label={
              isWished ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`
            }
          >
            <HeartIcon size={15} filled={isWished} color={isWished ? '#c85f12' : '#26291e'} />
          </button>

          {compareMode && (
            <label className="plp-compare-check">
              <input
                type="checkbox"
                checked={compareIds.includes(product.id)}
                onChange={() => toggleCompareItem(product.id)}
              />
              <span>Compare</span>
            </label>
          )}

          <button type="button" className="quick-add-pill" onClick={() => onAddToCart(product)}>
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
          {key === 'ALL' && (
            <div className="plp-card-sub">{CATEGORY_META[product.category].title}</div>
          )}
          <h3 className="plp-card-title">{product.name}</h3>
          <p className="plp-card-includes">{product.includes}</p>
          <div className={`plp-card-price ${product.price ? '' : 'is-request'}`}>
            {product.priceFormatted}
          </div>
        </div>
      </article>
    );
  };

  return (
    <div className="plp-page">
      <div className="container-wide">
        <div className="plp-top-meta">
          <nav className="pdp-breadcrumbs" aria-label="Breadcrumb">
            <button type="button" onClick={() => onNavigateHome()}>
              Home
            </button>
            <span aria-hidden="true">/</span>
            <button type="button" onClick={() => onSelectCategory('ALL')}>
              Collections
            </button>
            {key !== 'ALL' && (
              <>
                <span aria-hidden="true">/</span>
                <span className="pdp-crumb-current">{meta.title}</span>
              </>
            )}
          </nav>
        </div>

        <header className="range-head">
          <div className="range-head-copy">
            <h1>{meta.title}</h1>
            <p>{meta.description}</p>
            <button type="button" className="pill-outline-btn" onClick={onOpenCustom}>
              <span>Ask for a custom size</span>
              <ArrowRightIcon size={15} strokeWidth={1.45} />
            </button>
          </div>
          <div className={`range-head-photo ${coverIsWide ? 'is-wide' : ''}`}>
            <Img
              name={meta.cover}
              key={meta.cover}
              eager
              sizes="(max-width: 767px) 100vw, 62vw"
              style={{ objectPosition: meta.coverFocus }}
              alt=""
            />
          </div>
        </header>

        <div className="plp-cat-pills-row">
          {['ALL', ...CATEGORY_KEYS].map((c) => (
            <button
              key={c}
              type="button"
              className={`plp-cat-pill ${key === c ? 'is-active' : ''}`}
              aria-current={key === c ? 'page' : undefined}
              onClick={() => onSelectCategory(c)}
            >
              {CATEGORY_META[c].label}
            </button>
          ))}
        </div>

        <div className={`plp-layout ${hasFilters ? '' : 'is-unfiltered'}`}>
          {mobileFiltersOpen && (
            <div
              className="plp-sidebar-backdrop"
              onClick={() => setMobileFiltersOpen(false)}
              aria-hidden="true"
            />
          )}

          {hasFilters && (
            <aside
              className={`plp-sidebar ${mobileFiltersOpen ? 'is-open' : ''}`}
              data-lenis-prevent
            >
              <div className="plp-mobile-filter-head">
                <strong>Filters</strong>
                <button
                  type="button"
                  onClick={() => setMobileFiltersOpen(false)}
                  aria-label="Close filters"
                >
                  <CloseIcon size={18} />
                </button>
              </div>

              <div className="plp-sort-box">
                <label htmlFor="plp-sort-select">Sort by</label>
                <select
                  id="plp-sort-select"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                >
                  {sortOptions}
                </select>
              </div>

              {activeFilters.map((f) => (
                <fieldset key={f.id} className="plp-filter-group">
                  <legend>{f.label}</legend>
                  <div className="plp-group-options">
                    {f.options.map((value) => (
                      <label key={value} className="plp-check-opt">
                        <input
                          type="checkbox"
                          checked={(picked[f.id] || []).includes(value)}
                          onChange={() => toggle(f.id, value)}
                        />
                        {f.id === 'frameGroup' && (
                          <span
                            className="plp-swatch-mini"
                            style={{ backgroundColor: FRAME_DOTS[value] }}
                          />
                        )}
                        <span>{value}</span>
                        <span className="plp-opt-count">
                          {products.filter((p) => p[f.id] === value).length}
                        </span>
                      </label>
                    ))}
                  </div>
                </fieldset>
              ))}

              <div className="plp-mobile-filter-apply">
                {chips.length > 0 && (
                  <button type="button" className="plp-mobile-clear-btn" onClick={clearAll}>
                    Clear
                  </button>
                )}
                <button
                  type="button"
                  className="plp-mobile-apply-btn"
                  onClick={() => setMobileFiltersOpen(false)}
                >
                  Show {visible.length} {visible.length === 1 ? 'piece' : 'pieces'}
                </button>
              </div>
            </aside>
          )}

          <div className="plp-main">
            <div className="plp-toolbar">
              <div className="plp-toolbar-left">
                {hasFilters && (
                  <>
                    <button
                      type="button"
                      className="plp-mobile-filter-btn"
                      onClick={() => setMobileFiltersOpen(true)}
                    >
                      Filters {chips.length > 0 ? `(${chips.length})` : ''}
                    </button>
                    <label className="plp-mobile-sort-wrap">
                      <select
                        aria-label="Sort products"
                        value={sortBy}
                        onChange={(e) => setSortBy(e.target.value)}
                      >
                        {sortOptions}
                      </select>
                    </label>
                  </>
                )}
                <strong className="plp-count" aria-live="polite">
                  {visible.length} {visible.length === 1 ? 'piece' : 'pieces'}
                </strong>
              </div>

              {products.length > 1 && (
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
              )}
            </div>

            {chips.length > 0 && (
              <div className="plp-active-chips">
                {chips.map((c) => (
                  <button key={c.id + c.value} type="button" onClick={() => toggle(c.id, c.value)}>
                    {c.value} ×
                  </button>
                ))}
                <button type="button" className="is-clear" onClick={clearAll}>
                  Clear all
                </button>
              </div>
            )}

            {visible.length === 0 ? (
              <div className="plp-empty-state">
                <h3>No piece matches all of these filters</h3>
                <p>Remove one filter, or clear them to see every piece in {meta.title}.</p>
                <button type="button" className="btn-olive-solid" onClick={clearAll}>
                  Clear all filters
                </button>
              </div>
            ) : (
              <div className={`plp-grid ${products.length === 1 ? 'is-single' : ''}`}>
                {visible.map(renderCard)}
              </div>
            )}

            <div className="plp-favs-section">
              <div className="plp-favs-head">
                <h3>From the other ranges</h3>
              </div>
              <div className="plp-favs-strip">
                {elsewhere.map((item) => (
                  <button
                    key={`fav-${item.id}`}
                    type="button"
                    className="plp-fav-card"
                    onClick={() => onSelectCategory(item.category)}
                  >
                    <div className="plp-fav-media">
                      <Img
                        name={item.id}
                        sizes="240px"
                        max={960}
                        style={{ objectPosition: item.focus }}
                      />
                    </div>
                    <div className="plp-fav-meta">
                      <h4>{CATEGORY_META[item.category].title}</h4>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {showCompareModal && compareProducts.length >= 2 && (
        <div className="modal-backdrop" onClick={() => setShowCompareModal(false)}>
          <div
            className="modal-card modal-wide"
            onClick={(e) => e.stopPropagation()}
            data-lenis-prevent
          >
            <button
              type="button"
              className="modal-close-btn"
              onClick={() => setShowCompareModal(false)}
              aria-label="Close comparison"
            >
              <CloseIcon size={18} />
            </button>
            <h2 className="plp-compare-title">Compare pieces</h2>
            <div className="plp-compare-table-wrap">
              <table className="plp-compare-table">
                <thead>
                  <tr>
                    <th>Detail</th>
                    {compareProducts.map((p) => (
                      <th key={p.id}>
                        <img src={p.image} alt="" className="plp-cmp-thumb" />
                        <div>{p.name}</div>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {COMPARE_ROWS.map(([label, field]) => (
                    <tr key={field}>
                      <td>{label}</td>
                      {compareProducts.map((p) => (
                        <td key={p.id}>{p[field] || 'None'}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
