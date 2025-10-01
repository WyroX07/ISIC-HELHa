import Image from 'next/image';
import { Committee } from '@/types';
import { getRoleTitle, sortMembersByRole } from '@/lib/committees';

interface CommitteeCardProps {
  committee: Committee;
  reverse?: boolean; // For alternating layout
}

export default function CommitteeCard({ committee, reverse = false }: CommitteeCardProps) {
  // Sort members by role order
  const sortedMembers = sortMembersByRole(committee.members, committee.roles);
  return (
    <div
      className={`flex flex-col ${
        reverse ? 'lg:flex-row-reverse' : 'lg:flex-row'
      } gap-8 items-center bg-white rounded-2xl shadow-xl overflow-hidden p-6 lg:p-8`}
    >
      {/* Photo de groupe */}
      <div className="w-full lg:w-3/5 relative">
        <div className="relative aspect-[4/3] rounded-xl overflow-hidden shadow-lg">
          <Image
            src={committee.photo}
            alt={committee.title}
            fill
            className="object-cover"
          />
          {/* Burgundy overlay on hover */}
          <div className="absolute inset-0 bg-[var(--burgundy)] opacity-0 hover:opacity-10 transition-opacity duration-300" />
        </div>
      </div>

      {/* Liste des membres */}
      <div className="w-full lg:w-2/5">
        <h3 className="text-2xl md:text-3xl font-bold text-[var(--black)] mb-6 border-b-4 border-[var(--burgundy)] pb-3">
          {committee.title}
        </h3>

        {committee.description && (
          <p className="text-[var(--gray-dark)] mb-6 leading-relaxed">
            {committee.description}
          </p>
        )}

        <ul className="space-y-3">
          {sortedMembers.map((member, index) => {
            const roleTitle = getRoleTitle(member.roleId, member.gender, committee.roles);

            return (
              <li
                key={index}
                className="flex items-start group hover:translate-x-2 transition-transform duration-200"
              >
                {/* Bullet point */}
                <span className="inline-block w-2 h-2 bg-[var(--burgundy)] rounded-full mt-2 mr-3 flex-shrink-0 group-hover:scale-150 transition-transform" />

                {/* Member info */}
                <div>
                  <span className="font-bold text-[var(--burgundy)] text-lg">
                    {roleTitle}
                  </span>
                  <span className="text-[var(--gray-dark)] mx-2">•</span>
                  <span className="text-[var(--black)] font-medium">
                    {member.name}
                  </span>
                </div>
              </li>
            );
          })}
        </ul>

        {/* Optional: Social links or contact info */}
        {committee.members.some((m) => m.socials) && (
          <div className="mt-6 pt-6 border-t border-gray-200">
            <p className="text-sm text-[var(--gray-dark)] mb-3">Nous contacter :</p>
            <div className="flex gap-3">
              {/* Instagram icon example */}
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-[var(--gray-light)] flex items-center justify-center hover:bg-[var(--burgundy)] hover:text-white transition-colors"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                </svg>
              </a>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
