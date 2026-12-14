import React, { useState, useEffect } from 'react';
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
import Footer from './components/Footer';
import {
  CartDrawer,
  WishlistDrawer,
  CollectionModal,
  SimpleActionModal,
} from './components/Overlays';
import LoginModal from './components/LoginModal';
import { ALL_PRODUCTS, CATEGORY_META } from './data/catalog';

const findCategoryKeyFromHash = (hash) => {
  if (!hash || !hash.startsWith('#/category/')) return null;
  const slug = hash.replace('#/category/', '').toLowerCase();
  const match = Object.entries(CATEGORY_META).find(([, meta]) => meta.slug === slug);
  return match ? match[0] : 'ALL';
};

export default function App() {
  const [wishlistIds, setWishlistIds] = useState([]);
  const [cartItems, setCartItems] = useState([]);
  const [promoCode, setPromoCode] = useState('');
  const [activeNav, setActiveNav] = useState('');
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
  const [selectedCollection, setSelectedCollection] = useState(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [wishlistOpen, setWishlistOpen] = useState(false);
  const [actionModal, setActionModal] = useState(null);
  const [loginModal, setLoginModal] = useState(null); // { intent: 'signup' | 'account' | 'checkout' }
  const [currentUser, setCurrentUser] = useState(null);
  const [toast, setToast] = useState('');
  const [cartAnimKey, setCartAnimKey] = useState(0);
  const [wishAnimKey, setWishAnimKey] = useState(0);

  const isScrollLocked = Boolean(
    cartOpen || wishlistOpen || selectedCollection || actionModal || loginModal
  );

  const { isScrolled } = useScrollMotion(
    selectedProduct ? selectedProduct.id : selectedCategoryPage ? `cat-${selectedCategoryPage}` : 'home',
    isScrollLocked
  );

  useEffect(() => {
    const syncFromHash = () => {
      const hash = window.location.hash;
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

  const openProductPage = (product) => {
    setSelectedProduct(product);
    if (typeof window !== 'undefined') {
      window.location.hash = `#/product/${product.id}`;
      smoothScrollTo(0);
    }
  };

  const openCategoryPage = (categoryKey = 'ALL') => {
    const key = CATEGORY_META[categoryKey] ? categoryKey : 'ALL';
    const slug = CATEGORY_META[key].slug;
    setSelectedProduct(null);
    setSelectedCategoryPage(key);
    setActiveCategory(key === 'ALL' || key === 'SALE' ? null : key);
    if (typeof window !== 'undefined') {
      window.location.hash = `#/category/${slug}`;
      smoothScrollTo(0);
    }
  };

  const navigateHome = (targetSectionId = null) => {
    setSelectedProduct(null);
    setSelectedCategoryPage(null);
    if (
      typeof window !== 'undefined' &&
      (window.location.hash.startsWith('#/product/') || window.location.hash.startsWith('#/category/'))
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

  const completeCheckout = (user) => {
    setCartOpen(false);
    setCartItems([]);
    const who = user && !user.isGuest ? `for +91 ${user.mobile}` : 'as Guest';
    notify(`Thank you! Your Teakasso order request has been placed (${who}).`);
  };

  const handleLoginSuccess = (userObj) => {
    const wasCheckout = loginModal?.intent === 'checkout';
    setCurrentUser(userObj);
    setLoginModal(null);
    if (!promoCode) {
      setPromoCode('TEAK10');
    }
    if (wasCheckout && cartItems.length > 0) {
      completeCheckout(userObj);
    } else if (userObj.isGuest) {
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
        activeNav={activeNav}
        onNavClick={(item) => setActiveNav(item.label)}
        onOpenWishlist={() => setWishlistOpen(true)}
        onOpenCart={() => setCartOpen(true)}
        onOpenAccount={() => setLoginModal({ intent: 'account' })}
        onOpenTrackOrder={() => setActionModal({ type: 'track' })}
        onOpenLocation={() => setActionModal({ type: 'location' })}
        onSelectCategory={openCategoryPage}
        onOpenCategoryPage={openCategoryPage}
        onSelectProduct={openProductPage}
        onGoHome={navigateHome}
        onNotify={notify}
      />

      {selectedProduct ? (
        <main>
          <ProductDetailPage
            product={selectedProduct}
            isWished={wishlistIds.includes(selectedProduct.id)}
            onToggleWishlist={toggleWishlist}
            onAddToCart={addToCart}
            onSelectProduct={openProductPage}
            onNavigateHome={navigateHome}
            onSelectCategory={openCategoryPage}
            onViewAllProducts={() => openCategoryPage('ALL')}
          />
        </main>
      ) : selectedCategoryPage ? (
        <main>
          <CategoryPage
            categoryKey={selectedCategoryPage}
            wishlistIds={wishlistIds}
            onToggleWishlist={toggleWishlist}
            onAddToCart={addToCart}
            onSelectProduct={openProductPage}
            onNavigateHome={navigateHome}
            onOpenCustom={() => setActionModal({ type: 'custom' })}
            onSelectCategory={openCategoryPage}
          />
        </main>
      ) : (
        <main>
          <HeroSection onCopyCode={copyHeroCode} onScrollTo={scrollToSection} />

          <PromoBannersSection
            onOpenSignup={() => setLoginModal({ intent: 'signup' })}
            onSelectCategory={openCategoryPage}
            onOpenCustom={() => setActionModal({ type: 'custom' })}
          />

          <AboutSection
            onOpenStory={() =>
              setActionModal({
                type: 'info',
                title: 'Our Story — Furniture Crafted in Teak',
                body: 'Born from a reverence for seasoned Grade-A teak and clean architectural silhouettes, Teakasso crafts heirloom indoor and outdoor furniture built to weather decades of warm family living.',
              })
            }
          />

          <BestsellersSection
            wishlistIds={wishlistIds}
            onToggleWishlist={toggleWishlist}
            onSelectProduct={openProductPage}
            onAddToCart={addToCart}
            onSelectCategory={openCategoryPage}
            onViewAllBestsellers={() => openCategoryPage('ALL')}
          />

          <StickyScrollStory onOpenCustom={() => setActionModal({ type: 'custom' })} />

          <CollectionsSection
            activeCategory={activeCategory}
            onOpenCollection={(col) => openCategoryPage(col.category)}
            onOpenCustom={() => setActionModal({ type: 'custom' })}
          />
        </main>
      )}

      <Footer
        onSelectCategory={openCategoryPage}
        onOpenTrackOrder={() => setActionModal({ type: 'track' })}
        onOpenInfoModal={(title, body) => setActionModal({ type: 'info', title, body })}
        onOpenCustom={() => setActionModal({ type: 'custom' })}
        onNotify={notify}
      />

      {/* Interactive Modals & Drawers */}
      <CollectionModal
        collection={selectedCollection}
        onClose={() => setSelectedCollection(null)}
        onSelectProduct={openProductPage}
        onAddToCart={addToCart}
      />

      <CartDrawer
        open={cartOpen}
        items={cartItems}
        promoApplied={promoCode}
        onClose={() => setCartOpen(false)}
        onUpdateQty={updateCartQty}
        onRemove={removeFromCart}
        onApplyPromo={applyPromoCode}
        onCheckout={() => {
          if (!currentUser) {
            setCartOpen(false);
            setLoginModal({ intent: 'checkout' });
          } else {
            completeCheckout(currentUser);
          }
        }}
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
      />

      <LoginModal
        open={Boolean(loginModal)}
        intent={loginModal?.intent || 'signup'}
        currentUser={currentUser}
        onClose={() => setLoginModal(null)}
        onSuccess={handleLoginSuccess}
        onLogout={() => {
          setCurrentUser(null);
          notify('Signed out of Teakasso account.');
        }}
        onCopyCode={copyHeroCode}
        onOpenLegal={(title, body) => setActionModal({ type: 'info', title, body })}
      />

      {toast && (
        <div className="toast-banner" role="status">
          {toast}
        </div>
      )}
    </div>
  );
}
