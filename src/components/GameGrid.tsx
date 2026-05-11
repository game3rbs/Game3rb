import { Game } from '../types';
import GameCard from './GameCard';

interface GameGridProps {
  games: Game[];
  title: string;
  onOpenGame: (game: Game) => void;
}

export default function GameGrid({ games, title, onOpenGame }: GameGridProps) {
  const words = title.split(' ');
  const firstWord = words[0];
  const rest = words.slice(1).join(' ');

  return (
    <section className="max-w-7xl mx-auto px-12 py-20">
      <div className="flex items-end justify-between mb-12 border-b border-white/10 pb-4">
        <h2 className="text-4xl font-black uppercase tracking-tighter">
          {firstWord} <span className="text-red-600 font-serif italic normal-case tracking-normal">{rest}</span>
        </h2>
        <button className="text-[10px] font-black uppercase tracking-[0.3em] text-white/30 hover:text-red-600 transition-colors">
          View Repository
        </button>
      </div>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-12 gap-y-16">
        {games.map(game => (
          <GameCard key={game.id} game={game} onOpen={onOpenGame} />
        ))}
      </div>
    </section>
  );
}
