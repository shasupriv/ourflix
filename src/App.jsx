import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation, useNavigate } from 'react-router-dom';
import { AudioProvider } from './components/AudioContext';
import { Navbar } from './components/Navbar';
import { FloatingEasterEgg } from './components/FloatingEasterEgg';
import { HeartRain } from './components/HeartRain';
import { FloatingHearts } from './components/FloatingHearts';
import { useEasterEggs } from './hooks/useEasterEggs';

// Import Pages
import { LockScreen } from './pages/LockScreen';
import { IntroAnimation } from './pages/IntroAnimation';
import { Home } from './pages/Home';
import { CategoryDetail } from './pages/CategoryDetail';
import { Gallery } from './pages/Gallery';
import { VideoPage } from './pages/VideoPage';
import { LoveLetters } from './pages/LoveLetters';
import { Reasons } from './pages/Reasons';

import { Games } from './pages/Games';
import { BirthdaySpecial } from './pages/BirthdaySpecial';
import { Ending } from './pages/Ending';

const AppContent = () => {
  const navigate = useNavigate();
  const location = useLocation();

  // Session state storage to prevent lockout on refresh, but require unlock on new session tabs
  const [unlocked, setUnlocked] = useState(() => {
    return sessionStorage.getItem('ourflix_unlocked') === 'true';
  });
  const [introDone, setIntroDone] = useState(() => {
    return sessionStorage.getItem('ourflix_intro_done') === 'true';
  });

  const handleUnlock = () => {
    sessionStorage.setItem('ourflix_unlocked', 'true');
    setUnlocked(true);
    navigate('/intro');
  };

  const handleIntroComplete = () => {
    sessionStorage.setItem('ourflix_intro_done', 'true');
    setIntroDone(true);
    navigate('/home');
  };

  // Bind Easter Eggs global listener (Types "I Love You" for heart rain, Konami Code for Retro surprise)
  useEasterEggs();



  // Route-guard: force lock screen if not unlocked
  if (!unlocked) {
    return <LockScreen onUnlock={handleUnlock} />;
  }

  // Route-guard: force intro screen if unlocked but not seen
  if (!introDone) {
    return <IntroAnimation onComplete={handleIntroComplete} />;
  }

  const hideNavbarAndPlayer = 
    location.pathname === '/ending' || 
    location.pathname === '/intro' || 
    location.pathname === '/';

  return (
    <div className="relative min-h-screen bg-[#0b0b0b] text-white">
      {/* ambient floating hearts background layer */}
      {!hideNavbarAndPlayer && <FloatingHearts />}

      {/* Global Interactive Elements */}
      {!hideNavbarAndPlayer && <Navbar />}
      <HeartRain />
      {!hideNavbarAndPlayer && <FloatingEasterEgg />}

      {/* Page Routing system */}
      <div className={!hideNavbarAndPlayer ? "pt-0" : ""}>
        <Routes>
          <Route path="/home" element={<Home />} />
          <Route path="/story/:id" element={<CategoryDetail />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/videos" element={<VideoPage />} />
          <Route path="/letters" element={<LoveLetters />} />
          <Route path="/reasons" element={<Reasons />} />

          <Route path="/games" element={<Games />} />
          <Route path="/birthday" element={<BirthdaySpecial />} />
          <Route path="/ending" element={<Ending />} />
          <Route path="*" element={<Navigate to="/home" replace />} />
        </Routes>
      </div>
    </div>
  );
};

function App() {
  return (
    <Router>
      <AudioProvider>
        <AppContent />
      </AudioProvider>
    </Router>
  );
}

export default App;
