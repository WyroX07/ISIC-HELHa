// ISIC Website Constants

// Brand Colors
export const COLORS = {
  burgundy: '#6B1C3D',
  burgundyLight: '#8B2E54',
  burgundyDark: '#4A1229',
  black: '#1A1A1A',
  gold: '#D4AF37',
  white: '#FFFFFF',
  grayLight: '#F5F5F5',
  grayMedium: '#CCCCCC',
  grayDark: '#4A4A4A',
} as const;

// Contact Information
export const CONTACT = {
  email: 'contact@isic-helha.be', // Placeholder
  phone: '+32 65 XX XX XX', // Placeholder
  address: {
    street: 'Chaussée de Binche 159',
    city: 'Mons',
    zip: '7000',
    country: 'Belgique',
  },
  social: {
    instagram: 'https://www.instagram.com/cercle_isic/',
    facebook: '#', // Placeholder
    youtube: '#', // Placeholder
  },
} as const;

// Bar Information
export const BAR_INFO = {
  name: 'Bar ISIC',
  location: 'HELHa Mons',
  address: 'Chaussée de Binche 159, 7000 Mons',
  hours: {
    monday: 'Fermé',
    tuesday: '18h00 - 23h00', // Placeholder
    wednesday: '18h00 - 23h00',
    thursday: '18h00 - 23h00',
    friday: '18h00 - 02h00',
    saturday: 'Événements uniquement',
    sunday: 'Fermé',
  },
} as const;

// Navigation Items
export const NAV_ITEMS = [
  { label: 'Accueil', href: '/', icon: '🏠' },
  {
    label: 'Le Cercle',
    href: '/le-cercle',
    icon: '📖',
    submenu: [
      { label: 'Histoire', href: '/le-cercle/histoire' },
      { label: 'Comité Toge', href: '/le-cercle/comite-toge' },
      {
        label: 'Régionales',
        href: '/le-cercle/regionales',
        submenu: [
          { label: 'Boraine-Centrale', href: '/le-cercle/regionales/boraine-centrale' },
          { label: 'Frontalière', href: '/le-cercle/regionales/frontaliere' },
          { label: 'Carolo', href: '/le-cercle/regionales/carolo' },
        ],
      },
    ],
  },
  {
    label: 'Folklore',
    href: '/folklore',
    icon: '🎭',
    submenu: [
      { label: 'Chant de Cercle', href: '/folklore/chant' },
      { label: 'Symbolique de la Penne', href: '/folklore/penne' },
      { label: 'Bleusaille', href: '/folklore/bleusaille' },
    ],
  },
  { label: 'Événements', href: '/evenements', icon: '🎉' },
  { label: 'Bar', href: '/bar', icon: '🍺' },
] as const;

// Placeholder Committee Data (will be replaced by CMS)
export const COMMITTEE_TOGE_PLACEHOLDER = {
  title: 'Comité Toge 2024-2025',
  photo: '/assets/committee/toge/photo-groupe-placeholder.jpg',
  members: [
    { role: 'Président', name: 'Prénom Nom' },
    { role: 'Vice-Président', name: 'Prénom Nom' },
    { role: 'Trésorier', name: 'Prénom Nom' },
    { role: 'Secrétaire', name: 'Prénom Nom' },
    { role: 'Délégué Folklore', name: 'Prénom Nom' },
    { role: 'Délégué Bar', name: 'Prénom Nom' },
  ],
};

// Placeholder Regional Committees
export const REGIONAL_COMMITTEES_PLACEHOLDER = {
  'boraine-centrale': {
    name: 'Boraine-Centrale',
    photo: '/assets/committee/regionales/boraine-centrale/photo-groupe-placeholder.jpg',
    members: [
      { role: 'Président', name: 'Prénom Nom' },
      { role: 'Vice-Président', name: 'Prénom Nom' },
    ],
  },
  frontaliere: {
    name: 'Frontalière',
    photo: '/assets/committee/regionales/frontaliere/photo-groupe-placeholder.jpg',
    members: [
      { role: 'Président', name: 'Prénom Nom' },
      { role: 'Vice-Président', name: 'Prénom Nom' },
    ],
  },
  carolo: {
    name: 'Carolo',
    photo: '/assets/committee/regionales/carolo/photo-groupe-placeholder.jpg',
    members: [
      { role: 'Président', name: 'Prénom Nom' },
      { role: 'Vice-Président', name: 'Prénom Nom' },
    ],
  },
};
