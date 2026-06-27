import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Compass, Home, Heart, Sparkles, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import dreamsData from '../data/dreams.json';

export const Dreams = () => {
  const navigate = useNavigate();
  const [selectedDream, setSelectedDream] = useState(null);

  return (
    <div className="bg-[#0b0b0b] min-h-screen text-white pt-24 pb-32">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        
        {/* Header */}
        <div className="mb-10 select-none">
          <button
            onClick={() => navigate('/home')}
            className="flex items-center space-x-2 text-white/60 hover:text-white transition cursor-pointer mb-2"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Home</span>
          </button>
          <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight font-serif">
            Our Future Dreams
          </h1>
          <p className="text-white/50 text-sm mt-1">
            The plans, adventures, and milestones we will write together in the chapters ahead.
          </p>
        </div>

        {/* Dreams Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {dreamsData.map((dream, index) => (
            <motion.div
              key={dream.id}
              onClick={() => setSelectedDream(dream)}
              className="group cursor-pointer rounded-3xl overflow-hidden glass-card glass-card-hover border border-white/5 flex flex-col h-96 relative shadow-lg"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
            >
              {/* Picture banner */}
              <div className="h-[55%] relative overflow-hidden">
                <img
                  src={dream.image}
                  alt={dream.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#191919] to-transparent" />
              </div>

              {/* Text Block */}
              <div className="p-5 flex flex-col flex-grow justify-between bg-[#191919]/50">
                <div className="space-y-2">
                  <h3 className="text-white font-extrabold text-lg md:text-xl font-serif tracking-tight leading-snug group-hover:text-rose-500 transition-colors">
                    {dream.title}
                  </h3>
                  <p className="text-white/60 text-xs md:text-sm line-clamp-3 leading-relaxed">
                    {dream.description}
                  </p>
                </div>
                <div className="flex items-center space-x-1 text-xs text-rose-500 font-bold tracking-wider uppercase mt-4 select-none">
                  <span>Read Chapter →</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>

      {/* Expanded Dream Modal */}
      <AnimatePresence>
        {selectedDream && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md"
            onClick={() => setSelectedDream(null)}
          >
            <motion.div
              className="relative w-full max-w-2xl glass-panel rounded-3xl overflow-hidden glow-pink border-rose-500/20 shadow-2xl"
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              onClick={(e) => e.stopPropagation()} // prevent modal close on content click
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedDream(null)}
                className="absolute top-4 right-4 z-30 p-2 bg-black/60 hover:bg-black/80 rounded-full text-white/60 hover:text-white backdrop-blur-sm transition cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Cover banner image */}
              <div className="h-60 relative">
                <img
                  src={selectedDream.image}
                  alt={selectedDream.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0f0f0f] via-[#0f0f0f]/30 to-transparent" />
                
                <div className="absolute bottom-4 left-6 right-6">
                  <span className="text-xs text-rose-400 font-bold uppercase tracking-wider flex items-center space-x-1 mb-1">
                    <Sparkles className="w-3.5 h-3.5 fill-rose-500/10" />
                    <span>Future Dream</span>
                  </span>
                  <h2 className="text-2xl md:text-3xl font-extrabold text-white font-serif leading-tight">
                    {selectedDream.title}
                  </h2>
                </div>
              </div>

              {/* Dream Story Content */}
              <div className="p-6 md:p-8 bg-[#0f0f0f] space-y-4">
                <p className="text-rose-500/90 text-sm font-semibold italic border-l-2 border-rose-600 pl-3">
                  "{selectedDream.description}"
                </p>
                <p className="text-white/80 leading-relaxed text-sm md:text-base">
                  {selectedDream.content}
                </p>
                
                <div className="flex justify-end pt-4 border-t border-white/5">
                  <button
                    onClick={() => setSelectedDream(null)}
                    className="bg-gradient-to-r from-red-600 to-pink-600 hover:from-red-500 hover:to-pink-500 text-white font-semibold px-6 py-2 rounded-xl text-xs shadow-md transition-all cursor-pointer"
                  >
                    Close & Dream On ✨
                  </button>
                </div>
              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
