import React, { useState } from 'react';
import { useAudio } from './AudioContext';
import { Play, Pause, SkipForward, SkipBack, Volume2, VolumeX, Repeat, ChevronUp, ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const MusicPlayer = () => {
  const {
    currentTrack,
    isPlaying,
    progress,
    volume,
    isLooping,
    duration,
    currentTime,
    togglePlay,
    nextTrack,
    prevTrack,
    seek,
    setVolume,
    setIsLooping
  } = useAudio();

  const [isMinimized, setIsMinimized] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [prevVolume, setPrevVolume] = useState(0.8);

  if (!currentTrack) return null;

  const formatTime = (secs) => {
    if (isNaN(secs)) return '0:00';
    const minutes = Math.floor(secs / 60);
    const seconds = Math.floor(secs % 60);
    return `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;
  };

  const handleVolumeToggle = () => {
    if (isMuted) {
      setVolume(prevVolume);
      setIsMuted(false);
    } else {
      setPrevVolume(volume);
      setVolume(0);
      setIsMuted(true);
    }
  };

  const handleProgressBarChange = (e) => {
    seek(parseFloat(e.target.value));
  };

  return (
    <AnimatePresence>
      <motion.div
        className="fixed bottom-0 left-0 right-0 z-40 bg-[#0e0e0e]/95 border-t border-white/10 backdrop-blur-md px-4 py-3 md:px-8 shadow-2xl"
        initial={{ y: 150 }}
        animate={{ y: isMinimized ? 75 : 0 }}
        transition={{ type: 'spring', damping: 20, stiffness: 120 }}
      >
        {/* Toggle Minimize/Maximize button */}
        <div className="absolute top-[-24px] right-6">
          <button
            onClick={() => setIsMinimized(!isMinimized)}
            className="bg-[#0e0e0e] border-t border-x border-white/10 px-3 py-1 rounded-t-lg text-white/70 hover:text-white flex items-center space-x-1 text-xs focus:outline-none"
          >
            <span>{isMinimized ? 'Music Player' : 'Hide'}</span>
            {isMinimized ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
          </button>
        </div>

        {/* Player Layout */}
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between space-y-3 md:space-y-0">
          
          {/* Song Info */}
          <div className="flex items-center space-x-4 w-full md:w-1/4">
            <motion.img
              src={currentTrack.cover}
              alt={currentTrack.title}
              className={`w-11 h-11 rounded-md object-cover border border-white/10 ${isPlaying ? 'animate-spin-slow' : ''}`}
              style={{ animationDuration: '8s' }}
              animate={isPlaying ? { rotate: 360 } : {}}
              transition={isPlaying ? { repeat: Infinity, ease: 'linear', duration: 10 } : {}}
            />
            <div className="overflow-hidden">
              <h4 className="text-white text-sm font-semibold truncate">{currentTrack.title}</h4>
              <p className="text-white/60 text-xs truncate">{currentTrack.artist}</p>
              {currentTrack.note && (
                <p className="text-rose-500/80 text-[10px] truncate italic mt-0.5">{currentTrack.note}</p>
              )}
            </div>
          </div>

          {/* Controls & Progress bar */}
          <div className="flex flex-col items-center space-y-1.5 w-full md:w-2/4">
            <div className="flex items-center space-x-5">
              <button 
                onClick={prevTrack} 
                className="text-white/70 hover:text-white transition cursor-pointer"
                title="Previous Song"
              >
                <SkipBack className="w-5 h-5" />
              </button>

              <button
                onClick={togglePlay}
                className="bg-white hover:bg-white/90 text-black p-2 rounded-full shadow-lg transition-transform hover:scale-105 active:scale-95 cursor-pointer"
                title={isPlaying ? 'Pause' : 'Play'}
              >
                {isPlaying ? <Pause className="w-5 h-5 fill-black" /> : <Play className="w-5 h-5 fill-black" />}
              </button>

              <button 
                onClick={nextTrack} 
                className="text-white/70 hover:text-white transition cursor-pointer"
                title="Next Song"
              >
                <SkipForward className="w-5 h-5" />
              </button>

              <button
                onClick={() => setIsLooping(!isLooping)}
                className={`transition cursor-pointer ${isLooping ? 'text-rose-500' : 'text-white/50 hover:text-white'}`}
                title="Loop Track"
              >
                <Repeat className="w-4 h-4" />
              </button>
            </div>

            {/* Seek Bar */}
            <div className="flex items-center space-x-2.5 w-full">
              <span className="text-[10px] text-white/50 w-8 text-right">{formatTime(currentTime)}</span>
              <input
                type="range"
                min="0"
                max="100"
                value={progress}
                onChange={handleProgressBarChange}
                className="w-full h-1 bg-white/20 rounded-lg appearance-none cursor-pointer accent-[#E50914] focus:outline-none hover:bg-white/30"
              />
              <span className="text-[10px] text-white/50 w-8 text-left">{formatTime(duration)}</span>
            </div>
          </div>

          {/* Volume Control */}
          <div className="hidden md:flex items-center justify-end space-x-3 w-full md:w-1/4">
            <button 
              onClick={handleVolumeToggle} 
              className="text-white/70 hover:text-white cursor-pointer"
            >
              {isMuted || volume === 0 ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
            </button>
            <input
              type="range"
              min="0"
              max="1"
              step="0.05"
              value={volume}
              onChange={(e) => {
                setVolume(parseFloat(e.target.value));
                if (parseFloat(e.target.value) > 0) setIsMuted(false);
              }}
              className="w-20 h-1 bg-white/20 rounded-lg appearance-none cursor-pointer accent-[#E50914] focus:outline-none"
            />
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
};
