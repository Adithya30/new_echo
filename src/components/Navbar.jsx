import { Hand, Moon, Code } from 'lucide-react';

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass-panel border-b-0 m-4 rounded-2xl px-6 py-4 flex items-center justify-between">
      <div className="flex items-center gap-2">
        <div className="bg-accent/20 p-2 rounded-lg">
          <Hand className="text-accent w-6 h-6" />
        </div>
        <span className="text-xl font-bold tracking-tight text-white">
          Sign<span className="text-accent">AI</span>
        </span>
      </div>
      
      <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-300">
        <a href="#" className="hover:text-accent transition-colors">Home</a>
        <a href="#detector" className="hover:text-accent transition-colors">Detector</a>
        <a href="#about" className="hover:text-accent transition-colors">About</a>
      </div>

      <div className="flex items-center gap-4">
        <button className="p-2 hover:bg-white/10 rounded-full transition-colors">
          <Code className="w-5 h-5" />
        </button>
        <button className="px-5 py-2 bg-accent hover:bg-accent-hover text-white rounded-xl font-semibold transition-all glow-on-hover">
          Launch App
        </button>
      </div>
    </nav>
  );
}
