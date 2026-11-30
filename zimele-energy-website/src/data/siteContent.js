import tanker from '../assets/images/hero-white-truck.png';
import bulk from '../assets/images/bulk-supply.webp';
import depot from '../assets/images/depot.webp';

// Keep editable copy and image choices together, rather than buried in components.
export const navigation = [
  { label: 'About Zimele', href: '#about', icon: 'corporate_fare' },
  { label: 'The model', href: '#model', icon: 'account_tree' },
  { label: 'Infrastructure', href: '#infrastructure', icon: 'factory' },
  { label: 'Our purpose', href: '#purpose', icon: 'diversity_3' },
];
export const heroSlides = [
  {
    image: tanker,
    label: 'Diesel delivery',
    alt: 'Illustrative diesel tanker at sunset, with white front panels, Zimele branding on the fuel tank and an unbranded truck cab.',
    position: 'center center',
    mobilePosition: '67% center',
  },
  {
    image: bulk,
    label: 'Bulk supply',
    alt: 'Illustrative Zimele-branded diesel delivery tanker beside bulk fuel storage tanks.',
    position: 'center center',
    mobilePosition: '70% center',
  },
  {
    image: depot,
    label: 'Storage infrastructure',
    alt: 'Illustrative Zimele-branded fuel storage infrastructure at dusk.',
    position: 'center center',
    mobilePosition: '75% center',
  },
];
export const heroCopy = {
  eyebrow: 'Diesel access. Shared progress.',
  body: 'A proposed diesel access model designed to ease upfront fuel costs for transport businesses owned by historically disadvantaged South Africans in the mining sector.',
};
export const modelCopy = {
  eyebrow: 'The model',
  title: ['A better way', 'to keep moving.'],
  paragraphs: [
    'Fuel is paid for before a load is delivered. For emerging transporters, that gap can limit the work they can take on.',
    'Zimele Energy proposes linking bulk diesel supply, on-site storage and a 60-day settlement facility through participating mines.',
  ],
};
export const processSteps = [
  {
    number: '01',
    title: 'Bulk diesel supply',
    body: 'Diesel is sourced in bulk for delivery to participating mine sites.',
  },
  {
    number: '02',
    title: 'On-site storage',
    body: 'A dedicated tank supports fuel storage, dispensing and site-level control.',
  },
  {
    number: '03',
    title: 'Transporter access',
    body: 'Participating transporters draw diesel without an upfront cash payment.',
  },
  {
    number: '04',
    title: 'Invoice settlement',
    body: 'Diesel drawn is offset against haulage invoices. The mine settles Zimele within 60 days.',
  },
];
export const infrastructureCopy = {
  eyebrow: 'On-site infrastructure',
  title: ['Storage.', 'Access.', 'Control.'],
  body: 'The proposal combines self-bunded storage with a fuel management system, bringing fuel access and reconciliation into one operating model.',
  features: [
    'Mine-controlled transporter access',
    'Invoice-linked diesel draws',
    'Site-level volume reconciliation',
  ],
};
export const purposeCopy = {
  eyebrow: 'Built for transformation',
  title: ['More opportunity.', 'More momentum.'],
  body: 'The aim is to help transport businesses owned by historically disadvantaged South Africans compete, grow their fleets and sustain jobs by reducing the upfront diesel burden.',
  closing: 'Progress that stays with the operator.',
};
