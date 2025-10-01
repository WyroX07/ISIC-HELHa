'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { NAV_ITEMS } from '@/lib/constants';
import { motion, AnimatePresence } from 'framer-motion';

export default function BottomTabs() {
  const pathname = usePathname();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [drawerContent, setDrawerContent] = useState<typeof NAV_ITEMS[number] | null>(null);

  const handleTabClick = (item: typeof NAV_ITEMS[number]) => {
    if ('submenu' in item && item.submenu) {
      setDrawerContent(item);
      setDrawerOpen(true);
    }
  };

  const isActive = (href: string) => {
    if (href === '/') return pathname === '/';
    return pathname.startsWith(href);
  };

  return (
    <>
      {/* Bottom Navigation Bar */}
      <nav
        className="lg:hidden fixed bottom-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md border-t border-gray-200 shadow-2xl"
        style={{
          paddingBottom: 'env(safe-area-inset-bottom)',
        }}
      >
        <div className="flex justify-around items-center px-2 pt-2 pb-1">
          {NAV_ITEMS.map((item) => {
            const active = isActive(item.href);
            const hasSubmenu = 'submenu' in item && item.submenu && item.submenu.length > 0;

            return (
              <button
                key={item.href}
                onClick={() => (hasSubmenu ? handleTabClick(item) : null)}
                className={`flex flex-col items-center justify-center flex-1 py-2 px-1 rounded-lg transition-all ${
                  active
                    ? 'text-[var(--burgundy)]'
                    : 'text-[var(--gray-dark)] hover:text-[var(--burgundy)]'
                }`}
              >
                {!hasSubmenu ? (
                  <Link href={item.href} className="flex flex-col items-center w-full">
                    <span className="text-2xl mb-1">{item.icon}</span>
                    <span className="text-xs font-medium truncate max-w-full">
                      {item.label}
                    </span>
                    {active && (
                      <motion.div
                        layoutId="activeTab"
                        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-12 h-1 bg-[var(--burgundy)] rounded-t-full"
                      />
                    )}
                  </Link>
                ) : (
                  <>
                    <span className="text-2xl mb-1">{item.icon}</span>
                    <span className="text-xs font-medium truncate max-w-full">
                      {item.label}
                    </span>
                    {active && (
                      <motion.div
                        layoutId="activeTab"
                        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-12 h-1 bg-[var(--burgundy)] rounded-t-full"
                      />
                    )}
                  </>
                )}
              </button>
            );
          })}
        </div>
      </nav>

      {/* Drawer for Submenus */}
      <AnimatePresence>
        {drawerOpen && drawerContent && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setDrawerOpen(false)}
              className="lg:hidden fixed inset-0 bg-black/50 z-40"
            />

            {/* Drawer */}
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', damping: 30, stiffness: 300 }}
              className="lg:hidden fixed bottom-0 left-0 right-0 z-50 bg-white rounded-t-3xl shadow-2xl"
              style={{
                paddingBottom: 'env(safe-area-inset-bottom)',
              }}
            >
              <div className="px-6 pt-6 pb-4">
                {/* Handle bar */}
                <div className="w-12 h-1 bg-gray-300 rounded-full mx-auto mb-6" />

                {/* Title */}
                <h3 className="text-xl font-bold text-[var(--black)] mb-4">
                  {drawerContent.label}
                </h3>

                {/* Submenu items */}
                <div className="space-y-2 max-h-[60vh] overflow-y-auto">
                  {'submenu' in drawerContent && drawerContent.submenu?.map((subitem) => (
                    <div key={subitem.href}>
                      <Link
                        href={subitem.href}
                        onClick={() => setDrawerOpen(false)}
                        className="block px-4 py-4 rounded-xl text-[var(--gray-dark)] hover:bg-[var(--gray-light)] hover:text-[var(--burgundy)] transition-all font-medium"
                      >
                        {subitem.label}
                      </Link>

                      {/* Nested submenu (for Régionales) */}
                      {'submenu' in subitem && subitem.submenu && (
                        <div className="pl-4 space-y-1 mt-1">
                          {subitem.submenu.map((nestedItem) => (
                            <Link
                              key={nestedItem.href}
                              href={nestedItem.href}
                              onClick={() => setDrawerOpen(false)}
                              className="block px-4 py-3 rounded-lg text-sm text-[var(--gray-dark)] hover:bg-[var(--burgundy)]/10 hover:text-[var(--burgundy)] transition-all"
                            >
                              → {nestedItem.label}
                            </Link>
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
