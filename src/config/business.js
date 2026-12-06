/**
 * Centralized Business Configuration
 * Update these placeholder values with verified business details before launch.
 */
export const BUSINESS_CONFIG = {
  brandName: 'NS Crackers',
  shortName: 'NS',
  tagline: 'Celebrate with a Burst of Joy',
  establishedYear: 1998, // Placeholder — replace with verified founding year
  yearsExperiencePlaceholder: '25+', // Placeholder — replace with verified metric
  isPlaceholderNotice: true,

  // Contact & Location Placeholders (replace with verified details)
  contact: {
    addressLine1: '[Shop Address Line 1 — Placeholder]',
    addressLine2: '[City, State, PIN Code — India]',
    phone: '+91 [00000 00000] (Placeholder)',
    email: 'hello@example-fireworks-brand.in',
    openingHours: [
      { day: 'Monday – Saturday', hours: '10:00 AM – 8:30 PM (Placeholder)' },
      { day: 'Sunday', hours: '11:00 AM – 7:00 PM (Placeholder)' },
      { day: 'Festive Season', hours: 'Extended Hours — As Per Local Guidelines' },
    ],
    mapEmbedUrl: '', // Add verified Google Maps Embed URL when ready
    coordinatesLabel: '[Store Coordinates / Landmark Placeholder]',
  },

  // Official Social Media Links (replace '#' with verified profile URLs)
  socials: [
    { name: 'Instagram', handle: '@nscrackers', url: '#instagram-placeholder' },
    { name: 'Facebook', handle: 'NS Crackers', url: '#facebook-placeholder' },
    { name: 'YouTube', handle: 'NS Crackers Celebrations', url: '#youtube-placeholder' },
  ],

  // Legal / Governance Placeholders
  legal: {
    entityName: '[Registered Business Name — Placeholder]',
    jurisdiction: '[City / State, India — Placeholder]',
    lastUpdated: 'Draft — Pending Business & Legal Review',
  },

  // Optional Backend Enquiry Endpoint (leave empty for standalone frontend mode)
  enquiryApiEndpoint: '',
};

export const NAV_LINKS = [
  { label: 'Home', path: '/' },
  { label: 'About', path: '/about' },
  { label: 'Collections', path: '/collection' },
  { label: 'Gallery', path: '/gallery' },
  { label: 'Safety', path: '/safety' },
  { label: 'Contact', path: '/contact' },
];

