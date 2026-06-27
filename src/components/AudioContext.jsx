import React, { createContext, useContext, useState, useEffect, useRef } from 'react';
import songsData from '../data/songs.json';

const AudioContext = createContext();

export const AudioProvider = ({ children }) => {
  const [songs] = useState(songsData);
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [volume, setVolume] = useState(0.8);
  const [isLooping, setIsLooping] = useState(false);
  const [duration, setDuration] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);

  // Initialize audio ref with first song
  const audioRef = useRef(null);

  if (!audioRef.current && songs.length > 0) {
    audioRef.current = new Audio(songs[0].url);
  }

  // Handle source change
  useEffect(() => {
    if (!audioRef.current) return;
    const audio = audioRef.current;
    
    // Pause current execution
    audio.pause();
    audio.src = songs[currentTrackIndex]?.url || '';
    audio.load();
    
    if (isPlaying) {
      audio.play().catch(err => {
        console.warn("Audio playback delayed due to browser interaction policy:", err);
      });
    }
  }, [currentTrackIndex]);

  // Handle play/pause toggle
  useEffect(() => {
    if (!audioRef.current) return;
    const audio = audioRef.current;
    if (isPlaying) {
      audio.play().catch(err => {
        console.warn("Audio playback delayed due to browser interaction policy:", err);
        setIsPlaying(false);
      });
    } else {
      audio.pause();
    }
  }, [isPlaying]);

  // Handle volume change
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume;
    }
  }, [volume]);

  // Handle loop change
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.loop = isLooping;
    }
  }, [isLooping]);

  useEffect(() => {
    if (!audioRef.current) return;
    const audio = audioRef.current;

    const updateProgress = () => {
      if (audio.duration) {
        setCurrentTime(audio.currentTime);
        setProgress((audio.currentTime / audio.duration) * 100);
      }
    };

    const handleLoadedMetadata = () => {
      setDuration(audio.duration);
    };

    const handleEnded = () => {
      if (!isLooping) {
        nextTrack();
      }
    };

    audio.addEventListener('timeupdate', updateProgress);
    audio.addEventListener('loadedmetadata', handleLoadedMetadata);
    audio.addEventListener('ended', handleEnded);

    return () => {
      audio.removeEventListener('timeupdate', updateProgress);
      audio.removeEventListener('loadedmetadata', handleLoadedMetadata);
      audio.removeEventListener('ended', handleEnded);
    };
  }, [currentTrackIndex, isLooping]);

  const togglePlay = () => setIsPlaying(!isPlaying);

  const playTrack = (index) => {
    if (index >= 0 && index < songs.length) {
      setCurrentTrackIndex(index);
      setIsPlaying(true);
    }
  };

  const nextTrack = () => {
    setCurrentTrackIndex((prevIndex) => (prevIndex + 1) % songs.length);
    setIsPlaying(true);
  };

  const prevTrack = () => {
    setCurrentTrackIndex((prevIndex) => (prevIndex - 1 + songs.length) % songs.length);
    setIsPlaying(true);
  };

  const seek = (percentage) => {
    if (!audioRef.current || !audioRef.current.duration) return;
    const time = (percentage / 100) * audioRef.current.duration;
    audioRef.current.currentTime = time;
    setCurrentTime(time);
    setProgress(percentage);
  };

  const currentTrack = songs[currentTrackIndex];

  return (
    <AudioContext.Provider value={{
      songs,
      currentTrack,
      currentTrackIndex,
      isPlaying,
      progress,
      volume,
      isLooping,
      duration,
      currentTime,
      togglePlay,
      playTrack,
      nextTrack,
      prevTrack,
      seek,
      setVolume,
      setIsLooping,
      setIsPlaying
    }}>
      {children}
    </AudioContext.Provider>
  );
};

export const useAudio = () => useContext(AudioContext);
