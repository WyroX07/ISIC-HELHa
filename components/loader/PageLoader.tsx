'use client';

import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

export default function PageLoader({ onComplete }: { onComplete: () => void }) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    // Simulate loading progress
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(onComplete, 500); // Delay before hiding
          return 100;
        }
        return prev + 2; // Increase by 2% every interval
      });
    }, 30); // Update every 30ms (total ~1.5s)

    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <motion.div
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-white"
      initial={{ opacity: 1 }}
      animate={{ opacity: progress === 100 ? 0 : 1 }}
      transition={{ duration: 0.5 }}
    >
      {/* Logo Placeholder */}
      <div className="relative mb-8">
        <motion.div
          className="w-32 h-32 rounded-full border-4 border-gray-200 flex items-center justify-center"
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          {/* Logo ISIC - Placeholder (remplacer par vraie image) */}
          <svg
            width="80"
            height="80"
            viewBox="0 0 100 100"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <text
              x="50"
              y="60"
              textAnchor="middle"
              style={{
                fontFamily: 'var(--font-heading)',
                fontSize: '40px',
                fontWeight: 700,
                fill: 'var(--black)',
              }}
            >
              ISIC
            </text>
          </svg>
        </motion.div>
      </div>

      {/* Text with Fill Animation */}
      <div className="relative">
        <motion.h1
          className="text-4xl md:text-5xl font-bold tracking-wide"
          style={{ fontFamily: 'var(--font-heading)' }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.5 }}
        >
          {/* Background text (black outline) */}
          <span
            className="absolute inset-0 text-transparent"
            style={{
              WebkitTextStroke: '2px var(--black)',
            }}
          >
            ISIC-HELHa Mons
          </span>

          {/* Filling text (burgundy) */}
          <motion.span
            className="relative block overflow-hidden"
            style={{ color: 'var(--burgundy)' }}
          >
            <motion.span
              className="block"
              style={{
                clipPath: `inset(0 ${100 - progress}% 0 0)`,
              }}
            >
              ISIC-HELHa Mons
            </motion.span>
          </motion.span>
        </motion.h1>

        {/* Progress bar */}
        <div className="mt-6 w-64 h-1 bg-gray-200 rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-burgundy rounded-full"
            style={{
              width: `${progress}%`,
              backgroundColor: 'var(--burgundy)',
            }}
            transition={{ ease: 'linear' }}
          />
        </div>

        {/* Percentage */}
        <motion.p
          className="text-center mt-3 text-sm text-gray-600"
          style={{ fontFamily: 'var(--font-body)' }}
        >
          {Math.round(progress)}%
        </motion.p>
      </div>
    </motion.div>
  );
}
