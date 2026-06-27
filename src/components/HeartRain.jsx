import React, { useEffect, useState } from 'react';

export const HeartRain = () => {
  const [hearts, setHearts] = useState([]);

  useEffect(() => {
    const triggerRain = () => {
      const newHearts = Array.from({ length: 60 }).map((_, i) => ({
        id: Date.now() + i,
        x: Math.random() * 100, // percentage from left
        delay: Math.random() * 3, // seconds
        duration: 3 + Math.random() * 4, // fall duration (3 to 7 seconds)
        size: 15 + Math.random() * 25, // px
        color: ['#e50914', '#f43f5e', '#ec4899', '#f472b6', '#fda4af'][Math.floor(Math.random() * 5)]
      }));

      setHearts((prev) => [...prev, ...newHearts]);

      // Remove after they fall (max duration is 7s + 3s delay = 10s)
      setTimeout(() => {
        setHearts((prev) => prev.filter(h => !newHearts.find(nh => nh.id === h.id)));
      }, 10000);
    };

    window.addEventListener('heart-rain', triggerRain);
    return () => {
      window.removeEventListener('heart-rain', triggerRain);
    };
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-[9999] overflow-hidden">
      {hearts.map((heart) => (
        <svg
          key={heart.id}
          className="absolute heart-particle"
          style={{
            left: `${heart.x}%`,
            width: `${heart.size}px`,
            height: `${heart.size}px`,
            fill: heart.color,
            animationDelay: `${heart.delay}s`,
            animationDuration: `${heart.duration}s`,
            top: '-50px'
          }}
          viewBox="0 0 24 24"
        >
          <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
        </svg>
      ))}
    </div>
  );
};
