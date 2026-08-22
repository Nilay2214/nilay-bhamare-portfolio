import React, { createContext, useContext, useState, useEffect } from 'react';

interface RecruiterContextType {
  isRecruiterModeOpen: boolean;
  openRecruiterMode: () => void;
  closeRecruiterMode: () => void;
  toggleRecruiterMode: () => void;
}

const RecruiterContext = createContext<RecruiterContextType | undefined>(undefined);

export const RecruiterProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isRecruiterModeOpen, setIsRecruiterModeOpen] = useState<boolean>(false);

  const openRecruiterMode = () => setIsRecruiterModeOpen(true);
  const closeRecruiterMode = () => setIsRecruiterModeOpen(false);
  const toggleRecruiterMode = () => setIsRecruiterModeOpen((prev) => !prev);

  // Close on Escape key press
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isRecruiterModeOpen) {
        closeRecruiterMode();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isRecruiterModeOpen]);

  return (
    <RecruiterContext.Provider
      value={{
        isRecruiterModeOpen,
        openRecruiterMode,
        closeRecruiterMode,
        toggleRecruiterMode,
      }}
    >
      {children}
    </RecruiterContext.Provider>
  );
};

export const useRecruiter = (): RecruiterContextType => {
  const context = useContext(RecruiterContext);
  if (!context) {
    throw new Error('useRecruiter must be used within a RecruiterProvider');
  }
  return context;
};
