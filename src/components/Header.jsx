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
import MegaMenu from './MegaMenu';
import Img from './Img';
import { ALL_PRODUCTS, CATEGORY_KEYS, CATEGORY_META } from '../data/catalog';

const LONG_PROMPT = 'Search furniture, collections, or spaces';
const SHORT_PROMPT = 'Search furniture'; // small laptops, where the box is narrower
const NARROW = '(min-width: 921px) and (max-width: 1240px)';

/* The menu waits a moment before opening, so passing over it on the way to the search
   does nothing, and before closing, so a slip of the mouse does not lose it. */
const OPEN_WAIT = 220;
const CLOSE_WAIT = 260;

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
  onOpenCustom,
  onOpenContact,
  onOpenAbout,
  onAboutPage,
  onSelectProduct,
  onGoHome,
  onNotify,
  onProductsPage,
}) {
  const [query, setQuery] = useState('');
  const [searchFocused, setSearchFocused] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [charCount, setCharCount] = useState(0);
  const [isFadingPrompt, setIsFadingPrompt] = useState(false);
  const searchRef = useRef(null);
  const [prompt, setPrompt] = useState(() =>
    window.matchMedia(NARROW).matches ? SHORT_PROMPT : LONG_PROMPT
  );
  useEffect(() => {
    const mq = window.matchMedia(NARROW);
    const update = () => {
      setPrompt(mq.matches ? SHORT_PROMPT : LONG_PROMPT);
      setCharCount(0);
    };
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);
  const [menuOpen, setMenuOpen] = useState(false);
  const [drawerProducts, setDrawerProducts] = useState(true);
  const menuTimer = useRef(null);
  const menuTrigger = useRef(null);
  const lastPointer = useRef('');

  const setMenu = (open, wait = 0) => {
    clearTimeout(menuTimer.current);
    if (wait) menuTimer.current = setTimeout(() => setMenuOpen(open), wait);
    else setMenuOpen(open);
  };
  const hoverMenu = (open) => (e) => {
    if (e.pointerType === 'mouse') setMenu(open, open ? OPEN_WAIT : CLOSE_WAIT);
  };
  const go = (action) => {
    setMenu(false);
    setMobileMenuOpen(false);
    action();
  };

  useEffect(() => () => clearTimeout(menuTimer.current), []);
  useEffect(() => {
    if (!menuOpen) return undefined;
    setSearchFocused(false); // the menu and the search results never overlap
    const onKey = (e) => {
      if (e.key !== 'Escape') return;
      setMenu(false);
      menuTrigger.current?.focus();
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [menuOpen]);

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
      setCharCount(prompt.length);
      return undefined;
    }

    let timer;
    if (isFadingPrompt) {
      timer = setTimeout(() => {
        setIsFadingPrompt(false);
        setCharCount(0);
      }, 340);
    } else if (charCount < prompt.length) {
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
  }, [charCount, isFadingPrompt, query, prompt]);

  const normalized = query.trim().toLowerCase();
  const matches = normalized
    ? ALL_PRODUCTS.filter(
        (p) =>
          p.name.toLowerCase().includes(normalized) ||
          [p.subtitle, p.category, p.subType, p.look, p.frame, p.cushion]
            .join(' ')
            .toLowerCase()
            .includes(normalized)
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
      <div
        className={`mega-scrim ${menuOpen ? 'is-open' : ''}`}
        onClick={() => setMenu(false)}
        aria-hidden="true"
      />
      <div
        className={`main-header-wrap ${isScrolled ? 'is-scrolled' : ''} ${menuOpen ? 'is-menu-open' : ''}`}
        onBlur={(e) => {
          if (menuOpen && e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) setMenu(false);
        }}
      >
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

          {/* Our Products, About Us, Contact Us */}
          <nav className="header-nav" aria-label="Main navigation">
            <button
              ref={menuTrigger}
              type="button"
              className={`header-nav-link ${menuOpen || onProductsPage ? 'is-active' : ''}`}
              aria-expanded={menuOpen}
              aria-controls="products-menu"
              onPointerEnter={hoverMenu(true)}
              onPointerLeave={hoverMenu(false)}
              onPointerDown={(e) => {
                lastPointer.current = e.pointerType;
              }}
              onClick={(e) => {
                // A mouse click opens every piece. Touch and keyboard open and close the menu.
                if (e.detail > 0 && lastPointer.current === 'mouse') go(() => onSelectCategory('ALL'));
                else setMenu(!menuOpen);
              }}
            >
              <span>Our Products</span>
              <ChevronRightIcon size={13} />
            </button>
            <MegaMenu
              open={menuOpen}
              onSelectCategory={(key) => go(() => onSelectCategory(key))}
              onOpenCustom={() => go(onOpenCustom)}
              onPointerEnter={hoverMenu(true)}
              onPointerLeave={hoverMenu(false)}
            />
            <button
              type="button"
              className={`header-nav-link ${onAboutPage ? 'is-active' : ''}`}
              onClick={() => go(onOpenAbout)}
            >
              <span>About Us</span>
            </button>
            <button type="button" className="header-nav-link" onClick={() => go(onOpenContact)}>
              <span>Contact Us</span>
            </button>
          </nav>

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
                  onClick={() => setSearchFocused(true)}
                  onChange={(e) => {
                    setQuery(e.target.value);
                    setSearchFocused(true);
                    setMenu(false);
                  }}
                  aria-label="Search furniture, collections, or spaces"
                />
                {!query && !searchFocused && (
                  <span
                    className={`search-typewriter ${isFadingPrompt ? 'is-fading' : ''}`}
                    aria-hidden="true"
                  >
                    <span>{prompt.slice(0, charCount)}</span>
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
                onClick={() => onNotify('Voice search is not available yet. Try typing "lounger" or "round table".')}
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
                    No pieces found for "{query}". Try "sofa", "lounger", "rope" or "round table".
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

      {/* Slide-over menu on phones and tablets */}
      <nav
        className={`primary-nav-wrap ${mobileMenuOpen ? 'is-open' : ''}`}
        aria-label="Menu"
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
          <div className="nav-item-slot is-products">
            <button
              type="button"
              className="primary-nav-link"
              aria-expanded={drawerProducts}
              aria-controls="drawer-products"
              onClick={() => setDrawerProducts((v) => !v)}
            >
              Our Products
            </button>
            <span className={`mobile-nav-chevron ${drawerProducts ? 'is-open' : ''}`}>
              <ChevronRightIcon size={15} />
            </span>
          </div>
          {drawerProducts && (
            <div id="drawer-products" className="drawer-products">
              {[...CATEGORY_KEYS, 'ALL'].map((key) => (
                <button key={key} type="button" onClick={() => go(() => onSelectCategory(key))}>
                  <Img
                    name={CATEGORY_META[key].menuTile || CATEGORY_META[key].tile || CATEGORY_META[key].cover}
                    sizes="44px"
                    max={480}
                    style={{ objectPosition: CATEGORY_META[key].tileFocus }}
                  />
                  <span>{CATEGORY_META[key].label}</span>
                </button>
              ))}
              <button type="button" className="is-custom" onClick={() => go(onOpenCustom)}>
                Custom Furniture
              </button>
            </div>
          )}
          {[
            ['About Us', onOpenAbout],
            ['Contact Us', onOpenContact],
          ].map(([label, action]) => (
            <div key={label} className="nav-item-slot">
              <button type="button" className="primary-nav-link" onClick={() => go(action)}>
                {label}
              </button>
              <span className="mobile-nav-chevron">
                <ChevronRightIcon size={15} />
              </span>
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
