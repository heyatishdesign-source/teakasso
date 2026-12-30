/**
 * Every word on the About Us page. Change the text between the quote marks and save.
 */
export const ABOUT = {
  title: 'About Us',
  banner: {
    image: 'hero-dining',
    alt: 'Long slatted table with ten wooden chairs in a sunlit courtyard',
  },
  statement:
    'Teakasso was created with a simple purpose: to bring timeless teak furniture to modern homes, crafted with care and built to last.',
  statementNote:
    'From the garden table to the quiet corner of a bedroom, every range is designed for everyday living.',

  whatWeDo: {
    label: 'What we do',
    lead: 'We furnish homes, terraces, gardens and poolsides with pieces made to be lived with.',
  },
  ourTeak: {
    label: 'Our teak',
    text: [
      'Teak is naturally strong. It resists wear, weather and pests, and its colour grows richer as the years go by.',
      'Our teak frames are crafted from kiln-dried, Grade-A solid teak, so they stay steady through every season.',
    ],
  },
  madeForYou: {
    label: 'Made for your space',
    lead: 'If a piece is nearly right, we can make it yours.',
    text: ['Tell us the size, fabric or finish you have in mind and our team will contact you.'],
    link: 'Custom furniture',
  },
  ourTeam: {
    label: 'Our team',
    text: [
      'Our teak specialists are here every day, 10:00\u00a0AM to 10:00\u00a0PM, to help you choose.',
      'We deliver and install across India, and we stay with you afterwards through our 5-Year Craftsmanship Warranty.',
    ],
    link: 'Explore the collection',
  },

  /**
   * Teakasso's own certificate. It says who issues it, so nobody takes it for an outside body's.
   * If you hold a certificate from an outside body, put its name and number in `text` and `issuer`.
   */
  certificate: {
    kicker: 'Certificate',
    title: 'Teak Certified',
    titleAccent: '& Trusted',
    text: 'This certifies that our teak pieces are crafted from kiln-dried, Grade-A solid teak and backed by our 5-Year Craftsmanship Warranty.',
    issuerLabel: 'Issued by',
    issuer: 'Teakasso',
    seal: 'SOLID TEAK  •  5-YEAR WARRANTY  •  ',
  },

  closing: {
    text: 'Have a space in mind? Tell us about it, and we will help you find the piece that belongs there.',
    link: 'Contact us',
  },
};
