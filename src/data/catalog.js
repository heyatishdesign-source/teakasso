/**
 * TEAKASSO CATALOGUE — built from the client deck "TIKASSO Collection 2026".
 *
 * What comes from the client: the seven ranges, their descriptions and every photo.
 * What is written from the photos: product names, seats, look and cushion colour.
 * What the deck does NOT contain: prices, dimensions, confirmed materials, stock.
 *
 * The indoor pieces come from the client file "Tikasso Indoor Selection" (marked `indoor`, with
 * the PDF page in `page`). It asks for walnut / warm timber and neutral fabric, specs to be confirmed.
 *
 * To publish a price, set `price: 64995` on a product. The site then shows "₹ 64,995"
 * and adds it to the cart total. Until then it shows "Price on order".
 * To publish a size, set `dimensions: '214 cm W × 88 cm D × 78 cm H'`.
 */

export const IMG_DIR = '/images/collection';
export const formatINR = (n) => '₹ ' + Number(n).toLocaleString('en-IN');
/** Shown wherever a product has no price yet */
export const PRICE_NOTE = 'Price on order';

export const CATEGORY_META = {
  ALL: {
    slug: 'all',
    title: 'The 2026 Collection',
    label: 'All Pieces',
    cover: 'li-corner-armchairs',
    description:
      'A curated collection of dining, lounge, bedroom, study, swing and poolside designs.',
  },
  'OUTDOOR DINING': {
    slug: 'outdoor-dining',
    title: 'Outdoor Dining',
    label: 'Outdoor Dining',
    cover: 'od-slat-round',
    description:
      'Sculptural tables and inviting chairs bring people together in garden, patio and terrace settings.',
  },
  'OUTDOOR LIVING': {
    slug: 'outdoor-living',
    title: 'Outdoor Living',
    label: 'Outdoor Living',
    cover: 'ol-woven-balcony',
    description:
      'Generous proportions, soft cushions and natural textures create an easy outdoor retreat.',
  },
  DINING: {
    slug: 'dining',
    title: 'Dining',
    label: 'Dining',
    cover: 'di-square-teak',
    tile: 'di-square-teak-d1',
    menuTile: 'di-white-wicker',
    description:
      'Solid teak character and a clean architectural profile make outdoor dining feel elevated.',
  },
  LIVING: {
    slug: 'living',
    title: 'Living',
    label: 'Living',
    cover: 'li-slatted-teak',
    tile: 'li-sculpted-rope',
    description:
      'Warm teak frames pair beautifully with neutral upholstery for timeless lounging, outdoors and in.',
  },
  BEDROOM: {
    slug: 'bedroom',
    title: 'Bedroom',
    label: 'Bedroom',
    cover: 'br-walnut-bed',
    coverFocus: '50% 45%',
    tileFocus: '56% 50%',
    description: 'Warm wood and soft, neutral upholstery for a calm bedroom setting.',
  },
  STUDY: {
    slug: 'study',
    title: 'Study',
    label: 'Study',
    cover: 'cover-study',
    coverIsWide: true,
    tile: 'st-executive-desk',
    description: 'Sculpted walnut tones and considered storage for a quiet place to work.',
  },
  'DESIGNER CHAIRS': {
    slug: 'designer-chairs',
    title: 'Designer Chairs',
    label: 'Designer Chairs',
    cover: 'dc-line-up',
    description:
      'Distinctive silhouettes, woven details and considered proportions for statement seating.',
  },
  POOLSIDE: {
    slug: 'poolside',
    title: 'Poolside',
    label: 'Poolside',
    cover: 'po-deep-cushion',
    description:
      'Furniture designed to bring comfort and character to open-air spaces.',
  },
  SWING: {
    slug: 'swing',
    title: 'Swing Collection',
    coverFocus: '50% 32%',
    label: 'Swing',
    cover: 'sw-canopy-swing',
    description:
      'A gentle statement piece for verandas, gardens and quiet corners outdoors.',
  },
};

/** Ranges in the order the shopper sees them */
export const CATEGORY_KEYS = [
  'OUTDOOR DINING',
  'OUTDOOR LIVING',
  'DINING',
  'LIVING',
  'BEDROOM',
  'STUDY',
  'DESIGNER CHAIRS',
  'POOLSIDE',
  'SWING',
];

/* ---------------------------------------------------------------------------
   Products. `slide` is the page of the client deck the photo came from.
   `details` = number of close-up crops available as <id>-d1, <id>-d2.
   `focus`   = object-position for square cards.
   `wide`    = panoramic photo: its card spans two columns so the whole set shows.
--------------------------------------------------------------------------- */
const RAW = [
  /* ---------- OUTDOOR DINING ---------- */
  {
    id: 'od-round-six', slide: 4, category: 'OUTDOOR DINING', featured: 1, details: 2,
    name: 'Round Dining Set for Six', subType: 'Dining sets', seats: 6, shape: 'Round table',
    look: 'Rope weave', frame: 'Light wood tone', cushion: 'Off-white',
    includes: 'Round table and 6 armchairs',
    description: 'A pale round top on a crossed wood base, circled by six rope-wrapped armchairs with loose back and seat cushions.',
  },
  {
    id: 'od-long-ten', slide: 8, category: 'OUTDOOR DINING', details: 2, focus: '50% 62%',
    name: 'Long Slatted Table Set for Ten', subType: 'Dining sets', seats: 10, shape: 'Rectangular table',
    look: 'Slatted wood', frame: 'Natural wood tone', cushion: 'No cushions',
    includes: 'Long table and 10 chairs',
    description: 'A long slatted table with four chairs on each side and one at each end. The curved chair backs wrap round to form short arms.',
  },
  {
    id: 'od-garden-rope', slide: 1, category: 'OUTDOOR DINING', details: 1, focus: '50% 60%',
    name: 'Garden Table with Rope Armchairs', subType: 'Dining sets', seats: 8, seatsNote: 'Large table, armchairs on every side', shape: 'Square-leg table',
    look: 'Rope weave', frame: 'Warm teak tone', cushion: 'Off-white',
    includes: 'Dining table and rope armchairs',
    description: 'A broad wooden table on solid square legs, set with deep rope-back armchairs that are cushioned for long lunches.',
  },
  {
    id: 'od-charcoal-six', slide: 14, category: 'OUTDOOR DINING', details: 1, focus: '45% 70%',
    name: 'Charcoal Dining Set for Six', subType: 'Dining sets', seats: 6, shape: 'Rectangular table',
    look: 'Rope weave', frame: 'Charcoal', cushion: 'Charcoal',
    includes: 'Rectangular table and 6 armchairs',
    description: 'A slim-edged table with a stone-look top and six rope armchairs, all in one deep charcoal tone.',
  },
  {
    id: 'od-wicker-tub', slide: 6, category: 'OUTDOOR DINING', details: 2, focus: '50% 60%',
    name: 'Wood Table with Woven Tub Chairs', subType: 'Dining sets', seats: 6, shape: 'Rectangular table',
    look: 'Open wicker weave', frame: 'Warm teak tone', cushion: 'Off-white',
    includes: 'Rectangular table and 6 tub chairs',
    description: 'A clean wooden table on tapered legs with six high-backed tub chairs, woven right down to the floor.',
  },
  {
    id: 'od-slat-round', slide: 12, category: 'OUTDOOR DINING', details: 2, focus: '50% 70%',
    name: 'Slatted Round Table Set for Four', subType: 'Dining sets', seats: 4, shape: 'Round table',
    look: 'Rope weave', frame: 'Light wood tone', cushion: 'Off-white',
    includes: 'Round slatted table and 4 armchairs',
    description: 'A round slatted top on a crossed wooden base, paired with four pale rope armchairs on slim metal-look legs.',
  },
  {
    id: 'od-cone-base', slide: 7, category: 'OUTDOOR DINING', details: 2, focus: '50% 65%',
    name: 'Round Table with Ribbed Cone Base', subType: 'Dining sets', seats: 4, shape: 'Round table',
    look: 'Cord weave', frame: 'White', cushion: 'White',
    includes: 'Round pedestal table and 4 armchairs',
    description: 'A weathered-look round table on a ribbed cone base, with four white-framed armchairs and woven cord backs.',
  },
  {
    id: 'od-woven-pedestal', slide: 3, category: 'OUTDOOR DINING', details: 1, focus: '50% 60%',
    name: 'White Round Table with Woven Base', subType: 'Dining sets', seats: 4, shape: 'Round table',
    look: 'Rope weave', frame: 'Warm teak tone', cushion: 'Off-white',
    includes: 'Round table and 4 armchairs',
    description: 'A thin white top sits on a flared, woven base. The chairs pair angled wooden legs with a curved rope back.',
  },
  {
    id: 'od-pedestal-four', slide: 5, category: 'OUTDOOR DINING', details: 1, focus: '50% 60%',
    name: 'Pedestal Table Set for Four', subType: 'Dining sets', seats: 4, shape: 'Round table',
    look: 'Rope weave', frame: 'Light taupe', cushion: 'Off-white',
    includes: 'Round pedestal table and 4 armchairs',
    description: 'A clean-lined round table on a single column, with four natural-toned woven armchairs and tall back cushions.',
  },

  /* ---------- OUTDOOR LIVING ---------- */
  {
    id: 'ol-rope-wood-sofa', slide: 9, category: 'OUTDOOR LIVING', featured: 5, details: 1,
    name: 'Rope and Wood Sofa Set', subType: 'Sofa sets', seats: 5, shape: 'Sofa, chairs and table',
    look: 'Rope weave', frame: 'Warm teak tone', cushion: 'Off-white',
    includes: 'Three-seat sofa, 2 armchairs and a round coffee table',
    description: 'Rope-wrapped arms and backs on wooden plinths, with deep neutral cushions and a low round coffee table.',
  },
  {
    id: 'ol-cane-pair', slide: 18, category: 'OUTDOOR LIVING', featured: 11, details: 2, focus: '50% 82%',
    name: 'Cane-Back Armchair Pair', subType: 'Chair and table sets', seats: 2, shape: 'Chairs and table',
    look: 'Cane weave', frame: 'Warm teak tone', cushion: 'Terracotta pink',
    includes: '2 armchairs and a round side table',
    description: 'Two wooden armchairs with wide curved cane backs and dusty terracotta cushions, joined by a slim pedestal side table.',
  },
  {
    id: 'ol-woven-balcony', slide: 11, category: 'OUTDOOR LIVING', details: 2, focus: '50% 70%',
    name: 'Woven Balcony Set with Glass-Top Table', subType: 'Chair and table sets', seats: 2, shape: 'Chairs and table',
    look: 'Open wicker weave', frame: 'Dark legs', cushion: 'Off-white',
    includes: '2 lounge chairs and an hourglass side table',
    description: 'Two rounded woven chairs and an hourglass table with a glass top, shown here on a city balcony.',
  },
  {
    id: 'ol-charcoal-balcony', slide: 10, category: 'OUTDOOR LIVING', details: 1, focus: '45% 65%',
    name: 'Charcoal Balcony Chair Pair', subType: 'Chair and table sets', seats: 2, shape: 'Chairs and table',
    look: 'Rope weave', frame: 'Charcoal', cushion: 'Light grey',
    includes: '2 lounge chairs and a round side table',
    description: 'Angular dark frames with rope sides and thick light-grey cushions, plus a small round table to match.',
  },
  {
    id: 'ol-rope-tub-pair', slide: 17, category: 'OUTDOOR LIVING', details: 1, focus: '50% 75%',
    name: 'Rope Tub Chairs with Drum Table', subType: 'Chair and table sets', seats: 2, shape: 'Chairs and table',
    look: 'Rope weave', frame: 'Black legs', cushion: 'Light grey',
    includes: '2 tub chairs and a glass-top drum table',
    description: 'Two natural-toned tub chairs on black legs with a matching glass-topped drum table between them.',
  },

  /* ---------- DINING ---------- */
  {
    id: 'di-square-teak', slide: 16, category: 'DINING', wide: true, details: 1,
    name: 'Square Teak Dining Set for Eight', subType: 'Dining sets', seats: 8, shape: 'Square table',
    look: 'Slatted wood', frame: 'Warm teak tone', cushion: 'Off-white',
    includes: 'Square table and 8 chairs',
    description: 'A generous square table on four solid posts, with eight slat-back chairs, two to a side, and cushioned seats.',
  },
  {
    id: 'di-stone-round', slide: 17, category: 'DINING', details: 0, plain: true,
    name: 'Stone-Look Round Set for Four', subType: 'Dining sets', seats: 4, shape: 'Round table',
    look: 'Rope weave', frame: 'Light grey', cushion: 'Light grey',
    includes: 'Round pedestal table and 4 armchairs',
    description: 'A marbled stone-look top on a round pedestal, with four soft-grey rope chairs that angle out at the arms.',
  },
  {
    id: 'di-white-wicker', slide: 17, category: 'DINING', featured: 4, details: 1, focus: '50% 70%',
    name: 'White Wicker Round Set', subType: 'Dining sets', seats: 4, shape: 'Round table',
    look: 'Wicker weave', frame: 'White', cushion: 'Mustard',
    includes: 'Round glass-top table and 4 chairs',
    description: 'Four curved white wicker chairs with mustard seat pads around a small glass-top table with a decorative base.',
  },

  /* ---------- LIVING ---------- */
  {
    id: 'li-slatted-teak', slide: 19, category: 'LIVING', wide: true, details: 1,
    name: 'Slatted Teak Sofa Set', subType: 'Sofa sets', seats: 5, shape: 'Sofa, chairs and table',
    look: 'Slatted wood', frame: 'Warm teak frame', cushion: 'Off-white',
    includes: 'Three-seat sofa, 2 armchairs and a coffee table',
    description: 'Warm teak frames with slatted sides, neutral upholstery and a low, wide coffee table.',
  },
  {
    id: 'li-sculpted-rope', slide: 27, category: 'LIVING', details: 1, focus: '50% 60%',
    name: 'Sculpted Rope Sofa Set', subType: 'Sofa sets', seats: 4, shape: 'Sofa, chairs and table',
    look: 'Rope weave', frame: 'Pale grey', cushion: 'Off-white',
    includes: 'Sofa, 2 armchairs and a coffee table',
    description: 'Thick rope is wrapped into flared, sculptural bases, repeated across the sofa, both armchairs and the coffee table.',
  },
  {
    id: 'li-curved-rope', slide: 20, category: 'LIVING', details: 2, focus: '50% 62%',
    name: 'Curved Rope Loveseat Set', subType: 'Sofa sets', seats: 4, shape: 'Sofa, chairs and table',
    look: 'Rope weave', frame: 'Natural', cushion: 'Beige',
    includes: 'Loveseat, 2 armchairs and a round table',
    description: 'Rounded frames strung with open rope, a compact loveseat, two chairs and a drum-shaped table.',
  },
  {
    id: 'li-corner-armchairs', slide: 26, category: 'LIVING', featured: 7, details: 1, focus: '50% 72%',
    name: 'Corner Sofa Set with Barrel Chairs', subType: 'Corner sofas', seats: 7, shape: 'L-shaped sofa',
    look: 'Rope weave', frame: 'Light wood tone', cushion: 'Cream',
    includes: 'Corner sofa, 2 barrel chairs and a coffee table',
    description: 'A long L-shaped sofa with rope ends, two rounded barrel chairs and a chunky wooden coffee table.',
  },
  {
    id: 'li-platform-sofa', slide: 24, category: 'LIVING', details: 1, plain: true,
    name: 'Platform Sofa with Rounded Base', subType: 'Sofas', seats: 3, shape: 'Straight sofa',
    look: 'Solid wood frame', frame: 'Warm teak tone', cushion: 'Beige',
    includes: 'One sofa',
    description: 'Deep cushions rest on a wooden platform with softly rounded corners and a frame that curves up around each arm.',
  },
  {
    id: 'li-modular-low', slide: 23, category: 'LIVING', details: 1, focus: '45% 60%',
    name: 'Low Modular Corner Sofa', subType: 'Corner sofas', seats: 7, shape: 'L-shaped sofa',
    look: 'Woven sides', frame: 'Light wood tone', cushion: 'Beige',
    includes: 'Corner sofa and a low platform table',
    description: 'A low-slung corner sofa with woven outer sides and loose scatter cushions, set around a wide slatted table.',
  },
  {
    id: 'li-circular', slide: 25, category: 'LIVING', details: 0, focus: '50% 60%',
    name: 'Circular Sectional with Round Table', subType: 'Corner sofas', seats: 8, shape: 'Curved sofa',
    look: 'Rope weave', frame: 'Charcoal', cushion: 'Sage grey',
    includes: 'Curved sofa sections, 2 footstools, 2 side tables and a round table',
    description: 'Curved sofa sections and two wedge footstools form a near-complete circle around a dark marbled table, with matching side tables built in between.',
  },
  {
    id: 'li-slatted-bench', slide: 21, category: 'LIVING', details: 1, focus: '42% 70%',
    name: 'Slatted Bench Sofa Set', subType: 'Sofa sets', seats: 4, shape: 'Sofa, chairs and table',
    look: 'Slatted wood', frame: 'Golden wood tone', cushion: 'Beige',
    includes: 'Two-seat bench, 2 armchairs and a coffee table',
    description: 'A classic slatted bench with two matching armchairs and a coffee table, finished with simple seat pads.',
  },
  {
    id: 'li-charcoal-balcony', slide: 22, category: 'LIVING', details: 1, focus: '50% 72%',
    name: 'Charcoal Rope Balcony Sofa Set', subType: 'Sofa sets', seats: 4, shape: 'Sofa, chairs and table',
    look: 'Rope weave', frame: 'Charcoal', cushion: 'Cream',
    includes: 'Loveseat, 2 armchairs and a coffee table',
    description: 'Dark rope frames set against cream cushions, in a four-piece layout, shown here on a balcony.',
  },
  {
    id: 'li-dark-wicker', slide: 28, category: 'LIVING', details: 1, focus: '50% 65%',
    name: 'Dark Wicker Corner Sofa Set', subType: 'Corner sofas', seats: 6, shape: 'L-shaped sofa',
    look: 'Wicker weave', frame: 'Dark brown', cushion: 'Beige',
    includes: 'Corner sofa and a square coffee table',
    description: 'A generous corner sofa in close-woven dark wicker with plump beige cushions and a square table with a lower shelf.',
  },

  {
    id: 'li-walnut-sofa', indoor: true, page: 5, category: 'LIVING', featured: 3, details: 1,
    name: 'Contemporary Three-Seater Sofa', subType: 'Sofas', seats: 3, shape: 'Straight sofa',
    look: 'Walnut / warm timber', frame: 'Walnut tone', cushion: 'Sand',
    includes: 'One sofa',
    description: 'A three-seater for indoors, with sculpted timber arms that loop down into the legs and neutral upholstered cushions.',
  },
  {
    id: 'li-organic-coffee-table', indoor: true, page: 8, category: 'LIVING', featured: 9, details: 1,
    name: 'Sculptural Coffee Table', subType: 'Tables', seats: null, shape: 'Rectangular table',
    look: 'Walnut / warm timber', frame: 'Walnut tone', cushion: null,
    includes: 'One coffee table',
    description: 'A low statement table for indoors. The thick top rests on an organic timber base, carved open like branches.',
  },
  {
    id: 'li-round-side-table', indoor: true, page: 3, category: 'LIVING', details: 1,
    name: 'Accent Side Table', subType: 'Tables', seats: null, shape: 'Round table',
    look: 'Walnut / warm timber', frame: 'Walnut tone', cushion: null,
    includes: 'One side table',
    description: 'A sculptural side table for indoors, with a rounded top on curved wooden legs that meet at the centre.',
  },

  /* ---------- BEDROOM ---------- */
  {
    id: 'br-walnut-bed', indoor: true, page: 4, category: 'BEDROOM', featured: 2, details: 1, focus: '56% 50%',
    name: 'Upholstered Bed', subType: 'Beds', seats: null, shape: 'Double bed',
    look: 'Walnut / warm timber', frame: 'Walnut tone', cushion: 'Neutral fabric',
    includes: 'One bed frame with upholstered headboard',
    description: 'A warm wood frame that sweeps up around a tall, softly upholstered headboard, for a calm bedroom.',
  },

  /* ---------- STUDY ---------- */
  {
    id: 'st-executive-desk', indoor: true, page: 6, category: 'STUDY', featured: 6, details: 1,
    name: 'Executive Desk with Chair', subType: 'Desks', seats: 1, shape: 'Rectangular desk',
    look: 'Walnut / warm timber', frame: 'Walnut tone', cushion: 'Neutral fabric',
    includes: 'Desk with side storage and a matching chair',
    description: 'A walnut-finish desk with drawers built into the sides, paired with a curved-back upholstered chair.',
  },

  /* ---------- DESIGNER CHAIRS ---------- */
  {
    id: 'dc-sage-armchair', slide: 15, category: 'DESIGNER CHAIRS', featured: 8, details: 0,
    name: 'Sage Rope Armchair', subType: 'Armchairs', seats: 1, shape: 'High back',
    look: 'Rope weave', frame: 'Warm teak tone', cushion: 'Beige',
    includes: 'One chair with back pillow',
    description: 'A high, sweeping back in sage-green rope on tapered wooden legs, with a seat cushion and soft back pillow.',
  },
  {
    id: 'dc-open-weave', slide: 15, category: 'DESIGNER CHAIRS', details: 0,
    name: 'Open-Weave Tub Chair', subType: 'Armchairs', seats: 1, shape: 'Tub',
    look: 'Open wicker weave', frame: 'Dark legs', cushion: 'Beige',
    includes: 'One chair',
    description: 'A rounded tub in a loose, irregular natural weave, lifted on slim dark legs.',
  },
  {
    id: 'dc-barrel', slide: 15, category: 'DESIGNER CHAIRS', details: 0,
    name: 'Woven Barrel Chair', subType: 'Armchairs', seats: 1, shape: 'Barrel',
    look: 'Rope weave', frame: 'Natural', cushion: 'Beige',
    includes: 'One chair',
    description: 'Vertical cords run from the arms almost to the floor, giving this chair a full, barrel-like outline.',
  },
  {
    id: 'dc-black-rope', slide: 15, category: 'DESIGNER CHAIRS', details: 0,
    name: 'Black Rope Dining Chair', subType: 'Dining chairs', seats: 1, shape: 'Curved back',
    look: 'Rope weave', frame: 'Warm teak tone', cushion: 'Beige',
    includes: 'One chair',
    description: 'A curved black rope back over warm wooden legs.',
  },
  {
    id: 'dc-curved-back', slide: 13, category: 'DESIGNER CHAIRS', details: 0, plain: true, views: true,
    name: 'Curved-Back Woven Armchair', subType: 'Dining chairs', seats: 1, shape: 'Curved back',
    look: 'Cord weave', frame: 'Light taupe', cushion: 'No cushions',
    includes: 'One chair',
    description: 'A slender taupe frame with a cord-wrapped curved back and a flat woven seat in two tones.',
  },
  {
    id: 'dc-sculpted-arm', slide: 17, category: 'DESIGNER CHAIRS', details: 0,
    name: 'Sculpted-Arm Lounge Chair', subType: 'Lounge chairs', seats: 1, shape: 'Upright lounge',
    look: 'Solid wood frame', frame: 'Walnut tone', cushion: 'Oatmeal',
    includes: 'One chair',
    description: 'Sculpted wooden arms with oval cut-outs, a softly rounded back and a thick upholstered seat.',
  },
  {
    id: 'dc-bistro', slide: 17, category: 'DESIGNER CHAIRS', details: 0, plain: true,
    name: 'Bistro Armchair', subType: 'Dining chairs', seats: 1, shape: 'Arched back',
    look: 'Two-tone weave', frame: 'Bamboo look', cushion: 'No cushions',
    includes: 'One chair (shown from two angles)',
    description: 'A café classic: an arched, bamboo-look frame with a cream and yellow checked weave on the seat and back.',
  },

  /* ---------- POOLSIDE ---------- */
  {
    id: 'po-canopy-daybed', slide: 36, category: 'POOLSIDE', featured: 10, details: 1, focus: '40% 60%',
    name: 'Canopy Daybed', subType: 'Daybeds', seats: 2, shape: 'Double daybed',
    look: 'Solid wood frame', frame: 'Warm teak tone', cushion: 'Cream',
    includes: 'Daybed with mattress, bolsters and cushions',
    description: 'A double daybed on a low wooden platform with a thick mattress and bolsters, shown beneath a curtained canopy.',
  },
  {
    id: 'po-deep-cushion', slide: 30, category: 'POOLSIDE', details: 1, focus: '60% 60%',
    name: 'Deep-Cushion Sun Lounger', subType: 'Sun loungers', seats: 1, shape: 'Reclined back',
    look: 'Solid wood frame', frame: 'Natural wood tone', cushion: 'Cream',
    includes: 'One lounger with cushion',
    description: 'A low wooden frame with a thick, one-piece cushion and a raised back for reading or resting.',
  },
  {
    id: 'po-pillow-lounger', slide: 29, category: 'POOLSIDE', details: 1, focus: '72% 60%',
    name: 'Sun Lounger with Head Pillow', subType: 'Sun loungers', seats: 1, shape: 'Adjustable back',
    look: 'Solid wood frame', frame: 'Warm teak tone', cushion: 'Beige',
    includes: 'One lounger with cushion and head pillow',
    description: 'A warm wooden lounger with a propped backrest, slim cushion and a strapped-on head pillow.',
  },
  {
    id: 'po-minimal', slide: 37, category: 'POOLSIDE', details: 2, focus: '55% 65%',
    name: 'Minimal Wood Lounger', subType: 'Sun loungers', seats: 1, shape: 'Adjustable back',
    look: 'Solid wood frame', frame: 'Natural wood tone', cushion: 'Off-white',
    includes: 'One lounger with cushion',
    description: 'Straight lines, chunky block legs and a flat fitted cushion. The back lifts on a wooden support.',
  },
  {
    id: 'po-cocoon', slide: 33, category: 'POOLSIDE', details: 0, focus: '40% 60%',
    name: 'Cocoon-Back Rope Lounger', subType: 'Sun loungers', seats: 1, shape: 'Curved back',
    look: 'Rope weave', frame: 'Warm teak tone', cushion: 'Light grey',
    includes: 'One lounger with cushions',
    description: 'A deep, curved rope back flows into a long cushioned seat, so it works as an armchair and a lounger in one.',
  },
  {
    id: 'po-woven-sling', slide: 32, category: 'POOLSIDE', details: 0, focus: '50% 50%',
    name: 'Woven-Bed Sun Lounger', subType: 'Sun loungers', seats: 1, shape: 'Adjustable back',
    look: 'Open wicker weave', frame: 'Light wood tone', cushion: 'No cushions',
    includes: 'One lounger',
    description: 'A chequered woven bed stretched over a light wooden frame, shown without a full cushion.',
  },
  {
    id: 'po-slatted', slide: 31, category: 'POOLSIDE', details: 0, focus: '35% 60%',
    name: 'Slatted Sun Lounger', subType: 'Sun loungers', seats: 1, shape: 'Adjustable back',
    look: 'Slatted wood', frame: 'Rich brown wood tone', cushion: 'Scatter cushions',
    includes: 'One lounger',
    description: 'A traditional slatted lounger with a raised back, dressed here with textured scatter cushions.',
  },
  {
    id: 'po-flat-wicker', slide: 34, category: 'POOLSIDE', details: 1, focus: '50% 58%',
    name: 'Box-Base Wicker Lounger', subType: 'Sun loungers', seats: 1, shape: 'Adjustable back',
    look: 'Wicker weave', frame: 'Dark brown', cushion: 'No cushions',
    includes: 'One lounger',
    description: 'Close-woven brown wicker wraps the whole box base, with a back that props up for reading.',
  },
  {
    id: 'po-wicker-chaise', slide: 35, category: 'POOLSIDE', details: 0, focus: '50% 40%',
    name: 'Curved-Arm Wicker Chaise', subType: 'Sun loungers', seats: 1, shape: 'With arms',
    look: 'Wicker weave', frame: 'Dark brown', cushion: 'No cushions',
    includes: 'One chaise',
    description: 'A dark woven chaise with curved arms and a gently waved bed.',
  },

  /* ---------- SWING ---------- */
  {
    id: 'sw-canopy-swing', slide: 38, category: 'SWING', featured: 12, details: 2,
    name: 'Canopy Swing Sofa', subType: 'Swings', seats: 3, shape: 'Freestanding swing',
    look: 'Rope weave', frame: 'Warm teak tone', cushion: 'Beige',
    includes: 'Swing sofa, frame, canopy and cushions',
    description: 'A cushioned swing sofa with rope-strung sides, hung from an A-shaped wooden frame under a fabric canopy.',
  },
];

const seatGroupOf = (n) => (!n ? null : n === 1 ? 'Single' : n <= 3 ? '2 to 3' : n <= 5 ? '4 to 5' : '6 or more');
const frameGroupOf = (f) => {
  const s = f.toLowerCase();
  if (/walnut/.test(s)) return 'Walnut tones';
  if (/white|pale|taupe|light grey/.test(s)) return 'White and pale';
  if (/charcoal|black|dark/.test(s)) return 'Charcoal and dark';
  if (/teak|golden|rich/.test(s)) return 'Warm teak tones';
  return 'Light and natural';
};

export const ALL_PRODUCTS = RAW.map((p) => {
  const price = p.price ?? null;
  const names = [
    p.id,
    ...Array.from({ length: p.details || 0 }, (_, i) => `${p.id}-d${i + 1}`),
    ...(p.views ? [`${p.id}-d1`] : []),
  ];
  return {
    ...p,
    price,
    priceFormatted: price ? formatINR(price) : PRICE_NOTE,
    image: `${IMG_DIR}/${p.id}-480.webp`,
    gallery: names,
    seatGroup: seatGroupOf(p.seats),
    frameGroup: frameGroupOf(p.frame),
    dimensions: p.dimensions || null,
    subtitle: p.includes,
  };
});

/** Home page selection: every range is represented */
export const FEATURED = ALL_PRODUCTS.filter((p) => p.featured).sort((a, b) => a.featured - b.featured);

/** True once at least one product has a real price */
export const HAS_PRICES = ALL_PRODUCTS.some((p) => p.price);

export const countIn = (key) =>
  key === 'ALL' ? ALL_PRODUCTS.length : ALL_PRODUCTS.filter((p) => p.category === key).length;

export const COLLECTIONS = [
  ...CATEGORY_KEYS.map((key) => ({
    id: CATEGORY_META[key].slug,
    title: CATEGORY_META[key].title,
    cover: CATEGORY_META[key].tile || CATEGORY_META[key].cover,
    category: key,
  })),
  { id: 'custom', title: 'Custom Furniture', cover: 'custom-teak-detail', category: 'CUSTOM' },
];

/* Front banners. `panel` is the solid colour beside the photo, behind the text. */
export const HERO_SLIDES = [
  {
    id: 'outdoor-living',
    image: 'hero-living',
    tallFocus: '50% 50%',
    alt: 'Curved rope loveseat set on a stone terrace overlooking the sea',
    theme: 'light',
    panel: '#ebe2d4',
    eyebrow: 'OUTDOOR COLLECTION 2026',
    titleLine1: 'Comfort, Crafted',
    titleLine2: 'for Outdoors',
    subtitle: 'Woven textures, warm teak tones and relaxed silhouettes for gardens, terraces and poolside spaces.',
    ctaLabel: 'Explore Living',
    ctaStyle: 'solid-olive',
    targetCategory: 'LIVING',
  },
  {
    id: 'poolside',
    image: 'hero-poolside',
    tallFocus: '50% 60%',
    alt: 'Canopy daybed with cream cushions beside an infinity pool',
    theme: 'dark',
    panel: '#1d3b3c',
    eyebrow: 'POOLSIDE',
    titleLine1: 'Make Space for',
    titleLine2: 'Outdoor Poolside',
    subtitle: 'Furniture designed to bring comfort and character to open-air spaces.',
    ctaLabel: 'Explore Poolside',
    ctaStyle: 'solid-gold',
    targetCategory: 'POOLSIDE',
  },
  {
    id: 'outdoor-dining',
    image: 'hero-dining',
    tallFocus: '50% 82%',
    alt: 'Long slatted table set for ten in a walled courtyard',
    theme: 'light',
    panel: '#ece1d3',
    eyebrow: 'OUTDOOR DINING',
    titleLine1: 'Room for Everyone',
    titleLine2: 'at the Table',
    subtitle: 'Sculptural tables and inviting chairs for garden, patio and terrace settings.',
    ctaLabel: 'Explore Outdoor Dining',
    ctaStyle: 'solid-olive',
    targetCategory: 'OUTDOOR DINING',
  },
  {
    id: 'first-purchase',
    image: 'hero-sunset',
    wideFocus: '50% 60%',
    tallFocus: '50% 78%',
    alt: 'Charcoal dining set for six by the sea at sunset',
    theme: 'dark',
    panel: '#33241b',
    eyebrow: 'HOTELS, RESORTS AND HOMES',
    titleLine1: 'Dining That Lasts',
    titleLine2: 'Past Sunset',
    offerBox: true,
    offerCaption: 'On Your First Purchase',
    promoCode: 'TEAK10',
    ctaLabel: 'Explore Outdoor Dining',
    ctaStyle: 'solid-gold',
    targetCategory: 'OUTDOOR DINING',
  },
];

export const RANGE_BANNERS = [
  { id: 'living', title: 'Outdoor Living', image: 'banner-living', cta: 'Explore Outdoor Living', targetCategory: 'OUTDOOR LIVING' },
  { id: 'poolside', title: 'Poolside', image: 'banner-poolside', cta: 'Explore Poolside', targetCategory: 'POOLSIDE' },
  { id: 'chairs', title: 'Designer Chairs', image: 'banner-chairs', cta: 'Explore Designer Chairs', targetCategory: 'DESIGNER CHAIRS' },
];
