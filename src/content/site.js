/**
 * Site-wide brand configuration, navigation, and client placeholders.
 * No coordinates, no heading strings, no invented statistics or client names.
 */

export function isConfirmed(value) {
  return Boolean(value) && !String(value).includes('[[')
}

export const PLACEHOLDERS = {
  companyRegisteredName: '[[Registered Company Name — confirm Ltd vs Pvt Ltd]]',
  companyNumber: '[[UK Company Registration Number]]',
  headquartersAddress: '[[Registered Office Address, United Kingdom]]',
  responseHours: '[[X]]',
  email: '[[enquiries@domain.co.uk]]',
  phone: '[[+44 (0) XXXX XXXXXX]]',
  emergencyPhone: '[[+44 (0) XXXX XXXXXX (24/7)]]',
  whatsapp: '[[+44 XXXX XXXXXX]]',
  ceoName: '[[CEO Full Name]]',
  yearsExperience: null,
  surveyorsCount: null,
  portsCovered: null,
}

export const SITE = {
  name: 'Zenith Maritime Solutions',
  shortName: 'ZEMS',
  tagline: 'Navigating Expertise. Delivering Solutions.',
  positioning: 'On deck and on data.',
  country: 'United Kingdom',
  copyrightYear: 2026,
  totalServicesCount: 42,
  totalDivisionsCount: 3,
  seo: {
    defaultTitle: 'ZEMS | Marine Surveying, Vetting and Voyage Performance Consultancy, UK',
    defaultDescription:
      'UK-based maritime services company supported by a global network of experienced maritime professionals. Marine surveying, remote assurance and voyage performance.',
  },
  logos: {
    iconLight: '/zems-icon.png',
    iconDark: '/zems-icon-on-dark.png',
    fullLight: '/zems-logo-full.png',
    fullDark: '/zems-logo-full-on-dark.png',
  },
  navLinks: [
    { label: 'About', to: '/about' },
    { label: 'Services', to: '/services', hasMegaMenu: true },
    { label: 'How we work', to: '/#how-we-work' },
    { label: 'Contact', to: '/contact' },
  ],
  primaryCta: {
    label: 'Request a surveyor',
    to: '/contact',
  },
  stakeholders: [
    { id: 'shipowners', label: 'Shipowners', icon: 'Ship' },
    { id: 'managers', label: 'Ship managers and operators', icon: 'Compass' },
    { id: 'charterers', label: 'Charterers', icon: 'FileText' },
    { id: 'pi', label: 'P&I interests', icon: 'ShieldCheck' },
    { id: 'insurers', label: 'Insurers', icon: 'Scale' },
    { id: 'cargo', label: 'Cargo interests', icon: 'Package' },
    { id: 'agents', label: 'Shipping agents', icon: 'Anchor' },
  ],
  footerColumns: {
    company: [
      { label: 'About ZEMS', to: '/about' },
      { label: 'How we work', to: '/#how-we-work' },
      { label: 'CEO message', to: '/about#ceo-message' },
      { label: 'Contact', to: '/contact' },
    ],
    divisions: [
      { label: 'Surveying & Inspection', to: '/services/surveying-inspection' },
      { label: 'Assurance & Vetting', to: '/services/assurance-vetting' },
      { label: 'Voyage Performance', to: '/services/voyage-performance' },
      { label: 'All services', to: '/services' },
    ],
    byMode: [
      { label: 'Onboard attendance', to: '/services?mode=onboard' },
      { label: 'Remote assurance', to: '/services?mode=remote' },
      { label: 'Voyage data analysis', to: '/services/voyage-performance' },
      { label: 'Request a surveyor', to: '/contact' },
    ],
  },
  legalLinks: [
    { label: 'Privacy notice (UK GDPR)', to: '/contact#privacy' },
    { label: 'Scope & disclaimers', to: '/services/assurance-vetting#scope' },
  ],
}
