import React, { useState, useRef, useEffect } from 'react';
import {
  LeafIcon,
  ShieldCheckIcon,
  SearchIcon,
  MicIcon,
  AccountIcon,
  HeartIcon,
  CartBagIcon,
  TrackOrderIcon,
  MapPinIcon,
  ArrowRightIcon,
  CloseIcon,
  ChevronRightIcon,
} from './Icons';
import { ALL_PRODUCTS } from '../data/catalog';

const SEARCH_PROMPT = 'Search furniture, collections, or spaces';

const NAV_ITEMS = [
  { label: 'LIVING', target: 'collections', category: 'LIVING' },
  { label: 'BEDROOM', target: 'collections', category: 'BEDROOM' },
  { label: 'DINING', target: 'collections', category: 'DINING' },
  { label: 'HOME OFFICE', target: 'collections', category: 'HOME OFFICE' },
  { label: 'STORAGE', target: 'collections', category: 'STORAGE' },
  { label: 'OUTDOOR', target: 'outdoor-banner', category: 'OUTDOOR' },
  { label: 'COLLECTIONS', target: 'collections', category: 'ALL' },
  { label: 'CUSTOM FURNITURE', target: 'make-it-yours', category: 'CUSTOM', isNew: true },
  { label: 'SALE', target: 'hero', category: 'SALE' },
  { label: 'SERVICE', target: 'footer', category: null },
  { label: 'MORE', target: 'about', category: null },
];

export default function Header({
  wishlistCount,
  cartCount,
  cartAnimKey,
  wishAnimKey,
  isScrolled,
  isLoggedIn,
  onOpenWishlist,
  onOpenCart,
  onOpenAccount,
  onOpenTrackOrder,
  onOpenLocation,
  onSelectCategory,
  onOpenCategoryPage,
  onSelectProduct,
  onGoHome,
  onNotify,
  activeNav,
  onNavClick,
}) {
  const [query, setQuery] = useState('');
  const [searchFocused, setSearchFocused] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [charCount, setCharCount] = useState(0);
  const [isFadingPrompt, setIsFadingPrompt] = useState(false);
  const searchRef = useRef(null);

  useEffect(() => {
    function handleOutside(e) {
      if (searchRef.current && !searchRef.current.contains(e.target)) {
        setSearchFocused(false);
      }
    }
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  // Smooth typewriter loop every 3 seconds when search input is empty
  useEffect(() => {
    if (query.length > 0) return undefined;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      setCharCount(SEARCH_PROMPT.length);
      return undefined;
    }

    let timer;
    if (isFadingPrompt) {
      timer = setTimeout(() => {
        setIsFadingPrompt(false);
        setCharCount(0);
      }, 340);
    } else if (charCount < SEARCH_PROMPT.length) {
      timer = setTimeout(() => {
        setCharCount((c) => c + 1);
      }, 42);
    } else {
      // Hold full text for 3 seconds, then fade softly and restart
      timer = setTimeout(() => {
        setIsFadingPrompt(true);
      }, 3000);
    }

    return () => clearTimeout(timer);
  }, [charCount, isFadingPrompt, query]);

  const normalized = query.trim().toLowerCase();
  const matches = normalized
    ? ALL_PRODUCTS.filter(
        (p) =>
          p.name.toLowerCase().includes(normalized) ||
          p.subtitle.toLowerCase().includes(normalized) ||
          p.category.toLowerCase().includes(normalized)
      )
    : [];

  return (
    <>
      {/* Top Announcement Bar */}
      <div className="announcement-bar">
        <div className="container-wide announcement-inner">
          <div className="announcement-item">
            <LeafIcon size={15} strokeWidth={1.35} />
            <span>Free Delivery Across India*</span>
          </div>
          <span className="announcement-divider" aria-hidden="true" />
          <div className="announcement-item announcement-center">
            <span>Get Up to 15% Off on Signature Collections. Limited Period Only.</span>
          </div>
          <span className="announcement-divider" aria-hidden="true" />
          <div className="announcement-item">
            <ShieldCheckIcon size={15} strokeWidth={1.35} />
            <span>5-Year Craftsmanship Warranty</span>
          </div>
        </div>
      </div>

      {/* Main Sticky Header Row */}
      <div className={`main-header-wrap ${isScrolled ? 'is-scrolled' : ''}`}>
        <div className="container-wide main-header-inner">
          <a
            href="#hero"
            className="brand-logo-link"
            aria-label="Teakasso Home"
            onClick={(e) => {
              e.preventDefault();
              if (onGoHome) {
                onGoHome();
              } else {
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }
            }}
          >
            <img
              src="/images/teakasso-logo.png"
              alt="Teakasso — Furniture Crafted in Teak"
              className="brand-logo-img"
            />
          </a>

          {/* Search Input */}
          <div className="header-search-wrap" ref={searchRef}>
            <div className={`header-search-box ${searchFocused ? 'is-focused' : ''}`}>
              <SearchIcon size={18} color="#34382a" />
              <div className="search-input-stage">
                <input
                  type="text"
                  className="header-search-input"
                  placeholder=""
                  value={query}
                  onFocus={() => setSearchFocused(true)}
                  onChange={(e) => setQuery(e.target.value)}
                  aria-label="Search furniture, collections, or spaces"
                />
                {!query && !searchFocused && (
                  <span
                    className={`search-typewriter ${isFadingPrompt ? 'is-fading' : ''}`}
                    aria-hidden="true"
                  >
                    <span>{SEARCH_PROMPT.slice(0, charCount)}</span>
                    <span className="search-caret" />
                  </span>
                )}
              </div>
              {query && (
                <button
                  type="button"
                  className="search-clear-btn"
                  onClick={() => setQuery('')}
                  aria-label="Clear search"
                >
                  ×
                </button>
              )}
              <button
                type="button"
                className="search-mic-btn"
                aria-label="Voice search"
                onClick={() => onNotify('Voice search ready — try searching "teak sofa" or "bed"')}
              >
                <MicIcon size={18} color="#26291e" />
              </button>
            </div>

            {searchFocused && normalized.length > 0 && (
              <div className="search-dropdown">
                {matches.length > 0 ? (
                  matches.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      className="search-result-row"
                      onClick={() => {
                        setSearchFocused(false);
                        setQuery('');
                        onSelectProduct(item);
                      }}
                    >
                      <img src={item.image} alt={item.name} className="search-result-thumb" />
                      <div className="search-result-meta">
                        <div className="search-result-name">{item.name}</div>
                        <div className="search-result-sub">{item.subtitle}</div>
                      </div>
                      <span className="search-result-price">{item.priceFormatted}</span>
                    </button>
                  ))
                ) : (
                  <div className="search-empty">
                    No pieces found for "{query}". Try Orion, Sofa, Bed, Dining, or Outdoor.
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Right Header Actions */}
          <div className="header-actions">
            <button type="button" className="header-action-btn" onClick={onOpenAccount}>
              <span className="header-action-icon">
                <AccountIcon size={21} />
                {isLoggedIn && <span className="account-online-dot" aria-hidden="true" />}
              </span>
              <span className="header-action-label">{isLoggedIn ? 'Profile' : 'Account'}</span>
            </button>

            <button type="button" className="header-action-btn" onClick={onOpenWishlist}>
              <span
                key={`wish-${wishAnimKey}`}
                className={`header-action-icon ${wishAnimKey > 0 ? 'is-wish-celebrating' : ''}`}
              >
                <HeartIcon size={20} filled={wishlistCount > 0} color={wishlistCount > 0 ? '#c85f12' : 'currentColor'} />
                {wishlistCount > 0 && <span className="action-badge">{wishlistCount}</span>}
                {wishAnimKey > 0 && <span className="action-pulse-ring is-wish" />}
              </span>
              <span className="header-action-label">Wishlist</span>
            </button>

            <button type="button" className="header-action-btn" onClick={onOpenCart}>
              <span
                key={`cart-${cartAnimKey}`}
                className={`header-action-icon ${cartAnimKey > 0 ? 'is-cart-celebrating' : ''}`}
              >
                <CartBagIcon size={20} />
                {cartCount > 0 && <span className="action-badge is-cart-badge">{cartCount}</span>}
                {cartAnimKey > 0 && <span className="action-pulse-ring is-cart" />}
              </span>
              <span className="header-action-label">Cart</span>
            </button>

            <button type="button" className="header-action-btn" onClick={onOpenTrackOrder}>
              <span className="header-action-icon">
                <TrackOrderIcon size={21} />
              </span>
              <span className="header-action-label">Track Order</span>
            </button>

            <button
              type="button"
              className="mobile-menu-toggle"
              aria-label="Toggle navigation menu"
              aria-expanded={mobileMenuOpen}
              onClick={() => setMobileMenuOpen((v) => !v)}
            >
              <span />
              <span />
              <span />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Backdrop */}
      {mobileMenuOpen && (
        <div
          className="mobile-nav-backdrop"
          onClick={() => setMobileMenuOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* Primary Navigation Row / Mobile Slide-Over Drawer */}
      <nav
        className={`primary-nav-wrap ${mobileMenuOpen ? 'is-open' : ''}`}
        aria-label="Main navigation"
        data-lenis-prevent
      >
        <div className="mobile-nav-drawer-head">
          <img
            src="/images/teakasso-logo.png"
            alt="Teakasso"
            className="mobile-drawer-logo"
          />
          <button
            type="button"
            className="mobile-drawer-close"
            onClick={() => setMobileMenuOpen(false)}
            aria-label="Close navigation menu"
          >
            <CloseIcon size={20} />
          </button>
        </div>

        <div className="container-wide primary-nav-inner">
          {NAV_ITEMS.map((item) => (
            <div key={item.label} className="nav-item-slot">
              <button
                type="button"
                className={`primary-nav-link ${activeNav === item.label ? 'is-active' : ''}`}
                onClick={() => {
                  setMobileMenuOpen(false);
                  onNavClick(item);
                  if (item.category && item.category !== 'CUSTOM') {
                    if (onOpenCategoryPage) {
                      onOpenCategoryPage(item.category);
                    } else if (onSelectCategory) {
                      onSelectCategory(item.category);
                    }
                    return;
                  }
                  if (item.category) {
                    onSelectCategory(item.category);
                  }
                  if (onGoHome) {
                    onGoHome(item.target);
                  } else {
                    const el = document.getElementById(item.target);
                    if (el) {
                      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
                    }
                  }
                }}
              >
                {item.label}
              </button>
              {item.isNew && <span className="nav-new-pill">NEW</span>}
              <ChevronRightIcon size={15} className="mobile-nav-chevron" />
            </div>
          ))}
        </div>

        <div className="mobile-nav-drawer-footer">
          <button
            type="button"
            className="mobile-drawer-action-btn"
            onClick={() => {
              setMobileMenuOpen(false);
              onOpenAccount();
            }}
          >
            <AccountIcon size={18} />
            <span>{isLoggedIn ? 'My Profile' : 'Sign In / Join'}</span>
          </button>
          <button
            type="button"
            className="mobile-drawer-action-btn"
            onClick={() => {
              setMobileMenuOpen(false);
              onOpenTrackOrder();
            }}
          >
            <TrackOrderIcon size={18} />
            <span>Track Order</span>
          </button>
          <button
            type="button"
            className="mobile-drawer-action-btn"
            onClick={() => {
              setMobileMenuOpen(false);
              onOpenLocation();
            }}
          >
            <MapPinIcon size={18} />
            <span>Delivery Pincode</span>
          </button>
          <div className="mobile-drawer-helpline">Need Help? Call 1800-123-8322</div>
        </div>
      </nav>

      {/* Check Availability Strip */}
      <div className="location-strip">
        <button type="button" className="location-strip-btn" onClick={onOpenLocation}>
          <MapPinIcon size={16} color="#181a12" />
          <span>Check availability by location</span>
          <ArrowRightIcon size={15} strokeWidth={1.6} />
        </button>
      </div>
    </>
  );
}
