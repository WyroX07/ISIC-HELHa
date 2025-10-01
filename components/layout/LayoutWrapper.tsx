'use client';

import { useState, useEffect } from 'react';
import PageLoader from '@/components/loader/PageLoader';
import Header from '@/components/layout/Header';
import BottomTabs from '@/components/layout/BottomTabs';
import Footer from '@/components/layout/Footer';

export default function LayoutWrapper({ children }: { children: React.ReactNode }) {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Check if user has already seen the loader in this session
    const hasSeenLoader = sessionStorage.getItem('hasSeenLoader');

    if (hasSeenLoader) {
      setIsLoading(false);
    }
  }, []);

  const handleLoaderComplete = () => {
    sessionStorage.setItem('hasSeenLoader', 'true');
    setIsLoading(false);
  };

  return (
    <>
      {isLoading && <PageLoader onComplete={handleLoaderComplete} />}

      {!isLoading && (
        <>
          <Header />
          <main className="min-h-screen pb-20 lg:pb-0">{children}</main>
          <Footer />
          <BottomTabs />
        </>
      )}
    </>
  );
}
