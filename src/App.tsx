import React, { useState, useEffect } from 'react';
import { GbaProvider } from 'react-gbajs';
import Library from './Library';
import EmulatorView from './EmulatorView';
import { Game } from './db';
import { AnimatePresence, motion } from 'framer-motion';

export default function App() {
  const [playingGame, setPlayingGame] = useState<Game | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const handleError = (e: ErrorEvent) => {
      console.error("Global error:", e.error);
      setError(e.error?.message || e.message);
    };
    window.addEventListener('error', handleError);
    return () => window.removeEventListener('error', handleError);
  }, []);

  if (error) {
    return <div style={{color:'red', padding:20}}>Global Error: {error}</div>;
  }

  return (
    <GbaProvider>
      <div className="bg-[#0a0502] min-h-screen text-white overflow-hidden">
        <AnimatePresence mode="wait">
          {playingGame ? (
            <motion.div
              key="emulator"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              transition={{ duration: 0.3 }}
              className="h-screen w-full"
            >
              <EmulatorView game={playingGame} onBack={() => setPlayingGame(null)} />
            </motion.div>
          ) : (
            <motion.div
              key="library"
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              className="h-screen w-full overflow-y-auto"
            >
              <Library onPlay={(game) => setPlayingGame(game)} />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </GbaProvider>
  );
}
