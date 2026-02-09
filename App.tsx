import React, { useState } from 'react';
import ParticleBackground from './components/ParticleBackground';
import Hero from './components/Hero';
import Slideshow from './components/Slideshow';
import ScannerEffect from './components/ScannerEffect';
import TetCouplet from './components/TetCouplet';
import { QrCode } from 'lucide-react';

const App: React.FC = () => {
  const [isAppLoaded, setIsAppLoaded] = useState(false);
  const [showCouplet, setShowCouplet] = useState(false);

  const handleScanComplete = React.useCallback(() => {
    setShowCouplet(true);
  }, []);

  const handleEnterApp = React.useCallback(() => {
    setShowCouplet(false);
    // Add a slight delay for smooth transition if needed, or immediate
    setIsAppLoaded(true);
  }, []);

  return (
    <div className="relative min-h-screen text-white overflow-hidden selection:bg-emerald-500 selection:text-white">
      {/* Intro Scanning Effect */}
      <ScannerEffect onComplete={handleScanComplete} />

      {/* New Year Couplet Overlay */}
      {showCouplet && <TetCouplet onEnter={handleEnterApp} />}

      {/* Dynamic Background */}
      <ParticleBackground />

      {/* Main Content - Only fully revealed after scan effect AND couplet dismissal */}
      <main className={`transition-opacity duration-1000 ${isAppLoaded ? 'opacity-100' : 'opacity-0'}`}>

        {/* Header / Nav (Minimal) */}
        <header className="fixed top-0 w-full p-4 md:px-8 z-40 flex justify-between items-center pointer-events-none">
          <div className="glass-panel px-4 py-2 rounded-full flex items-center gap-2 pointer-events-auto">
            <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-xs font-mono text-emerald-100 uppercase tracking-widest">Digital Agri-Core</span>
          </div>
          <div className="glass-panel p-2 rounded-full pointer-events-auto">
            <QrCode size={20} className="text-emerald-400" />
          </div>
        </header>

        <div className="pt-20 md:pt-24 flex flex-col gap-8 md:gap-12">
          <Hero />

          <div className="relative z-10">
            {/* Decoration Lines */}
            <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-emerald-500/30 to-transparent" />

            <Slideshow />

            {/* Bottom Tech Decoration */}
            <div className="w-full max-w-4xl mx-auto px-10 pb-10 flex justify-between text-xs font-mono text-emerald-800/50">
              <span>SYS.VER.2025.03</span>
              <span>TRUY XUAT MUA XUAN</span>
              <span>SECURE.CONN</span>
            </div>
          </div>
        </div>
      </main>

      {/* Footer / Copyright */}
      <footer className={`absolute bottom-0 w-full text-center p-4 text-xs text-slate-600 transition-all duration-1000 delay-500 ${isAppLoaded ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
        &copy; 2026 Trung Tâm Nông Nghiệp Số. All rights reserved.
      </footer>
    </div>
  );
};

export default App;