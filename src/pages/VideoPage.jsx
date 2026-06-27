import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Play, Pause, Volume2, VolumeX, Maximize2, SkipForward, Clock } from 'lucide-react';
import { motion } from 'framer-motion';
import { useAudio } from '../components/AudioContext';
import videosData from '../data/videos.json';

export const VideoPage = () => {
  const navigate = useNavigate();
  const { setIsPlaying: setAudioPlaying } = useAudio();
  const [selectedVideo, setSelectedVideo] = useState(videosData[0]);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [volume, setVolume] = useState(0.8);
  const [isMuted, setIsMuted] = useState(false);
  const [prevVolume, setPrevVolume] = useState(0.8);

  const videoRef = useRef(null);
  const playerContainerRef = useRef(null);

  // Pause background music while watching videos
  useEffect(() => {
    setAudioPlaying(false);
  }, [setAudioPlaying]);

  // Handle source updates
  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.load();
      setIsPlaying(false);
      setProgress(0);
    }
  }, [selectedVideo]);

  const handlePlayToggle = () => {
    if (!videoRef.current) return;
    if (isPlaying) {
      videoRef.current.pause();
      setIsPlaying(false);
    } else {
      videoRef.current.play();
      setIsPlaying(true);
    }
  };

  const handleTimeUpdate = () => {
    if (videoRef.current && videoRef.current.duration) {
      setProgress((videoRef.current.currentTime / videoRef.current.duration) * 100);
    }
  };

  const handleSeek = (e) => {
    if (!videoRef.current || !videoRef.current.duration) return;
    const value = parseFloat(e.target.value);
    const newTime = (value / 100) * videoRef.current.duration;
    videoRef.current.currentTime = newTime;
    setProgress(value);
  };

  const handleVolumeChange = (e) => {
    const val = parseFloat(e.target.value);
    setVolume(val);
    if (videoRef.current) {
      videoRef.current.volume = val;
    }
    if (val > 0) setIsMuted(false);
  };

  const handleMuteToggle = () => {
    if (isMuted) {
      setVolume(prevVolume);
      if (videoRef.current) videoRef.current.volume = prevVolume;
      setIsMuted(false);
    } else {
      setPrevVolume(volume);
      setVolume(0);
      if (videoRef.current) videoRef.current.volume = 0;
      setIsMuted(true);
    }
  };

  const handleFullscreenToggle = () => {
    if (playerContainerRef.current) {
      if (document.fullscreenElement) {
        document.exitFullscreen();
      } else {
        playerContainerRef.current.requestFullscreen().catch((err) => {
          console.error("Fullscreen failed:", err);
        });
      }
    }
  };

  return (
    <div className="bg-[#0b0b0b] min-h-screen text-white pt-24 pb-32">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        
        {/* Navigation & Header */}
        <div className="mb-6">
          <button
            onClick={() => navigate('/home')}
            className="flex items-center space-x-2 text-white/60 hover:text-white transition cursor-pointer mb-2"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Home</span>
          </button>
          <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight font-serif">
            Special Videos
          </h1>
          <p className="text-white/50 text-sm mt-1">
            Unwind and watch the motion picture archives of our beautiful moments.
          </p>
        </div>

        {/* Video Theatre Row */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Active Cinematic Player */}
          <div className="lg:col-span-2 space-y-4">
            
            {/* Custom Video Player Wrapper */}
            <div 
              ref={playerContainerRef}
              className="relative w-full aspect-video bg-black rounded-2xl overflow-hidden border border-white/5 shadow-2xl group/player"
            >
              <video
                ref={videoRef}
                onTimeUpdate={handleTimeUpdate}
                onClick={handlePlayToggle}
                onEnded={() => setIsPlaying(false)}
                className="w-full h-full object-contain"
              >
                <source src={selectedVideo.url} type="video/mp4" />
                Your browser does not support HTML5 video.
              </video>

              {/* Cinematic Center Play/Pause button overlay */}
              {!isPlaying && (
                <div 
                  onClick={handlePlayToggle}
                  className="absolute inset-0 flex items-center justify-center bg-black/30 cursor-pointer"
                >
                  <div className="bg-red-600/90 text-white p-5 rounded-full hover:scale-110 active:scale-95 transition shadow-lg">
                    <Play className="w-8 h-8 fill-white" />
                  </div>
                </div>
              )}

              {/* Custom Controller Bar (Fade in on hover) */}
              <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/90 via-black/60 to-transparent flex flex-col space-y-2.5 opacity-0 group-hover/player:opacity-100 transition-opacity duration-300">
                {/* Progress bar */}
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={progress}
                  onChange={handleSeek}
                  className="w-full h-1 bg-white/20 rounded-lg appearance-none cursor-pointer accent-[#E50914] focus:outline-none"
                />

                {/* Control elements */}
                <div className="flex items-center justify-between text-xs">
                  <div className="flex items-center space-x-4">
                    <button onClick={handlePlayToggle} className="text-white hover:text-[#E50914] cursor-pointer">
                      {isPlaying ? <Pause className="w-5 h-5 fill-white" /> : <Play className="w-5 h-5 fill-white" />}
                    </button>
                    
                    {/* Volume */}
                    <div className="flex items-center space-x-2">
                      <button onClick={handleMuteToggle} className="text-white hover:text-[#E50914] cursor-pointer">
                        {isMuted || volume === 0 ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
                      </button>
                      <input
                        type="range"
                        min="0"
                        max="1"
                        step="0.05"
                        value={volume}
                        onChange={handleVolumeChange}
                        className="w-16 h-1 bg-white/20 rounded-lg appearance-none cursor-pointer accent-[#E50914]"
                      />
                    </div>
                  </div>

                  <div className="flex items-center space-x-4">
                    <span className="text-white/60 font-semibold">{selectedVideo.duration}</span>
                    <button onClick={handleFullscreenToggle} className="text-white hover:text-[#E50914] cursor-pointer">
                      <Maximize2 className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Video description */}
            <div className="glass-panel p-6 rounded-2xl border-white/5 space-y-2">
              <h2 className="text-xl md:text-2xl font-bold text-white leading-tight">
                {selectedVideo.title}
              </h2>
              <p className="text-white/70 text-sm leading-relaxed">
                {selectedVideo.description}
              </p>
            </div>
          </div>

          {/* Playlist / Video Selector List */}
          <div className="space-y-4">
            <h3 className="text-lg font-bold border-b border-white/10 pb-2 flex items-center space-x-2">
              <Clock className="w-5 h-5 text-rose-500" />
              <span>Episodes List</span>
            </h3>

            <div className="space-y-3 max-h-[60vh] overflow-y-auto pr-2 no-scrollbar">
              {videosData.map((vid) => (
                <div
                  key={vid.id}
                  onClick={() => setSelectedVideo(vid)}
                  className={`flex items-center space-x-3 p-2.5 rounded-xl cursor-pointer transition-all border ${
                    selectedVideo.id === vid.id
                      ? 'bg-rose-950/20 border-rose-500/50 shadow-md shadow-rose-900/10'
                      : 'bg-white/5 border-transparent hover:bg-white/10'
                  }`}
                >
                  <div className="relative w-24 h-16 rounded-lg overflow-hidden flex-shrink-0 border border-white/10">
                    <img src={vid.thumbnail} alt={vid.title} className="w-full h-full object-cover" />
                    <div className="absolute inset-0 flex items-center justify-center bg-black/20">
                      <Play className="w-4 h-4 text-white fill-white/20" />
                    </div>
                  </div>
                  <div className="overflow-hidden">
                    <h4 className="text-white text-sm font-semibold truncate leading-tight">{vid.title}</h4>
                    <p className="text-white/55 text-[11px] truncate mt-0.5">{vid.duration} • Episode</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};
