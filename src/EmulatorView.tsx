import React, { useContext, useEffect, useState, useRef } from 'react';
import ReactGbaJs, { GbaContext } from 'react-gbajs';
import { getRom, Game } from './db';
import { ArrowLeft, Maximize2, Save, Upload, Play, Pause, Volume2, VolumeX } from 'lucide-react';

interface EmulatorViewProps {
  game: Game;
  onBack: () => void;
}

export default function EmulatorView({ game, onBack }: EmulatorViewProps) {
  const { play, saveState } = useContext(GbaContext);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isMuted, setIsMuted] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const loadStateInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const loadGame = async () => {
      try {
        setIsLoading(true);
        const romBuffer = await getRom(game.id);
        if (!romBuffer) {
          throw new Error('ROM not found in database');
        }
        
        // Start the emulator
        play({ newRomBuffer: romBuffer });
        setIsLoading(false);
      } catch (err) {
        console.error(err);
        setError(err instanceof Error ? err.message : 'Failed to load game');
        setIsLoading(false);
      }
    };

    loadGame();
  }, [game.id, play]);

  const handleFullscreen = () => {
    if (containerRef.current) {
      if (document.fullscreenElement) {
        document.exitFullscreen();
      } else {
        containerRef.current.requestFullscreen();
      }
    }
  };

  const handleSaveState = () => {
    try {
      const state = saveState();
      const blob = new Blob([JSON.stringify(state)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `${game.name}_save_${Date.now()}.json`;
      a.click();
      URL.revokeObjectURL(url);
    } catch (err) {
      console.error('Failed to save state:', err);
      alert('Failed to save state. Make sure the game is running.');
    }
  };

  const handleLoadState = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      const text = await file.text();
      const state = JSON.parse(text);
      
      const romBuffer = await getRom(game.id);
      if (!romBuffer) throw new Error('ROM not found');
      
      play({ newRomBuffer: romBuffer, restoreState: state });
    } catch (err) {
      console.error('Failed to load state:', err);
      alert('Failed to load state. Make sure the file is a valid save state.');
    }

    if (loadStateInputRef.current) {
      loadStateInputRef.current.value = '';
    }
  };

  return (
    <div className="h-full bg-[#0a0502] text-white flex flex-col">
      <header className="flex items-center justify-between p-4 border-b border-gray-800 bg-black/50 backdrop-blur-md sticky top-0 z-50">
        <div className="flex items-center gap-4">
          <button 
            onClick={onBack}
            className="p-2 hover:bg-gray-800 rounded-full transition-colors"
          >
            <ArrowLeft className="w-6 h-6" />
          </button>
          <h1 className="text-xl font-semibold truncate max-w-[300px] sm:max-w-md">{game.name}</h1>
        </div>

        <div className="flex items-center gap-2">
          <button 
            onClick={() => loadStateInputRef.current?.click()}
            className="flex items-center gap-2 px-4 py-2 bg-gray-800 hover:bg-gray-700 rounded-full text-sm font-medium transition-colors"
            title="Load State"
          >
            <Upload className="w-4 h-4" />
            <span className="hidden sm:inline">Load</span>
          </button>
          <input 
            type="file" 
            accept=".json" 
            className="hidden" 
            ref={loadStateInputRef}
            onChange={handleLoadState}
          />

          <button 
            onClick={handleSaveState}
            className="flex items-center gap-2 px-4 py-2 bg-gray-800 hover:bg-gray-700 rounded-full text-sm font-medium transition-colors"
            title="Save State (Download)"
          >
            <Save className="w-4 h-4" />
            <span className="hidden sm:inline">Save</span>
          </button>
          
          <button 
            onClick={() => setIsMuted(!isMuted)}
            className="p-2 bg-gray-800 hover:bg-gray-700 rounded-full transition-colors"
            title={isMuted ? "Unmute" : "Mute"}
          >
            {isMuted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
          </button>

          <button 
            onClick={handleFullscreen}
            className="p-2 bg-gray-800 hover:bg-gray-700 rounded-full transition-colors"
            title="Fullscreen"
          >
            <Maximize2 className="w-5 h-5" />
          </button>
        </div>
      </header>

      <main className="flex-1 flex items-center justify-center p-4 relative" ref={containerRef}>
        {isLoading && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#0a0502] z-10">
            <div className="w-16 h-16 border-4 border-[#ff4e00] border-t-transparent rounded-full animate-spin mb-4"></div>
            <p className="text-gray-400 font-medium tracking-widest uppercase">Loading ROM...</p>
          </div>
        )}

        {error && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#0a0502] z-10">
            <div className="bg-red-500/10 text-red-500 p-6 rounded-2xl max-w-md text-center border border-red-500/20">
              <h2 className="text-xl font-bold mb-2">Error Loading Game</h2>
              <p>{error}</p>
              <button 
                onClick={onBack}
                className="mt-6 px-6 py-2 bg-red-500 text-white rounded-full font-medium hover:bg-red-600 transition-colors"
              >
                Go Back
              </button>
            </div>
          </div>
        )}

        <div className={`shadow-[0_0_50px_rgba(255,78,0,0.15)] rounded-lg overflow-hidden bg-black ${document.fullscreenElement ? 'w-full h-full flex items-center justify-center' : ''}`}>
          {/* The ReactGbaJs component renders a canvas. We can scale it via CSS or its props. */}
          <div className="transform scale-100 sm:scale-125 md:scale-150 origin-center transition-transform">
            <ReactGbaJs 
              volume={isMuted ? 0 : 1} 
              scale={1} 
            />
          </div>
        </div>
      </main>

      <footer className="p-6 text-center text-gray-500 text-sm border-t border-gray-800 bg-black/50">
        <p>Controls: Arrows (D-Pad), Z (A), X (B), A (L), S (R), Enter (Start), Shift (Select)</p>
      </footer>
    </div>
  );
}
