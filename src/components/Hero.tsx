import { motion } from 'motion/react';
import { Download, ChevronRight } from 'lucide-react';
import { Game } from '../types';

interface HeroProps {
  game: Game;
  onOpenDetail: (game: Game) => void;
}

export default function Hero({ game, onOpenDetail }: HeroProps) {
  const titleParts = game.title.split(': ');
  const mainTitle = titleParts[0];
  const subTitle = titleParts[1];

  return (
    <section className="relative h-screen w-full overflow-hidden flex flex-col pt-20">
      <div className="flex-grow flex relative">
        <div className="absolute top-20 left-12 z-10 max-w-2xl px-4 md:px-0">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
          >
            <div className="bg-[#dc2626] text-[10px] font-black uppercase tracking-[0.3em] inline-block px-3 py-1 mb-6">
              Featured Release
            </div>
            
            <h1 className="text-[70px] md:text-[110px] font-black leading-[0.85] tracking-tighter mb-8 uppercase text-white">
              {mainTitle}
              {subTitle && (
                <>
                  <br />
                  <span className="text-[#dc2626] font-serif italic normal-case tracking-normal">
                    {subTitle}
                  </span>
                </>
              )}
            </h1>
            
            <p className="text-white/60 text-sm md:text-base leading-relaxed mb-10 max-w-sm font-light">
              {game.description}
            </p>
            
            <div className="flex flex-wrap gap-4">
              <button 
                onClick={() => onOpenDetail(game)}
                className="px-10 py-5 bg-white text-black font-bold uppercase text-[11px] tracking-[0.2em] hover:bg-[#dc2626] hover:text-white transition-all transform active:scale-95"
              >
                Download Now
              </button>
              <button 
                onClick={() => onOpenDetail(game)}
                className="px-10 py-5 border border-white/20 font-bold uppercase text-[11px] tracking-[0.2em] hover:bg-white/10 transition-all flex items-center gap-2"
              >
                Requirements <ChevronRight size={14} />
              </button>
            </div>
          </motion.div>
        </div>

        <div className="w-full md:w-3/5 ml-auto h-full relative">
          <div className="absolute inset-0 bg-gradient-to-l from-[#080808] via-[#080808]/40 to-transparent z-10" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#080808] via-transparent to-transparent z-10" />
          
          <div className="h-full bg-neutral-900 hero-mask overflow-hidden relative">
            <motion.div 
              className="absolute inset-0 z-0 bg-cover bg-center opacity-60"
              style={{ backgroundImage: `url(${game.heroImage || game.thumbnail})` }}
              initial={{ scale: 1.2 }}
              animate={{ scale: 1 }}
              transition={{ duration: 1.5 }}
            />
            <div className="absolute inset-0 flex items-center justify-center text-[280px] font-black text-white/[0.03] pointer-events-none select-none uppercase tracking-tighter">
              G3RB
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
