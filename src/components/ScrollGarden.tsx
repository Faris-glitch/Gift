import { useState, useEffect } from "react";
import { motion } from "motion/react";
import { Heart, MapPin, Calendar, Film, Sparkles, Edit2, Check, Music } from "lucide-react";
import AudioPlayer from "./AudioPlayer";
import CustomMap from "./CustomMap";
import VoiceNote from "./VoiceNote";

// Custom bubble type
interface Bubble {
  id: number;
  x: number;
  size: number;
  delay: number;
  duration: number;
}

// Custom fish type
interface SwimFish {
  id: number;
  type: "betta" | "koi" | "neon";
  yPct: number;
  scale: number;
  duration: number;
  delay: number;
  direction: "left-to-right" | "right-to-left";
}

export default function ScrollGarden() {
  const [bubbles, setBubbles] = useState<Bubble[]>([]);
  const [fishes, setFishes] = useState<SwimFish[]>([]);
  const [letterText, setLetterText] = useState(
    "I hope you continue to grow through every experience and find happiness in both the quiet moments and exciting ones. Wishing you a future filled with peace, success, and people who truly appreciate you."
  );
  const [isEditingLetter, setIsEditingLetter] = useState(false);
  const [flowerClicks, setFlowerClicks] = useState(0);

  useEffect(() => {
    // Generate lovely swimming bubbles throughout the screen vertical span
    const generatedBubbles = Array.from({ length: 25 }, (_, i) => ({
      id: i,
      x: Math.random() * 95,
      size: 4 + Math.random() * 12,
      delay: Math.random() * 8,
      duration: 10 + Math.random() * 14,
    }));
    setBubbles(generatedBubbles);

    // Generate lovely aquatic fish drifting across
    const generatedFishes: SwimFish[] = [
      { id: 1, type: "betta", yPct: 15, scale: 0.9, duration: 25, delay: 0, direction: "left-to-right" },
      { id: 2, type: "koi", yPct: 38, scale: 0.8, duration: 32, delay: 3, direction: "right-to-left" },
      { id: 3, type: "neon", yPct: 62, scale: 0.6, duration: 18, delay: 8, direction: "left-to-right" },
      { id: 4, type: "betta", yPct: 84, scale: 0.75, duration: 28, delay: 4, direction: "right-to-left" },
    ];
    setFishes(generatedFishes);
  }, []);

  return (
    <div className="relative min-h-screen w-full bg-gradient-to-b from-[#E9F0F4] via-[#FCEAEB] to-[#E9DFE4] text-stone-850 overflow-y-auto overflow-x-hidden selection:bg-[#DB8B90]/30 selection:text-stone-900 scrollbar-thin">
      
      {/* ------------------------------------------------------------------- */}
      {/* AMBIENT CANVAS DECORATIONS (WATERCOLOR BLOBS, FLOATING BUBBLES, FISHES) */}
      {/* ------------------------------------------------------------------- */}

      {/* Flashing ambient bokeh circles */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
        <div className="absolute top-[8%] left-[5%] w-80 h-80 rounded-full bg-cyan-200/25 blur-3xl" />
        <div className="absolute top-[28%] right-[5%] w-96 h-96 rounded-full bg-pink-200/20 blur-3xl animate-pulse" style={{ animationDuration: '6s' }} />
        <div className="absolute top-[52%] left-[10%] w-84 h-84 rounded-full bg-amber-200/15 blur-3xl" />
        <div className="absolute top-[78%] right-[8%] w-[450px] h-[450px] rounded-full bg-[#E5D7EB]/30 blur-3xl" />
      </div>

      {/* Floating bubbles rising continuously */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-10">
        {bubbles.map((bob) => (
          <motion.div
            key={bob.id}
            initial={{ y: "115vh", x: `${bob.x}vw`, opacity: 0 }}
            animate={{ y: "-15vh", opacity: [0, 0.45, 0.45, 0] }}
            transition={{
              duration: bob.duration,
              repeat: Infinity,
              ease: "linear",
              delay: bob.delay,
            }}
            className="absolute rounded-full border border-pink-400/30 bg-white/10 shadow-xs flex items-center justify-center p-[2px]"
            style={{ width: bob.size, height: bob.size }}
          >
            <div className="w-[30%] h-[30%] rounded-full bg-white/40 absolute top-1 left-1" />
          </motion.div>
        ))}
      </div>

      {/* Beautiful Watercolor swimming fishes drifting gracefully */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-10">
        {fishes.map((fish) => {
          const isL2R = fish.direction === "left-to-right";
          
          return (
            <motion.div
              key={fish.id}
              initial={{ 
                x: isL2R ? "-20vw" : "120vw", 
                y: `${fish.yPct}vh`, 
                scale: fish.scale,
                rotateY: isL2R ? 0 : 180 
              }}
              animate={{ 
                x: isL2R ? "120vw" : "-20vw",
                y: [`${fish.yPct}vh`, `${fish.yPct + 4}vh`, `${fish.yPct - 2}vh`, `${fish.yPct}vh`]
              }}
              transition={{
                x: { duration: fish.duration, repeat: Infinity, ease: "linear", delay: fish.delay },
                y: { duration: fish.duration / 3, repeat: Infinity, ease: "easeInOut" }
              }}
              className="absolute pointer-events-auto cursor-help select-none"
            >
              {/* Fish SVG structure */}
              <svg viewBox="0 0 120 60" className="w-24 h-12 filter drop-shadow-sm opacity-60 hover:opacity-100 transition-opacity">
                {fish.type === "betta" ? (
                  <>
                    {/* Betta swimming with flowing glowing fins */}
                    <path d="M 30,30 Q 55,20 75,30 T 110,32 Q 95,45 75,40 T 30,30 Z" fill="#F4A5AC" className="opacity-90" />
                    {/* Glowing flow fins */}
                    <path d="M 45,26 Q 40,5 75,10 Q 55,22 50,26 Z" fill="#EDB6B9" />
                    <path d="M 52,36 Q 42,55 78,50 Q 60,38 55,36 Z" fill="#DF8D95" />
                    {/* Gorgeous giant flowing tail fin */}
                    <path d="M 75,32 Q 95,8 118,12 Q 105,30 115,48 Q 90,44 75,35 Z" fill="url(#betta-tail)" />
                    {/* Cute scale outlines */}
                    <path d="M 35,28 Q 33,30 35,32 M 39,26 Q 37,30 39,34" stroke="#FFF" strokeWidth="0.8" />
                    <circle cx="34" cy="28" r="2" fill="#3A0C11" />
                    <circle cx="35" cy="28" r="0.6" fill="#FFF" />
                  </>
                ) : fish.type === "koi" ? (
                  <>
                    {/* Kohaku Koi fish with red patches */}
                    <path d="M 25,30 C 45,18 70,22 85,30 C 70,38 45,42 25,30 Z" fill="#FFFFFC" />
                    <path d="M 40,22 C 45,19 55,20 60,24 C 55,28 42,27 40,22 Z" fill="#F45B5D" />
                    <path d="M 68,26 C 72,25 76,28 78,31 C 74,33 69,31 68,26 Z" fill="#F45BB7" />
                    {/* fins */}
                    <path d="M 78,30 C 90,20 105,22 110,30 C 102,38 90,36 78,30 Z" fill="#FFFFFC" className="opacity-70" />
                    <circle cx="31" cy="26" r="2.2" fill="#252422" />
                  </>
                ) : (
                  <>
                    {/* Sleek Neon Glow tetra fish */}
                    <path d="M 25,30 Q 55,18 80,30 T 95,30 Z" fill="#9CDCFE" className="opacity-90 animate-pulse" />
                    <path d="M 35,26 L 85,26" stroke="#4AC0E8" strokeWidth="3" className="shadow-lg" />
                    <path d="M 35,32 L 80,32" stroke="#F45B5D" strokeWidth="2.5" />
                    <circle cx="29" cy="26" r="1.5" fill="#1C1B1A" />
                  </>
                )}
                <defs>
                  <linearGradient id="betta-tail" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#DF8D95" />
                    <stop offset="45%" stopColor="#F4A5AC" />
                    <stop offset="85%" stopColor="#DB8B90" />
                    <stop offset="100%" stopColor="#B36870" />
                  </linearGradient>
                </defs>
              </svg>
            </motion.div>
          );
        })}
      </div>

      {/* ------------------------------------------------------------------- */}
      {/* PRIMARY VERTICAL SCROLL LAYOUT */}
      {/* ------------------------------------------------------------------- */}
      <div className="relative z-20 w-full max-w-5xl mx-auto px-4 py-12 flex flex-col items-center gap-16 md:gap-24">

        {/* 1. COMPONENT: CHERRY BLOSSOM BOUQUET */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2 }}
          className="flex flex-col items-center text-center max-w-lg mt-4"
        >
          {/* Bouquet interactive representation */}
          <div 
            onClick={() => setFlowerClicks((c) => c + 1)}
            className="w-72 h-72 md:w-84 md:h-84 cursor-pointer relative group flex items-center justify-center filter drop-shadow-xl"
          >
            {/* Click confetti hint sparkles */}
            {flowerClicks > 0 && [...Array(8)].map((_, i) => (
              <motion.div
                key={i}
                initial={{ x: 0, y: 0, scale: 0 }}
                animate={{ 
                  x: Math.cos(i * 45 * Math.PI / 180) * (90 + Math.random() * 40), 
                  y: Math.sin(i * 45 * Math.PI / 180) * (90 + Math.random() * 40), 
                  scale: [0, 1.2, 0] 
                }}
                transition={{ duration: 0.95, ease: "easeOut" }}
                className="absolute text-pink-500 text-lg pointer-events-none"
              >
                ❀
              </motion.div>
            ))}

            {/* Glowing petal ring behind bouquet */}
            <span className="absolute inset-4 rounded-full bg-pink-300/10 filter blur-xl group-hover:bg-pink-300/20 transition-all duration-500 animate-pulse" />

            {/* Bouquet main handdrawn-style SVG */}
            <svg viewBox="0 0 120 120" className="w-full h-full group-hover:scale-105 transition-transform duration-500">
              {/* Wrapping paper (kraft brown watercolor) */}
              <path d="M 60,65 L 42,108 C 45,114 75,114 78,108 Z" fill="#D2B48C" stroke="#B89B72" strokeWidth="1" />
              <path d="M 60,65 L 25,60 C 20,85 40,105 42,108 Z" fill="#C1A37E" />
              <path d="M 60,65 L 95,60 C 100,85 80,105 78,108 Z" fill="#C1A37E" />
              
              {/* Wrapping collar detail folds */}
              <path d="M 32,58 Q 60,78 88,58 Q 60,62 32,58 Z" fill="#DECEBC" stroke="#C1A37E" strokeWidth="0.8" />
              
              {/* Dense light-pink cherry blossom vectors cluster */}
              {/* Left group */}
              <circle cx="48" cy="40" r="14" fill="#FAD5D8" className="opacity-95" />
              <circle cx="42" cy="48" r="12" fill="#E8A2A8" className="opacity-90" />
              {/* Right group */}
              <circle cx="72" cy="40" r="14" fill="#FFF2F3" className="opacity-95" />
              <circle cx="78" cy="48" r="12" fill="#FAD5D8" className="opacity-93" />
              {/* Top main cluster */}
              <circle cx="60" cy="30" r="16" fill="#FAD5D8" />
              <circle cx="60" cy="44" r="15" fill="#E8A2A8" className="opacity-95" />

              {/* Individual detailed overlay blossoms */}
              {/* Center principal blossom */}
              <path d="M60,30 Q54,18 60,18 Q66,18 60,30 Z" fill="#FFF" stroke="#E8A2A8" strokeWidth="0.8" />
              <path d="M60,30 Q48,26 48,30 Q48,34 60,30 Z" fill="#FFF" stroke="#E8A2A8" strokeWidth="0.8" />
              <path d="M60,30 Q72,26 72,30 Q72,34 60,30 Z" fill="#FFF" stroke="#E8A2A8" strokeWidth="0.8" />
              <path d="M60,30 Q52,38 56,41 Q60,44 60,30 Z" fill="#FAD5D8" stroke="#E8A2A8" strokeWidth="0.8" />
              <path d="M60,30 Q68,38 64,41 Q60,44 60,30 Z" fill="#FAD5D8" stroke="#E8A2A8" strokeWidth="0.8" />
              <circle cx="60" cy="30" r="3" fill="#EE827F" />
              <circle cx="60" cy="30" r="1" fill="#FFF" />

              {/* Outer surrounding blossoms mini representation */}
              <path d="M44,42 Q38,36 44,32 Q50,28 44,42 Z" fill="#FFF" stroke="#E8A2A8" strokeWidth="0.5" />
              <path d="M76,42 Q82,36 76,32 Q70,28 76,42 Z" fill="#FFF" stroke="#E8A2A8" strokeWidth="0.5" />
              
              {/* Ribbon bow coral red decoration */}
              <path d="M 60,94 C 54,94 48,88 52,82 C 55,78 60,88 60,94 Z M 60,94 C 66,94 72,88 68,82 C 65,78 60,88 60,94 Z" fill="#DB8B90" stroke="#B36870" />
              <circle cx="60" cy="94" r="3" fill="#B36870" />
              <path d="M 60,94 L 50,111 M 60,94 L 70,110" stroke="#B36870" strokeWidth="2.5" strokeLinecap="round" />

              {/* Sparkling pollen dust */}
              <path d="M 33,21 L 35,25 M 35,21 L 33,25" stroke="#FAD5D8" strokeWidth="1" />
              <path d="M 87,21 L 89,25 M 89,21 L 87,25" stroke="#FAD5D8" strokeWidth="1" />
            </svg>

            {/* Little hover prompt */}
            <div className="absolute bottom-2 text-[10px] font-mono uppercase bg-white/75 border border-pink-200 text-pink-600 px-2 py-0.5 rounded-full tracking-wider opacity-0 group-hover:opacity-100 transition-opacity">
              Tap to smell!
            </div>
          </div>

          <h2 className="font-serif italic text-2xl md:text-3xl text-stone-800 leading-tight">
            A Bouquet of Cherry Blossoms
          </h2>
          <p className="font-sans text-xs text-stone-500 mt-2 tracking-wide max-w-xs leading-relaxed">
            Lovingly selected just for you. Tap the bouquet to release magical glowing petals.
          </p>
        </motion.div>


        {/* 2. COMPONENT: LETTER CARD WINDOW */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="w-full max-w-lg relative"
        >
          {/* Pink open envelope backdrop */}
          <div className="absolute inset-x-2 -bottom-4 top-10 bg-pink-100/60 rounded-3xl -rotate-1 border border-pink-200/50 shadow-md z-0" />
          
          {/* Main Paper Letter Card */}
          <div className="relative z-10 bg-stone-50 rounded-2xl shadow-xl border border-[#DFD6BD] p-6 md:p-8 flex flex-col gap-5 text-stone-800">
            {/* Paper texture card heading line */}
            <div className="flex justify-between items-start border-b border-stone-200/40 pb-4">
              <div className="font-serif">
                <span className="text-xs text-[#B36870] font-mono tracking-widest block uppercase font-semibold">
                  HANDWRITTEN
                </span>
                <h3 className="text-xl md:text-2xl italic font-bold">
                  A letter to Jim
                </h3>
              </div>
              <button 
                onClick={() => setIsEditingLetter(!isEditingLetter)}
                className="w-8 h-8 rounded-full border border-stone-250 bg-white/50 hover:bg-[#B36870] hover:text-white flex items-center justify-center transition-colors shadow-xs shrink-0 cursor-pointer text-stone-600"
              >
                {isEditingLetter ? <Check size={14} /> : <Edit2 size={13} />}
              </button>
            </div>

            {/* Narrative text block */}
            <div className="flex flex-col gap-4">
              <div className="grid grid-cols-2 gap-4 text-xs font-mono text-stone-400">
                <div>
                  <span className="text-[10px] text-stone-400 uppercase tracking-wider block">From:</span>
                  <span className="font-handwriting text-2xl text-stone-800 font-semibold">Zoey</span>
                </div>
                <div>
                  <span className="text-[10px] text-stone-400 uppercase tracking-wider block">For:</span>
                  <span className="font-handwriting text-2xl text-stone-800 font-semibold">Jim</span>
                </div>
              </div>

              {/* Message edit or read state */}
              {isEditingLetter ? (
                <textarea
                  value={letterText}
                  onChange={(e) => setLetterText(e.target.value)}
                  maxLength={350}
                  className="w-full h-28 p-3 rounded-lg border border-pink-200 focus:outline-none focus:ring-1 focus:ring-pink-400 text-sm font-sans bg-stone-100 italic resize-none leading-relaxed text-stone-800"
                  placeholder="Draft your sweet greeting card note here..."
                />
              ) : (
                <p className="font-handwriting text-2xl md:text-3xl text-stone-700 leading-normal tracking-wide py-1 text-center bg-[linear-gradient(to_bottom,transparent_0px,transparent_31px,#DFD6BD_32px)] bg-[size:100%_33px] min-h-[140px] px-2 italic font-medium">
                  "{letterText}"
                </p>
              )}
            </div>

            {/* Little stamp icon signature badge decoration */}
            <div className="flex justify-between items-center mt-3 pt-4 border-t border-stone-200/40 text-stone-400">
              <span className="text-[10px] font-mono tracking-widest uppercase text-stone-400">
                ALWAYS & FOREVER • JUNE 2026
              </span>
              <div className="text-xl text-[#B36870]/70 flex items-center animate-pulse">
                ❤
              </div>
            </div>
          </div>
        </motion.div>


        {/* ------------------------------------------------------------------- */}
        {/* BENTO GRID ROW 1: (SPOTIFY MP3 WIDGET & MEMORIES GRID COLLAGE) */}
        {/* ------------------------------------------------------------------- */}
        <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
          
          {/* Left Block Column: Spotify Audio Widget */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="flex flex-col gap-6 items-center md:items-end w-full"
          >
            <div className="text-center md:text-right pr-2">
              <span className="font-mono text-[9px] bg-zinc-950/20 border border-zinc-950/10 text-zinc-800 rounded-full px-2 py-0.5 uppercase tracking-wide inline-flex items-center gap-1">
                <Music size={10} /> Soundtrack
              </span>
              <h3 className="font-serif italic text-xl md:text-2xl text-stone-800 mt-1.5">
                Our Shared Melody
              </h3>
              <p className="font-sans text-xs text-stone-500 mt-1 tracking-wide max-w-xs leading-relaxed">
                Press play to trigger music synced nicely inside the background.
              </p>
            </div>
            <AudioPlayer />
          </motion.div>

          {/* Right Block Column: Polaroid Photo Grid Frame */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="w-full flex justify-center"
          >
            <div className="relative w-full max-w-sm h-96 flex items-center justify-center">
              
              {/* Polaroid 1: Bac Ninh Sunset (Tilted Left) */}
              <motion.div 
                whileHover={{ scale: 1.05, rotate: -4, zIndex: 10 }}
                className="absolute w-52 bg-white p-3 p-b-5 shadow-xl border border-stone-200 rounded-xs -rotate-8 -translate-x-12 -translate-y-16 transition-all cursor-zoom-in"
              >
                {/* SVG Illustration: Bac Ninh Fields */}
                <div className="aspect-square w-full rounded-sm bg-gradient-to-t from-amber-200 via-orange-100 to-sky-100 border border-stone-150 relative overflow-hidden flex flex-col justify-end p-2">
                  <div className="absolute bottom-[-10px] w-24 h-24 rounded-full bg-orange-400 opacity-60 filter blur-xs left-1/2 -translate-x-1/2" />
                  {/* Rice crops */}
                  <svg viewBox="0 0 100 100" className="w-full h-1/2 absolute bottom-0 left-0 text-amber-700/40 fill-current opacity-80">
                    <path d="M10,100 C15,70 20,70 24,100 M24,100 C30,65 35,68 38,100 M45,100 C48,75 55,70 58,100 M65,100 C72,60 78,65 82,100 M82,100 C88,72 94,75 98,100" />
                  </svg>
                  <span className="text-[10px] font-medium text-stone-500 z-10 font-mono tracking-wider">🌾 Sunset escape</span>
                </div>
                <div className="pt-3 text-center self-center">
                  <span className="font-handwriting text-lg text-stone-800 font-bold">
                    🌾 First Escape
                  </span>
                  <p className="text-[8px] font-mono text-stone-400 tracking-wider uppercase mt-0.5">
                    12 Oct 2024
                  </p>
                </div>
              </motion.div>

              {/* Polaroid 2: Hanoi Autumn Coffee (Tilted Right) */}
              <motion.div 
                whileHover={{ scale: 1.05, rotate: 4, zIndex: 10 }}
                className="absolute w-52 bg-white p-3 p-b-5 shadow-xl border border-stone-200 rounded-xs rotate-6 translate-x-12 translate-y-8 transition-all cursor-zoom-in"
              >
                {/* SVG Illustration: Coffee Cup */}
                <div className="aspect-square w-full rounded-sm bg-gradient-to-tr from-stone-200 via-pink-50 to-neutral-50 border border-stone-150 relative overflow-hidden flex items-center justify-center">
                  <span className="absolute top-1 left-2 text-[8px] font-mono text-stone-400">🍂 WEST LAKE CAFE</span>
                  <svg viewBox="0 0 100 100" className="w-16 h-16 text-[#B36870] fill-none stroke-current" strokeWidth="2.2" strokeLinecap="round">
                    <path d="M 30,50 L 70,50 C 70,68 30,68 30,50 Z" className="fill-[#DF8D95]/40" />
                    <path d="M 70,52 C 78,52 78,62 70,62" />
                    <path d="M 22,74 L 78,74" />
                    {/* Steaming heart */}
                    <path d="M 46,38 C 42,32 50,28 50,34 C 50,28 58,32 54,38 L 50,44 Z" strokeWidth="1.5" className="fill-pink-400/25 animate-pulse" />
                  </svg>
                </div>
                <div className="pt-3 text-center">
                  <span className="font-handwriting text-lg text-stone-800 font-bold">
                    ☕ Egg Coffee Date
                  </span>
                  <p className="text-[8px] font-mono text-stone-400 tracking-wider uppercase mt-0.5">
                    HANOI • 05 NOV
                  </p>
                </div>
              </motion.div>

              {/* Polaroid 3: Da Nang Valentines (Centered Bottom) */}
              <motion.div 
                whileHover={{ scale: 1.05, rotate: -2, zIndex: 12 }}
                className="absolute w-44 bg-white p-3 p-b-5 shadow-2xl border border-stone-200 rounded-xs rotate-1 -translate-y-40 translate-x-6 scale-90 opacity-95 transition-all cursor-zoom-in"
              >
                {/* SVG Illustration: Ocean Shells */}
                <div className="aspect-square w-full rounded-sm bg-gradient-to-b from-sky-100 via-teal-50 to-rose-100 border border-stone-150 relative overflow-hidden flex items-center justify-center">
                  <svg viewBox="0 0 120 125" className="w-14 h-14 text-teal-600/80 stroke-current fill-none" strokeWidth="2" strokeLinecap="round">
                    {/* Starfish */}
                    <path d="M60,20 L66,35 L81,35 L68,45 L73,60 L60,50 L47,60 L52,45 L39,35 L54,35 Z" className="fill-rose-300/35" />
                    {/* Shell */}
                    <path d="M60,65 C40,65 35,90 60,95 C85,90 80,65 60,65 Z M45,82 L75,82 M50,75 L70,75" />
                  </svg>
                  <span className="absolute bottom-1 right-2 text-[7px] font-mono text-stone-400 uppercase tracking-widest">Coasts</span>
                </div>
                <div className="pt-2 text-center">
                  <span className="font-handwriting text-sm text-stone-800 font-bold leading-none block">
                    🐚 Sea Shells Valentines
                  </span>
                  <p className="text-[7px] font-mono text-stone-400 tracking-wider uppercase mt-1">
                    DA NANG • 14 FEB
                  </p>
                </div>
              </motion.div>

            </div>
          </motion.div>
        </div>


        {/* ------------------------------------------------------------------- */}
        {/* BENTO GRID ROW 2: (INTERACTIVE MEMORY MAP & VOICE MEMO NODE CARD) */}
        {/* ------------------------------------------------------------------- */}
        <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
          
          {/* Left Block Column: Interactive Memory Map */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="w-full flex justify-center"
          >
            <CustomMap />
          </motion.div>

          {/* Right Block Column: Interlocking Voice Memo & Custom Video Wrapper */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.2 }}
            className="w-full flex flex-col gap-6"
          >
            {/* Visual Guide Label */}
            <div>
              <span className="font-mono text-[9px] bg-rose-500/10 border border-rose-500/25 text-[#B36870] rounded-full px-2.5 py-1 uppercase tracking-wide inline-flex items-center gap-1.5 font-bold">
                📢 GREETINGS VOICE & VIDEO
              </span>
              <h3 className="font-serif italic text-xl md:text-2xl text-stone-800 mt-2">
                A Message for Jim
              </h3>
              <p className="font-sans text-xs text-stone-500 mt-1 tracking-wide leading-relaxed">
                Click play inside the voice widget or watch a sweet scenic video clip to remember our times.
              </p>
            </div>

            {/* Voice memo component */}
            <VoiceNote />

            {/* Polaroid Elegant Video Player component wrapper */}
            <div className="w-full max-w-sm bg-white p-4 pb-6 rounded-xl shadow-xl border border-stone-200">
              
              {/* Custom styled elegant mockup video player frame */}
              <div className="relative aspect-video w-full rounded bg-stone-900 border border-stone-950 overflow-hidden group flex flex-col items-center justify-center">
                
                {/* Background visual looped element (Aesthetic sunset waves canvas) */}
                <div className="absolute inset-0 bg-cover bg-center bg-[url('https://picsum.photos/seed/romantic-ocean/480/270')] brightness-75 select-none pointer-events-none transition-transform duration-700 group-hover:scale-105" />
                
                {/* Inner translucent tinted overlay */}
                <div className="absolute inset-0 bg-blue-950/20 mix-blend-color-burn" />
                <div className="absolute inset-0 bg-gradient-to-t from-stone-900/60 to-transparent" />

                {/* Sparkling overlay particles */}
                <div className="absolute inset-0 z-10 pointer-events-none bg-[radial-gradient(ellipse_at_bottom_left,rgba(255,255,255,0.08)_0,transparent_75%)]" />

                {/* Center visual play overlay styled like old analog camera */}
                <div className="relative z-20 flex flex-col items-center justify-center gap-1">
                  <div className="w-12 h-12 rounded-full bg-white/20 hover:bg-white/35 text-white flex items-center justify-center backdrop-blur-md shadow-md border border-white/30 cursor-pointer hover:scale-110 active:scale-95 transition-all">
                    <span className="text-xl pl-0.5">▶</span>
                  </div>
                  <span className="text-[8px] font-mono uppercase tracking-widest text-stone-300">
                    Play Memory clip
                  </span>
                </div>

                {/* VHS-style red recording timestamp label footer */}
                <div className="absolute bottom-2 inset-x-3 flex justify-between items-center text-[8px] font-mono text-stone-300 z-10 select-none">
                  <div className="flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-rose-500 animate-ping inline-block" />
                    <span>REC • 00:24</span>
                  </div>
                  <span>SP // 2026</span>
                </div>
              </div>

              {/* Polaroid Handwritten Caption */}
              <div className="pt-4 text-center">
                <span className="font-handwriting text-xl text-stone-800 font-bold block">
                  🎥 Together in Bac Ninh
                </span>
                <span className="text-[9px] font-mono text-stone-400 tracking-wider block mt-0.5 uppercase">
                  Memory capture No. 8 • Est. 2024
                </span>
              </div>
            </div>

          </motion.div>
        </div>


        {/* ------------------------------------------------------------------- */}
        {/* SIGNATURE ENDING BOTTOM DECK */}
        {/* ------------------------------------------------------------------- */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="w-full flex flex-col items-center justify-center text-center py-12 border-t border-[#DFD6BD] mt-8 select-none"
        >
          {/* Floral separation marker */}
          <div className="flex items-center gap-3 text-[#B36870]/60 text-lg">
            <span>❀</span>
            <span className="text-xs tracking-widest font-mono text-stone-400">❀ ❀ ❀</span>
            <span>❀</span>
          </div>

          <p className="font-handwriting text-3xl md:text-4xl text-stone-700 font-bold mt-4 tracking-wide">
            With all my love, Zoey
          </p>
          <p className="font-mono text-[9px] text-[#B36870] uppercase mt-2 tracking-widest font-semibold tracking-wide">
            Always & Forever inside your heart
          </p>

          <div className="mt-8">
            <button 
              onClick={() => {
                // Scroll back to top
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="px-6 py-2 bg-stone-150 hover:bg-stone-200 text-stone-700 rounded-full font-serif italic text-sm border border-stone-250 cursor-pointer shadow-xs transition-colors"
            >
              ⚘ Scroll to top
            </button>
          </div>
        </motion.div>

      </div>
    </div>
  );
}
