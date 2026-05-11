import { motion, AnimatePresence } from 'motion/react';
import { X, Download, HardDrive, Cpu, ShieldCheck, Box } from 'lucide-react';
import { Game } from '../types';

interface GameDetailProps {
  game: Game | null;
  onClose: () => void;
}

export default function GameDetail({ game, onClose }: GameDetailProps) {
  if (!game) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[100] flex items-center justify-center p-0 md:p-12">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-black/95 backdrop-blur-xl"
        />
        
        <motion.div
          initial={{ opacity: 0, scale: 0.98, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.98, y: 30 }}
          className="relative w-full max-w-6xl bg-[#080808] h-full md:h-auto md:max-h-[85vh] overflow-hidden border-b border-white/10 flex flex-col md:flex-row shadow-2xl"
        >
          <button 
            onClick={onClose}
            className="absolute top-8 right-8 z-20 text-white/40 hover:text-white transition-colors"
          >
            <X size={32} strokeWidth={1} />
          </button>

          <div className="md:w-1/2 relative bg-neutral-900">
            <img 
              src={game.heroImage || game.thumbnail} 
              alt={game.title} 
              className="w-full h-48 md:h-full object-cover opacity-60"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#080808] to-transparent hidden md:block" />
            <div className="absolute bottom-12 left-12 p-0 hidden md:block">
               <div className="text-[120px] font-black text-white/5 uppercase leading-none tracking-tighter select-none">
                 {game.id.padStart(2, '0')}
               </div>
            </div>
          </div>

          <div className="flex-1 p-8 md:p-16 overflow-y-auto custom-scrollbar">
            <div className="mb-10">
              <div className="bg-red-600 text-[9px] font-black uppercase tracking-[0.4em] inline-block px-2 py-1 mb-6">
                Certified Repack
              </div>
              <h2 className="text-5xl md:text-7xl font-black uppercase tracking-tighter mb-4 leading-[0.95]">
                {game.title.split(': ')[0]}<br/>
                <span className="text-red-600 font-serif italic normal-case tracking-normal">
                  {game.title.split(': ')[1] || 'Digital Edition'}
                </span>
              </h2>
            </div>

            <div className="grid grid-cols-2 gap-8 mb-12 border-y border-white/5 py-8">
              <div>
                <p className="text-[10px] font-black uppercase tracking-widest text-white/30 mb-2">Developer</p>
                <p className="text-sm font-bold uppercase tracking-tight">{game.developer}</p>
              </div>
              <div>
                <p className="text-[10px] font-black uppercase tracking-widest text-white/30 mb-2">Release Date</p>
                <p className="text-sm font-bold uppercase tracking-tight">{game.releaseDate}</p>
              </div>
              <div>
                <p className="text-[10px] font-black uppercase tracking-widest text-white/30 mb-2">Build Size</p>
                <p className="text-sm font-bold uppercase tracking-tight">{game.size}</p>
              </div>
              <div>
                <p className="text-[10px] font-black uppercase tracking-widest text-white/30 mb-2">Status</p>
                <p className="text-sm font-bold text-red-600 uppercase tracking-tight">Active Repack</p>
              </div>
            </div>

            <div className="mb-12">
              <h3 className="text-[11px] font-black uppercase tracking-[0.4em] text-white/30 mb-6 flex items-center gap-4">
                Analysis <div className="h-px w-12 bg-white/10" />
              </h3>
              <p className="text-white/60 leading-relaxed font-light text-sm md:text-base">
                {game.description}
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-0">
              <button className="flex-1 bg-white text-black h-20 font-black uppercase text-xs tracking-[0.3em] flex items-center justify-center gap-4 hover:bg-red-600 hover:text-white transition-all transform active:scale-95">
                <Download size={20} />
                Initiate Download
              </button>
              <button className="px-12 h-20 font-black uppercase text-xs tracking-[0.3em] bg-neutral-900 border-l border-white/5 hover:bg-neutral-800 transition-colors">
                Mirror List
              </button>
            </div>
            
            <div className="mt-8 flex items-center gap-3 text-[10px] text-white/20 font-bold uppercase tracking-widest">
              <ShieldCheck size={14} className="text-red-900" />
              Verified Integrity Checked by G3RB Automata v4
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
