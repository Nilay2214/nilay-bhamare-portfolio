import React, { createContext, useContext, useState, useEffect } from 'react';
import { soundFx } from '../utils/audio';

interface SoundContextType {
  isMuted: boolean;
  toggleSound: () => void;
  playClick: () => void;
  playHover: () => void;
  playSuccess: () => void;
  playTerminalKey: () => void;
}

const SoundContext = createContext<SoundContextType | undefined>(undefined);

export const SoundProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Default sound to muted for a polite user experience; user can enable anytime
  const [isMuted, setIsMuted] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem('portfolio_sound_muted');
      return saved !== null ? JSON.parse(saved) : true;
    } catch {
      return true;
    }
  });

  useEffect(() => {
    soundFx.setMuted(isMuted);
    try {
      localStorage.setItem('portfolio_sound_muted', JSON.stringify(isMuted));
    } catch {
      // Ignore local storage errors
    }
  }, [isMuted]);

  const toggleSound = () => {
    const nextState = !isMuted;
    setIsMuted(nextState);
    soundFx.setMuted(nextState);
    if (!nextState) {
      soundFx.playClick();
    }
  };

  const playClick = () => soundFx.playClick();
  const playHover = () => soundFx.playHover();
  const playSuccess = () => soundFx.playSuccess();
  const playTerminalKey = () => soundFx.playTerminalKey();

  return (
    <SoundContext.Provider
      value={{
        isMuted,
        toggleSound,
        playClick,
        playHover,
        playSuccess,
        playTerminalKey,
      }}
    >
      {children}
    </SoundContext.Provider>
  );
};

export const useSound = (): SoundContextType => {
  const context = useContext(SoundContext);
  if (!context) {
    throw new Error('useSound must be used within a SoundProvider');
  }
  return context;
};
