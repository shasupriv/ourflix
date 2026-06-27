import React, { useRef, useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Play, Pause, Volume2, VolumeX, Maximize, Minimize } from 'lucide-react';

export const VideoPlayer = ({ src, onClose }) => {
  const videoRef = useRef(null);
  const containerRef = useRef(null);
  const controlsTimeoutRef = useRef(null);

  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [volume, setVolume] = useState(1);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const [showControls, setShowControls] = useState(true);
  const [isFullscreen, setIsFullscreen] = useState(false);

  // Auto-play when mounted
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const tryPlay = () => {
      video.play().then(() => {
        setIsPlaying(true);
      }).catch(err => {
        console.warn('Autoplay blocked:', err);
      });
    };

    video.addEventListener('loadedmetadata', () => {
      setDuration(video.duration);
      tryPlay();
    });

    video.addEventListener('timeupdate', () => {
      if (video.duration) {
        setCurrentTime(video.currentTime);
        setProgress((video.currentTime / video.duration) * 100);
      }
    });

    video.addEventListener('ended', () => {
      setIsPlaying(false);
    });

    return () => {
      video.pause();
    };
  }, []);

  // Enter native fullscreen on open
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    if (el.requestFullscreen) {
      el.requestFullscreen().catch(() => {});
    } else if (el.webkitRequestFullscreen) {
      el.webkitRequestFullscreen();
    }
  }, []);

  // Track fullscreen changes (including ESC key exits)
  useEffect(() => {
    const handleFSChange = () => {
      const fsdoc = document.fullscreenElement || document.webkitFullscreenElement;
      if (!fsdoc) {
        // User pressed ESC — close the player
        onClose();
      }
    };
    document.addEventListener('fullscreenchange', handleFSChange);
    document.addEventListener('webkitfullscreenchange', handleFSChange);
    return () => {
      document.removeEventListener('fullscreenchange', handleFSChange);
      document.removeEventListener('webkitfullscreenchange', handleFSChange);
    };
  }, [onClose]);

  const showControlsTemporarily = useCallback(() => {
    setShowControls(true);
    clearTimeout(controlsTimeoutRef.current);
    controlsTimeoutRef.current = setTimeout(() => {
      if (isPlaying) setShowControls(false);
    }, 3000);
  }, [isPlaying]);

  const togglePlay = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      video.play();
      setIsPlaying(true);
    } else {
      video.pause();
      setIsPlaying(false);
      setShowControls(true);
    }
  };

  const toggleMute = () => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = !isMuted;
    setIsMuted(!isMuted);
  };

  const handleVolumeChange = (e) => {
    const val = parseFloat(e.target.value);
    setVolume(val);
    if (videoRef.current) videoRef.current.volume = val;
    setIsMuted(val === 0);
  };

  const handleSeek = (e) => {
    const val = parseFloat(e.target.value);
    if (videoRef.current && videoRef.current.duration) {
      const time = (val / 100) * videoRef.current.duration;
      videoRef.current.currentTime = time;
      setProgress(val);
      setCurrentTime(time);
    }
  };

  const formatTime = (secs) => {
    if (isNaN(secs) || secs === Infinity) return '0:00';
    const m = Math.floor(secs / 60);
    const s = Math.floor(secs % 60);
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  };

  const handleClose = () => {
    // Exit fullscreen then close
    if (document.fullscreenElement) {
      document.exitFullscreen().finally(onClose);
    } else if (document.webkitFullscreenElement) {
      document.webkitExitFullscreen();
      onClose();
    } else {
      onClose();
    }
  };

  return (
    <AnimatePresence>
      <motion.div
        ref={containerRef}
        className="fixed inset-0 z-[9999] bg-black flex items-center justify-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onMouseMove={showControlsTemporarily}
        onTouchStart={showControlsTemporarily}
        style={{ cursor: showControls ? 'default' : 'none' }}
      >
        {/* Video element */}
        <video
          ref={videoRef}
          src={src}
          className="w-full h-full object-contain"
          onClick={togglePlay}
          playsInline
        />

        {/* Controls overlay */}
        <AnimatePresence>
          {showControls && (
            <motion.div
              className="absolute inset-0 flex flex-col justify-between pointer-events-none"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
            >
              {/* Top bar: Close button */}
              <div className="flex justify-end p-4 pointer-events-auto bg-gradient-to-b from-black/70 to-transparent">
                <button
                  onClick={handleClose}
                  className="text-white bg-black/50 hover:bg-[#E50914] p-2 rounded-full transition-all duration-200 hover:scale-110"
                  title="Close"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              {/* Center: Big play/pause tap zone */}
              <div
                className="flex-1 flex items-center justify-center pointer-events-auto cursor-pointer"
                onClick={togglePlay}
              >
                <AnimatePresence>
                  {!isPlaying && (
                    <motion.div
                      initial={{ scale: 0.5, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      exit={{ scale: 1.5, opacity: 0 }}
                      className="bg-white/20 backdrop-blur-sm rounded-full p-6"
                    >
                      <Play className="w-14 h-14 text-white fill-white" />
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Bottom bar: Controls */}
              <div className="p-4 bg-gradient-to-t from-black/80 to-transparent pointer-events-auto">
                {/* Progress bar */}
                <input
                  type="range"
                  min="0"
                  max="100"
                  step="0.1"
                  value={progress}
                  onChange={handleSeek}
                  className="w-full h-1.5 bg-white/30 rounded-full appearance-none cursor-pointer accent-[#E50914] mb-3"
                />

                <div className="flex items-center justify-between">
                  {/* Left: play/pause + volume */}
                  <div className="flex items-center space-x-4">
                    <button onClick={togglePlay} className="text-white hover:text-[#E50914] transition-colors">
                      {isPlaying
                        ? <Pause className="w-6 h-6 fill-white hover:fill-[#E50914]" />
                        : <Play className="w-6 h-6 fill-white hover:fill-[#E50914]" />
                      }
                    </button>

                    <button onClick={toggleMute} className="text-white hover:text-[#E50914] transition-colors">
                      {isMuted || volume === 0
                        ? <VolumeX className="w-5 h-5" />
                        : <Volume2 className="w-5 h-5" />
                      }
                    </button>

                    <input
                      type="range"
                      min="0"
                      max="1"
                      step="0.05"
                      value={isMuted ? 0 : volume}
                      onChange={handleVolumeChange}
                      className="w-20 h-1 bg-white/30 rounded-full appearance-none cursor-pointer accent-[#E50914]"
                    />

                    <span className="text-white/70 text-sm font-mono">
                      {formatTime(currentTime)} / {formatTime(duration)}
                    </span>
                  </div>

                  {/* Right: title */}
                  <div className="hidden md:flex items-center space-x-2">
                    <span className="text-white/80 text-sm font-semibold tracking-wide">
                      🎬 Our Story
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </AnimatePresence>
  );
};
