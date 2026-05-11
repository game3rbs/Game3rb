export interface Game {
  id: string;
  title: string;
  thumbnail: string;
  heroImage?: string;
  description: string;
  releaseDate: string;
  category: string[];
  size: string;
  developer: string;
  rating: number;
}

export type Category = 'Action' | 'RPG' | 'Simulation' | 'Strategy' | 'Adventure' | 'Indie';
