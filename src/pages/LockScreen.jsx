import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Lock, Unlock, KeyRound } from 'lucide-react';
import { CONFIG } from '../config';

export const LockScreen = ({ onUnlock }) => {
  const [password, setPassword] = useState('');
  const [error, setError] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [isUnlocked, setIsUnlocked] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (password.toLowerCase().trim() === CONFIG.secretCode.toLowerCase()) {
      setIsUnlocked(true);
      setError(false);
      // Wait for unlock animation to complete before navigating/calling parent callback
      setTimeout(() => {
        onUnlock();
      }, 1000);
    } else {
      setError(true);
      setErrorMessage("Wrong code ❤️ Try remembering our memories.");
      // Reset shake after animation
      setTimeout(() => setError(false), 500);
    }
  };

  return (
    <div className="relative min-h-screen w-full flex items-center justify-center bg-[#0b0b0b] overflow-hidden">
      {/* Blurred romantic background image overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center filter blur-lg scale-105 opacity-30 transition-all duration-1000"
        style={{ backgroundImage: `url('https://images.unsplash.com/photo-1518199266791-5375a83190b7?w=1600&auto=format&fit=crop&q=80')` }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#0b0b0b] via-[#0b0b0b]/80 to-[#0b0b0b]" />

      <motion.div
        className={`relative z-10 w-full max-w-md p-8 mx-4 glass-panel rounded-3xl glow-red border-white/5 text-center ${error ? 'animate-shake' : ''}`}
        initial={{ opacity: 0, y: 50, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
      >
        {/* App Title */}
        <h1 className="text-5xl font-extrabold tracking-tighter text-[#E50914] mb-2 animate-logo-glow">
          {CONFIG.appName}
        </h1>
        <p className="text-white/60 text-sm font-medium tracking-wide uppercase mb-8">
          Only one person has access to this story.
        </p>

        {/* Animated Lock Icon */}
        <div className="flex justify-center mb-8">
          <motion.div
            className={`w-20 h-20 rounded-full flex items-center justify-center border-2 ${
              isUnlocked 
                ? 'border-emerald-500 bg-emerald-500/10 text-emerald-400' 
                : error 
                  ? 'border-rose-600 bg-rose-600/10 text-rose-500' 
                  : 'border-rose-500/40 bg-rose-500/5 text-rose-400'
            }`}
            animate={isUnlocked ? { scale: [1, 1.2, 1], rotate: [0, 360, 360] } : {}}
            transition={{ duration: 0.8 }}
          >
            {isUnlocked ? (
              <Unlock className="w-8 h-8" />
            ) : (
              <Lock className="w-8 h-8" />
            )}
          </motion.div>
        </div>

        {/* Password input form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="relative">
            <KeyRound className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/40" />
            <input
              type="password"
              placeholder="Enter our secret code..."
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full pl-12 pr-4 py-3.5 bg-black/40 border border-white/10 rounded-2xl text-white placeholder-white/30 text-center text-lg focus:outline-none focus:border-[#E50914] focus:ring-1 focus:ring-[#E50914]/40 transition-all font-medium"
            />
          </div>

          <button
            type="submit"
            className="w-full py-3.5 bg-gradient-to-r from-red-600 to-pink-600 hover:from-red-500 hover:to-pink-500 text-white font-semibold rounded-2xl text-lg shadow-[0_4px_20px_rgba(229,9,20,0.3)] hover:shadow-[0_4px_25px_rgba(229,9,20,0.5)] active:scale-[0.98] transition-all cursor-pointer"
          >
            Unlock Memories
          </button>
        </form>

        {/* Error message */}
        {errorMessage && !isUnlocked && (
          <motion.p
            className="mt-6 text-rose-400 text-sm font-semibold"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            {errorMessage}
          </motion.p>
        )}
      </motion.div>
    </div>
  );
};
