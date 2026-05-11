import { Game } from '../types';

export const mockGames: Game[] = [
  {
    id: '1',
    title: 'Neon Odyssey: Resurgence',
    thumbnail: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=2070&auto=format&fit=crop',
    heroImage: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?q=80&w=2071&auto=format&fit=crop',
    description: 'Explore a sprawling cyberpunk metropolis in this high-octane action RPG. Uncover the secrets of the digital underworld and lead the resistance against the megacorporations.',
    releaseDate: '2024-05-15',
    category: ['Action', 'RPG'],
    size: '45 GB',
    developer: 'Aether Studios',
    rating: 4.8
  },
  {
    id: '2',
    title: 'Starship Commander IV',
    thumbnail: 'https://images.unsplash.com/photo-1614732414444-096e5f1122d5?q=80&w=1974&auto=format&fit=crop',
    description: 'Master the galaxy in the ultimate space strategy game. Build your fleet, colonize planets, and engage in epic interstellar battles.',
    releaseDate: '2023-11-20',
    category: ['Strategy', 'Simulation'],
    size: '12 GB',
    developer: 'Cosmic Games',
    rating: 4.5
  },
  {
    id: '3',
    title: 'Eldritch Shadows',
    thumbnail: 'https://images.unsplash.com/photo-1538481199705-c710c4e965fc?q=80&w=1930&auto=format&fit=crop',
    description: 'A dark fantasy adventure waiting to be explored. Battle terrifying monsters and solve ancient puzzles in a world consumed by darkness.',
    releaseDate: '2024-02-10',
    category: ['Adventure', 'Indie'],
    size: '8 GB',
    developer: 'Vortex Interactive',
    rating: 4.2
  },
  {
    id: '4',
    title: 'Velocity Prime',
    thumbnail: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?q=80&w=2071&auto=format&fit=crop',
    description: 'Experience the thrill of futuristic racing at breakneck speeds. Customize your vehicle and compete against the best drivers in the world.',
    releaseDate: '2024-01-05',
    category: ['Action', 'Simulation'],
    size: '20 GB',
    developer: 'Speedline Studios',
    rating: 4.7
  },
  {
    id: '5',
    title: 'Mythos: Origins',
    thumbnail: 'https://images.unsplash.com/photo-1626814026160-2237a95fc5a0?q=80&w=2070&auto=format&fit=crop',
    description: 'A beautifully crafted RPG set in a world of Greek mythology. Choose your odyssey and become a legend.',
    releaseDate: '2023-09-12',
    category: ['RPG', 'Action'],
    size: '35 GB',
    developer: 'Titan Arts',
    rating: 4.6
  },
  {
    id: '6',
    title: 'Dead Reckoning',
    thumbnail: 'https://images.unsplash.com/photo-1509130298739-f4c80357a5c7?q=80&w=2070&auto=format&fit=crop',
    description: 'A survival horror game that will test your nerves. Scavenge for supplies, fight off the undead, and stay alive.',
    releaseDate: '2023-07-28',
    category: ['Action', 'Adventure'],
    size: '18 GB',
    developer: 'Nightmare Games',
    rating: 4.4
  }
];
