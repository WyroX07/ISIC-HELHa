// Type Definitions for ISIC Website

export interface NavItem {
  label: string;
  href: string;
  icon?: string;
  submenu?: NavItem[];
}

// Gender for role titles
export type Gender = 'M' | 'F';

// Role configuration with gendered titles
export interface RoleConfig {
  id: string;
  titleMale: string;     // e.g., "Président", "Trésorier", "Barman"
  titleFemale: string;   // e.g., "Présidente", "Trésorière", "Barmaid"
  order: number;         // For custom ordering
}

// Predefined roles for committees
export const TOGE_ROLES: RoleConfig[] = [
  { id: 'president', titleMale: 'Président', titleFemale: 'Présidente', order: 1 },
  { id: 'vice-president', titleMale: 'Vice-Président', titleFemale: 'Vice-Présidente', order: 2 },
  { id: 'treasurer', titleMale: 'Trésorier', titleFemale: 'Trésorière', order: 3 },
  { id: 'secretary', titleMale: 'Secrétaire', titleFemale: 'Secrétaire', order: 4 },
  { id: 'barman', titleMale: 'Barman', titleFemale: 'Barmaid', order: 5 },
  { id: 'sport', titleMale: 'Sport', titleFemale: 'Sport', order: 6 },
  { id: 'folklore', titleMale: 'Folklore', titleFemale: 'Folklore', order: 7 },
  { id: 'culture', titleMale: 'Culture', titleFemale: 'Culture', order: 8 },
  { id: 'relex', titleMale: 'Relex', titleFemale: 'Relex', order: 9 },
];

export const REGIONAL_ROLES: RoleConfig[] = [
  { id: 'president', titleMale: 'Président', titleFemale: 'Présidente', order: 1 },
  { id: 'treasurer', titleMale: 'Trésorier', titleFemale: 'Trésorière', order: 2 },
  { id: 'secretary', titleMale: 'Secrétaire', titleFemale: 'Secrétaire', order: 3 },
  { id: 'barman', titleMale: 'Barman', titleFemale: 'Barmaid', order: 4 },
  { id: 'relex', titleMale: 'Relex', titleFemale: 'Relex', order: 5 },
];

export interface CommitteeMember {
  roleId: string;        // Reference to RoleConfig id
  name: string;
  gender: Gender;        // To determine which title to display
  photo?: string;
  bio?: string;
  socials?: {
    instagram?: string;
    facebook?: string;
  };
}

export interface Committee {
  id: string;
  title: string;
  type: 'toge' | 'regional';
  year: string;          // e.g., "2024-2025"
  photo: string;         // Group photo
  members: CommitteeMember[];
  roles: RoleConfig[];   // Custom roles (can be modified)
  description?: string;
}

export interface Event {
  id: string;
  title: string;
  date: string;              // ISO date string
  endDate?: string;          // For multi-day events
  description: string;
  shortDescription?: string; // For cards/previews
  image: string;             // Main event poster/image
  gallery?: string[];        // Additional photos
  location?: string;
  price?: string;
  ticketLink?: string;
  facebookEvent?: string;
  category?: 'soiree' | 'cantus' | 'bleusaille' | 'sport' | 'culture' | 'autre';
  published: boolean;        // Draft or published
}

export interface HistoryTimelineItem {
  year: string;
  title: string;
  description: string;
  image?: string;
}

export interface ButtonProps {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  href?: string;
  onClick?: () => void;
  className?: string;
}

export interface CardProps {
  type?: 'event' | 'member' | 'regional';
  title: string;
  description?: string;
  image?: string;
  href?: string;
  className?: string;
}
