// Event management utilities

import { Event } from '@/types';

/**
 * Example events with placeholder data
 */
export const EXAMPLE_EVENTS: Event[] = [
  {
    id: 'rentree-2024',
    title: 'Soirée de Rentrée 2024',
    date: '2024-09-15T20:00:00',
    description: `Rejoignez-nous pour la soirée de rentrée au bar ISIC !

Une soirée inoubliable pour bien démarrer l'année académique. Au programme :
- DJ Set toute la soirée
- Tarifs étudiants sur toutes les consommations
- Ambiance garantie
- Nouvelles rencontres

Venez nombreux pour célébrer le retour à l'école et faire connaissance avec les nouveaux membres du cercle !`,
    shortDescription: 'Rejoignez-nous pour la soirée de rentrée au bar ISIC. Musique, ambiance et nouvelles rencontres garanties !',
    image: '/assets/events/rentree-2024.jpg',
    location: 'Bar ISIC - HELHa Mons',
    price: '5€ (entrée + 1 conso)',
    category: 'soiree',
    published: true,
  },
  {
    id: 'cantus-octobre-2024',
    title: "Cantus d'Octobre",
    date: '2024-10-12T19:00:00',
    description: `Venez chanter les classiques du folklore estudiantin lors de notre cantus mensuel !

Le cantus est une tradition folklorique belge où les étudiants se rassemblent pour chanter des chants de cercle, boire de la bière et partager un moment convivial.

Au programme :
- Chants de cercle traditionnels
- Découverte du folklore pour les bleus
- Ambiance chaleureuse
- Consommations à prix étudiant

Débutants bienvenus ! Les paroles seront fournies.`,
    shortDescription: 'Venez chanter les classiques du folklore estudiantin lors de notre cantus mensuel.',
    image: '/assets/events/cantus-placeholder.jpg',
    location: 'Bar ISIC',
    price: 'Gratuit',
    category: 'cantus',
    published: true,
  },
  {
    id: 'bleusaille-2024',
    title: 'Bleusaille 2024',
    date: '2024-11-01T14:00:00',
    endDate: '2024-11-03T18:00:00',
    description: `Le grand week-end de baptême folklorique des nouveaux étudiants !

La bleusaille est un rituel d'intégration traditionnel qui marque l'entrée des nouveaux étudiants dans le cercle ISIC. C'est un moment unique où se mêlent traditions, défis, rires et solidarité.

Informations importantes :
- Participation sur inscription uniquement
- Weekend complet du vendredi au dimanche
- Encadrement par les anciens du cercle
- Respect et bienveillance garantis
- Souvenirs inoubliables assurés

Pour plus d'informations, contactez le délégué Folklore du comité.`,
    shortDescription: 'Baptême folklorique pour les nouveaux étudiants. Une expérience inoubliable !',
    image: '/assets/events/bleusaille-placeholder.jpg',
    location: 'Lieu tenu secret',
    price: 'Voir avec le comité',
    ticketLink: '/contact',
    category: 'bleusaille',
    published: true,
  },
  {
    id: 'soiree-halloween-2024',
    title: 'Halloween Party',
    date: '2024-10-31T21:00:00',
    description: `Soirée d'Halloween au bar ISIC !

Sortez vos meilleurs déguisements pour une soirée terrifiante... de fun !

Au programme :
- Concours du meilleur déguisement (prix à gagner)
- DJ Set thématique
- Décoration d'ambiance horrifique
- Cocktails spéciaux Halloween

Déguisement obligatoire !`,
    shortDescription: 'Soirée Halloween au bar ISIC avec concours de déguisements !',
    image: '/assets/events/halloween-placeholder.jpg',
    location: 'Bar ISIC',
    price: '8€ (entrée + 2 consos)',
    category: 'soiree',
    published: false, // Draft
  },
];

/**
 * Get upcoming events (published only)
 */
export function getUpcomingEvents(limit?: number): Event[] {
  const now = new Date();
  const upcoming = EXAMPLE_EVENTS
    .filter((event) => event.published && new Date(event.date) >= now)
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());

  return limit ? upcoming.slice(0, limit) : upcoming;
}

/**
 * Get past events (published only)
 */
export function getPastEvents(limit?: number): Event[] {
  const now = new Date();
  const past = EXAMPLE_EVENTS
    .filter((event) => event.published && new Date(event.date) < now)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  return limit ? past.slice(0, limit) : past;
}

/**
 * Get events by category
 */
export function getEventsByCategory(category: Event['category']): Event[] {
  return EXAMPLE_EVENTS.filter((event) => event.category === category && event.published);
}

/**
 * Format event date for display
 */
export function formatEventDate(dateString: string, locale: string = 'fr-BE'): string {
  const date = new Date(dateString);
  return new Intl.DateTimeFormat(locale, {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(date);
}

/**
 * Format event date range for multi-day events
 */
export function formatEventDateRange(startDate: string, endDate: string, locale: string = 'fr-BE'): string {
  const start = new Date(startDate);
  const end = new Date(endDate);

  const startFormatted = new Intl.DateTimeFormat(locale, {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    hour: '2-digit',
    minute: '2-digit',
  }).format(start);

  const endFormatted = new Intl.DateTimeFormat(locale, {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    hour: '2-digit',
    minute: '2-digit',
  }).format(end);

  return `${startFormatted} - ${endFormatted}`;
}
