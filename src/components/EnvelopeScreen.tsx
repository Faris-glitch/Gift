import { motion } from "motion/react";

interface EnvelopeScreenProps {
  onOpen: () => void;
}

export default function EnvelopeScreen({ onOpen }: EnvelopeScreenProps) {
  return (
    <div id="envelope-background" className="min-h-screen bg-[#F4EEDF] flex flex-col items-center justify-center p-4 overflow-hidden relative selection:bg-[#DB8B90]/30 select-none">
      {/* Decorative botanical borders */}
      <div className="absolute top-4 left-4 text-emerald-800/25 pointer-events-none text-2xl font-serif">
        ❀ 𝒵𝑜𝑒𝓎 𝓍 𝒥𝒾𝓂
      </div>
      <div className="absolute bottom-4 right-4 text-emerald-800/25 pointer-events-none text-xs font-mono">
        EST. 2024 • A BOUQUET FOR YOU
      </div>

      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 15 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
        className="relative z-10 cursor-pointer flex flex-col items-center"
        onClick={onOpen}
        whileHover="hover"
      >
        {/* Envelope Container with visual float effect */}
        <motion.div
          variants={{
            hover: { y: -8, scale: 1.02 }
          }}
          transition={{ type: "spring", stiffness: 300, damping: 20 }}
          className="relative w-80 h-64 md:w-96 md:h-76 bg-[#EBE2CD] rounded-lg shadow-2xl flex items-center justify-center border border-[#DFD6BD]/50 p-6"
        >
          {/* Subtle botanical line art in background of envelope */}
          <div className="absolute inset-4 border border-dashed border-[#C5B99A]/40 rounded pointer-events-none flex items-center justify-center">
            
            {/* Exquisite hand-drawn SVG flowers bouquet on envelope face */}
            <svg viewBox="0 0 100 100" className="w-32 h-32 text-[#8C9A7D] opacity-80" stroke="currentColor" fill="none" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
              {/* Stems */}
              <path d="M50,85 C50,75 42,55 42,40" />
              <path d="M50,85 C51,75 58,58 58,42" />
              <path d="M50,85 C48,78 48,60 50,45" />
              
              {/* Custom flowers with delicate leaves */}
              {/* Left Flower */}
              <circle cx="42" cy="40" r="4" className="stroke-[#C06C84]" />
              <path d="M42,36 C39,37 39,43 42,44 C45,43 45,37 42,36" className="fill-[#F8B195]/40 stroke-[#F8B195]" />
              <path d="M38,40 C39,37 45,37 46,40 C45,43 39,43 38,40" className="fill-[#F8B195]/40 stroke-[#F8B195]" />
              
              {/* Right Flower */}
              <circle cx="58" cy="42" r="3" className="stroke-[#C06C84]" />
              <path d="M58,39 C56,40 56,44 58,45 C60,44 60,40 58,39" className="fill-[#F67280]/40 stroke-[#F67280]" />
              <path d="M55,42 C56,40 60,40 61,42 C60,44 56,44 55,42" className="fill-[#F67280]/40 stroke-[#F67280]" />
              
              {/* Center Rose */}
              <path d="M50,45 C46,43 45,51 50,53 C55,51 54,43 50,45 Z" className="fill-[#DB8B90]/50 stroke-[#DB8B90]" />
              <path d="M48,48 C49,46 51,46 52,48 C51,50 49,50 48,48 Z" className="stroke-[#C06C84]" strokeWidth="0.8" />
              
              {/* Ribbon */}
              <path d="M47,70 C43,70 43,65 47,65 C51,65 51,70 47,70 Z M53,70 C49,70 49,65 53,65 C57,65 57,70 53,70 Z" className="stroke-[#A85A65] fill-[#A85A65]/20" />
              <path d="M50,67 L45,85 M50,67 L55,83" className="stroke-[#A85A65]" />
              
              {/* Little leaves */}
              <path d="M44,55 C40,55 38,58 40,60 C42,62 45,60 44,55 Z" className="fill-[#8C9A7D]/30" />
              <path d="M54,54 C58,54 60,57 58,59 C56,61 53,59 54,54 Z" className="fill-[#8C9A7D]/30" />
            </svg>
          </div>

          {/* Envelope flap lines mimicking paper folding */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 400 300" fill="none">
            {/* Top Flap (closed state) */}
            <motion.path
              d="M10,10 L200,165 L390,10"
              stroke="#D4CAB2"
              strokeWidth="2"
              className="drop-shadow-sm"
              variants={{
                hover: { d: "M10,10 L200,30 L390,10" } // flap open animation on hover!
              }}
              transition={{ duration: 0.4 }}
            />
            {/* Side seams */}
            <path d="M10,10 L160,155 L10,290" stroke="#D4CAB2" strokeWidth="1.5" />
            <path d="M390,10 L240,155 L390,290" stroke="#D4CAB2" strokeWidth="1.5" />
            {/* Bottom seam */}
            <path d="M10,290 L200,150 L390,290" stroke="#DDFCBA" fill="#EBE2CD" className="opacity-95 shadow-inner" />
            <path d="M10,290 L200,150 L390,290" stroke="#D4CAB2" strokeWidth="2" />
          </svg>

          {/* Golden wax seal or postmark */}
          <motion.div
            variants={{
              hover: { scale: 1.15, rotate: 12 }
            }}
            transition={{ type: "spring", stiffness: 300 }}
            className="absolute rounded-full w-12 h-12 bg-amber-600/90 shadow-md backdrop-blur-xs flex items-center justify-center border border-amber-500/50 z-20"
            style={{ top: "45%" }}
          >
            <span className="text-white text-xs font-serif italic font-bold">♥</span>
          </motion.div>

          {/* Handwritten greeting clue */}
          <div className="absolute bottom-6 text-center w-full z-20 pointer-events-none">
            <p className="font-handwriting text-[#7C6E52] text-xl md:text-2xl font-bold tracking-wide">
              For Jim
            </p>
          </div>
        </motion.div>

        {/* Pulse text instruction below */}
        <motion.p
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="mt-6 text-[#7C6E52] font-serif text-sm tracking-widest text-center"
        >
          CLICK TO OPEN THE ENVELOPE
        </motion.p>
      </motion.div>

      {/* Floating background petals for active environment */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute select-none text-[#DB8B90]/15 text-lg"
            style={{
              left: `${15 + i * 16}%`,
              top: `${-10}%`,
            }}
            animate={{
              y: ["0vh", "110vh"],
              x: ["0px", i % 2 === 0 ? "30px" : "-30px"],
              rotate: [0, 360],
            }}
            transition={{
              duration: 8 + i * 2,
              repeat: Infinity,
              ease: "linear",
              delay: i * 1.5,
            }}
          >
            ❀
          </motion.div>
        ))}
      </div>
    </div>
  );
}
