import { Search, Gamepad2, Database } from 'lucide-react';

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 px-12 h-20 border-b border-white/10 flex items-center justify-between bg-[#080808]/80 backdrop-blur-md">
      <div className="flex items-center gap-12">
        <div className="flex items-center gap-2">
          <span className="text-2xl font-black tracking-tighter text-[#dc2626] uppercase">
            G3RB
          </span>
        </div>

        <div className="hidden md:flex items-center gap-8 text-[11px] uppercase tracking-[0.2em] font-bold text-white/50">
          <a href="#" className="text-white">PC Games</a>
          <a href="#" className="hover:text-white transition-colors">VR Library</a>
          <a href="#" className="hover:text-white transition-colors">Updates</a>
          <a href="#" className="hover:text-white transition-colors">Requests</a>
        </div>
      </div>

      <div className="flex items-center gap-6">
        <div className="hidden lg:flex items-center gap-4 text-[11px] font-bold uppercase tracking-widest">
          <span className="text-white/30 hidden xl:inline">15,248 Games Indexed</span>
          <button className="px-5 py-2 bg-white text-black rounded-full hover:bg-[#dc2626] hover:text-white transition-colors flex items-center gap-2">
            <Search size={14} />
            Search Database
          </button>
        </div>
        <button className="md:hidden text-white">
          <Database size={20} />
        </button>
      </div>
    </nav>
  );
}
