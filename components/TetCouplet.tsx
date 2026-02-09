import React, { useState, useEffect } from 'react';
import { Sparkles } from 'lucide-react';

interface TetCoupletProps {
    onEnter: () => void;
}

const TetCouplet: React.FC<TetCoupletProps> = ({ onEnter }) => {
    const [visible, setVisible] = useState(false);
    const [unroll, setUnroll] = useState(false);

    useEffect(() => {
        // 1. Fade in overlay
        const timer1 = setTimeout(() => setVisible(true), 100);
        // 2. Start Unrolling Scrolls
        const timer2 = setTimeout(() => setUnroll(true), 800);

        return () => {
            clearTimeout(timer1);
            clearTimeout(timer2);
        };
    }, []);

    const coupletLeft = "CHÚC TẾT ĐẾN TRĂM ĐIỀU NHƯ Ý";
    const coupletRight = "MỪNG XUÂN SANG VẠN SỰ THÀNH CÔNG";

    return (
        <div
            className={`fixed inset-0 z-[60] overflow-hidden flex items-center justify-center bg-[#2a0808]/95 backdrop-blur-sm transition-opacity duration-1000 ${visible ? 'opacity-100' : 'opacity-0'}`}
        >
            {/* Falling Blossoms Background */}
            <div className="absolute inset-0 pointer-events-none overflow-hidden">
                {[...Array(30)].map((_, i) => (
                    <div
                        key={i}
                        className="absolute animate-falling-petal opacity-70"
                        style={{
                            left: `${Math.random() * 100}%`,
                            top: `-10%`,
                            animationDelay: `${Math.random() * 10}s`,
                            animationDuration: `${5 + Math.random() * 10}s`,
                            width: `${10 + Math.random() * 15}px`,
                            height: `${10 + Math.random() * 15}px`,
                            background: Math.random() > 0.5 ? '#ffb7b2' : '#ff9e99', // Pinkish peach colors
                            borderRadius: '60% 40% 30% 70% / 60% 30% 70% 40%',
                        }}
                    />
                ))}
            </div>

            <div className="relative w-full max-w-7xl h-full flex items-center justify-between p-2 md:p-20 select-none z-10 gap-2">

                {/* === LEFT SCROLL === */}
                <div className="relative h-[85vh] w-24 md:w-32 lg:w-40 flex flex-col items-center">
                    {/* Hanging String */}
                    <div className={`w-0.5 md:w-1 h-20 bg-yellow-600/50 mb-[-10px] origin-top transition-all duration-1000 ${unroll ? 'scale-y-100' : 'scale-y-0'}`}></div>

                    {/* Top Rod */}
                    <div className={`relative z-20 w-28 md:w-44 lg:w-52 h-5 md:h-8 bg-gradient-to-r from-amber-900 via-amber-700 to-amber-900 rounded-full shadow-lg flex items-center justify-center transition-transform duration-700 ${unroll ? 'translate-y-0 opacity-100' : '-translate-y-10 opacity-0'}`}>
                        <div className="w-full h-[1px] bg-amber-400/30 absolute top-1"></div>
                    </div>

                    {/* Scroll Body (Unrolling) */}
                    <div
                        className={`relative z-10 w-24 md:w-32 lg:w-40 flex-1 bg-red-700 overflow-hidden shadow-[0_10px_40px_rgba(0,0,0,0.5)] border-x-[1px] md:border-x-2 border-red-900 origin-top transition-all duration-[2000ms] ease-in-out`}
                        style={{
                            transform: unroll ? 'scaleY(1)' : 'scaleY(0)',
                            backgroundImage: `url("data:image/svg+xml,%3Csvg width='20' height='20' viewBox='0 0 20 20' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%239b1c1c' fill-opacity='0.4' fill-rule='evenodd'%3E%3Ccircle cx='3' cy='3' r='3'/%3E%3Ccircle cx='13' cy='13' r='3'/%3E%3C/g%3E%3C/svg%3E")`
                        }}
                    >
                        {/* Inner Border */}
                        <div className="absolute inset-1 md:inset-2 border border-amber-400/30 opacity-50"></div>

                        {/* Text Container */}
                        <div className="absolute inset-0 flex flex-col items-center justify-center py-4 md:py-12 gap-1 md:gap-4">
                            {coupletLeft.split(' ').map((word, i) => (
                                <div key={i} className="relative overflow-hidden">
                                    <span
                                        className={`block text-lg md:text-3xl lg:text-5xl font-serif font-black text-amber-300 drop-shadow-[1px_2px_0_rgba(120,20,20,0.8)] transition-all duration-700 delay-[2000ms] transform ${unroll ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}
                                        style={{ transitionDelay: `${2000 + i * 150}ms` }}
                                    >
                                        {word}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Bottom Rod */}
                    <div className={`relative z-20 w-28 md:w-44 lg:w-52 h-5 md:h-8 bg-gradient-to-r from-amber-900 via-amber-700 to-amber-900 rounded-full shadow-lg transition-all duration-[2000ms] ease-in-out mt-[-4px] ${unroll ? 'translate-y-0 opacity-100' : 'translate-y-[-80vh] opacity-0'}`}>
                        <div className="w-full h-[1px] bg-amber-400/30 absolute bottom-1"></div>

                        {/* Tassels */}
                        <div className="absolute -bottom-12 md:-bottom-16 left-1/2 -translate-x-1/2 flex flex-col items-center">
                            <div className="w-0.5 md:w-1 h-8 md:h-12 bg-red-600"></div>
                            <div className="w-8 h-8 md:w-12 md:h-12 bg-red-800 rounded-full border-2 border-amber-400 flex items-center justify-center shadow-md">
                                <span className="text-amber-400 font-bold text-[8px] md:text-xs">PHÚC</span>
                            </div>
                            <div className="w-full flex justify-center mt-[-3px] md:mt-[-5px] space-x-0.5 md:space-x-1">
                                {[1, 2, 3].map(t => <div key={t} className="w-[1px] md:w-[2px] h-8 md:h-16 bg-red-500/80"></div>)}
                            </div>
                        </div>
                    </div>
                </div>

                {/* === CENTER === */}
                <div className={`flex flex-col items-center justify-center z-30 transition-all duration-1000 delay-[3500ms] ${unroll ? 'opacity-100 scale-100' : 'opacity-0 scale-90'}`}>

                    {/* Seal/Stamp Button */}
                    <div className="relative group cursor-pointer" onClick={onEnter}>
                        <div className="absolute inset-0 bg-red-600 rounded-xl blur-xl opacity-50 group-hover:opacity-80 transition-opacity duration-500 animate-pulse"></div>

                        <div className="relative w-24 h-24 md:w-56 md:h-56 lg:w-64 lg:h-64 bg-red-700 rounded-xl border-2 md:border-4 border-red-900 shadow-[0_0_20px_rgba(220,38,38,0.4)] flex items-center justify-center transform group-hover:scale-105 transition-transform duration-300">
                            {/* Inner border style (Seal look) */}
                            <div className="absolute inset-1 md:inset-2 border-2 border-red-400/50 rounded-lg"></div>
                            <div className="absolute inset-2 md:inset-4 border border-red-900/50 rounded-md bg-red-800/20"></div>

                            <div className="flex flex-col items-center space-y-0.5 md:space-y-2">
                                <div className="w-8 h-8 md:w-20 md:h-20 bg-amber-400 rounded-full flex items-center justify-center shadow-inner mb-0.5 md:mb-2">
                                    <span className="text-xl md:text-5xl">🌸</span>
                                </div>
                                <h1 className="text-base md:text-4xl lg:text-5xl font-black text-amber-100 font-serif tracking-widest uppercase drop-shadow-md">KHAI</h1>
                                <h1 className="text-base md:text-4xl lg:text-5xl font-black text-amber-100 font-serif tracking-widest uppercase drop-shadow-md">XUÂN</h1>
                            </div>

                            {/* Sparkles */}
                            <Sparkles className="absolute -top-2 -right-2 md:-top-4 md:-right-4 text-amber-300 w-3 h-3 md:w-8 md:h-8 animate-spin-slow" />
                            <Sparkles className="absolute -bottom-2 -left-2 md:-bottom-4 md:-left-4 text-amber-300 w-2 h-2 md:w-6 md:h-6 animate-pulse" />
                        </div>
                    </div>

                    <p className="mt-4 md:mt-8 text-amber-200/60 font-mono text-[9px] md:text-sm tracking-[0.2em] md:tracking-[0.5em] uppercase hover:text-amber-100 transition-colors cursor-pointer text-center px-1" onClick={onEnter}>Chạm để bắt đầu</p>
                </div>

                {/* === RIGHT SCROLL === */}
                <div className="relative h-[85vh] w-24 md:w-32 lg:w-40 flex flex-col items-center">
                    {/* Hanging String */}
                    <div className={`w-0.5 md:w-1 h-20 bg-yellow-600/50 mb-[-10px] origin-top transition-all duration-1000 ${unroll ? 'scale-y-100' : 'scale-y-0'}`}></div>

                    {/* Top Rod */}
                    <div className={`relative z-20 w-28 md:w-44 lg:w-52 h-5 md:h-8 bg-gradient-to-r from-amber-900 via-amber-700 to-amber-900 rounded-full shadow-lg flex items-center justify-center transition-transform duration-700 ${unroll ? 'translate-y-0 opacity-100' : '-translate-y-10 opacity-0'}`}>
                        <div className="w-full h-[1px] bg-amber-400/30 absolute top-1"></div>
                    </div>

                    {/* Scroll Body (Unrolling) */}
                    <div
                        className={`relative z-10 w-24 md:w-32 lg:w-40 flex-1 bg-red-700 overflow-hidden shadow-[0_10px_40px_rgba(0,0,0,0.5)] border-x-[1px] md:border-x-2 border-red-900 origin-top transition-all duration-[2000ms] ease-in-out`}
                        style={{
                            transform: unroll ? 'scaleY(1)' : 'scaleY(0)',
                            backgroundImage: `url("data:image/svg+xml,%3Csvg width='20' height='20' viewBox='0 0 20 20' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%239b1c1c' fill-opacity='0.4' fill-rule='evenodd'%3E%3Ccircle cx='3' cy='3' r='3'/%3E%3Ccircle cx='13' cy='13' r='3'/%3E%3C/g%3E%3C/svg%3E")`
                        }}
                    >
                        {/* Inner Border */}
                        <div className="absolute inset-1 md:inset-2 border border-amber-400/30 opacity-50"></div>

                        {/* Text Container */}
                        <div className="absolute inset-0 flex flex-col items-center justify-center py-4 md:py-12 gap-1 md:gap-4">
                            {coupletRight.split(' ').map((word, i) => (
                                <div key={i} className="relative overflow-hidden">
                                    <span
                                        className={`block text-lg md:text-3xl lg:text-5xl font-serif font-black text-amber-300 drop-shadow-[1px_2px_0_rgba(120,20,20,0.8)] transition-all duration-700 delay-[2000ms] transform ${unroll ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}
                                        style={{ transitionDelay: `${2000 + i * 150}ms` }}
                                    >
                                        {word}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Bottom Rod */}
                    <div className={`relative z-20 w-28 md:w-44 lg:w-52 h-5 md:h-8 bg-gradient-to-r from-amber-900 via-amber-700 to-amber-900 rounded-full shadow-lg transition-all duration-[2000ms] ease-in-out mt-[-4px] ${unroll ? 'translate-y-0 opacity-100' : 'translate-y-[-80vh] opacity-0'}`}>
                        <div className="w-full h-[1px] bg-amber-400/30 absolute bottom-1"></div>

                        {/* Tassels */}
                        <div className="absolute -bottom-12 md:-bottom-16 left-1/2 -translate-x-1/2 flex flex-col items-center">
                            <div className="w-0.5 md:w-1 h-8 md:h-12 bg-red-600"></div>
                            <div className="w-8 h-8 md:w-12 md:h-12 bg-red-800 rounded-full border-2 border-amber-400 flex items-center justify-center shadow-md">
                                <span className="text-amber-400 font-bold text-[8px] md:text-xs">LỘC</span>
                            </div>
                            <div className="w-full flex justify-center mt-[-3px] md:mt-[-5px] space-x-0.5 md:space-x-1">
                                {[1, 2, 3].map(t => <div key={t} className="w-[1px] md:w-[2px] h-8 md:h-16 bg-red-500/80"></div>)}
                            </div>
                        </div>
                    </div>
                </div>

            </div>

            <style>{`
        @keyframes falling-petal {
          0% { transform: translateY(0) rotate(0deg) translateX(0); opacity: 0; }
          10% { opacity: 1; }
          100% { transform: translateY(110vh) rotate(360deg) translateX(100px); opacity: 0; }
        }
        .animate-falling-petal {
          animation-name: falling-petal;
          animation-timing-function: linear;
          animation-iteration-count: infinite;
        }
      `}</style>
        </div>
    );
};

export default TetCouplet;
