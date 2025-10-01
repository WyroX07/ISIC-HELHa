// Type Definitions for ISIC Website

export interface NavItem {
  label: string;
  href: string;
  icon?: string;
  submenu?: NavItem[];
}

export interface CommitteeMember {
  role: string;
  name: string;
  photo?: string;
  bio?: string;
  socials?: {
    instagram?: string;
    facebook?: string;
  };
}

export interface Committee {
  title: string;
  photo: string;
  members: CommitteeMember[];
  description?: string;
}

export interface Event {
  id: string;
  title: string;
  date: string;
  description: string;
  image: string;
  gallery?: string[];
  location?: string;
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
