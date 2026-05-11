import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import GameGrid from './components/GameGrid';
import GameDetail from './components/GameDetail';
import { mockGames } from './data/mockGames';
import { Game } from './types';

export default function App() {
  const [selectedGame, setSelectedGame] = useState<Game | null>(null);
  
  const featuredGame = mockGames[0];
  const newReleases = mockGames.slice(1, 5);
  const trendingGames = [...mockGames].reverse().slice(0, 4);

  return (
    <div className="min-h-screen bg-[#080808] text-[#ffffff] selection:bg-[#dc2626] selection:text-white">
      <Navbar />
      
      <main>
        {/* Featured Hero Section */}
        <Hero 
          game={featuredGame} 
          onOpenDetail={(game) => setSelectedGame(game)} 
        />

        {/* Game Sections */}
        <div className="relative z-20">
          <GameGrid 
            title="Recent Uploads" 
            games={newReleases} 
            onOpenGame={(game) => setSelectedGame(game)}
          />

          <GameGrid 
            title="Community Trending" 
            games={trendingGames} 
            onOpenGame={(game) => setSelectedGame(game)}
          />
          
          {/* Footer Social Segment */}
          <footer className="max-w-7xl mx-auto px-12 py-24 border-t border-white/10">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-16">
              <div className="col-span-1 md:col-span-2">
                <div className="text-3xl font-black tracking-tighter text-[#dc2626] uppercase mb-8">
                  G3RB
                </div>
                <p className="text-white/40 max-w-sm font-light leading-relaxed text-sm">
                  The primary digital repository for high-performance game repacks and community-curated technical analysis. Built for speed, optimized for the global gaming community.
                </p>
              </div>
              
              <div>
                <h4 className="font-black text-[11px] uppercase tracking-[0.4em] mb-8 text-white/30">Repository</h4>
                <ul className="space-y-4 text-xs font-bold uppercase tracking-widest text-white/50">
                  <li><a href="#" className="hover:text-red-600 transition-colors">PC Archive</a></li>
                  <li><a href="#" className="hover:text-red-600 transition-colors">VR Library</a></li>
                  <li><a href="#" className="hover:text-red-600 transition-colors">Updates</a></li>
                  <li><a href="#" className="hover:text-red-600 transition-colors">Requests</a></li>
                </ul>
              </div>

              <div>
                <h4 className="font-black text-[11px] uppercase tracking-[0.4em] mb-8 text-white/30">Connection</h4>
                <ul className="space-y-4 text-xs font-bold uppercase tracking-widest text-white/50">
                  <li><a href="#" className="hover:text-red-600 transition-colors">Discord</a></li>
                  <li><a href="#" className="hover:text-red-600 transition-colors">Telegram</a></li>
                  <li><a href="#" className="hover:text-red-600 transition-colors">Twitter (X)</a></li>
                  <li><a href="#" className="hover:text-red-600 transition-colors">GitHub</a></li>
                </ul>
              </div>
            </div>
            
            <div className="mt-24 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
              <div className="flex gap-12 text-[10px] text-white/20 uppercase tracking-[0.2em] font-medium">
                <span>&copy; 2024 GAME3RB REPOSITORY</span>
                <span>Built for Personal Use</span>
              </div>
              <div className="flex gap-6">
                <div className="text-[10px] text-white/20 uppercase tracking-[0.2em]">Terms</div>
                <div className="text-[10px] text-white/20 uppercase tracking-[0.2em]">DMCA</div>
                <div className="text-[10px] text-[#dc2626] uppercase tracking-[0.2em] font-black">Online</div>
              </div>
            </div>
          </footer>
        </div>
      </main>

      {/* Game Detail Overlay */}
      <AnimatePresence>
        {selectedGame && (
          <GameDetail 
            game={selectedGame} 
            onClose={() => setSelectedGame(null)} 
          />
        )}
      </AnimatePresence>
      
      {/* Decorative background effects */}
      <div className="fixed top-0 left-0 w-full h-full pointer-events-none z-[-1] overflow-hidden opacity-30">
        <div className="absolute top-[20%] left-[-10%] w-[50%] h-[50%] bg-[#dc2626]/5 blur-[150px] rounded-full" />
      </div>
    </div>
  );
}
