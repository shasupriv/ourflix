import React from 'react';
import { motion } from 'framer-motion';

export const FloatingHearts = () => {
  // Generate random ambient hearts
  const ambientHearts = Array.from({ length: 15 }).map((_, i) => ({
    id: i,
    x: Math.random() * 100, // % from left
    y: Math.random() * 100, // % from top
    size: 20 + Math.random() * 40,
    delay: Math.random() * 5,
    duration: 15 + Math.random() * 20,
  }));

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0 opacity-15">
      {ambientHearts.map((heart) => (
        <motion.svg
          key={heart.id}
          className="absolute"
          style={{
            left: `${heart.x}%`,
            width: `${heart.size}px`,
            height: `${heart.size}px`,
            fill: '#e50914',
          }}
          viewBox="0 0 24 24"
          initial={{ y: '110vh', opacity: 0, scale: 0.8 }}
          animate={{
            y: '-10vh',
            opacity: [0, 0.4, 0.6, 0.4, 0],
            x: [
              `${heart.x}%`,
              `${heart.x + (Math.random() * 10 - 5)}%`,
              `${heart.x + (Math.random() * 20 - 10)}%`,
              `${heart.x}%`
            ],
            scale: [0.8, 1.1, 0.9, 1]
          }}
          transition={{
            duration: heart.duration,
            repeat: Infinity,
            delay: heart.delay,
            ease: 'linear'
          }}
        >
          <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
        </motion.svg>
      ))}
    </div>
  );
};
