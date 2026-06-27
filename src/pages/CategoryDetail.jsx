import React, { useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { ArrowLeft, ChevronLeft, ChevronRight, Calendar, BookOpen, Music } from 'lucide-react';
import { motion } from 'framer-motion';
import { useAudio } from '../components/AudioContext';
import storiesData from '../data/stories.json';

export const CategoryDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { playTrack } = useAudio();

  const currentIndex = storiesData.findIndex((s) => s.id === id);
  const story = storiesData[currentIndex];

  // Auto-play the corresponding thematic background music if it exists
  useEffect(() => {
    if (story) {
      // Map story index to sound index (first date -> index 0, beach -> index 1, etc.)
      const soundIndex = currentIndex % 3; 
      playTrack(soundIndex);
    }
  }, [id, currentIndex]);

  if (!story) {
    return (
      <div className="bg-[#0b0b0b] min-h-screen flex flex-col items-center justify-center text-white px-4">
        <h2 className="text-2xl font-bold text-rose-500">Story not found</h2>
        <Link to="/home" className="mt-4 text-white/60 hover:text-white flex items-center space-x-2">
          <ArrowLeft className="w-5 h-5" />
          <span>Back to Home</span>
        </Link>
      </div>
    );
  }

  const prevStory = storiesData[currentIndex - 1];
  const nextStory = storiesData[currentIndex + 1];

  return (
    <div className="bg-[#0b0b0b] min-h-screen text-white pb-32">
      {/* Banner Image */}
      <div className="relative h-[55vh] md:h-[65vh] w-full flex items-end">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-40 scale-100"
          style={{ backgroundImage: `url('${story.coverImage}')` }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0b0b0b] via-[#0b0b0b]/30 to-transparent" />
        
        {/* Navigation Overlays */}
        <div className="absolute top-24 left-4 md:left-8 z-30">
          <button
            onClick={() => navigate('/home')}
            className="flex items-center space-x-2 bg-black/60 hover:bg-black/80 px-4 py-2 rounded-full text-white/80 hover:text-white backdrop-blur-sm transition-all cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span className="text-xs md:text-sm font-semibold">Back to Home</span>
          </button>
        </div>

        {/* Header Text */}
        <div className="relative z-20 max-w-4xl px-4 md:px-8 pb-8 md:pb-12 select-none">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-3"
          >
            <div className="flex items-center space-x-2.5 text-rose-400 text-xs md:text-sm font-semibold uppercase tracking-wider">
              <Calendar className="w-4 h-4" />
              <span>{story.date}</span>
              <span>•</span>
              <Music className="w-4 h-4 text-pink-500" />
              <span className="text-[11px] text-pink-500 lowercase">Playing theme song...</span>
            </div>

            <h1 className="text-4xl md:text-6xl font-extrabold tracking-tighter leading-tight font-serif text-white">
              {story.title}
            </h1>

            <p className="text-white/60 text-sm md:text-base italic max-w-xl">
              "{story.subtitle}"
            </p>
          </motion.div>
        </div>
      </div>

      {/* Main Text Content */}
      <div className="max-w-4xl mx-auto px-4 md:px-8 mt-12 grid grid-cols-1 md:grid-cols-3 gap-10">
        {/* Story Text */}
        <div className="md:col-span-2 space-y-6">
          <div className="flex items-center space-x-2.5 text-rose-500 mb-2">
            <BookOpen className="w-5 h-5" />
            <span className="text-sm font-bold uppercase tracking-widest">Our Chapter</span>
          </div>
          
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="text-white/90 leading-relaxed text-base md:text-lg space-y-4 whitespace-pre-line"
          >
            {story.content}
          </motion.div>
        </div>

        {/* Side Details / Image Mini-Grid */}
        <div className="space-y-6">
          <h3 className="text-lg font-bold text-white/90 border-b border-white/10 pb-2">Moments Snaps</h3>
          <div className="grid grid-cols-2 gap-3">
            {story.images && story.images.map((img, i) => (
              <motion.div
                key={i}
                className="rounded-lg overflow-hidden h-28 md:h-36 bg-white/5 border border-white/5 cursor-pointer relative group"
                whileHover={{ scale: 1.05 }}
              >
                <img src={img} alt={`snap-${i}`} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
              </motion.div>
            ))}
            {/* Fallback placeholder if no images */}
            {(!story.images || story.images.length === 0) && (
              <div className="col-span-2 text-center text-white/30 text-xs py-10 glass-card rounded-lg">
                No extra photos added.
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Navigation Buttons for Previous / Next Stories */}
      <div className="max-w-4xl mx-auto px-4 md:px-8 mt-16 border-t border-white/10 pt-8 flex items-center justify-between">
        {prevStory ? (
          <button
            onClick={() => navigate(`/story/${prevStory.id}`)}
            className="flex items-center space-x-2.5 text-white/60 hover:text-white transition duration-300 group cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
            <div className="text-left">
              <p className="text-[10px] uppercase text-white/40 font-bold">Previous Episode</p>
              <p className="text-sm font-semibold truncate max-w-[120px] md:max-w-[200px]">{prevStory.title}</p>
            </div>
          </button>
        ) : (
          <div />
        )}

        {nextStory ? (
          <button
            onClick={() => navigate(`/story/${nextStory.id}`)}
            className="flex items-center space-x-2.5 text-white/60 hover:text-white transition duration-300 group cursor-pointer text-right"
          >
            <div className="text-right">
              <p className="text-[10px] uppercase text-white/40 font-bold">Next Episode</p>
              <p className="text-sm font-semibold truncate max-w-[120px] md:max-w-[200px]">{nextStory.title}</p>
            </div>
            <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
        ) : (
          <div />
        )}
      </div>
    </div>
  );
};
