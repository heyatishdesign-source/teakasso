import React, { useRef, useState } from 'react';
import { CATEGORY_META, PRICE_NOTE, formatINR } from '../data/catalog';
import { IS_PREVIEW, REPLY_TIME, makeReference, sendRequest } from '../lib/requests';
import { CloseIcon } from './Icons';

const PATHS = {
  buy: {
    tab: 'Pay now',
    who: 'For your home',
    form: 'order',
    title: 'Delivery details',
    busy: 'Placing your order',
  },
  business: {
    tab: 'Enquiry now',
    who: 'For business and bulk orders',
    form: 'business-enquiry',
    title: 'Your business details',
    busy: 'Sending your enquiry',
  },
};

const PAY_METHODS = ['UPI', 'Credit or debit card', 'Net banking', 'EMI'];

export const cartTotals = (items, promo) => {
  const allPriced = items.length > 0 && items.every((i) => i.price);
  const subtotal = items.reduce((sum, i) => sum + (i.price || 0) * i.qty, 0);
  const rate = promo === 'TEAK15' ? 0.15 : promo ? 0.1 : 0;
  const discount = Math.round(subtotal * rate);
  return { allPriced, subtotal, discount, total: subtotal - discount };
};

const BUSINESS_TYPES = [
  'Hotel or resort',
  'Restaurant or café',
  'Architect or interior designer',
  'Builder or developer',
  'Dealer or retailer',
  'Other',
];

const NAME = { name: 'name', label: 'Full name', ask: 'Enter your full name', autoComplete: 'name' };
const COMPANY = { name: 'company', label: 'Company name', ask: 'Enter your company name', autoComplete: 'organization' };
const MOBILE = {
  name: 'mobile',
  label: 'Mobile number',
  ask: 'Enter a 10-digit mobile number',
  type: 'tel',
  inputMode: 'numeric',
  autoComplete: 'tel-national',
  pattern: '[6-9][0-9]{9}',
  maxLength: 10,
};
const EMAIL = { name: 'email', label: 'Email', ask: 'Enter an email like name@example.com', type: 'email', autoComplete: 'email' };
const CITY = { name: 'city', label: 'City', ask: 'Enter your city', autoComplete: 'address-level2' };

const FIELDS = {
  buy: [
    NAME,
    MOBILE,
    { ...EMAIL, full: true },
    { name: 'address', label: 'Address', ask: 'Enter your delivery address', autoComplete: 'street-address', full: true },
    CITY,
    {
      name: 'pincode',
      label: 'Pincode',
      ask: 'Enter a 6-digit pincode',
      inputMode: 'numeric',
      autoComplete: 'postal-code',
      pattern: '[1-9][0-9]{5}',
      maxLength: 6,
    },
  ],
  business: [
    NAME,
    COMPANY,
    MOBILE,
    EMAIL,
    CITY,
    { name: 'businessType', label: 'Type of business', ask: 'Choose your type of business', choices: BUSINESS_TYPES },
    { name: 'gst', label: 'GST number', optional: true, full: true, maxLength: 15, autoCapitalize: 'characters' },
    {
      name: 'notes',
      label: 'Tell us about your project',
      optional: true,
      full: true,
      rows: 4,
      placeholder: 'Quantities, sizes, finishes or the date you need it by',
    },
  ],
};

function Field({ label, name, ask, optional, full, choices, rows, error, onFix, ...rest }) {
  const shared = {
    id: `co-${name}`,
    name,
    required: !optional,
    'aria-invalid': Boolean(error),
    'aria-describedby': error ? `co-${name}-error` : undefined,
    onChange: () => error && onFix(name),
  };
  return (
    <div className={`co-field ${full ? 'is-full' : ''}`}>
      <label htmlFor={shared.id}>
        {label} {optional && <span>(optional)</span>}
      </label>
      {choices ? (
        <select {...shared} defaultValue="">
          <option value="" disabled>
            Choose one
          </option>
          {choices.map((c) => (
            <option key={c}>{c}</option>
          ))}
        </select>
      ) : rows ? (
        <textarea {...shared} {...rest} rows={rows} />
      ) : (
        <input {...shared} {...rest} />
      )}
      {error && (
        <p className="co-field-error" id={`co-${name}-error`}>
          {error}
        </p>
      )}
    </div>
  );
}

export default function CheckoutPage({
  mode,
  items,
  promoCode,
  onChangeMode,
  onUpdateQty,
  onRemove,
  onDone,
  runWithLoader,
  onContinueShopping,
}) {
  const [sending, setSending] = useState(false);
  const [error, setError] = useState('');
  const [fieldErrors, setFieldErrors] = useState({});
  const referenceRef = useRef(null);
  const path = PATHS[mode];
  const { allPriced, subtotal, discount, total } = cartTotals(items, promoCode);
  const pieces = items.reduce((n, i) => n + i.qty, 0);

  const submit = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    const wrong = FIELDS[mode].filter((f) => !form.elements[f.name].checkValidity());
    setFieldErrors(Object.fromEntries(wrong.map((f) => [f.name, f.ask])));
    if (wrong.length > 0) {
      form.elements[wrong[0].name].focus();
      return;
    }
    const data = Object.fromEntries(new FormData(form));
    if (data['company-website']) return; // filled only by spam bots
    // A retry keeps the same reference, so the team can spot a duplicate
    const reference = (referenceRef.current ||= makeReference());
    setSending(true);
    setError('');
    try {
      await runWithLoader(path.busy, () =>
        sendRequest(path.form, {
        ...data,
        reference,
        items: items
          .map((i) => `${i.qty} x ${i.name} (${CATEGORY_META[i.category].title})${i.price ? ` @ ${i.priceFormatted}` : ''}`)
          .join('\n'),
        total: allPriced ? formatINR(total) : 'To be confirmed',
        promo: promoCode || 'None',
        })
      );
      onDone({ mode, reference });
    } catch {
      setError('This did not go through. Check your connection and try again, or call 1800-123-8322.');
      setSending(false);
    }
  };

  if (items.length === 0) {
    return (
      <div className="co-page">
        <div className="container-content co-empty">
          <h1>Your cart is empty</h1>
          <p>Add a piece you like, then come back here to pay or send an enquiry.</p>
          <button type="button" className="btn-olive-solid" onClick={onContinueShopping}>
            See all pieces
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="co-page">
      <div className="container-content">
        <h1 className="co-title">Checkout</h1>

        <div className="co-paths" role="group" aria-label="How would you like to continue?">
          {Object.entries(PATHS).map(([key, p]) => (
            <button
              key={key}
              type="button"
              className={`co-path ${mode === key ? 'is-active' : ''}`}
              aria-pressed={mode === key}
              onClick={() => {
                setError('');
                setFieldErrors({});
                onChangeMode(key);
              }}
            >
              <span className="co-path-dot" aria-hidden="true" />
              <span>
                <strong>{p.tab}</strong>
                <span>{p.who}</span>
              </span>
            </button>
          ))}
        </div>

        <div className="co-layout">
          <form className="co-form" onSubmit={submit} noValidate>
            <h2>{path.title}</h2>
            <input type="text" name="company-website" className="co-trap" tabIndex={-1} autoComplete="off" aria-hidden="true" />

            <div className="co-fields">
              {FIELDS[mode].map((f) => (
                <Field
                  key={f.name}
                  {...f}
                  error={fieldErrors[f.name]}
                  onFix={(name) => setFieldErrors(({ [name]: _fixed, ...others }) => others)}
                />
              ))}
            </div>

            {mode === 'buy' && (
              <fieldset className="co-pay">
                <legend>How would you like to pay?</legend>
                {PAY_METHODS.map((m, i) => (
                  <label key={m}>
                    <input type="radio" name="payBy" value={m} defaultChecked={i === 0} />
                    <span>{m}</span>
                  </label>
                ))}
              </fieldset>
            )}

            <p className="co-next">
              {mode === 'buy'
                ? `Our team confirms your order within ${REPLY_TIME} and sends you a secure payment link. You pay nothing on this page.`
                : `Our team contacts you within ${REPLY_TIME} with a quote for your quantities.`}
            </p>

            {error && (
              <p className="co-error" role="alert">
                {error}
              </p>
            )}

            <button type="submit" className="btn-olive-solid co-submit" disabled={sending}>
              {sending
                ? path.busy
                : mode === 'business'
                  ? 'Send enquiry'
                  : allPriced
                    ? `Place order for ${formatINR(total)}`
                    : 'Place order'}
            </button>
          </form>

          <aside className="co-summary" aria-label="Your cart">
            <h2>
              Your cart <span>({pieces})</span>
            </h2>
            <ul>
              {items.map((item) => (
                <li key={item.id}>
                  <img src={item.image} alt="" style={{ objectPosition: item.focus }} />
                  <div>
                    <strong>{item.name}</strong>
                    <span>{item.price ? formatINR(item.price * item.qty) : PRICE_NOTE}</span>
                    <div className="qty-controls">
                      <button type="button" onClick={() => onUpdateQty(item.id, -1)} aria-label={`One less ${item.name}`}>
                        −
                      </button>
                      <span>{item.qty}</span>
                      <button type="button" onClick={() => onUpdateQty(item.id, 1)} aria-label={`One more ${item.name}`}>
                        +
                      </button>
                      <button type="button" className="remove-link" onClick={() => onRemove(item.id)}>
                        Remove
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>

            <dl>
              {allPriced && (
                <div>
                  <dt>Subtotal</dt>
                  <dd>{formatINR(subtotal)}</dd>
                </div>
              )}
              {promoCode && (
                <div>
                  <dt>Code {promoCode}</dt>
                  <dd>{allPriced ? `− ${formatINR(discount)}` : 'Taken off your final bill'}</dd>
                </div>
              )}
              <div className="is-total">
                <dt>Total</dt>
                <dd>
                  {allPriced
                    ? formatINR(total)
                    : mode === 'buy'
                      ? 'Confirmed before you pay'
                      : 'Sent with your quote'}
                </dd>
              </div>
            </dl>
          </aside>
        </div>
      </div>
    </div>
  );
}

/** The confirmation shown after Pay now, Enquiry now and custom furniture requests. */
export function RequestSentModal({ result, onClose }) {
  if (!result) return null;
  const isBuy = result.mode === 'buy';
  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div
        className="modal-card modal-compact sent-modal"
        role="alertdialog"
        aria-labelledby="sent-title"
        aria-describedby="sent-text"
        onClick={(e) => e.stopPropagation()}
      >
        <button type="button" className="modal-close-btn" onClick={onClose} aria-label="Close">
          <CloseIcon size={18} />
        </button>
        <svg className="sent-tick" viewBox="0 0 64 64" fill="none" aria-hidden="true">
          <circle cx="32" cy="32" r="30" />
          <path d="M19 33.5l9 9 17-19" />
        </svg>
        <h3 id="sent-title">{isBuy ? 'Order received' : 'Enquiry sent'}</h3>
        <p id="sent-text">
          Thank you. Our team will contact you within {REPLY_TIME}
          {isBuy ? ' to confirm your order and send a secure payment link.' : '.'}
        </p>
        <p className="sent-ref">
          Your reference: <strong>{result.reference}</strong>
        </p>
        {IS_PREVIEW && <p className="sent-preview">Preview only: this was not sent to anyone.</p>}
        <button type="button" className="btn-olive-solid full-width" onClick={onClose} autoFocus>
          Continue shopping
        </button>
      </div>
    </div>
  );
}
