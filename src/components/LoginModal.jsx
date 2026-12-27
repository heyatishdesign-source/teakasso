import React, { useState, useEffect } from 'react';
import { CloseIcon, LeafIcon } from './Icons';

function IndiaFlagCircle({ size = 22 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" style={{ flexShrink: 0 }}>
      <clipPath id="inFlagClip">
        <circle cx="12" cy="12" r="11" />
      </clipPath>
      <g clipPath="url(#inFlagClip)">
        <rect x="0" y="0" width="24" height="8" fill="#FF9933" />
        <rect x="0" y="8" width="24" height="8" fill="#FFFFFF" />
        <rect x="0" y="16" width="24" height="8" fill="#138808" />
        <circle cx="12" cy="12" r="2.6" fill="none" stroke="#1A2E7A" strokeWidth="0.9" />
        <circle cx="12" cy="12" r="0.7" fill="#1A2E7A" />
      </g>
      <circle cx="12" cy="12" r="11" fill="none" stroke="#e2e0d7" strokeWidth="0.7" />
    </svg>
  );
}

function CopyBadgeIcon({ size = 14 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <rect x="9" y="9" width="11" height="11" rx="2" />
      <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
    </svg>
  );
}

export default function LoginModal({
  open,
  intent,
  currentUser,
  onClose,
  onSuccess,
  onLogout,
  onCopyCode,
  onOpenLegal,
  runWithLoader,
}) {
  const [countryCode, setCountryCode] = useState('+91');
  const [mobile, setMobile] = useState('');
  const [step, setStep] = useState('phone'); // 'phone' | 'otp'
  const [otp, setOtp] = useState('');
  const [error, setError] = useState('');
  const [resendTimer, setResendTimer] = useState(0);

  const [marketingOptIn, setMarketingOptIn] = useState(false);
  const [channels, setChannels] = useState({
    email: false,
    whatsapp: false,
    call: false,
    sms: false,
  });
  const [personalDataConsent, setPersonalDataConsent] = useState(false);

  useEffect(() => {
    if (!open) {
      setStep('phone');
      setOtp('');
      setError('');
      setResendTimer(0);
    }
  }, [open]);

  useEffect(() => {
    if (resendTimer <= 0) return undefined;
    const t = setTimeout(() => setResendTimer((s) => s - 1), 1000);
    return () => clearTimeout(t);
  }, [resendTimer]);

  if (!open) return null;

  // Logged-in account view when clicking Account while already signed in
  if (currentUser && intent === 'account') {
    return (
      <div className="modal-backdrop" onClick={onClose}>
        <div className="modal-card login-modal-card" onClick={(e) => e.stopPropagation()} data-lenis-prevent>
          <button type="button" className="login-close-btn" onClick={onClose} aria-label="Close">
            <CloseIcon size={20} />
          </button>

          <div className="login-brand-head">
            <img src="/images/teakasso-logo.png" alt="Teakasso" className="login-brand-logo" />
            <p className="login-subtitle">
              {currentUser.isGuest ? 'Browsing as Guest' : `Signed in as ${currentUser.countryCode} ${currentUser.mobile}`}
            </p>
          </div>

          <div className="login-promo-pill">
            <span>
              Your first-order privilege code:
            </span>
            <button
              type="button"
              className="login-code-chip"
              onClick={() => onCopyCode('TEAK10')}
              title="Copy TEAK10"
            >
              <span>TEAK10</span>
              <CopyBadgeIcon size={13} />
            </button>
          </div>

          <div className="login-account-summary">
            <div>
              <span>Membership</span>
              <strong>{currentUser.isGuest ? 'Guest Session' : 'Teakasso Privileges Member'}</strong>
            </div>
            <div>
              <span>Warranty Cover</span>
              <strong>5-Year Craftsmanship Warranty</strong>
            </div>
          </div>

          <button
            type="button"
            className="login-secondary-btn"
            onClick={() => {
              onLogout();
              onClose();
            }}
          >
            SIGN OUT
          </button>
        </div>
      </div>
    );
  }

  const toggleChannel = (key) => {
    setChannels((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const signIn = (message, user) => runWithLoader(message, () => onSuccess(user));

  const handleGetOtp = (e) => {
    e.preventDefault();
    const digits = mobile.replace(/\D/g, '');
    if (digits.length < 10) {
      setError('Please enter a valid 10-digit mobile number.');
      return;
    }
    setError('');
    runWithLoader('Getting your code ready', () => {
      setStep('otp');
      setResendTimer(30);
    });
  };

  const handleVerifyOtp = (e) => {
    e.preventDefault();
    const cleanOtp = otp.replace(/\D/g, '');
    if (cleanOtp.length < 4) {
      setError('Enter the 4-digit verification OTP (e.g. 1234).');
      return;
    }
    setError('');
    signIn('Signing you in', {
      isGuest: false,
      countryCode,
      mobile: mobile.replace(/\D/g, ''),
      marketingOptIn,
      channels,
      personalDataConsent,
    });
  };

  const handleGuest = () => {
    setError('');
    signIn('Continuing as guest', {
      isGuest: true,
      countryCode: '+91',
      mobile: 'Guest',
      marketingOptIn,
      channels,
      personalDataConsent,
    });
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-card login-modal-card" onClick={(e) => e.stopPropagation()} role="dialog" aria-modal="true" aria-label="Login or Signup" data-lenis-prevent>
        <button type="button" className="login-close-btn" onClick={onClose} aria-label="Close login overlay">
          <CloseIcon size={20} />
        </button>

        {/* Top Brand Logo + Subtitle */}
        <div className="login-brand-head">
          <img
            src="/images/teakasso-logo.png"
            alt="Teakasso — Furniture Crafted in Teak"
            className="login-brand-logo"
          />
          <p className="login-subtitle">
            {intent === 'checkout' ? (
              <>
                Login/Signup to complete checkout &amp; earn <LeafIcon size={14} strokeWidth={1.6} color="#c85f12" className="inline-leaf-accent" /> <strong>Teakasso Rewards</strong>
              </>
            ) : (
              <>
                Login/Signup to unlock <LeafIcon size={14} strokeWidth={1.6} color="#c85f12" className="inline-leaf-accent" /> <strong>Teakasso Privileges</strong> on this Purchase
              </>
            )}
          </p>
        </div>

        {/* Olive-Cream Promo Pill Bar */}
        <div className="login-promo-pill">
          <span>
            Get <strong>10% OFF</strong> on your first purchase.
          </span>
          <button
            type="button"
            className="login-code-chip"
            onClick={() => onCopyCode('TEAK10')}
            title="Copy code TEAK10"
          >
            <span>TEAK10</span>
            <CopyBadgeIcon size={13} />
          </button>
        </div>

        {step === 'phone' ? (
          <form onSubmit={handleGetOtp} className="login-form">
            <div className="login-phone-field">
              <div className="login-country-select-wrap">
                {countryCode === '+91' ? <IndiaFlagCircle size={22} /> : <span className="flag-globe">🌐</span>}
                <select
                  aria-label="Country code"
                  value={countryCode}
                  onChange={(e) => setCountryCode(e.target.value)}
                  className="login-country-select"
                >
                  <option value="+91">+91</option>
                  <option value="+1">+1</option>
                  <option value="+44">+44</option>
                  <option value="+971">+971</option>
                </select>
                <svg className="login-chevron" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                  <path d="M6 9l6 6 6-6" />
                </svg>
              </div>

              <input
                type="tel"
                maxLength={10}
                value={mobile}
                onChange={(e) => {
                  setMobile(e.target.value.replace(/[^\d\s-]/g, ''));
                  if (error) setError('');
                }}
                placeholder="Mobile Number*"
                className="login-mobile-input"
                autoFocus
              />
            </div>

            {error && <div className="login-error-text">{error}</div>}

            <button type="submit" className="login-primary-btn">
              GET OTP
            </button>
          </form>
        ) : (
          <form onSubmit={handleVerifyOtp} className="login-form">
            <div className="login-otp-meta">
              <span>
                Enter OTP sent to <strong>{countryCode} {mobile}</strong>
              </span>
              <button
                type="button"
                className="login-inline-link"
                onClick={() => {
                  setStep('phone');
                  setOtp('');
                  setError('');
                }}
              >
                Change
              </button>
            </div>

            <div className="login-phone-field">
              <input
                type="text"
                inputMode="numeric"
                maxLength={6}
                value={otp}
                onChange={(e) => {
                  setOtp(e.target.value.replace(/\D/g, ''));
                  if (error) setError('');
                }}
                placeholder="Enter 4-digit OTP (e.g. 1234)*"
                className="login-mobile-input"
                autoFocus
              />
              <button
                type="button"
                disabled={resendTimer > 0}
                className="login-resend-btn"
                onClick={() => setResendTimer(30)}
              >
                {resendTimer > 0 ? `Resend (${resendTimer}s)` : 'Resend OTP'}
              </button>
            </div>

            {error && <div className="login-error-text">{error}</div>}

            <button type="submit" className="login-primary-btn">
              VERIFY &amp; CONTINUE
            </button>
          </form>
        )}

        {/* Or Divider */}
        <div className="login-or-divider">
          <span />
          <em>Or</em>
          <span />
        </div>

        {/* Secondary Continue As Guest Button */}
        <button type="button" className="login-secondary-btn" onClick={handleGuest}>
          CONTINUE AS GUEST
        </button>

        {/* Marketing & Consent Checkboxes */}
        <div className="login-consent-block">
          <label className="login-check-row">
            <input
              type="checkbox"
              checked={marketingOptIn}
              onChange={(e) => setMarketingOptIn(e.target.checked)}
            />
            <span>
              I would like to receive marketing communications from Teakasso and its studios about
              its furniture, custom services, offers, and special occasion promotions.
            </span>
          </label>

          <div className="login-channel-label">Please select how you would like to hear from us:</div>

          <div className="login-channels-row">
            {[
              { key: 'email', label: 'Email' },
              { key: 'whatsapp', label: 'WhatsApp' },
              { key: 'call', label: 'Call' },
              { key: 'sms', label: 'Text Messages' },
            ].map((ch) => (
              <label key={ch.key} className="login-check-inline">
                <input
                  type="checkbox"
                  checked={channels[ch.key]}
                  onChange={() => toggleChannel(ch.key)}
                />
                <span>{ch.label}</span>
              </label>
            ))}
          </div>

          <label className="login-check-row">
            <input
              type="checkbox"
              checked={personalDataConsent}
              onChange={(e) => setPersonalDataConsent(e.target.checked)}
            />
            <span>
              I consent to the use of my personal data to provide personalized teak recommendations,
              offers, and experiences based on my preferences and interactions.
            </span>
          </label>
        </div>

        {/* Footer Legal Notes */}
        <div className="login-legal-footer">
          <p>
            This site is protected by reCAPTCHA and the Google{' '}
            <button type="button" onClick={() => onOpenLegal('Privacy Notice', 'We respect your privacy and protect your contact details with 256-bit TLS encryption.')}>
              Privacy Notice
            </button>{' '}
            and{' '}
            <button type="button" onClick={() => onOpenLegal('Terms of Service', 'Standard Teakasso Furniture Private Limited terms of service apply.')}>
              Terms of Service
            </button>{' '}
            apply.
          </p>
          <p>
            By continuing, I acknowledge the{' '}
            <button type="button" onClick={() => onOpenLegal('Privacy Notice', 'We respect your privacy and never share personal data with third-party marketers.')}>
              Privacy Notice
            </button>{' '}
            and agree to the{' '}
            <button type="button" onClick={() => onOpenLegal('Terms & Conditions', 'Standard sales, custom commissioning, and delivery terms for Teakasso Furniture Private Limited.')}>
              Terms &amp; Conditions
            </button>
            .
          </p>
        </div>
      </div>
    </div>
  );
}
