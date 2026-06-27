import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CONFIG } from '../config';

export const IntroAnimation = ({ onComplete }) => {
  const [stage, setStage] = useState(0); // 0: Silence, 1: Logo enters, 2: Glow/Boom, 3: Fade out

  useEffect(() => {
    // Play Netflix TUDUM sound
    const sound = new Audio('/netflix-sound.mp3');
    sound.volume = 0.8;
    sound.play().catch((err) => console.log("Sound play error:", err));

    // 0 -> 1: Logo enters
    const t1 = setTimeout(() => setStage(1), 500);
    // 1 -> 2: Glow & Boom particle blast
    const t2 = setTimeout(() => setStage(2), 2200);
    // 2 -> 3: Fade out entire screen
    const t3 = setTimeout(() => setStage(3), 3600);
    // 3 -> completion trigger
    const t4 = setTimeout(() => {
      onComplete();
    }, 4500);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      clearTimeout(t4);
      sound.pause();
      sound.src = '';
    };
  }, [onComplete]);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#050505] overflow-hidden">
      <AnimatePresence>
        {stage === 1 && (
          <motion.div
            initial={{ scale: 0.8, opacity: 0, letterSpacing: '10px' }}
            animate={{ 
              scale: 1, 
              opacity: 1, 
              letterSpacing: '0px'
            }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.5, ease: 'easeOut' }}
            className="flex flex-col items-center"
          >
            <h1 className="text-7xl md:text-8xl font-black text-[#E50914] tracking-tighter select-none font-serif">
              {CONFIG.appName}
            </h1>
            <div className="w-16 h-1 bg-[#E50914] mt-4 rounded-full" />
          </motion.div>
        )}

        {stage === 2 && (
          <div className="relative flex items-center justify-center">
            {/* The Logo with high intensity glow */}
            <motion.h1
              initial={{ scale: 1, filter: 'brightness(1)' }}
              animate={{ 
                scale: [1, 1.15, 1.05],
                filter: ['brightness(1)', 'brightness(1.8)', 'brightness(1.5)'],
                textShadow: [
                  '0 0 10px rgba(229,9,20,0.5)',
                  '0 0 40px rgba(229,9,20,1), 0 0 80px rgba(244,63,94,0.8)',
                  '0 0 20px rgba(229,9,20,0.6)'
                ]
              }}
              transition={{ duration: 1.2, ease: 'easeInOut' }}
              className="text-7xl md:text-8xl font-black text-[#E50914] tracking-tighter select-none relative z-10 font-serif"
            >
              {CONFIG.appName}
            </motion.h1>

            {/* Cinematic Radial Ripple Rings (Boom Effect) */}
            <motion.div
              className="absolute w-24 h-24 rounded-full border-4 border-pink-500 bg-pink-500/10 pointer-events-none"
              initial={{ scale: 0.5, opacity: 1 }}
              animate={{ scale: 8, opacity: 0 }}
              transition={{ duration: 1.2, ease: 'easeOut' }}
            />
            <motion.div
              className="absolute w-24 h-24 rounded-full border-2 border-red-600 bg-red-600/5 pointer-events-none"
              initial={{ scale: 0.5, opacity: 1 }}
              animate={{ scale: 12, opacity: 0 }}
              transition={{ duration: 1.5, ease: 'easeOut', delay: 0.15 }}
            />
            <motion.div
              className="absolute w-24 h-24 rounded-full border border-rose-400 pointer-events-none"
              initial={{ scale: 0.5, opacity: 0.8 }}
              animate={{ scale: 15, opacity: 0 }}
              transition={{ duration: 1.8, ease: 'easeOut', delay: 0.3 }}
            />
          </div>
        )}

        {stage === 3 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8 }}
            className="absolute inset-0 bg-black flex items-center justify-center"
          >
            {/* Ambient heartbeat sound cue overlay */}
            <div className="text-white/20 text-xs tracking-widest uppercase">
              Loading Memories...
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
