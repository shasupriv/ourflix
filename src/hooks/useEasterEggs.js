import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

export const useEasterEggs = (onHeartRain) => {
  const navigate = useNavigate();
  const [keyBuffer, setKeyBuffer] = useState('');
  
  // Konami Code sequence: Up, Up, Down, Down, Left, Right, Left, Right, b, a
  const konamiCode = [
    'ArrowUp', 'ArrowUp',
    'ArrowDown', 'ArrowDown',
    'ArrowLeft', 'ArrowRight',
    'ArrowLeft', 'ArrowRight',
    'b', 'a'
  ];
  const [konamiIndex, setKonamiIndex] = useState(0);

  useEffect(() => {
    const handleKeyDown = (e) => {
      // 1. Check for "I Love You" keying
      const char = e.key.toLowerCase();
      // Only keep alphanumeric characters
      if (/^[a-z]$/.test(char)) {
        setKeyBuffer((prev) => {
          const newBuffer = (prev + char).slice(-20); // Keep last 20 chars
          
          if (newBuffer.includes('iloveyou')) {
            if (onHeartRain) onHeartRain();
            // Dispatch custom event so other components can listen if needed
            window.dispatchEvent(new CustomEvent('heart-rain'));
            return ''; // Reset buffer
          }
          return newBuffer;
        });
      }

      // 2. Check for Konami Code
      const expectedKey = konamiCode[konamiIndex];
      if (e.key === expectedKey) {
        const nextIndex = konamiIndex + 1;
        if (nextIndex === konamiCode.length) {
          // Success! Trigger Konami Code action
          window.dispatchEvent(new CustomEvent('konami-unlock'));
          setKonamiIndex(0);
        } else {
          setKonamiIndex(nextIndex);
        }
      } else {
        // Reset if incorrect key is pressed (unless it matches the first key of the code again)
        setKonamiIndex(e.key === konamiCode[0] ? 1 : 0);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [keyBuffer, konamiIndex, onHeartRain]);

  return null;
};
