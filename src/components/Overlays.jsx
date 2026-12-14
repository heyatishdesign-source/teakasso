import React, { useState } from 'react';
import { CloseIcon, HeartIcon, MapPinIcon, ShieldCheckIcon, LeafIcon } from './Icons';
import { ALL_PRODUCTS } from '../data/catalog';

function formatINR(amount) {
  return '₹ ' + amount.toLocaleString('en-IN');
}

export function ProductQuickViewModal({ product, isWished, onClose, onToggleWishlist, onAddToCart }) {
  if (!product) return null;
  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-card modal-product" onClick={(e) => e.stopPropagation()} data-lenis-prevent>
        <button type="button" className="modal-close-btn" onClick={onClose} aria-label="Close">
          <CloseIcon size={18} />
        </button>

        <div className="modal-product-grid">
          <div className="modal-product-media">
            <img src={product.image} alt={product.name} />
          </div>

          <div className="modal-product-body">
            <span className="modal-tag">{product.category}</span>
            <h2 className="modal-product-title">{product.name}</h2>
            <p className="modal-product-sub">{product.subtitle}</p>
            <div className="modal-product-price">{product.priceFormatted}</div>
            <p className="modal-product-desc">{product.description}</p>

            <div className="modal-specs">
              <div>
                <span>Dimensions</span>
                <strong>{product.dimensions}</strong>
              </div>
              <div>
                <span>Finish</span>
                <strong>{product.finish}</strong>
              </div>
            </div>

            <div className="modal-product-actions">
              <button
                type="button"
                className="btn-olive-solid"
                onClick={() => {
                  onAddToCart(product);
                  onClose();
                }}
              >
                Add to Cart
              </button>
              <button
                type="button"
                className={`btn-olive-outline ${isWished ? 'is-active' : ''}`}
                onClick={() => onToggleWishlist(product)}
              >
                <HeartIcon size={16} filled={isWished} color={isWished ? '#c85f12' : '#2c3308'} />
                <span>{isWished ? 'Saved' : 'Save'}</span>
              </button>
            </div>

            <div className="modal-trust-row">
              <span>
                <LeafIcon size={14} /> Free Delivery Across India*
              </span>
              <span>
                <ShieldCheckIcon size={14} /> 5-Year Warranty
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function CartDrawer({
  open,
  items,
  promoApplied,
  onClose,
  onUpdateQty,
  onRemove,
  onApplyPromo,
  onCheckout,
}) {
  const [codeInput, setCodeInput] = useState('');
  if (!open) return null;

  const subtotal = items.reduce((sum, item) => sum + item.price * item.qty, 0);
  const discountRate = promoApplied === 'TEAK15' ? 0.15 : promoApplied ? 0.1 : 0;
  const discount = Math.round(subtotal * discountRate);
  const total = subtotal - discount;

  return (
    <div className="modal-backdrop drawer-backdrop" onClick={onClose}>
      <aside className="drawer-panel" onClick={(e) => e.stopPropagation()} aria-label="Shopping Cart">
        <div className="drawer-header">
          <h3>Your Cart ({items.reduce((s, i) => s + i.qty, 0)})</h3>
          <button type="button" className="modal-close-btn static" onClick={onClose} aria-label="Close Cart">
            <CloseIcon size={18} />
          </button>
        </div>

        <div className="drawer-body" data-lenis-prevent>
          {items.length === 0 ? (
            <div className="drawer-empty">
              <p>Your Teakasso cart is currently empty.</p>
              <span>Explore Bestsellers or Collections to add solid teak pieces.</span>
            </div>
          ) : (
            <div className="drawer-items">
              {items.map((item) => (
                <div key={item.id} className="drawer-item-row">
                  <img src={item.image} alt={item.name} className="drawer-item-thumb" />
                  <div className="drawer-item-info">
                    <div className="drawer-item-name">{item.name}</div>
                    <div className="drawer-item-sub">{item.priceFormatted}</div>
                    <div className="qty-controls">
                      <button type="button" onClick={() => onUpdateQty(item.id, -1)} aria-label="Decrease quantity">
                        −
                      </button>
                      <span>{item.qty}</span>
                      <button type="button" onClick={() => onUpdateQty(item.id, 1)} aria-label="Increase quantity">
                        +
                      </button>
                      <button type="button" className="remove-link" onClick={() => onRemove(item.id)}>
                        Remove
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {items.length > 0 && (
          <div className="drawer-footer">
            <form
              className="promo-form"
              onSubmit={(e) => {
                e.preventDefault();
                if (codeInput.trim()) onApplyPromo(codeInput.trim());
              }}
            >
              <input
                type="text"
                placeholder="Promo code (e.g. Republic10)"
                value={codeInput}
                onChange={(e) => setCodeInput(e.target.value)}
              />
              <button type="submit">Apply</button>
            </form>

            <div className="drawer-summary">
              <div>
                <span>Subtotal</span>
                <span>{formatINR(subtotal)}</span>
              </div>
              {discount > 0 && (
                <div className="discount-row">
                  <span>Code ({promoApplied})</span>
                  <span>− {formatINR(discount)}</span>
                </div>
              )}
              <div className="total-row">
                <strong>Total</strong>
                <strong>{formatINR(total)}</strong>
              </div>
            </div>

            <button type="button" className="btn-olive-solid full-width" onClick={onCheckout}>
              Proceed to Checkout
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}

export function WishlistDrawer({ open, items, onClose, onToggleWishlist, onMoveToCart }) {
  if (!open) return null;
  return (
    <div className="modal-backdrop drawer-backdrop" onClick={onClose}>
      <aside className="drawer-panel" onClick={(e) => e.stopPropagation()} aria-label="Wishlist">
        <div className="drawer-header">
          <h3>Saved Wishlist ({items.length})</h3>
          <button type="button" className="modal-close-btn static" onClick={onClose} aria-label="Close Wishlist">
            <CloseIcon size={18} />
          </button>
        </div>

        <div className="drawer-body" data-lenis-prevent>
          {items.length === 0 ? (
            <div className="drawer-empty">
              <p>No saved pieces yet.</p>
              <span>Tap the heart icon on any bestseller to save it here.</span>
            </div>
          ) : (
            <div className="drawer-items">
              {items.map((item) => (
                <div key={item.id} className="drawer-item-row">
                  <img src={item.image} alt={item.name} className="drawer-item-thumb" />
                  <div className="drawer-item-info">
                    <div className="drawer-item-name">{item.name}</div>
                    <div className="drawer-item-sub">{item.priceFormatted}</div>
                    <div className="qty-controls">
                      <button
                        type="button"
                        className="move-cart-btn"
                        onClick={() => onMoveToCart(item)}
                      >
                        Add to Cart
                      </button>
                      <button type="button" className="remove-link" onClick={() => onToggleWishlist(item)}>
                        Remove
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </aside>
    </div>
  );
}

export function CollectionModal({ collection, onClose, onSelectProduct, onAddToCart }) {
  if (!collection) return null;
  const matched = ALL_PRODUCTS.filter(
    (p) => p.category === collection.category || (collection.category === 'LIVING' && p.category === 'SOFA')
  );
  const displayItems = matched.length > 0 ? matched : ALL_PRODUCTS.slice(0, 4);

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-card modal-wide" onClick={(e) => e.stopPropagation()} data-lenis-prevent>
        <button type="button" className="modal-close-btn" onClick={onClose} aria-label="Close">
          <CloseIcon size={18} />
        </button>

        <div className="modal-col-header">
          <span className="modal-tag">TEAKASSO COLLECTION</span>
          <h2>
            {collection.titleTop} {collection.titleBottom}
          </h2>
          <p>Handcrafted solid Grade-A teak furniture curated for timeless warmth.</p>
        </div>

        <div className="modal-col-grid">
          {displayItems.map((item) => (
            <div key={item.id} className="modal-col-item">
              <button type="button" className="modal-col-img-btn" onClick={() => { onClose(); onSelectProduct(item); }}>
                <img src={item.image} alt={item.name} />
              </button>
              <div className="modal-col-meta">
                <h4>{item.name}</h4>
                <p>{item.subtitle}</p>
                <div className="modal-col-bottom">
                  <strong>{item.priceFormatted}</strong>
                  <button type="button" className="btn-olive-sm" onClick={() => onAddToCart(item)}>
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function SimpleActionModal({ modal, onClose, onSubmitAction }) {
  const [pincode, setPincode] = useState('560001');
  const [pinStatus, setPinStatus] = useState('');
  const [email, setEmail] = useState('');
  const [orderId, setOrderId] = useState('TK-2026-8412');
  const [orderResult, setOrderResult] = useState('');
  const [customNote, setCustomNote] = useState('');

  if (!modal) return null;

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-card modal-compact" onClick={(e) => e.stopPropagation()} data-lenis-prevent>
        <button type="button" className="modal-close-btn" onClick={onClose} aria-label="Close">
          <CloseIcon size={18} />
        </button>

        {modal.type === 'location' && (
          <div className="modal-form-wrap">
            <div className="modal-icon-head">
              <MapPinIcon size={22} color="#343f14" />
              <h3>Check Delivery Availability</h3>
            </div>
            <p>Enter your 6-digit pincode to confirm complimentary pan-India white-glove delivery.</p>
            <form
              className="modal-inline-form"
              onSubmit={(e) => {
                e.preventDefault();
                if (/^\d{6}$/.test(pincode.trim())) {
                  setPinStatus(`Free delivery & complimentary installation available for ${pincode} in 5–7 business days.`);
                } else {
                  setPinStatus('Please enter a valid 6-digit Indian pincode.');
                }
              }}
            >
              <input
                type="text"
                maxLength={6}
                value={pincode}
                onChange={(e) => setPincode(e.target.value)}
                placeholder="Enter 6-digit pincode"
              />
              <button type="submit" className="btn-olive-solid">
                Check
              </button>
            </form>
            {pinStatus && <div className="modal-status-msg">{pinStatus}</div>}
          </div>
        )}

        {modal.type === 'signup' && (
          <div className="modal-form-wrap">
            <span className="modal-tag">EXCLUSIVE WELCOME OFFER</span>
            <h3>Unlock 10% OFF Your First Order</h3>
            <p>Plus customisation guidance, free pan-India delivery, and a 5-Year Craftsmanship Warranty.</p>
            <form
              className="modal-stack-form"
              onSubmit={(e) => {
                e.preventDefault();
                onSubmitAction(`Welcome code Republic10 unlocked for ${email || 'your account'}!`);
                onClose();
              }}
            >
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email address"
              />
              <button type="submit" className="btn-olive-solid full-width">
                CLAIM 10% OFF
              </button>
            </form>
          </div>
        )}

        {modal.type === 'track' && (
          <div className="modal-form-wrap">
            <span className="modal-tag">ORDER STATUS</span>
            <h3>Track Your Teakasso Order</h3>
            <p>Enter your order ID to view live workshop crafting and dispatch updates.</p>
            <form
              className="modal-inline-form"
              onSubmit={(e) => {
                e.preventDefault();
                setOrderResult(`Order ${orderId || 'TK-2026-8412'}: Hand-finishing complete — Scheduled for White-Glove Dispatch.`);
              }}
            >
              <input
                type="text"
                value={orderId}
                onChange={(e) => setOrderId(e.target.value)}
                placeholder="Order ID (e.g. TK-2026-8412)"
              />
              <button type="submit" className="btn-olive-solid">
                Track
              </button>
            </form>
            {orderResult && <div className="modal-status-msg">{orderResult}</div>}
          </div>
        )}

        {modal.type === 'custom' && (
          <div className="modal-form-wrap">
            <span className="modal-tag">CUSTOM MADE TO ORDER</span>
            <h3>Make It Yours — Custom Furniture</h3>
            <p>
              Tailor length, cushion fabric, or teak stain to your exact interior dimensions. Our
              design team responds within 24 hours.
            </p>
            <form
              className="modal-stack-form"
              onSubmit={(e) => {
                e.preventDefault();
                onSubmitAction('Custom teak inquiry received! A Teakasso architect will reach out shortly.');
                onClose();
              }}
            >
              <input type="text" required placeholder="Your Name" />
              <input type="email" required placeholder="Email or Phone Number" />
              <textarea
                rows={3}
                value={customNote}
                onChange={(e) => setCustomNote(e.target.value)}
                placeholder="Describe piece & dimensions (e.g. 8-seater dining table in satin teak)..."
              />
              <button type="submit" className="btn-olive-solid full-width">
                REQUEST BESPOKE QUOTE
              </button>
            </form>
          </div>
        )}

        {modal.type === 'info' && (
          <div className="modal-form-wrap">
            <span className="modal-tag">TEAKASSO</span>
            <h3>{modal.title}</h3>
            <p>{modal.body}</p>
            <button type="button" className="btn-olive-solid" onClick={onClose}>
              Close
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
