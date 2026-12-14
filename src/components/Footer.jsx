import React from 'react';

export default function Footer({
  onSelectCategory,
  onOpenTrackOrder,
  onOpenInfoModal,
  onOpenCustom,
  onNotify,
}) {
  const scrollToAndFilter = (category, sectionId = 'collections') => {
    if (category) {
      onSelectCategory(category);
      return;
    }
    const el = document.getElementById(sectionId);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer id="footer" className="site-footer" data-parallax>
      <div className="container-wide parallax-footer-lift" data-reveal="up">
        <div className="footer-grid">
          {/* Col 1: COLLECTIONS */}
          <div className="footer-col">
            <h4 className="footer-col-title">COLLECTIONS</h4>
            <ul className="footer-links">
              {[
                { label: 'Living', cat: 'LIVING' },
                { label: 'Sofas', cat: 'SOFA' },
                { label: 'Bedroom', cat: 'BEDROOM' },
                { label: 'Dining', cat: 'DINING' },
                { label: 'Outdoor', cat: 'OUTDOOR' },
                { label: 'Storage', cat: 'STORAGE' },
                { label: 'Study', cat: 'HOME OFFICE' },
              ].map((item) => (
                <li key={item.label}>
                  <button type="button" onClick={() => scrollToAndFilter(item.cat)}>
                    {item.label}
                  </button>
                </li>
              ))}
              <li>
                <button type="button" onClick={onOpenCustom}>
                  Custom Furniture
                </button>
              </li>
            </ul>
          </div>

          {/* Col 2: CUSTOMER SERVICE */}
          <div className="footer-col">
            <h4 className="footer-col-title">CUSTOMER SERVICE</h4>
            <ul className="footer-links">
              <li>
                <button type="button" onClick={() => onOpenInfoModal('Payment Options', 'We accept Visa, Mastercard, PayPal, American Express, Diners Club, RuPay, ICICI & Axis Bank EMI, and UPI.')}>
                  Payment Options
                </button>
              </li>
              <li>
                <button type="button" onClick={onOpenTrackOrder}>
                  Track Order
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onOpenInfoModal('Returns & Exchanges', 'Enjoy a 14-day hassle-free inspection window on standard teak pieces and dedicated repair support on custom commissions.')}>
                  Returns &amp; Exchanges
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onOpenInfoModal('Find Teakasso Stores', 'Experience our flagship teak showrooms in Bengaluru, Mumbai, New Delhi, Hyderabad, and Pune.')}>
                  Find Teakasso Stores
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onOpenInfoModal('Warranty Registration', 'Every Teakasso piece carries a 5-Year Craftsmanship & Timber Structural Warranty.')}>
                  Warranty Registration
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onOpenInfoModal('Care & Maintenance', 'Wipe with a dry cotton cloth and nourish annual outdoor teak grain with cold-pressed teak oil.')}>
                  Care &amp; Maintenance
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onOpenInfoModal('Assembly Guide', 'Complimentary white-glove delivery and on-site installation across India.')}>
                  Assembly Guide
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNotify('Cookie preferences saved')}>
                  Cookie Settings
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: CONTACT US */}
          <div className="footer-col">
            <h4 className="footer-col-title">CONTACT US</h4>
            <ul className="footer-links">
              <li>
                <a href="tel:18001238322">1800-123-8322</a>
              </li>
              <li>
                <a href="mailto:support@teakasso.com">support@teakasso.com</a>
              </li>
              <li>
                <button type="button" onClick={() => onOpenInfoModal('Help & Contact', 'Reach our teak specialists daily 10:00 AM to 10:00 PM at 1800-123-8322 or support@teakasso.com.')}>
                  Help &amp; Contact
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onOpenInfoModal('Frequently Asked Questions', 'All Teakasso frames are crafted from kiln-dried Grade-A solid teak wood with natural weather & termite resistance.')}>
                  FAQs
                </button>
              </li>
            </ul>
          </div>

          {/* Col 4: ABOUT TEAKASSO */}
          <div className="footer-col">
            <h4 className="footer-col-title">ABOUT TEAKASSO</h4>
            <ul className="footer-links">
              <li>
                <button type="button" onClick={() => scrollToAndFilter(null, 'about')}>
                  Our Story
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onOpenInfoModal('Sustainability', '100% responsibly managed plantation teak sourced with full timber traceability.')}>
                  Sustainability
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onOpenInfoModal('Careers at Teakasso', 'Join our workshop artisans, industrial designers, and showroom stylists across India.')}>
                  Careers
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onOpenInfoModal('Teakasso Journal', 'Read stories on timeless joinery, monsoon outdoor care, and warm modern living.')}>
                  Blog
                </button>
              </li>
              <li>
                <button type="button" onClick={() => scrollToAndFilter(null, 'about')}>
                  Design Philosophy
                </button>
              </li>
            </ul>
          </div>

          {/* Col 5: App Download, Socials, WhatsApp, Hours */}
          <div className="footer-col footer-right-col">
            <h4 className="footer-col-title footer-app-title">Download Teakasso App</h4>
            <div className="footer-store-badges">
              <button
                type="button"
                className="store-badge-btn"
                onClick={() => onNotify('Teakasso iOS App launching on the App Store')}
                aria-label="Download on the App Store"
              >
                <svg width="20" height="24" viewBox="0 0 24 28" fill="#ffffff">
                  <path d="M19.5 14.8c0-3 2.5-4.5 2.6-4.6-1.4-2.1-3.6-2.4-4.4-2.4-1.8-.2-3.6 1.1-4.5 1.1-.9 0-2.4-1.1-3.9-1-2 .1-3.9 1.2-4.9 3-2.1 3.7-.5 9.1 1.5 12.1 1 1.5 2.2 3.1 3.8 3 1.5-.1 2.1-1 3.9-1 1.8 0 2.3 1 3.9 1 1.6 0 2.7-1.5 3.7-2.9 1.1-1.7 1.6-3.3 1.6-3.4-.1 0-3.3-1.3-3.3-4.9zM16.5 5.8c.8-1 1.4-2.4 1.2-3.8-1.2.1-2.7.8-3.5 1.8-.8.9-1.4 2.3-1.2 3.7 1.4.1 2.7-.7 3.5-1.7z" />
                </svg>
                <span className="store-badge-copy">
                  <small>Download on the</small>
                  <strong>App Store</strong>
                </span>
              </button>

              <button
                type="button"
                className="store-badge-btn"
                onClick={() => onNotify('Teakasso Android App available on Google Play')}
                aria-label="Get it on Google Play"
              >
                <svg width="20" height="22" viewBox="0 0 24 26" fill="none">
                  <path d="M1.5 1.4C1.2 1.7 1 2.2 1 2.9v20.2c0 .7.2 1.2.5 1.5l.1.1 11.3-11.3v-.3L1.6 1.3l-.1.1z" fill="#32BBFF" />
                  <path d="M16.7 17.2l-3.8-3.8v-.3l3.8-3.8.1.1 4.5 2.5c1.3.7 1.3 1.9 0 2.7l-4.5 2.5-.1.1z" fill="#FFCE00" />
                  <path d="M16.8 17.1L12.9 13.2 1.5 24.6c.4.4 1.1.5 1.9 0l13.4-7.5z" fill="#F14336" />
                  <path d="M16.8 9.3L3.4 1.8C2.6 1.3 1.9 1.4 1.5 1.8L12.9 13.2l3.9-3.9z" fill="#00F076" />
                </svg>
                <span className="store-badge-copy">
                  <small>GET IT ON</small>
                  <strong>Google Play</strong>
                </span>
              </button>
            </div>

            <h4 className="footer-col-title footer-social-title">Follow Us With</h4>
            <div className="footer-social-row">
              <button type="button" className="social-circle-btn" aria-label="Facebook" onClick={() => onNotify('Follow @teakasso on Facebook')}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="#ffffff">
                  <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.33-.04-1.56-.14-2.86-.14C11.93 2 10 3.66 10 6.7v2.8H7v4h3V22h4v-8.5z" />
                </svg>
              </button>
              <button type="button" className="social-circle-btn" aria-label="Instagram" onClick={() => onNotify('Follow @teakasso on Instagram')}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="1.8">
                  <rect x="3" y="3" width="18" height="18" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r="1" fill="#ffffff" stroke="none" />
                </svg>
              </button>
              <button type="button" className="social-circle-btn" aria-label="X" onClick={() => onNotify('Follow @teakasso on X')}>
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="1.6">
                  <path d="M4 4l16 16M20 4L4 20" />
                </svg>
              </button>
              <button type="button" className="social-circle-btn" aria-label="YouTube" onClick={() => onNotify('Watch Teakasso craft stories on YouTube')}>
                <svg width="17" height="17" viewBox="0 0 24 24" fill="#ffffff">
                  <path d="M21.6 7.2a2.6 2.6 0 0 0-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4A2.6 2.6 0 0 0 2.4 7.2C2 8.8 2 12 2 12s0 3.2.4 4.8a2.6 2.6 0 0 0 1.8 1.8c1.6.4 7.8.4 7.8.4s6.2 0 7.8-.4a2.6 2.6 0 0 0 1.8-1.8c.4-1.6.4-4.8.4-4.8s0-3.2-.4-4.8zM10 15V9l5.2 3-5.2 3z" />
                </svg>
              </button>
            </div>

            <div className="footer-whatsapp-row">
              <span>
                Want Help?{' '}
                <button
                  type="button"
                  className="footer-chat-link"
                  onClick={() => onNotify('Connecting you with a Teakasso Design Advisor on WhatsApp (+91 1800-123-8322)')}
                >
                  Click Here
                </button>{' '}
                To Chat With Us On
              </span>
              <button
                type="button"
                className="social-circle-btn whatsapp-btn"
                aria-label="Chat on WhatsApp"
                onClick={() => onNotify('Connecting you with a Teakasso Design Advisor on WhatsApp (+91 1800-123-8322)')}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M20.5 11.5a8.5 8.5 0 0 1-12.5 7.5L3.5 20.5l1.5-4.3A8.5 8.5 0 1 1 20.5 11.5z" />
                  <path d="M9.5 8.8c.2-.4.4-.4.6-.4h.5c.2 0 .4.1.5.4l.7 1.7c.1.2 0 .4-.1.6l-.5.6c.5.9 1.2 1.6 2.1 2.1l.6-.5c.2-.1.4-.2.6-.1l1.7.7c.3.1.4.3.4.5v.5c0 .3-.2.6-.6.8-.6.3-1.8.4-3.4-.4-1.7-.8-3-2.2-3.7-3.8-.7-1.5-.5-2.6-.4-3.1z" fill="#ffffff" stroke="none" />
                </svg>
              </button>
            </div>

            <div className="footer-hours">
              <div>Operating Hours: 10:00AM To 10:00PM</div>
              <div>Monday To Sunday</div>
            </div>
          </div>
        </div>

        <hr className="footer-divider" />

        {/* Bottom Payment Logos & Copyright */}
        <div className="footer-bottom">
          <div className="footer-payments" aria-label="Accepted payment methods">
            {/* VISA */}
            <span className="pay-logo pay-visa">VISA</span>

            {/* Mastercard overlapping circles */}
            <svg width="34" height="22" viewBox="0 0 34 22" className="pay-svg">
              <circle cx="12" cy="11" r="8.5" fill="#d9dccd" fillOpacity="0.92" />
              <circle cx="22" cy="11" r="8.5" fill="#c7cbb9" fillOpacity="0.82" />
            </svg>

            {/* PayPal */}
            <span className="pay-logo pay-paypal">PayPal</span>

            {/* American Express square */}
            <span className="pay-amex">
              <span>AMERICAN</span>
              <span>EXPRESS</span>
            </span>

            {/* Diners Club */}
            <span className="pay-diners">
              <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                <circle cx="12" cy="12" r="9.5" />
                <path d="M10.5 6.8v10.4M13.5 6.8v10.4" />
              </svg>
              <span className="pay-diners-text">
                <strong>Diners Club</strong>
                <small>INTERNATIONAL</small>
              </span>
            </span>

            {/* RuPay */}
            <span className="pay-rupay">
              <span>RuPay</span>
              <svg width="16" height="13" viewBox="0 0 18 14" fill="currentColor">
                <path d="M1 1l6 6-6 6V1z" opacity="0.85" />
                <path d="M7 1l6 6-6 6V1z" />
              </svg>
            </span>

            {/* ICICI */}
            <span className="pay-icici">
              <svg width="15" height="17" viewBox="0 0 18 20" fill="currentColor">
                <path d="M9 1C5 1 2 4.5 2 9.5S5 19 9 19s7-3.5 7-9.5S13 1 9 1zm1 13.5H7.5V8H10v6.5zm-.2-8.2c-.8 0-1.4-.5-1.4-1.3s.6-1.3 1.4-1.3 1.4.5 1.4 1.3-.6 1.3-1.4 1.3z" />
              </svg>
              <span>ICICI</span>
            </span>

            {/* AXIS BANK */}
            <span className="pay-axis">
              <svg width="18" height="16" viewBox="0 0 22 20" fill="currentColor">
                <path d="M10.5 1L2 19h4.6l6-12.6L10.5 1z" />
                <path d="M10.5 11.5L13.8 19h5L13.5 7.5l-3 4z" />
              </svg>
              <span>AXIS BANK</span>
            </span>
          </div>

          <div className="footer-legal">
            <div className="footer-copyright">
              © 2026 Teakasso Furniture Private Limited. All Rights Reserved.
            </div>
            <div className="footer-legal-links">
              <button type="button" onClick={() => onOpenInfoModal('Cyber Security Policy', 'Teakasso employs 256-bit TLS encryption and PCI-DSS compliant payment gateways.')}>
                Cyber Security Policy
              </button>
              <span>|</span>
              <button type="button" onClick={() => onOpenInfoModal('Terms & Conditions', 'Standard sales, custom commissioning, and delivery terms for Teakasso Furniture Private Limited.')}>
                Terms &amp; Conditions
              </button>
              <span>|</span>
              <button type="button" onClick={() => onOpenInfoModal('Privacy Notice', 'We respect your privacy and never share personal contact or address details with third-party marketers.')}>
                Privacy Notice
              </button>
              <span>|</span>
              <button type="button" onClick={() => onOpenInfoModal('Warranty Policy', '5-Year Structural Timber & Joinery Warranty covering seasoning defects and craftsmanship.')}>
                Warranty Policy
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
