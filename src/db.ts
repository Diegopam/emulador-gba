import { get, set, del, keys } from 'idb-keyval';

export interface Game {
  id: string;
  name: string;
  addedAt: number;
  coverColor: string; // Random color for the cover placeholder
}

export const saveGame = async (file: File): Promise<Game> => {
  const id = crypto.randomUUID();
  const name = file.name.replace(/\.[^/.]+$/, ""); // Remove extension
  
  const arrayBuffer = await file.arrayBuffer();
  
  // Save the ROM data
  await set(`rom_${id}`, arrayBuffer);
  
  // Save metadata
  const game: Game = {
    id,
    name,
    addedAt: Date.now(),
    coverColor: `hsl(${Math.random() * 360}, 70%, 50%)`
  };
  
  const existingGames = await getGames();
  await set('games_metadata', [...existingGames, game]);
  
  return game;
};

export const getGames = async (): Promise<Game[]> => {
  const games = await get('games_metadata');
  return games || [];
};

export const getRom = async (id: string): Promise<ArrayBuffer | undefined> => {
  return await get(`rom_${id}`);
};

export const deleteGame = async (id: string): Promise<void> => {
  await del(`rom_${id}`);
  const existingGames = await getGames();
  await set('games_metadata', existingGames.filter(g => g.id !== id));
};
