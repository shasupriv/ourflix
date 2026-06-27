import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, RefreshCw } from 'lucide-react';

export const Ending = () => {
  const navigate = useNavigate();
  const [stage, setStage] = useState(0); // 0: Twinkling Stars, 1: "The End?", 2: Fade to silence, 3: "Our Story Continues..."
  const [stars, setStars] = useState([]);

  // Generate random stars for the background
  useEffect(() => {
    const starArray = Array.from({ length: 80 }).map((_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: 1 + Math.random() * 3,
      delay: Math.random() * 3,
      duration: 2 + Math.random() * 3
    }));
    setStars(starArray);
  }, []);

  useEffect(() => {
    // 0 -> 1: Show "The End?"
    const t1 = setTimeout(() => setStage(1), 1000);
    // 1 -> 2: Fade out "The End?"
    const t2 = setTimeout(() => setStage(2), 4000);
    // 2 -> 3: Show "Our Story Continues..."
    const t3 = setTimeout(() => setStage(3), 5500);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, []);

  return (
    <div className="fixed inset-0 z-50 bg-[#020202] overflow-hidden flex flex-col items-center justify-center select-none">
      
      {/* Twinkling Starfield Background */}
      <div className="absolute inset-0 z-0">
        {stars.map((star) => (
          <motion.div
            key={star.id}
            className="absolute rounded-full bg-white"
            style={{
              left: `${star.x}%`,
              top: `${star.y}%`,
              width: `${star.size}px`,
              height: `${star.size}px`,
            }}
            animate={{ opacity: [0.1, 0.9, 0.1] }}
            transition={{
              duration: star.duration,
              repeat: Infinity,
              delay: star.delay,
              ease: 'easeInOut'
            }}
          />
        ))}
      </div>

      {/* Main credit rolling content overlay */}
      <div className="relative z-10 text-center px-4">
        <AnimatePresence mode="wait">
          
          {/* STAGE 1: "The End?" */}
          {stage === 1 && (
            <motion.h2
              key="the-end"
              className="text-white text-4xl md:text-6xl font-serif italic tracking-wider filter drop-shadow-[0_0_10px_rgba(255,255,255,0.4)]"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.05 }}
              transition={{ duration: 1.5, ease: 'easeInOut' }}
            >
              The End?
            </motion.h2>
          )}

          {/* STAGE 3: "Our Story Continues..." */}
          {stage === 3 && (
            <motion.div
              key="story-continues"
              className="flex flex-col items-center space-y-8"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 2, ease: 'easeOut' }}
            >
              <div className="space-y-3">
                <h1 className="text-4xl md:text-7xl font-extrabold tracking-tight bg-gradient-to-r from-red-500 via-rose-500 to-pink-500 bg-clip-text text-transparent drop-shadow-md pb-1 font-serif">
                  Our Story Continues...
                </h1>
                <p className="text-white/60 text-sm md:text-base tracking-wide max-w-sm mx-auto leading-relaxed">
                  Thank you for being the protagonist of my life's most beautiful chapters.
                </p>
              </div>

              {/* Heart Symbol Pulsing */}
              <motion.div
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 1.2, repeat: Infinity, ease: 'easeInOut' }}
              >
                <Heart className="w-10 h-10 text-[#E50914] fill-[#E50914] drop-shadow-[0_0_15px_rgba(229,9,20,0.6)]" />
              </motion.div>

              {/* Return button */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 2, duration: 1 }}
                className="pt-8"
              >
                <button
                  onClick={() => navigate('/home')}
                  className="bg-white/10 hover:bg-white/20 border border-white/10 text-white font-semibold px-6 py-3 rounded-full text-xs flex items-center space-x-1.5 cursor-pointer shadow-md transition"
                >
                  <RefreshCw className="w-4 h-4" />
                  <span>Restart Journey</span>
                </button>
              </motion.div>
            </motion.div>
          )}

        </AnimatePresence>
      </div>

    </div>
  );
};
