import React, { useState, useEffect, useRef } from 'react';
import { CloseIcon, MapPinIcon } from './Icons';
import { formatINR } from '../data/catalog';
import { cartTotals } from './CheckoutPage';
import { REPLY_TIME, makeReference, sendRequest } from '../lib/requests';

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

  const { allPriced, subtotal, discount, total } = cartTotals(items, promoApplied);

  return (
    <div className="modal-backdrop drawer-backdrop" onClick={onClose}>
      <aside className="drawer-panel" onClick={(e) => e.stopPropagation()} aria-label="Cart">
        <div className="drawer-header">
          <h3>Your Cart ({items.reduce((s, i) => s + i.qty, 0)})</h3>
          <button type="button" className="modal-close-btn static" onClick={onClose} aria-label="Close">
            <CloseIcon size={18} />
          </button>
        </div>

        <div className="drawer-body" data-lenis-prevent>
          {items.length === 0 ? (
            <div className="drawer-empty">
              <p>Your cart is empty.</p>
              <span>Add the pieces you like, then pay or send an enquiry from here.</span>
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
              {allPriced && (
                <div>
                  <span>Subtotal</span>
                  <span>{formatINR(subtotal)}</span>
                </div>
              )}
              {promoApplied && (
                <div className="discount-row">
                  <span>Code {promoApplied}</span>
                  <span>{allPriced ? `− ${formatINR(discount)}` : 'Taken off your final bill'}</span>
                </div>
              )}
              <div className="total-row">
                <strong>Total</strong>
                <strong>{allPriced ? formatINR(total) : 'Confirmed before you pay'}</strong>
              </div>
            </div>

            <button type="button" className="btn-olive-solid full-width" onClick={() => onCheckout('buy')}>
              Pay now
            </button>
            <button type="button" className="btn-olive-outline full-width drawer-enquire" onClick={() => onCheckout('business')}>
              <span>Enquiry now</span>
              <small>For business and bulk orders</small>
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
              <span>Tap the heart on any piece to save it here.</span>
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

const DIALOG_NAMES = {
  location: 'Check delivery availability',
  track: 'Track your order',
  custom: 'Custom furniture request',
  contact: 'Contact us',
};

export function SimpleActionModal({ modal, onClose, onSubmitAction, onRequestSent, runWithLoader }) {
  const [customState, setCustomState] = useState('');
  const [pincode, setPincode] = useState('560001');
  const [pinStatus, setPinStatus] = useState('');
  const [email, setEmail] = useState('');
  const [orderId, setOrderId] = useState('');
  const [orderResult, setOrderResult] = useState('');
  const [customNote, setCustomNote] = useState('');

  // Keyboard: focus moves into the window, Tab stays in it, Escape closes it, focus goes back after
  const card = useRef(null);
  const close = useRef(onClose);
  close.current = onClose;
  const isOpen = Boolean(modal);
  useEffect(() => {
    if (!isOpen) return undefined;
    const before = document.activeElement;
    card.current?.focus();
    const onKey = (e) => {
      if (e.key === 'Escape') close.current();
      if (e.key !== 'Tab' || !card.current) return;
      const stops = [...card.current.querySelectorAll('button, a[href], input, textarea')];
      const [first, final] = [stops[0], stops[stops.length - 1]];
      const at = document.activeElement;
      if (e.shiftKey && (at === first || at === card.current)) {
        e.preventDefault();
        final.focus();
      } else if (!e.shiftKey && (at === final || !card.current.contains(at))) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('keydown', onKey);
      before?.focus?.({ preventScroll: true });
    };
  }, [isOpen]);

  if (!modal) return null;

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div
        ref={card}
        className="modal-card modal-compact"
        role="dialog"
        aria-modal="true"
        aria-label={DIALOG_NAMES[modal.type] || modal.title}
        tabIndex={-1}
        onClick={(e) => e.stopPropagation()}
        data-lenis-prevent
      >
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
            <p>Enter the reference from your order or enquiry confirmation.</p>
            <form
              className="modal-inline-form"
              onSubmit={(e) => {
                e.preventDefault();
                setOrderResult(
                  `Our team will contact you within ${REPLY_TIME} of your order. For an update, call 1800-123-8322 and give your reference${orderId.trim() ? ` ${orderId.trim()}` : ''}.`
                );
              }}
            >
              <input
                type="text"
                value={orderId}
                onChange={(e) => setOrderId(e.target.value)}
                placeholder="Your reference, starting with TK"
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
              team will contact you within {REPLY_TIME}.
            </p>
            <form
              className="modal-stack-form"
              onSubmit={async (e) => {
                e.preventDefault();
                const reference = makeReference();
                const fields = Object.fromEntries(new FormData(e.currentTarget));
                setCustomState('sending');
                try {
                  await runWithLoader('Sending your request', () =>
                    sendRequest('custom-furniture', { ...fields, reference })
                  );
                  setCustomState('');
                  setCustomNote('');
                  onClose();
                  onRequestSent({ mode: 'custom', reference });
                } catch {
                  setCustomState('error');
                }
              }}
            >
              <input type="text" name="name" required aria-label="Your name" placeholder="Your name" autoComplete="name" />
              <input type="text" name="contact" required aria-label="Email or phone number" placeholder="Email or phone number" />
              <textarea
                name="notes"
                aria-label="Describe the piece and size"
                rows={3}
                value={customNote}
                onChange={(e) => setCustomNote(e.target.value)}
                placeholder="Describe piece & dimensions (e.g. 8-seater dining table in satin teak)..."
              />
              {customState === 'error' && (
                <p className="co-error" role="alert">
                  This did not go through. Try again, or call 1800-123-8322.
                </p>
              )}
              <button type="submit" className="btn-olive-solid full-width" disabled={customState === 'sending'}>
                {customState === 'sending' ? 'Sending…' : 'Send request'}
              </button>
            </form>
          </div>
        )}

        {modal.type === 'contact' && (
          <div className="modal-form-wrap">
            <h3>Contact Us</h3>
            <p>Our teak specialists are here to help every day, 10:00 AM to 10:00 PM.</p>
            <dl className="contact-lines">
              <div>
                <dt>Call us</dt>
                <dd>
                  <a href="tel:18001238322">1800-123-8322</a>
                </dd>
              </div>
              <div>
                <dt>Email us</dt>
                <dd>
                  <a href="mailto:support@teakasso.com">support@teakasso.com</a>
                </dd>
              </div>
            </dl>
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
