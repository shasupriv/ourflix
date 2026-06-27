import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Search, Heart, RefreshCw, Star } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import reasonsData from '../data/reasons.json';

export const Reasons = () => {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [flippedCards, setFlippedCards] = useState({}); // Stores flipped state: { cardId: boolean }
  const [favorites, setFavorites] = useState([]); // Stores up to 3 favorited card IDs (FIFO queue)

  const handleCardClick = (id) => {
    setFlippedCards((prev) => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  const toggleFavorite = (e, id) => {
    e.stopPropagation(); // Prevent flipping card on click
    setFavorites((prev) => {
      if (prev.includes(id)) {
        return prev.filter((item) => item !== id);
      } else {
        const next = [...prev, id];
        if (next.length > 3) {
          next.shift(); // Remove the oldest marked favorite
        }
        return next;
      }
    });
  };

  const resetAllCards = () => {
    setFlippedCards({});
  };

  const flipAllCards = () => {
    const allFlipped = {};
    filteredReasons.forEach((r) => {
      allFlipped[r.id] = true;
    });
    setFlippedCards(allFlipped);
  };

  const filteredReasons = reasonsData.filter((item) =>
    item.reason.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Filtered list of reasons that are favorited
  const favoriteReasons = reasonsData.filter((item) => favorites.includes(item.id));

  return (
    <div className="bg-[#0b0b0b] min-h-screen text-white pt-24 pb-32">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 space-y-4 md:space-y-0">
          <div>
            <button
              onClick={() => navigate('/home')}
              className="flex items-center space-x-2 text-white/60 hover:text-white transition cursor-pointer mb-2"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Home</span>
            </button>
            <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight font-serif">
              Reasons I Love You
            </h1>
            <p className="text-white/50 text-sm mt-1">
              Click on any card to reveal a reason. Mark up to 3 of them as your absolute favorites!
            </p>
          </div>

          {/* Quick Controls */}
          <div className="flex space-x-3">
            <button
              onClick={flipAllCards}
              className="bg-white/10 hover:bg-white/20 text-white font-semibold px-4 py-2 rounded-xl text-xs flex items-center space-x-1.5 cursor-pointer"
            >
              <span>Reveal All</span>
            </button>
            <button
              onClick={resetAllCards}
              className="bg-rose-600/20 hover:bg-rose-600/30 text-rose-400 font-semibold px-4 py-2 rounded-xl text-xs flex items-center space-x-1.5 cursor-pointer"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>Reset Cards</span>
            </button>
          </div>
        </div>

        {/* 💖 Favorites Row Section */}
        <div className="mb-10 p-6 rounded-3xl bg-rose-950/10 border border-rose-500/10 relative overflow-hidden">
          <div className="absolute top-0 right-0 p-4 opacity-5 pointer-events-none">
            <Heart className="w-28 h-28 text-rose-500 fill-rose-500" />
          </div>
          
          <h2 className="text-lg font-bold text-rose-400 flex items-center mb-4 select-none">
            <Heart className="w-5 h-5 mr-2 fill-rose-400" />
            <span>Your Top 3 Favorites ({favorites.length}/3)</span>
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5">
            <AnimatePresence mode="popLayout">
              {favoriteReasons.map((item) => (
                <motion.div
                  key={`fav-${item.id}`}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  className="bg-gradient-to-tr from-rose-950/30 to-red-950/30 border border-rose-500/25 p-5 rounded-2xl relative shadow-md"
                >
                  <button
                    onClick={(e) => toggleFavorite(e, item.id)}
                    className="absolute top-4 right-4 text-rose-500 hover:text-rose-400 transition"
                    title="Remove Favorite"
                  >
                    <Heart className="w-5 h-5 fill-rose-500" />
                  </button>
                  <span className="text-rose-400/80 text-[10px] font-extrabold tracking-wider uppercase font-mono">Reason #{item.id}</span>
                  <p className="text-white/95 text-sm font-medium mt-2 leading-relaxed">
                    {item.reason}
                  </p>
                </motion.div>
              ))}
            </AnimatePresence>

            {favorites.length === 0 && (
              <div className="col-span-full text-center py-6 text-white/30 text-xs italic select-none">
                Flip cards below and click the heart icon to save up to 3 favorites here!
              </div>
            )}
          </div>
        </div>

        {/* Search Input bar */}
        <div className="relative max-w-md mb-10">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/30" />
          <input
            type="text"
            placeholder="Search reasons (e.g. smile, safe, hugs)..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-12 pr-4 py-3 bg-white/5 border border-white/10 rounded-2xl text-white placeholder-white/30 focus:outline-none focus:border-[#E50914] focus:ring-1 focus:ring-[#E50914]/30 transition-all font-medium text-sm"
          />
        </div>

        {/* Flip Cards Grid */}
        <motion.div
          layout
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-5"
        >
          <AnimatePresence>
            {filteredReasons.map((item) => {
              const isFlipped = !!flippedCards[item.id];
              const isFavorite = favorites.includes(item.id);

              return (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3 }}
                  className="w-full aspect-[4/3] relative cursor-pointer select-none group"
                  onClick={() => handleCardClick(item.id)}
                  style={{ perspective: '1000px' }}
                >
                  <div
                    className={`w-full h-full relative transition-transform duration-500 ease-out`}
                    style={{
                      transformStyle: 'preserve-3d',
                      transform: isFlipped ? 'rotateY(180deg)' : 'rotateY(0deg)'
                    }}
                  >
                    
                    {/* Card Front Side */}
                    <div
                      className="absolute inset-0 rounded-2xl glass-card flex flex-col items-center justify-center p-4 border border-rose-500/10 shadow-lg text-center"
                      style={{ backfaceVisibility: 'hidden' }}
                    >
                      <div className="w-10 h-10 rounded-full bg-rose-500/15 flex items-center justify-center text-rose-500 mb-2 group-hover:scale-110 transition-transform">
                        <Heart className="w-5 h-5 fill-rose-500/10" />
                      </div>
                      <span className="text-white/40 text-[10px] font-extrabold uppercase tracking-widest">Reason</span>
                      <h4 className="text-white font-black text-2xl mt-0.5 font-serif">#{item.id}</h4>
                    </div>

                    {/* Card Back Side (Displays the Reason text) */}
                    <div
                      className="absolute inset-0 rounded-2xl bg-gradient-to-tr from-rose-950/65 to-red-950/65 border border-rose-500/30 flex items-center justify-center p-4 shadow-2xl text-center relative"
                      style={{
                        backfaceVisibility: 'hidden',
                        transform: 'rotateY(180deg)'
                      }}
                    >
                      {/* Favorite Button on Card Back */}
                      <button
                        onClick={(e) => toggleFavorite(e, item.id)}
                        className="absolute top-2.5 right-2.5 p-1 bg-black/30 rounded-full text-rose-500 hover:scale-110 active:scale-95 transition"
                        title={isFavorite ? "Remove from Favorites" : "Add to Favorites"}
                      >
                        <Heart className={`w-4 h-4 ${isFavorite ? 'fill-rose-500' : ''}`} />
                      </button>

                      <p className="text-white/95 text-xs md:text-sm font-semibold leading-relaxed px-1">
                        {item.reason}
                      </p>
                    </div>

                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {/* Empty state */}
        {filteredReasons.length === 0 && (
          <div className="text-center py-20 border-2 border-dashed border-white/10 rounded-3xl text-white/30">
            <Heart className="w-12 h-12 mx-auto mb-3 text-white/10" />
            <h3 className="text-lg font-bold">No reasons found</h3>
            <p className="text-sm mt-1">Try searching for other words like "smile" or "happy".</p>
          </div>
        )}

      </div>
    </div>
  );
};
