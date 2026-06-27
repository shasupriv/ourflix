import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, X } from 'lucide-react';

const sweetMessages = [
  "You make my heart skip a beat every single time you look at me.",
  "In a room full of art, I'd still stare at you.",
  "You are my favorite place to go when my mind searches for peace.",
  "I love you more than pizza, and that's saying a lot!",
  "Thank you for being my constant, my calm, and my greatest adventure.",
  "You are my absolute favorite human bean. 🫘",
  "If I could write our story, it would be a bestseller that never ends.",
  "You have my whole heart for my whole life.",
  "Just a reminder: you are loved, you are appreciated, and you are my world.",
  "I am so incredibly proud of you and the person you are.",
  "You are my favorite notification. 📱",
  "No matter where we go, home is wherever you are."
];

export const FloatingEasterEgg = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState('');
  const [pulse, setPulse] = useState(true);

  const handleOpen = () => {
    const randomMsg = sweetMessages[Math.floor(Math.random() * sweetMessages.length)];
    setMessage(randomMsg);
    setIsOpen(true);
    // Trigger heart rain on clicking the easter egg!
    window.dispatchEvent(new CustomEvent('heart-rain'));
  };

  return (
    <>
      {/* Floating Heart Button */}
      <motion.button
        onClick={handleOpen}
        className="fixed bottom-24 right-6 z-40 bg-gradient-to-tr from-red-600 to-pink-500 hover:from-red-500 hover:to-pink-400 text-white p-3.5 rounded-full shadow-[0_0_15px_rgba(229,9,20,0.5)] focus:outline-none"
        initial={{ scale: 0 }}
        animate={{ 
          scale: 1,
          y: [0, -8, 0],
        }}
        transition={{
          y: {
            duration: 2,
            repeat: Infinity,
            ease: 'easeInOut'
          },
          scale: {
            duration: 0.5
          }
        }}
        whileTap={{ scale: 0.9 }}
        title="A secret surprise..."
      >
        <Heart className="w-5 h-5 fill-white" />
      </motion.button>

      {/* Message Modal */}
      <AnimatePresence>
        {isOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
            <motion.div
              className="relative w-full max-w-sm glass-panel p-8 rounded-3xl text-center glow-pink border-rose-500/20"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            >
              <button
                onClick={() => setIsOpen(false)}
                className="absolute top-4 right-4 text-white/50 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="flex justify-center mb-4">
                <Heart className="w-12 h-12 text-[#E50914] fill-[#E50914] animate-pulse" />
              </div>

              <h3 className="text-xl font-bold text-pink-400 mb-2">A Secret Message for You</h3>
              <p className="text-white/95 leading-relaxed text-lg font-medium italic">
                "{message}"
              </p>

              <button
                onClick={() => setIsOpen(false)}
                className="mt-6 bg-gradient-to-r from-red-600 to-pink-600 hover:from-red-500 hover:to-pink-500 text-white font-semibold px-6 py-2 rounded-full text-sm shadow-md"
              >
                Aww, Close ❤️
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
};
