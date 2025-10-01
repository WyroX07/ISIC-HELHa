'use client';

import Link from 'next/link';
import { useState } from 'react';
import { NAV_ITEMS } from '@/lib/constants';
import Button from '@/components/common/Button';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSubmenu, setActiveSubmenu] = useState<string | null>(null);

  return (
    <>
      {/* Desktop Header */}
      <header className="hidden lg:block sticky top-0 z-40 bg-white/95 backdrop-blur-md shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 lg:h-20">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-3 group">
              <div className="w-12 h-12 rounded-full bg-[var(--burgundy)] flex items-center justify-center text-white font-bold text-xl group-hover:scale-110 transition-transform">
                I
              </div>
              <div>
                <h1 className="text-xl font-bold text-[var(--black)]">ISIC</h1>
                <p className="text-xs text-[var(--gray-dark)]">HELHa Mons</p>
              </div>
            </Link>

            {/* Navigation */}
            <nav className="flex items-center gap-1">
              {NAV_ITEMS.map((item) => (
                <div
                  key={item.href}
                  className="relative group"
                  onMouseEnter={() => 'submenu' in item && item.submenu && setActiveSubmenu(item.label)}
                  onMouseLeave={() => setActiveSubmenu(null)}
                >
                  <Link
                    href={item.href}
                    className="px-4 py-2 rounded-lg text-[var(--black)] font-medium hover:text-[var(--burgundy)] hover:bg-[var(--gray-light)] transition-all"
                  >
                    {item.label}
                  </Link>

                  {/* Dropdown Submenu */}
                  {'submenu' in item && item.submenu && activeSubmenu === item.label && (
                    <div className="absolute top-full left-0 mt-2 w-56 bg-white rounded-xl shadow-2xl py-2 border border-gray-100">
                      {item.submenu.map((subitem) => (
                        <div key={subitem.href}>
                          <Link
                            href={subitem.href}
                            className="block px-4 py-3 text-[var(--gray-dark)] hover:text-[var(--burgundy)] hover:bg-[var(--gray-light)] transition-colors"
                          >
                            {subitem.label}
                          </Link>
                          {/* Nested submenu (for Régionales) */}
                          {'submenu' in subitem && subitem.submenu && (
                            <div className="pl-4 bg-[var(--gray-light)]/50">
                              {subitem.submenu.map((nestedItem) => (
                                <Link
                                  key={nestedItem.href}
                                  href={nestedItem.href}
                                  className="block px-4 py-2 text-sm text-[var(--gray-dark)] hover:text-[var(--burgundy)] transition-colors"
                                >
                                  → {nestedItem.label}
                                </Link>
                              ))}
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </nav>

            {/* CTA */}
            <Button href="/contact" variant="primary" size="sm">
              Contact
            </Button>
          </div>
        </div>
      </header>

      {/* Mobile: Top Bar (minimal) */}
      <header className="lg:hidden sticky top-0 z-40 bg-white/95 backdrop-blur-md shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between h-14 sm:h-16">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-full bg-[var(--burgundy)] flex items-center justify-center text-white font-bold">
                I
              </div>
              <span className="font-bold text-lg">ISIC</span>
            </Link>

            {/* Burger menu (optional, if needed for secondary nav) */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="p-2 text-[var(--black)]"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            </button>
          </div>
        </div>
      </header>
    </>
  );
}
