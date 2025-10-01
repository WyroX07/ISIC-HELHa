// Helper functions for committee management

import { Committee, CommitteeMember, RoleConfig, Gender, TOGE_ROLES, REGIONAL_ROLES } from '@/types';

/**
 * Get the display title for a role based on gender
 */
export function getRoleTitle(roleId: string, gender: Gender, roles: RoleConfig[]): string {
  const role = roles.find(r => r.id === roleId);
  if (!role) return roleId; // Fallback to roleId if not found
  return gender === 'F' ? role.titleFemale : role.titleMale;
}

/**
 * Sort members by role order
 */
export function sortMembersByRole(members: CommitteeMember[], roles: RoleConfig[]): CommitteeMember[] {
  return [...members].sort((a, b) => {
    const roleA = roles.find(r => r.id === a.roleId);
    const roleB = roles.find(r => r.id === b.roleId);

    const orderA = roleA?.order ?? 999;
    const orderB = roleB?.order ?? 999;

    return orderA - orderB;
  });
}

/**
 * Create a new custom role
 */
export function createCustomRole(
  titleMale: string,
  titleFemale: string,
  order: number
): RoleConfig {
  const id = titleMale.toLowerCase().replace(/\s+/g, '-').normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  return { id, titleMale, titleFemale, order };
}

/**
 * Example committees with placeholder data
 */
export const EXAMPLE_COMMITTEES: Committee[] = [
  {
    id: 'toge-2024-2025',
    title: 'Comité Toge 2024-2025',
    type: 'toge',
    year: '2024-2025',
    photo: '/assets/committee/toge/photo-groupe-2024.jpg',
    roles: TOGE_ROLES,
    members: [
      { roleId: 'president', name: 'Prénom Nom', gender: 'M' },
      { roleId: 'treasurer', name: 'Prénom Nom', gender: 'F' },
      { roleId: 'secretary', name: 'Prénom Nom', gender: 'F' },
      { roleId: 'barman', name: 'Prénom Nom', gender: 'M' },
      { roleId: 'sport', name: 'Prénom Nom', gender: 'M' },
      { roleId: 'folklore', name: 'Prénom Nom', gender: 'F' },
      { roleId: 'culture', name: 'Prénom Nom', gender: 'M' },
      { roleId: 'relex', name: 'Prénom Nom', gender: 'F' },
    ],
    description: 'Le comité Toge représente l\'ensemble du cercle ISIC-HELHa.',
  },
  {
    id: 'boraine-centrale-2024-2025',
    title: 'Régionale Boraine-Centrale 2024-2025',
    type: 'regional',
    year: '2024-2025',
    photo: '/assets/committee/regionales/boraine-centrale/photo-groupe-2024.jpg',
    roles: REGIONAL_ROLES,
    members: [
      { roleId: 'president', name: 'Prénom Nom', gender: 'M' },
      { roleId: 'treasurer', name: 'Prénom Nom', gender: 'F' },
      { roleId: 'secretary', name: 'Prénom Nom', gender: 'F' },
      { roleId: 'barman', name: 'Prénom Nom', gender: 'M' },
      { roleId: 'relex', name: 'Prénom Nom', gender: 'M' },
    ],
  },
  {
    id: 'frontaliere-2024-2025',
    title: 'Régionale Frontalière 2024-2025',
    type: 'regional',
    year: '2024-2025',
    photo: '/assets/committee/regionales/frontaliere/photo-groupe-2024.jpg',
    roles: REGIONAL_ROLES,
    members: [
      { roleId: 'president', name: 'Prénom Nom', gender: 'F' },
      { roleId: 'treasurer', name: 'Prénom Nom', gender: 'M' },
      { roleId: 'secretary', name: 'Prénom Nom', gender: 'F' },
      { roleId: 'barman', name: 'Prénom Nom', gender: 'F' },
      { roleId: 'relex', name: 'Prénom Nom', gender: 'M' },
    ],
  },
  {
    id: 'carolo-2024-2025',
    title: 'Régionale Carolo 2024-2025',
    type: 'regional',
    year: '2024-2025',
    photo: '/assets/committee/regionales/carolo/photo-groupe-2024.jpg',
    roles: REGIONAL_ROLES,
    members: [
      { roleId: 'president', name: 'Prénom Nom', gender: 'M' },
      { roleId: 'treasurer', name: 'Prénom Nom', gender: 'M' },
      { roleId: 'secretary', name: 'Prénom Nom', gender: 'F' },
      { roleId: 'barman', name: 'Prénom Nom', gender: 'M' },
      { roleId: 'relex', name: 'Prénom Nom', gender: 'F' },
    ],
  },
];
