import { useState, useEffect } from "react";
import { motion } from "motion/react";

interface RoseBurstProps {
  onEnter: () => void;
}

interface RoseItem {
  id: number;
  x: number; // percentage from center
  y: number; // percentage from center
  scale: number;
  rotation: number;
  colorType: "maroon" | "deepRed" | "softPink" | "cream" | "coral";
  delay: number;
}

// Beautiful SVG Rose drawing
function RoseSVG({ type }: { type: RoseItem["colorType"] }) {
  // Map color definitions
  const colors = {
    maroon: {
      outer: "fill-[#6C1221]",
      mid: "fill-[#8E1B31]",
      inner: "fill-[#B32742]",
      accent: "stroke-[#4B0B14]",
    },
    deepRed: {
      outer: "fill-[#9E1A2B]",
      mid: "fill-[#C82A3F]",
      inner: "fill-[#E54B64]",
      accent: "stroke-[#750D19]",
    },
    softPink: {
      outer: "fill-[#DF8A95]",
      mid: "fill-[#EFA7B2]",
      inner: "fill-[#F9C3CD]",
      accent: "stroke-[#BA5D69]",
    },
    cream: {
      outer: "fill-[#EDE3D3]",
      mid: "fill-[#FAF3E8]",
      inner: "fill-[#FFF9F2]",
      accent: "stroke-[#D0C2AE]",
    },
    coral: {
      outer: "fill-[#E36965]",
      mid: "fill-[#EE827F]",
      inner: "fill-[#FA9C9A]",
      accent: "stroke-[#B94744]",
    },
  };

  const scheme = colors[type];

  return (
    <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-lg filter select-none pointer-events-none">
      {/* Outer green leaves */}
      <path d="M50,15 C40,5 25,12 35,30 C20,32 15,48 30,55 C20,68 35,85 50,70 C65,85 80,68 70,55 C80,48 80,32 65,30 C75,12 60,5 50,15 Z" className="fill-emerald-900/30 stroke-emerald-800/25" strokeWidth="0.8" />
      
      {/* Outer major petals */}
      <path d="M50,18 C30,16 20,36 30,52 C22,68 40,86 50,82 C60,86 78,68 70,52 C80,36 70,16 50,18 Z" className={scheme.outer} />
      <path d="M50,18 C40,25 32,32 28,45 C24,60 36,75 50,78 C64,75 76,60 72,45 C68,32 60,25 50,18 Z" className={`${scheme.mid} opacity-90`} stroke={scheme.accent} strokeWidth="0.5" />
      
      {/* Rose layers interlocking petals */}
      <circle cx="50" cy="50" r="28" className={scheme.mid} />
      <path d="M35,45 C35,35 48,30 52,35 C58,32 66,38 65,46 C68,52 62,64 50,65 C38,64 32,54 35,45 Z" className={scheme.mid} />
      
      {/* Inner swirling petals */}
      <path d="M42,42 C45,38 55,38 58,42 C62,46 58,55 54,58 C48,60 38,55 42,42 Z" className={scheme.inner} />
      <path d="M46,45 C48,42 52,42 54,45 C56,48 54,52 50,54 C46,52 44,48 46,45 Z" className={scheme.outer} />
      <path h-line="true" d="M50,47 C51,46 52,47 51,49 C50,50 49,49 50,47 Z" className="fill-[#FFF]" />
      
      {/* Delicate petal shadows/lines */}
      <path d="M32,45 C34,42 38,40 42,44" fill="none" className={scheme.accent} strokeWidth="1" strokeLinecap="round" />
      <path d="M68,45 C66,42 62,40 58,44" fill="none" className={scheme.accent} strokeWidth="1" strokeLinecap="round" />
      <path d="M45,62 C50,65 55,65 60,61" fill="none" className={scheme.accent} strokeWidth="1" strokeLinecap="round" />
    </svg>
  );
}

export default function RoseBurst({ onEnter }: RoseBurstProps) {
  const [dots, setDots] = useState<RoseItem[]>([]);
  const [fadedIn, setFadedIn] = useState(false);

  useEffect(() => {
    // Generate organic rose configurations
    const generatedDots: RoseItem[] = [];
    const colorTypes: RoseItem["colorType"][] = ["maroon", "deepRed", "softPink", "cream", "coral"];
    
    // Create layers (Center outwards) to give realistic concentric burst
    const totalRoses = 80;
    for (let i = 0; i < totalRoses; i++) {
      // Use spiral/ring distribution (Fermat's spiral concept)
      const theta = i * 2.4; 
      const radius = Math.pow(i / totalRoses, 0.7) * 90; // concentrated towards viewport centers
      
      // Convert polar to Cartesian coords
      const x = radius * Math.cos(theta);
      const y = radius * Math.sin(theta);
      
      // Scale: center roses are medium, mid rings are large, outer rings get even larger
      let baseScale = 0.5 + (radius / 100) * 1.5;
      if (i < 8) baseScale = 0.8; // make absolute center nicely covered
      const scale = baseScale * (0.85 + Math.random() * 0.4);

      // Distribute colors nicely
      let colorType = colorTypes[i % colorTypes.length];
      if (radius < 25) {
        // center deep/rich
        colorType = i % 3 === 0 ? "maroon" : i % 3 === 1 ? "deepRed" : "softPink";
      } else if (radius > 70) {
        // outer highlights
        colorType = i % 2 === 0 ? "cream" : "coral";
      }

      generatedDots.push({
        id: i,
        x,
        y,
        scale,
        rotation: Math.random() * 360,
        colorType,
        delay: (radius / 90) * 0.9, // faster in center, expanding outwards
      });
    }
    
    setDots(generatedDots);

    // Fade in text slightly after primary burst completes
    const timer = setTimeout(() => {
      setFadedIn(true);
    }, 1200);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div 
      className="fixed inset-0 bg-[#3B0712] flex flex-col justify-center items-center overflow-hidden z-50 selection:bg-[#DB8B90]/30 select-none cursor-pointer"
      onClick={onEnter}
    >
      {/* Rose Bloom Curtain */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        {dots.map((rose) => {
          // Translate polar radial coordinates to absolute viewport % positioning
          const left = `calc(50% + ${rose.x * 0.65}vw)`;
          const top = `calc(50% + ${rose.y * 0.65}vh)`;

          return (
            <motion.div
              key={rose.id}
              initial={{ scale: 0, opacity: 0, rotate: rose.rotation - 90 }}
              animate={{ scale: rose.scale, opacity: 1, rotate: rose.rotation }}
              transition={{
                type: "spring",
                stiffness: 85,
                damping: 14,
                delay: rose.delay,
              }}
              className="absolute"
              style={{
                left,
                top,
                width: `${rose.scale * 10}%`,
                maxWidth: "260px",
                transform: "translate(-50%, -50%)",
              }}
            >
              <RoseSVG type={rose.colorType} />
            </motion.div>
          );
        })}
      </div>

      {/* Dim overlay for ambient text readibility */}
      <div className="absolute inset-0 bg-black/10 mix-blend-multiply pointer-events-none" />

      {/* Pulsing Script Button "Tap to enter" */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={fadedIn ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="relative z-10 text-center flex flex-col items-center justify-center select-none cursor-pointer px-8 py-4 bg-[#4A0A15]/80 hover:bg-[#611020]/95 backdrop-blur-md rounded-full shadow-2xl border border-white/10"
      >
        <motion.span
          animate={{ scale: [1, 1.05, 1] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
          className="font-serif italic text-2xl md:text-4xl text-[#FAD5D8] tracking-wider leading-relaxed px-2 block drop-shadow-md"
        >
          Tap to enter
        </motion.span>
        
        <span className="text-[10px] font-mono tracking-widest text-[#FAD5D8]/50 uppercase mt-1">
          REVEAL GARDEN
        </span>
      </motion.div>
    </div>
  );
}
