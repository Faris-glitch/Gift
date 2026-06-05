import { useState } from "react";
import { Smile, Plus, Minus, MapPin, Calendar, Heart } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface MemorySpot {
  id: string;
  name: string;
  sub: string;
  date: string;
  story: string;
  emoji: string;
  xPercent: number; // visual coordinates on customized map layout
  yPercent: number;
}

const MEMORIES: MemorySpot[] = [
  {
    id: "tuson",
    name: "Tu Son",
    sub: "Bac Ninh Province",
    date: "Oct 12, 2024",
    story: "Where we first escaped the busy city limits to breathe fresh air and watch golden sunsets over the paddy fields.",
    emoji: "🌾",
    xPercent: 62,
    yPercent: 28,
  },
  {
    id: "hanoi",
    name: "Hanoi Capital",
    sub: "West Lake Café",
    date: "Nov 05, 2024",
    story: "Hot egg coffees under yellow golden canopy leaves. We talked for four hours straight and forgot about our ice melting.",
    emoji: "☕",
    xPercent: 48,
    yPercent: 40,
  },
  {
    id: "danang",
    name: "Da Nang Sea",
    sub: "My Khe Beach Coast",
    date: "Feb 14, 2025",
    story: "A perfect Valentine coast walk, collecting seashells under the warm sunset and writing our initials inside the wet harbor sand.",
    emoji: "🐚",
    xPercent: 82,
    yPercent: 68,
  },
  {
    id: "hcm",
    name: "HCMC Central",
    sub: "District 1 Rain",
    date: "Apr 29, 2025",
    story: "Running laughing through heavy tropical rainstorms, completely soaked, sharing a single broken yellow umbrella.",
    emoji: "☔",
    xPercent: 32,
    yPercent: 74,
  }
];

export default function CustomMap() {
  const [activeSpot, setActiveSpot] = useState<MemorySpot>(MEMORIES[1]); // Hanoi default
  const [zoomLevel, setZoomLevel] = useState(1);

  const handleZoomIn = () => setZoomLevel((z) => Math.min(z + 0.25, 2));
  const handleZoomOut = () => setZoomLevel((z) => Math.max(z - 0.25, 0.75));

  return (
    <div className="w-full max-w-sm bg-stone-100/90 backdrop-blur-xl rounded-2xl border border-[#DFD6BD] p-4 shadow-2xl flex flex-col gap-4 select-none pr-4">
      {/* Map Header */}
      <div className="flex justify-between items-center bg-white/20 p-1 rounded-xl">
        <div>
          <span className="font-mono text-[9px] tracking-widest text-[#B36870] uppercase font-bold">
            MEMORY MAP
          </span>
          <h3 className="font-serif text-xl text-stone-800 leading-tight italic">
            Memory map
          </h3>
        </div>

        {/* Action utility bar */}
        <div className="flex items-center gap-2">
          <button className="w-8 h-8 rounded-full bg-white/60 hover:bg-white text-[#B36870] flex items-center justify-center transition-colors">
            <Smile size={14} />
          </button>
          
          <div className="flex items-center gap-1 bg-white/50 rounded-full p-0.5 border border-white/40">
            <button 
              onClick={handleZoomIn}
              className="w-6 h-6 rounded-full hover:bg-white text-stone-700 flex items-center justify-center transition-colors"
            >
              <Plus size={12} />
            </button>
            <button 
              onClick={handleZoomOut}
              className="w-6 h-6 rounded-full hover:bg-white text-stone-700 flex items-center justify-center transition-colors"
            >
              <Minus size={12} />
            </button>
          </div>
        </div>
      </div>

      {/* Styled Interactive SVG Map Frame */}
      <div className="relative w-full h-48 bg-[#E6E0CC] rounded-xl overflow-hidden border border-stone-250 flex items-center justify-center">
        {/* Animated Background Grids and water veins */}
        <div className="absolute inset-0 opacity-15 pointer-events-none">
          <svg width="100%" height="100%">
            <defs>
              <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
                <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#251F10" strokeWidth="0.5" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid)" />
          </svg>
        </div>

        {/* SVG stylized map outline with panning & zoom translation */}
        <motion.div 
          animate={{ scale: zoomLevel }}
          transition={{ type: "spring", stiffness: 100, damping: 15 }}
          className="absolute inset-0 w-full h-full flex items-center justify-center pointer-events-none"
        >
          <svg viewBox="0 0 200 150" className="w-[120%] h-[120%] opacity-90 stroke-[#AF9F7D] strokeWidth-1" fill="none" strokeLinecap="round" strokeLinejoin="round">
            {/* Outline representing scenic routes/rivers */}
            <path d="M 10 30 C 50 20, 80 40, 110 30 S 160 50, 190 40 M 30 140 C 70 120, 90 90, 140 100 S 180 130, 210 110" stroke="#9BB2C0" strokeWidth="2.5" className="opacity-60" />
            
            {/* Fanciful historic paths & fields */}
            <path d="M 50,20 Q 90,60 120,40 T 170,90" strokeDasharray="3,3" stroke="#AF9F7D" />
            <path d="M 20,80 Q 60,110 100,70 T 150,130" strokeDasharray="3,3" stroke="#AF9F7D" />

            {/* Fanciful water lake vector bodies */}
            <path d="M 85 45 C 90 40, 100 42, 100 48 Q 95 55, 87 52 Z" fill="#9BB2C0" className="opacity-40 stroke-none" />
            <path d="M 160 110 C 165 105, 175 107, 175 113 Q 170 120, 162 117 Z" fill="#9BB2C0" className="opacity-40 stroke-none" />
          </svg>
        </motion.div>

        {/* Placing Interactive Pulser Pins on map */}
        <div className="absolute inset-0">
          {MEMORIES.map((spot) => (
            <button
              key={spot.id}
              onClick={() => setActiveSpot(spot)}
              style={{
                left: `${spot.xPercent}%`,
                top: `${spot.yPercent}%`,
                transform: "translate(-50%, -100%)",
              }}
              className="absolute z-20 focus:outline-none focus:scale-110 cursor-pointer"
            >
              <div className="relative flex flex-col items-center">
                {/* Visual pulsating radius circle wrapper */}
                <span className="absolute inline-flex h-4 w-4 rounded-full bg-pink-400 opacity-65 animate-ping top-0 pointer-events-none" />
                
                {/* Pin Icon */}
                <div className={`p-1.5 rounded-full shadow-lg border transition-all ${
                  activeSpot.id === spot.id 
                  ? "bg-[#B36870] border-pink-300 text-white scale-125" 
                  : "bg-white border-[#DFD6BD] text-[#AF9F7D] hover:scale-110"
                }`}>
                  <Heart size={activeSpot.id === spot.id ? 10 : 8} fill={activeSpot.id === spot.id ? "currentColor" : "none"} />
                </div>
                
                {/* Floating Micro Label */}
                <span className="mt-1 bg-white/95 px-1.5 py-0.5 rounded text-[8px] font-mono shadow-xs pointer-events-none border border-stone-200/50 uppercase tracking-wider text-black">
                  {spot.name.split(" ")[0]}
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* active memory showcase narrative block */}
      <div className="bg-white/80 rounded-xl p-3 border border-stone-200 shadow-inner min-h-[92px] relative overflow-hidden flex flex-col gap-1.5 justify-center">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeSpot.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className="flex flex-col gap-1 z-10"
          >
            {/* Header Title with Date */}
            <div className="flex items-center justify-between gap-2 border-b border-stone-150 pb-1.5">
              <div className="flex items-center gap-1.5">
                <span className="text-sm text-stone-800 font-bold font-sans">
                  {activeSpot.emoji} {activeSpot.name}
                </span>
                <span className="text-[10px] text-stone-400 font-medium">({activeSpot.sub})</span>
              </div>
              <div className="flex items-center gap-1 text-[10px] text-[#B36870] font-mono">
                <Calendar size={10} />
                <span>{activeSpot.date}</span>
              </div>
            </div>

            {/* Narrative text with cursive typography */}
            <p className="text-xs text-stone-600 leading-relaxed font-sans italic">
              "{activeSpot.story}"
            </p>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
