import React from 'react';
import Navbar from './components/Navbar';
import Detector from './components/Detector';
import { Sparkles, ArrowRight, ShieldCheck, Zap } from 'lucide-react';

export default function App() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-50 selection:bg-accent/30 selection:text-accent">
      <Navbar />
      
      <main>
        {/* Hero Section */}
        <section className="pt-48 pb-12 px-4 flex flex-col items-center justify-center text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 border border-accent/20 text-accent text-sm font-semibold mb-8">
            <Sparkles className="w-4 h-4" />
            Next Gen Sign Language Detection
          </div>
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6 max-w-4xl">
            Bridging Silence with <span className="text-gradient">Artificial Intelligence</span>
          </h1>
          <p className="text-lg md:text-xl text-slate-400 max-w-2xl leading-relaxed mb-10">
            Real-time sign language recognition powered by advanced neural tracking. 
            Empowering communication through seamless, instant translation.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center gap-4">
            <a 
              href="#detector" 
              className="px-8 py-4 bg-accent hover:bg-accent-hover text-white rounded-2xl font-bold transition-all glow-on-hover flex items-center gap-2"
            >
              Start Detecting <ArrowRight className="w-5 h-5" />
            </a>
            <button className="px-8 py-4 bg-white/5 hover:bg-white/10 rounded-2xl font-bold transition-all border border-white/10">
              View Documentation
            </button>
          </div>
        </section>

        {/* Feature Cards placeholder */}
        <section className="py-20 px-4 max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <FeatureCard 
              icon={<Zap className="w-6 h-6 text-yellow-400" />}
              title="Real-time Tracking"
              description="Low latency hand landmark detection for instant feedback and high accuracy."
            />
            <FeatureCard 
              icon={<ShieldCheck className="w-6 h-6 text-green-400" />}
              title="Private & Secure"
              description="Processing happens directly in your browser. No camera data ever leaves your device."
            />
            <FeatureCard 
              icon={<Sparkles className="w-6 h-6 text-purple-400" />}
              title="AI Powered"
              description="Leveraging state-of-the-art computer vision models for robust hand recognition."
            />
          </div>
        </section>

        {/* Detector Component */}
        <Detector />
      </main>

      <footer className="py-12 px-4 border-t border-white/5 bg-black/20">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2">
            <span className="text-xl font-bold text-white">Sign<span className="text-accent">AI</span></span>
          </div>
          <p className="text-slate-500 text-sm">© 2026 SignAI Project. All rights reserved.</p>
          <div className="flex gap-6 text-slate-400">
            <a href="#" className="hover:text-white transition-colors">Privacy</a>
            <a href="#" className="hover:text-white transition-colors">Terms</a>
            <a href="#" className="hover:text-white transition-colors">Github</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

function FeatureCard({ icon, title, description }) {
  return (
    <div className="glass-panel p-8 rounded-3xl border border-white/5 hover:border-accent/30 transition-all group">
      <div className="bg-slate-900/50 w-12 h-12 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
        {icon}
      </div>
      <h3 className="text-xl font-bold mb-3">{title}</h3>
      <p className="text-slate-400 text-sm leading-relaxed">{description}</p>
    </div>
  );
}
