import React, { useState, useEffect, useRef } from 'react';
import { Game, getGames, saveGame, deleteGame } from './db';
import { Play, Plus, Trash2, Gamepad2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface LibraryProps {
  onPlay: (game: Game) => void;
}

export default function Library({ onPlay }: LibraryProps) {
  const [games, setGames] = useState<Game[]>([]);
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    loadGames();
  }, []);

  const loadGames = async () => {
    const loadedGames = await getGames();
    setGames(loadedGames.sort((a, b) => b.addedAt - a.addedAt));
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      await processFiles(Array.from(files));
    }
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const processFiles = async (files: File[]) => {
    for (const file of files) {
      if (file.name.toLowerCase().endsWith('.gba')) {
        await saveGame(file);
      }
    }
    await loadGames();
  };

  const handleDrop = async (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      await processFiles(Array.from(e.dataTransfer.files));
    }
  };

  const handleDelete = async (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    if (confirm('Are you sure you want to delete this game?')) {
      await deleteGame(id);
      await loadGames();
    }
  };

  return (
    <div 
      className={`min-h-full bg-[#0a0502] text-white p-8 transition-colors ${isDragging ? 'bg-[#1a1005]' : ''}`}
      onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
      onDragLeave={() => setIsDragging(false)}
      onDrop={handleDrop}
    >
      <div className="max-w-7xl mx-auto">
        <header className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-12 gap-4">
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h1 className="text-4xl font-bold tracking-tight mb-2 flex items-center gap-3">
              <Gamepad2 className="w-10 h-10 text-[#ff4e00]" />
              GBA Hub
            </h1>
            <p className="text-gray-400">Your personal Game Boy Advance collection</p>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <button 
              onClick={() => fileInputRef.current?.click()}
              className="bg-[#ff4e00] hover:bg-[#ff6a2b] text-white px-6 py-3 rounded-full font-medium flex items-center gap-2 transition-transform active:scale-95 shadow-[0_0_20px_rgba(255,78,0,0.3)] hover:shadow-[0_0_30px_rgba(255,78,0,0.5)]"
            >
              <Plus className="w-5 h-5" />
              Add Game (.gba)
            </button>
            <input 
              type="file" 
              accept=".gba" 
              multiple 
              className="hidden" 
              ref={fileInputRef}
              onChange={handleFileUpload}
            />
          </motion.div>
        </header>

        {games.length === 0 ? (
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex flex-col items-center justify-center h-[50vh] border-2 border-dashed border-gray-800 rounded-3xl"
          >
            <Gamepad2 className="w-24 h-24 text-gray-800 mb-6" />
            <h2 className="text-2xl font-semibold text-gray-400 mb-2">No games found</h2>
            <p className="text-gray-600">Drag and drop .gba files here or click "Add Game"</p>
          </motion.div>
        ) : (
          <motion.div 
            className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-6"
            layout
          >
            <AnimatePresence>
              {games.map((game, index) => (
                <motion.div 
                  key={game.id}
                  layout
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  transition={{ duration: 0.3, delay: index * 0.05 }}
                  onClick={() => onPlay(game)}
                  className="group relative cursor-pointer rounded-2xl overflow-hidden bg-gray-900 transition-all hover:scale-105 hover:shadow-[0_0_30px_rgba(255,78,0,0.3)]"
                >
                  <div 
                    className="aspect-[3/4] w-full flex items-center justify-center p-4 text-center"
                    style={{ background: `linear-gradient(135deg, ${game.coverColor}40, #000000)` }}
                  >
                    <span className="font-bold text-xl opacity-50 uppercase break-words w-full line-clamp-4">
                      {game.name}
                    </span>
                  </div>
                  
                  <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center backdrop-blur-sm">
                    <div className="w-16 h-16 rounded-full bg-[#ff4e00] flex items-center justify-center text-white shadow-lg">
                      <Play className="w-8 h-8 ml-1" />
                    </div>
                  </div>

                  <button 
                    onClick={(e) => handleDelete(e, game.id)}
                    className="absolute top-3 right-3 p-2 bg-black/50 hover:bg-red-500 rounded-full opacity-0 group-hover:opacity-100 transition-all text-white"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>

                  <div className="p-4 border-t border-gray-800">
                    <h3 className="font-medium truncate text-sm">{game.name}</h3>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        )}
      </div>
    </div>
  );
}
