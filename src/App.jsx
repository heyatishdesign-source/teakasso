import React, { useState, useEffect, useRef } from 'react';
import { useScrollMotion, smoothScrollTo } from './hooks/useScrollMotion';
import Preloader from './components/Preloader';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import PromoBannersSection from './components/PromoBannersSection';
import AboutSection from './components/AboutSection';
import BestsellersSection from './components/BestsellersSection';
import StickyScrollStory from './components/StickyScrollStory';
import CollectionsSection from './components/CollectionsSection';
import ProductDetailPage from './components/ProductDetailPage';
import CategoryPage from './components/CategoryPage';
import AboutPage from './components/AboutPage';
import Footer from './components/Footer';
import {
  CartDrawer,
  WishlistDrawer,
  SimpleActionModal,
} from './components/Overlays';
import LoginModal from './components/LoginModal';
import ChairLoader from './components/ChairLoader';
import { useLoader } from './hooks/useLoader';
import CheckoutPage, { RequestSentModal } from './components/CheckoutPage';
import { ALL_PRODUCTS, CATEGORY_META } from './data/catalog';

/** Cart and wishlist survive a refresh. Only ids and quantities are kept, so prices stay current. */
const readSaved = (key) => {
  try {
    return JSON.parse(window.localStorage.getItem(key)) || [];
  } catch {
    return [];
  }
};
const save = (key, value) => {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* private browsing: the cart simply lasts for this visit */
  }
};

const checkoutModeFromHash = (hash) => {
  if (hash === '#/checkout/business') return 'business';
  return hash.startsWith('#/checkout') ? 'buy' : null;
};

const findCategoryKeyFromHash = (hash) => {
  if (!hash || !hash.startsWith('#/category/')) return null;
  const slug = hash.replace('#/category/', '').toLowerCase();
  const match = Object.entries(CATEGORY_META).find(([, meta]) => meta.slug === slug);
  return match ? match[0] : 'ALL';
};

export default function App() {
  const [wishlistIds, setWishlistIds] = useState(() => readSaved('teakasso-wishlist'));
  const [cartItems, setCartItems] = useState(() =>
    readSaved('teakasso-cart').flatMap(({ id, qty }) => {
      const product = ALL_PRODUCTS.find((p) => p.id === id);
      return product && qty > 0 ? [{ ...product, qty }] : [];
    })
  );
  const [checkoutMode, setCheckoutMode] = useState(() => checkoutModeFromHash(window.location.hash));
  const [sentRequest, setSentRequest] = useState(null);
  const { loader, run: runWithLoader } = useLoader();

  useEffect(() => {
    save('teakasso-cart', cartItems.map(({ id, qty }) => ({ id, qty })));
  }, [cartItems]);
  useEffect(() => save('teakasso-wishlist', wishlistIds), [wishlistIds]);

  const [promoCode, setPromoCode] = useState('');
  const [activeCategory, setActiveCategory] = useState(null);

  const [selectedProduct, setSelectedProduct] = useState(() => {
    if (typeof window !== 'undefined' && window.location.hash.startsWith('#/product/')) {
      const pid = window.location.hash.replace('#/product/', '');
      return ALL_PRODUCTS.find((p) => p.id === pid) || null;
    }
    return null;
  });
  const [selectedCategoryPage, setSelectedCategoryPage] = useState(() => {
    if (typeof window !== 'undefined') {
      return findCategoryKeyFromHash(window.location.hash);
    }
    return null;
  });
  const [aboutOpen, setAboutOpen] = useState(() => window.location.hash === '#/about');
  const [cartOpen, setCartOpen] = useState(false);
  const [wishlistOpen, setWishlistOpen] = useState(false);
  const [actionModal, setActionModal] = useState(null);
  const [loginModal, setLoginModal] = useState(null); // { intent: 'signup' | 'account' | 'checkout' }
  const [currentUser, setCurrentUser] = useState(null);
  const [toast, setToast] = useState('');
  const [cartAnimKey, setCartAnimKey] = useState(0);
  const [wishAnimKey, setWishAnimKey] = useState(0);

  const isScrollLocked = Boolean(
    cartOpen || wishlistOpen || actionModal || loginModal || sentRequest || loader
  );

  const { isScrolled } = useScrollMotion(
    checkoutMode ? 'checkout' : aboutOpen ? 'about-page' : selectedProduct ? selectedProduct.id : selectedCategoryPage ? `cat-${selectedCategoryPage}` : 'home',
    isScrollLocked
  );

  // Every new page opens at the top, or at the section that was asked for
  const landAt = useRef(null);
  const pageKey = checkoutMode ? 'checkout' : aboutOpen ? 'about-page' : selectedProduct?.id || selectedCategoryPage || 'home';
  const lastPage = useRef(pageKey);
  useEffect(() => {
    if (lastPage.current === pageKey) return undefined;
    lastPage.current = pageKey;
    const id = requestAnimationFrame(() => {
      const section = landAt.current && document.getElementById(landAt.current);
      landAt.current = null;
      if (section) {
        smoothScrollTo(section, { offset: -96, immediate: true });
      } else {
        window.scrollTo(0, 0);
        smoothScrollTo(0, { immediate: true });
      }
    });
    return () => cancelAnimationFrame(id);
  }, [pageKey]);

  useEffect(() => {
    const syncFromHash = () => {
      const hash = window.location.hash;
      const mode = checkoutModeFromHash(hash);
      setCheckoutMode(mode);
      setAboutOpen(hash === '#/about');
      if (mode) return;
      if (hash.startsWith('#/product/')) {
        const pid = hash.replace('#/product/', '');
        const found = ALL_PRODUCTS.find((p) => p.id === pid) || null;
        setSelectedProduct(found);
        smoothScrollTo(0, { immediate: true });
      } else if (hash.startsWith('#/category/')) {
        setSelectedProduct(null);
        setSelectedCategoryPage(findCategoryKeyFromHash(hash));
        smoothScrollTo(0, { immediate: true });
      } else {
        setSelectedProduct(null);
        setSelectedCategoryPage(null);
      }
    };
    window.addEventListener('hashchange', syncFromHash);
    return () => window.removeEventListener('hashchange', syncFromHash);
  }, []);

  useEffect(() => {
    if (!toast) return undefined;
    const id = setTimeout(() => setToast(''), 3200);
    return () => clearTimeout(id);
  }, [toast]);

  const notify = (msg) => setToast(msg);

  const toggleWishlist = (product) => {
    setWishAnimKey((k) => k + 1);
    setWishlistIds((prev) => {
      const exists = prev.includes(product.id);
      notify(exists ? `Removed ${product.name} from wishlist` : `Saved ${product.name} to wishlist`);
      return exists ? prev.filter((id) => id !== product.id) : [...prev, product.id];
    });
  };

  const addToCart = (product, qtyToAdd = 1, variantLabel = '') => {
    setCartAnimKey((k) => k + 1);
    setCartItems((prev) => {
      const found = prev.find((i) => i.id === product.id);
      if (found) {
        return prev.map((i) =>
          i.id === product.id
            ? { ...i, qty: i.qty + qtyToAdd, finish: variantLabel || i.finish }
            : i
        );
      }
      return [...prev, { ...product, qty: qtyToAdd, finish: variantLabel || product.finish }];
    });
    notify(`Added ${qtyToAdd > 1 ? `${qtyToAdd} × ` : ''}${product.name} to cart`);
  };

  const openCheckout = (mode) => {
    setCartOpen(false);
    setToast('');
    setAboutOpen(false);
    setCheckoutMode(mode);
    window.location.hash = mode === 'business' ? '#/checkout/business' : '#/checkout';
    smoothScrollTo(0, { immediate: true });
  };

  /** Buy now and Enquire now: the cart holds exactly the quantity shown, never an extra one */
  const checkoutProduct = (product, qty, mode) => {
    setCartItems((prev) =>
      prev.some((i) => i.id === product.id)
        ? prev.map((i) => (i.id === product.id ? { ...i, qty } : i))
        : [...prev, { ...product, qty }]
    );
    goToCheckout(mode);
  };

  const openProductPage = (product) => {
    setCheckoutMode(null);
    setAboutOpen(false);
    setSelectedProduct(product);
    if (typeof window !== 'undefined') {
      window.location.hash = `#/product/${product.id}`;
      smoothScrollTo(0);
    }
  };

  const openCategoryPage = (categoryKey = 'ALL') => {
    const key = CATEGORY_META[categoryKey] ? categoryKey : 'ALL';
    const slug = CATEGORY_META[key].slug;
    setCheckoutMode(null);
    setAboutOpen(false);
    setSelectedProduct(null);
    setSelectedCategoryPage(key);
    setActiveCategory(key === 'ALL' ? null : key);
    if (typeof window !== 'undefined') {
      window.location.hash = `#/category/${slug}`;
      smoothScrollTo(0);
    }
  };

  const navigateHome = (targetSectionId = null) => {
    setCheckoutMode(null);
    setAboutOpen(false);
    setSelectedProduct(null);
    setSelectedCategoryPage(null);
    if (
      typeof window !== 'undefined' &&
      (window.location.hash.startsWith('#/product/') || window.location.hash.startsWith('#/category/') ||
        window.location.hash.startsWith('#/checkout') || window.location.hash === '#/about')
    ) {
      window.history.pushState(null, '', window.location.pathname + window.location.search);
    }
    if (targetSectionId) {
      setTimeout(() => {
        const el = document.getElementById(targetSectionId);
        if (el) smoothScrollTo(el, { offset: -96 });
      }, 70);
    } else if (typeof window !== 'undefined') {
      smoothScrollTo(0);
    }
  };

  /* The same moves with the chair loader in front, for buttons the visitor taps */
  const goToCheckout = (mode) => {
    setCartOpen(false);
    setToast('');
    runWithLoader('Opening checkout', () => openCheckout(mode));
  };
  const goToProduct = (product) =>
    runWithLoader(`Opening ${product.name}`, () => openProductPage(product));
  const goToCategory = (key = 'ALL') => {
    const target = CATEGORY_META[key] ? key : 'ALL';
    if (!checkoutMode && !aboutOpen && !selectedProduct && selectedCategoryPage === target) {
      smoothScrollTo(0);
      return;
    }
    runWithLoader(`Opening ${CATEGORY_META[target].title}`, () => openCategoryPage(target));
  };
  const goHome = (sectionId = null) => {
    const alreadyHome = !checkoutMode && !aboutOpen && !selectedProduct && !selectedCategoryPage;
    if (alreadyHome) navigateHome(sectionId);
    else
      runWithLoader('Opening the home page', () => {
        landAt.current = sectionId;
        navigateHome();
      });
  };
  const goToAbout = () => {
    if (aboutOpen && !checkoutMode) {
      smoothScrollTo(0);
      return;
    }
    runWithLoader('Opening About Us', () => {
      setCheckoutMode(null);
      setSelectedProduct(null);
      setSelectedCategoryPage(null);
      setAboutOpen(true);
      window.location.hash = '#/about';
    });
  };
  const openContact = () => setActionModal({ type: 'contact' });
  const openCustom = () =>
    runWithLoader('Opening custom furniture', () => setActionModal({ type: 'custom' }));
  const openLogin = (intent) => {
    setToast('');
    runWithLoader(intent === 'signup' ? 'Opening sign up' : 'Opening your account', () =>
      setLoginModal({ intent })
    );
  };

  const updateCartQty = (id, delta) => {
    setCartItems((prev) =>
      prev
        .map((item) => (item.id === id ? { ...item, qty: item.qty + delta } : item))
        .filter((item) => item.qty > 0)
    );
  };

  const removeFromCart = (id) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id));
  };

  const applyPromoCode = (code) => {
    const upper = code.trim().toUpperCase();
    if (upper === 'REPUBLIC10' || upper === 'TEAK15' || upper === 'OUTDOOR10' || upper === 'TEAK10') {
      setPromoCode(upper === 'REPUBLIC10' ? 'Republic10' : upper);
      notify(`Promo code ${code} applied!`);
    } else {
      notify('Try TEAK10, Republic10, or TEAK15 for seasonal savings.');
    }
  };

  const handleLoginSuccess = (userObj) => {
    setCurrentUser(userObj);
    setLoginModal(null);
    if (!promoCode) {
      setPromoCode('TEAK10');
    }
    if (userObj.isGuest) {
      notify('Continuing as guest — 10% OFF code TEAK10 unlocked!');
    } else {
      notify(`Welcome to Teakasso! Signed in with ${userObj.countryCode} ${userObj.mobile}.`);
    }
  };

  const copyHeroCode = (code) => {
    setPromoCode(code);
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(code).catch(() => {});
    }
    notify(`Promo code ${code} copied & ready at checkout!`);
  };

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) smoothScrollTo(el, { offset: -96 });
  };

  const wishlistProducts = ALL_PRODUCTS.filter((p) => wishlistIds.includes(p.id));
  const cartCount = cartItems.reduce((sum, item) => sum + item.qty, 0);

  return (
    <div className="teakasso-app">
      <Preloader />
      <Header
        wishlistCount={wishlistIds.length}
        cartCount={cartCount}
        cartAnimKey={cartAnimKey}
        wishAnimKey={wishAnimKey}
        isScrolled={isScrolled}
        isLoggedIn={Boolean(currentUser)}
        onProductsPage={!checkoutMode && !aboutOpen && Boolean(selectedProduct || selectedCategoryPage)}
        onOpenWishlist={() => {
          setToast('');
          setWishlistOpen(true);
        }}
        onOpenCart={() => {
          setToast('');
          setCartOpen(true);
        }}
        onOpenAccount={() => openLogin('account')}
        onOpenTrackOrder={() => setActionModal({ type: 'track' })}
        onOpenLocation={() => setActionModal({ type: 'location' })}
        onSelectCategory={goToCategory}
        onOpenCustom={openCustom}
        onOpenContact={openContact}
        onOpenAbout={goToAbout}
        onAboutPage={aboutOpen && !checkoutMode}
        onSelectProduct={goToProduct}
        onGoHome={goHome}
        onNotify={notify}
      />

      {checkoutMode ? (
        <main>
          <CheckoutPage
            mode={checkoutMode}
            items={cartItems}
            promoCode={promoCode}
            onChangeMode={(mode) => {
              setCheckoutMode(mode);
              window.history.replaceState(null, '', mode === 'business' ? '#/checkout/business' : '#/checkout');
            }}
            runWithLoader={runWithLoader}
            onUpdateQty={updateCartQty}
            onRemove={removeFromCart}
            onDone={(result) => {
              setCartItems([]);
              setPromoCode('');
              setSentRequest(result);
            }}
            onContinueShopping={() => goToCategory('ALL')}
          />
        </main>
      ) : aboutOpen ? (
        <main>
          <AboutPage
            onExplore={() => goToCategory('ALL')}
            onOpenCustom={openCustom}
            onOpenContact={openContact}
          />
        </main>
      ) : selectedProduct ? (
        <main>
          <ProductDetailPage
            key={selectedProduct.id}
            product={selectedProduct}
            onCheckout={checkoutProduct}
            isWished={wishlistIds.includes(selectedProduct.id)}
            onToggleWishlist={toggleWishlist}
            onAddToCart={addToCart}
            onSelectProduct={goToProduct}
            onNavigateHome={goHome}
            onSelectCategory={goToCategory}
            onViewAllProducts={() => goToCategory('ALL')}
          />
        </main>
      ) : selectedCategoryPage ? (
        <main>
          <CategoryPage
            categoryKey={selectedCategoryPage}
            wishlistIds={wishlistIds}
            onToggleWishlist={toggleWishlist}
            onAddToCart={addToCart}
            onSelectProduct={goToProduct}
            onNavigateHome={goHome}
            onOpenCustom={openCustom}
            onSelectCategory={goToCategory}
          />
        </main>
      ) : (
        <main>
          <HeroSection
            onCopyCode={copyHeroCode}
            onScrollTo={scrollToSection}
            onSelectCategory={goToCategory}
          />

          <PromoBannersSection
            onOpenSignup={() => openLogin('signup')}
            onSelectCategory={goToCategory}
            onOpenCustom={openCustom}
          />

          <AboutSection onOpenStory={goToAbout} />

          <BestsellersSection
            wishlistIds={wishlistIds}
            onToggleWishlist={toggleWishlist}
            onSelectProduct={goToProduct}
            onAddToCart={addToCart}
            onSelectCategory={goToCategory}
            onViewAllBestsellers={() => goToCategory('ALL')}
          />

          <StickyScrollStory onOpenCustom={openCustom} />

          <CollectionsSection
            activeCategory={activeCategory}
            onOpenCollection={(col) => goToCategory(col.category)}
            onOpenCustom={openCustom}
          />
        </main>
      )}

      <Footer
        onOpenAbout={goToAbout}
        onGoHome={goHome}
        onSelectCategory={goToCategory}
        onOpenInfoModal={(title, body) => setActionModal({ type: 'info', title, body })}
        onOpenCustom={openCustom}
        onNotify={notify}
      />

      {/* Interactive Modals & Drawers */}
      <CartDrawer
        open={cartOpen}
        items={cartItems}
        promoApplied={promoCode}
        onClose={() => setCartOpen(false)}
        onUpdateQty={updateCartQty}
        onRemove={removeFromCart}
        onApplyPromo={applyPromoCode}
        onCheckout={goToCheckout}
      />

      <WishlistDrawer
        open={wishlistOpen}
        items={wishlistProducts}
        onClose={() => setWishlistOpen(false)}
        onToggleWishlist={toggleWishlist}
        onMoveToCart={(item) => {
          addToCart(item);
          setWishlistOpen(false);
          setCartOpen(true);
        }}
      />

      <SimpleActionModal
        modal={actionModal}
        onClose={() => setActionModal(null)}
        onSubmitAction={notify}
        onRequestSent={setSentRequest}
        runWithLoader={runWithLoader}
      />

      <LoginModal
        open={Boolean(loginModal)}
        intent={loginModal?.intent || 'signup'}
        currentUser={currentUser}
        onClose={() => setLoginModal(null)}
        onSuccess={handleLoginSuccess}
        runWithLoader={runWithLoader}
        onLogout={() => {
          setCurrentUser(null);
          notify('Signed out of Teakasso account.');
        }}
        onCopyCode={copyHeroCode}
        onOpenLegal={(title, body) => setActionModal({ type: 'info', title, body })}
      />

      <RequestSentModal
        result={sentRequest}
        onClose={() => {
          const wasCheckout = sentRequest?.mode !== 'custom';
          setSentRequest(null);
          if (wasCheckout) goHome();
        }}
      />

      <ChairLoader loader={loader} />

      {toast && (
        <div className="toast-banner" role="status">
          {toast}
        </div>
      )}
    </div>
  );
}
