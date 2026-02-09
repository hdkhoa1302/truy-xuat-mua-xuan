import React from 'react';
import { APP_TITLE, SLOGAN_MAIN, SLOGAN_SUB } from '../constants';
import { Leaf, Cpu, ScanLine, Flower2 } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section className="relative min-h-[50vh] flex flex-col items-center justify-center text-center px-4 pt-10 pb-6">
      
      {/* Decorative Icons */}
      <div className="flex gap-4 mb-6 text-emerald-400/80">
        <Cpu className="w-8 h-8 animate-bounce" style={{ animationDuration: '3s' }} />
        <Leaf className="w-8 h-8 animate-bounce" style={{ animationDuration: '3s', animationDelay: '0.5s' }} />
        <Flower2 className="w-8 h-8 animate-bounce text-pink-400" style={{ animationDuration: '3s', animationDelay: '0.8s' }} />
        <ScanLine className="w-8 h-8 animate-bounce" style={{ animationDuration: '3s', animationDelay: '1s' }} />
      </div>

      <div className="space-y-6 z-10 relative w-full max-w-5xl mx-auto">
        {/* Main Title */}
        {/* FIX: Tăng leading lên 1.4 và thêm padding py-4 để đảm bảo không bị cắt dấu mũ */}
        <div className="relative inline-block px-4">
            {/* Background Glow Layer - Behind text */}
            <h1 className="absolute top-1 left-0 w-full h-full text-5xl md:text-7xl font-black text-emerald-500/40 blur-lg tracking-tighter leading-[1.4] select-none -z-10 py-4">
                {APP_TITLE.toUpperCase()}
            </h1>
            
            {/* Main Gradient Text - High Contrast */}
            <h1 className="relative z-10 text-5xl md:text-7xl font-black text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-pink-200 to-yellow-200 tracking-tighter leading-[1.4] drop-shadow-sm filter backdrop-brightness-150 py-4">
                {APP_TITLE.toUpperCase()}
            </h1>
        </div>
        
        {/* Separator */}
        <div className="h-1.5 w-32 bg-gradient-to-r from-transparent via-emerald-200 to-transparent mx-auto rounded-full shadow-[0_0_15px_rgba(16,185,129,0.5)]" />

        <h2 className="text-xl md:text-3xl font-bold text-white tracking-wide drop-shadow-md">
          {SLOGAN_MAIN}
        </h2>
        
        <p className="text-emerald-100/80 text-sm md:text-lg max-w-xl mx-auto font-medium leading-relaxed bg-slate-950/40 backdrop-blur-md p-3 rounded-xl border border-white/10 shadow-lg">
          {SLOGAN_SUB}
        </p>
      </div>

      {/* Decorative Glows */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-emerald-500/20 rounded-full blur-[80px] -z-10" />
      <div className="absolute top-1/3 left-1/3 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-pink-500/15 rounded-full blur-[90px] -z-10 animate-pulse" style={{ animationDuration: '6s' }} />
      
    </section>
  );
};

export default Hero;