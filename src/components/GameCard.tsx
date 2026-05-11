import { motion } from 'motion/react';
import { Download } from 'lucide-react';
import { Game } from '../types';

interface GameCardProps {
  game: Game;
  onOpen: (game: Game) => void;
  key?: string | number;
}

export default function GameCard({ game, onOpen }: GameCardProps) {
  return (
    <motion.div
      whileHover={{ y: -4 }}
      className="group relative bg-[#0a0a0a] overflow-hidden border-b border-white/10 cursor-pointer pb-6"
      onClick={() => onOpen(game)}
    >
      <div className="aspect-[16/10] overflow-hidden relative mb-4">
        <img 
          src={game.thumbnail} 
          alt={game.title} 
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors" />
        
        <div className="absolute bottom-0 right-0 p-3 bg-red-600 text-white translate-x-full group-hover:translate-x-0 transition-transform">
          <Download size={16} />
        </div>
      </div>
      
      <div className="px-2">
        <div className="flex justify-between items-start gap-4 mb-2">
           <h3 className="text-sm font-bold uppercase tracking-tight line-clamp-1 group-hover:text-red-600 transition-colors">
             {game.title}
           </h3>
           <span className="text-[9px] font-serif italic text-white/40 whitespace-nowrap">
             {game.releaseDate.split('-')[0]}
           </span>
        </div>
        <div className="flex items-center gap-2">
           <span className="text-[10px] uppercase tracking-widest text-[#dc2626] font-black">
             {game.category[0]}
           </span>
           <span className="w-1 h-1 bg-white/10 rounded-full" />
           <span className="text-[10px] uppercase tracking-tighter text-white/40 font-bold">
             {game.size}
           </span>
        </div>
      </div>
    </motion.div>
  );
}
