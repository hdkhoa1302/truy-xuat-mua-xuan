import React, { useEffect, useState } from 'react';
import { Sprout, Wifi, Database, Activity, Droplets, ThermometerSun, Bug, Dna, Apple, ScanLine, AlertTriangle } from 'lucide-react';

const ScannerEffect: React.FC<{ onComplete: () => void }> = ({ onComplete }) => {
  const [visible, setVisible] = useState(true);
  const [progress, setProgress] = useState(0);
  const [statusText, setStatusText] = useState("Khởi tạo hệ thống...");
  const [metrics, setMetrics] = useState({ ph: 0, moisture: 0, temp: 0 });

  // Stages: 0: Init, 1: Seed/DNA, 4: Fruit, 5: Finish
  const [stage, setStage] = useState(0);

  // Use ref to keep onComplete stable without restarting the effect
  const onCompleteRef = React.useRef(onComplete);

  useEffect(() => {
    onCompleteRef.current = onComplete;
  }, [onComplete]);

  useEffect(() => {
    // 1. Progress & Status Logic
    const duration = 6000; // Reduced to 6 seconds
    const intervalTime = 50;
    const steps = duration / intervalTime;
    let currentStep = 0;

    const timer = setInterval(() => {
      currentStep++;
      const percent = Math.min((currentStep / steps) * 100, 100);
      setProgress(percent);

      // Simulate changing agri-metrics randomly
      setMetrics({
        ph: Number((5.5 + Math.random() * 2).toFixed(1)),
        moisture: Math.floor(60 + Math.random() * 30),
        temp: Math.floor(22 + Math.random() * 8)
      });

      // --- LOGIC GIAI ĐOẠN QUÉT ---
      if (percent < 50) {
        setStage(1); // Hạt/Gen
        setStatusText("Truy xuất nguồn gốc hạt dưa...");
      } else if (percent < 90) {
        setStage(4); // Quả
        setStatusText("Dự báo độ ngọt dưa hấu...");
      } else {
        setStage(5); // Hoàn tất
        setStatusText("Khai mở mùa Xuân");
      }

      if (currentStep >= steps) {
        clearInterval(timer);
        setTimeout(() => {
          setVisible(false);
          // Call the stable ref
          onCompleteRef.current();
        }, 500);
      }
    }, intervalTime);

    return () => clearInterval(timer);
  }, []); // Empty dependency array ensures this runs strictly ONCE

  if (!visible) return null;

  // Determine current icon and theme color based on stage
  let CurrentIcon = Dna;
  let themeColor = "text-emerald-500";
  let borderColor = "border-emerald-500";
  let shadowColor = "rgba(16, 185, 129, 0.3)";
  let bgGlow = "bg-emerald-900/20";
  let useImage = false;
  let imageSrc = "";

  switch (stage) {
    case 1: // Seed
      useImage = true;
      imageSrc = "/hat-dua.webp";
      break;
    case 4: // Fruit
      useImage = true;
      imageSrc = "/dua-hau.webp";
      themeColor = "text-yellow-400"; // Gold for harvest
      borderColor = "border-yellow-400";
      shadowColor = "rgba(250, 204, 21, 0.4)";
      bgGlow = "bg-yellow-900/20";
      break;
    case 5: // Finish (Banh Tet)
      useImage = true;
      imageSrc = "/banh-tet.webp";
      themeColor = "text-red-500"; // Red for Tet
      borderColor = "border-red-500";
      shadowColor = "rgba(239, 68, 68, 0.4)";
      bgGlow = "bg-red-900/20";
      break;
    default:
      CurrentIcon = Dna; // Default to DNA/Seed
  }

  return (
    <div className={`fixed inset-0 z-50 flex items-center justify-center bg-slate-950 font-mono ${themeColor} overflow-hidden cursor-wait transition-colors duration-500`}>

      {/* Background Grid */}
      <div className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: `radial-gradient(circle at center, transparent 0%, #020617 100%), 
             url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='currentColor' fill-opacity='0.2'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
        }}
      />

      {/* Center Analysis HUD */}
      <div className="relative flex flex-col items-center justify-center scale-110 md:scale-150 transition-transform duration-700">

        {/* Outer Rotating Rings */}
        <div className={`absolute w-72 h-72 border ${borderColor} opacity-30 rounded-full animate-[spin_10s_linear_infinite]`} />
        <div className={`absolute w-64 h-64 border-t-2 border-b-2 ${borderColor} opacity-50 rounded-full animate-[spin_4s_linear_infinite_reverse]`} />
        <div className={`absolute w-56 h-56 border border-dashed ${borderColor} opacity-40 rounded-full animate-[spin_12s_linear_infinite]`} />

        {/* Crosshairs */}
        <div className="absolute w-full h-full flex items-center justify-center opacity-30">
          <div className="absolute w-[1px] h-80 bg-current"></div>
          <div className="absolute h-[1px] w-80 bg-current"></div>
        </div>

        {/* Central Pulsing Core */}
        <div className={`relative z-10 w-44 h-44 ${bgGlow} backdrop-blur-sm rounded-full border ${borderColor} flex items-center justify-center transition-all duration-500`}
          style={{ boxShadow: `0 0 50px ${shadowColor}` }}
        >
          {/* Transforming Icon or Image */}
          <div className="relative flex items-center justify-center">
            {useImage ? (
              <img
                src={imageSrc}
                alt="Scanner Target"
                className={`w-32 h-32 object-contain transition-all duration-500 drop-shadow-2xl ${progress > 98 ? 'scale-100 opacity-100' : 'animate-pulse'}`}
              />
            ) : (
              <CurrentIcon size={72} className={`transition-all duration-500 ${progress > 98 ? 'scale-100 opacity-100' : 'animate-pulse'}`} />
            )}

            {/* Scanning Line over the icon */}
            <div className="absolute top-0 left-0 w-full h-1 bg-white/80 shadow-[0_0_15px_white] animate-[scanIcon_1.5s_linear_infinite]" />
          </div>
        </div>

        {/* Progress Text */}
        <div className="mt-16 text-center space-y-3 relative z-20">
          <div className="flex items-center justify-center gap-2">
            <h2 className="text-2xl md:text-3xl font-black tracking-widest text-white uppercase drop-shadow-lg tabular-nums">
              {progress < 100 ? `${Math.round(progress)}%` : 'COMPLETE'}
            </h2>
          </div>

          <div className={`h-1.5 w-64 bg-slate-800 rounded-full overflow-hidden mx-auto border ${borderColor} border-opacity-30`}>
            <div
              className={`h-full bg-current shadow-[0_0_15px_currentColor] transition-all duration-100 ease-out`}
              style={{ width: `${progress}%` }}
            />
          </div>

          <div className="h-6 overflow-hidden">
            <p className="text-sm md:text-base font-bold tracking-wide uppercase animate-pulse">
              {statusText}
            </p>
          </div>
        </div>
      </div>

      {/* Floating Data Metrics (Corners) */}
      <div className="absolute top-10 left-10 hidden md:block opacity-60">
        <div className="flex items-center gap-2 mb-2">
          <Database size={16} /> <span className="text-xs">SOURCE ID: VN-AGRI-01</span>
        </div>
        <div className="text-xs font-mono space-y-1 opacity-80">
          <p>TARGET: <span className="font-bold">{stage === 1 ? 'SEED_GEN' : stage === 4 ? 'CROP_YIELD' : 'ANALYZING'}</span></p>
          <p>LAT: 21.0285° N</p>
          <p>LNG: 105.8542° E</p>
        </div>
      </div>

      <div className="absolute top-10 right-10 hidden md:block opacity-60 text-right">
        <div className="flex items-center justify-end gap-2 mb-2">
          <span className="text-xs">SENSOR ARRAY</span> <Activity size={16} />
        </div>
        <div className="text-xs font-mono space-y-1 opacity-80">
          <div className="flex items-center justify-end gap-2">
            <span>PH:</span>
            <span className="text-white font-bold w-12 text-right">{metrics.ph}</span>
          </div>
          <div className="flex items-center justify-end gap-2">
            <span>H2O:</span>
            <span className="text-white font-bold w-12 text-right">{metrics.moisture}%</span>
            <Droplets size={10} />
          </div>
          <div className="flex items-center justify-end gap-2">
            <span>TMP:</span>
            <span className="text-white font-bold w-12 text-right">{metrics.temp}°C</span>
            <ThermometerSun size={10} />
          </div>
        </div>
      </div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-50">
        <ScanLine size={24} className="animate-pulse text-white" />
        <span className="text-[10px] tracking-[0.3em] uppercase">Digital Agriculture Verification</span>
      </div>

      <style>{`
        @keyframes scanIcon {
          0% { top: 0%; opacity: 0; }
          15% { opacity: 1; }
          85% { opacity: 1; }
          100% { top: 100%; opacity: 0; }
        }
      `}</style>
    </div>
  );
};

export default ScannerEffect;