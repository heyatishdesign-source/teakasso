# References and design decisions (27 Dec 2026)

Found by web search. Only the search summaries were read, not the full sites. Nothing was copied.

| Reference | What was useful |
|---|---|
| Tribù, Collection 2026 (tribu.com/en/collections/collection-2026) | Outdoor brand that sells through calm photography and short copy |
| Seaside Casual (framer.com/community/gallery/seaside-casual) | Full-width lifestyle photo with one calm headline and a clear next step |
| Woodstyle Design (contra.com/community/u3eFn7Nv-great) | White product pages that let the material speak |
| Woodera (designrush.com/best-designs/websites/woodera-website-design) | Showing pieces in real settings to reduce buyer doubt |
| Liferay "Price on Application" and WooCommerce "Quote Offer" docs | Pattern for products without prices: price text, add to a list, send one request |

Pinterest, Behance, Envato, YouTube and Vimeo were not reviewed.

## Decisions
- Front banners: photo and text sit side by side, so words never cover a product.
- Category names and descriptions are the client's own words from the deck.
- No prices, sizes, ratings or stock status, because the deck has none.
- Product names are plain descriptions of what the photo shows.
- Kept: Teakasso logo, olive palette, Cormorant Garamond and Poppins.

# Header menu and indoor pieces (30 Dec 2026)

| Reference | What was useful |
|---|---|
| dedon.de, Projects menu (client screenshot; page also opened) | Full-width panel, names on the left, three photos to the right edge, page dimmed behind |
| Baymard, "Provide a Hover Delay" and NN/g, "Mega Menus Work Well" (search summaries only) | A short wait before opening, so the menu does not flash when the mouse passes |

- Ours differs: nine categories in three sets of three photos; pointing at a name brings up its photo.
- Click with a mouse opens All Pieces. Touch and keyboard open and close the menu; Escape closes it.

# About Us page (31 Dec 2026)
- Layout reference: client image "about us page" by ui.poly.volt: big title, wide photo, statement with a side note, labelled columns with a picture, closing call to action. Re-set in Teakasso type, colour and photos.
- Certificate: other makers issue their own too (Poliform "Certificate of origin and warranty", Ligne Roset, e15; search summaries only). Ours says "Issued by Teakasso" and names no outside body, number or signature.
- All claims on the page were already on the site (kiln-dried Grade-A teak, 5-Year warranty, delivery and installation, opening hours). The client should confirm them.
- Page text: `src/data/about.js`.
