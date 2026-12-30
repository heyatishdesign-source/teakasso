# Teakasso website

## Run it on your computer
Needs Node.js 18 or newer (nodejs.org).

    npm install
    npm run dev

Then open http://localhost:5173

## Add a price or size
Open `src/data/catalog.js`, find the product and add:

    price: 64995,
    dimensions: '214 cm W × 88 cm D × 78 cm H',

The price then shows on the product, in the cart and in the checkout total. Until then it says "Price on order".

## Receive orders and enquiries
Pay now, Enquiry now and the custom furniture form are delivered through Netlify Forms.

1. In Netlify, open the site, go to Forms and turn on form detection, then deploy again.
2. Under Forms > Notifications, add the email address that should receive them.
3. Send one test order and one test enquiry from the live site.

On your own computer and in previews nothing is sent. The confirmation says so.

## Take payment online
Not connected yet. "Pay now" records the order and the team sends a payment link.
A gateway such as Razorpay needs the client's account keys and final prices.

## The chair loader
It shows for at least 2.7 seconds, and longer on a slow connection. To change that, edit
`LOADER_MIN_MS` in `src/hooks/useLoader.js`. The drawing is in `src/components/ChairLoader.jsx`.

## Where things are
- `src/data/about.js`: all text on the About Us page, including the certificate
- `src/data/catalog.js`: categories, products, front banners
- `public/images/collection`: product and banner photos in several sizes
- `archive`: the old demo products and images (not published)
- `research`: references, image sources and tools used
