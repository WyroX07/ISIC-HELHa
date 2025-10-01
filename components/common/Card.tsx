import Image from 'next/image';
import Link from 'next/link';
import { CardProps } from '@/types';

export default function Card({
  title,
  description,
  image,
  href,
  className = '',
}: CardProps) {
  const cardContent = (
    <div
      className={`group relative overflow-hidden rounded-xl bg-white shadow-lg hover:shadow-2xl transition-all duration-300 ${className}`}
    >
      {/* Image */}
      {image && (
        <div className="relative h-48 md:h-56 overflow-hidden">
          <Image
            src={image}
            alt={title}
            fill
            className="object-cover group-hover:scale-110 transition-transform duration-500"
          />
          {/* Gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        </div>
      )}

      {/* Content */}
      <div className="p-6 sm:p-7 lg:p-8">
        <h3 className="text-xl sm:text-2xl font-bold text-[var(--black)] mb-3 sm:mb-4 group-hover:text-[var(--burgundy)] transition-colors">
          {title}
        </h3>
        {description && (
          <p className="text-[var(--gray-dark)] line-clamp-3 text-sm sm:text-base leading-relaxed mb-4">
            {description}
          </p>
        )}

        {/* Hover indicator */}
        {href && (
          <div className="mt-5 flex items-center text-[var(--burgundy)] text-sm sm:text-base font-medium group-hover:translate-x-2 transition-transform">
            En savoir plus
            <svg
              className="w-4 h-4 ml-1"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 5l7 7-7 7"
              />
            </svg>
          </div>
        )}
      </div>

      {/* Top accent bar */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[var(--burgundy)] to-[var(--burgundy-light)] scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
    </div>
  );

  if (href) {
    return <Link href={href}>{cardContent}</Link>;
  }

  return cardContent;
}
