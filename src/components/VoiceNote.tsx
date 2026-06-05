import { useState, useEffect, useRef, ChangeEvent } from "react";
import { Play, Pause, Disc } from "lucide-react";

export default function VoiceNote() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(18); // 18 seconds simulated voice note
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const timerRef = useRef<number | null>(null);

  // Initialize light serene woodwind/instrumental for voice message
  useEffect(() => {
    // Soft serene melody
    const audio = new Audio("https://actions.google.com/sounds/v1/ambiences/soft_hum_wind_chimes.ogg");
    audio.loop = true;
    audioRef.current = audio;

    const handleLoadedMetadata = () => {
      setDuration(audio.duration || 18);
    };

    audio.addEventListener("loadedmetadata", handleLoadedMetadata);

    return () => {
      audio.pause();
      if (timerRef.current) clearInterval(timerRef.current);
      audio.removeEventListener("loadedmetadata", handleLoadedMetadata);
    };
  }, []);

  useEffect(() => {
    if (isPlaying) {
      if (audioRef.current) {
        audioRef.current.play().catch(() => {});
      }
      timerRef.current = window.setInterval(() => {
        if (audioRef.current) {
          setProgress(audioRef.current.currentTime);
          if (audioRef.current.currentTime >= duration) {
            audioRef.current.pause();
            audioRef.current.currentTime = 0;
            setIsPlaying(false);
            setProgress(0);
          }
        }
      }, 100);
    } else {
      if (audioRef.current) {
        audioRef.current.pause();
      }
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isPlaying, duration]);

  const handleTogglePlay = () => {
    setIsPlaying(!isPlaying);
  };

  const handleSeek = (e: ChangeEvent<HTMLInputElement>) => {
    const time = parseFloat(e.target.value);
    setProgress(time);
    if (audioRef.current) {
      audioRef.current.currentTime = time;
    }
  };

  const formatTimerValue = (val: number) => {
    const mins = Math.floor(val / 60);
    const secs = Math.floor(val % 60);
    return `${mins}:${secs < 10 ? "0" : ""}${secs}`;
  };

  // Build random height equalizer wave elements, which animate while playing/active!
  const waveBarsCount = 35;
  const bars = Array.from({ length: waveBarsCount });

  return (
    <div className="w-full max-w-sm bg-stone-150/90 backdrop-blur-xl rounded-2xl border border-stone-250 p-4 shadow-2xl flex items-center gap-4 select-none relative hover:bg-stone-50/95 transition-all">
      {/* Playhead circular node and button */}
      <button 
        onClick={handleTogglePlay}
        className={`w-12 h-12 rounded-full cursor-pointer flex items-center justify-center transition-all shadow-md shrink-0 ${
          isPlaying 
          ? "bg-rose-500 hover:bg-rose-600 text-white animate-pulse" 
          : "bg-white hover:bg-stone-50 text-stone-850 hover:scale-105 border border-stone-300"
        }`}
      >
        {isPlaying ? (
          <Pause size={18} fill="currentColor" />
        ) : (
          <Play size={18} className="translate-x-0.5" fill="currentColor" />
        )}
      </button>

      {/* Narrative & Dynamic equalizer tracks */}
      <div className="flex-1 flex flex-col gap-1.5 min-w-0 pr-2">
        <div className="flex justify-between items-baseline gap-2">
          <div>
            <h4 className="font-serif text-lg text-stone-800 italic leading-none font-bold">
              Voice note
            </h4>
            <span className="text-[10px] font-mono text-[#B36870] font-semibold tracking-wider block mt-0.5">
              {isPlaying ? "PLAYING MEMO" : "TAP TO LISTEN"}
            </span>
          </div>
          <span className="text-[10px] font-mono text-stone-500 bg-white/70 px-1.5 py-0.5 rounded border border-stone-200">
            {formatTimerValue(progress)} / {formatTimerValue(duration)}
          </span>
        </div>

        {/* Waves Animation Canvas Container */}
        <div className="h-10 bg-white/50 border border-stone-200/50 rounded-lg flex items-center justify-center gap-[2.5px] px-3 overflow-hidden relative">
          {bars.map((_, idx) => {
            // Give interesting organic wave shapes (shorter at edges, peak in center)
            const distanceFromCenter = Math.abs(idx - waveBarsCount / 2) / (waveBarsCount / 2);
            const baseHeightPct = Math.max(10, Math.floor((1 - distanceFromCenter) * 85));
            
            // Random fluctuation multiplier for active state
            const animationDelay = (idx * 0.05).toFixed(2);
            const animationDuration = (0.4 + Math.random() * 0.4).toFixed(2);

            return (
              <div
                key={idx}
                className={`w-[3px] rounded-full transition-all bg-rose-450`}
                style={{
                  height: isPlaying ? `${baseHeightPct}%` : "12%",
                  opacity: isPlaying ? 0.95 : 0.4,
                  animation: isPlaying ? `waveFloat ${animationDuration}s ease-in-out infinite alternate` : "none",
                  animationDelay: isPlaying ? `${animationDelay}s` : "0s",
                }}
              />
            );
          })}
        </div>
        
        {/* Seek runner */}
        <input
          type="range"
          min="0"
          max={duration}
          step="0.1"
          value={progress}
          onChange={handleSeek}
          className="w-full h-1 bg-stone-200 rounded-lg appearance-none cursor-pointer accent-rose-500 focus:outline-none"
          style={{
            background: `linear-gradient(to right, #f43f5e 0%, #f43f5e ${(progress / duration) * 100}%, #e5e7eb ${(progress / duration) * 100}%, #e5e7eb 100%)`
          }}
        />
      </div>

      {/* Wave animation definition styled inline inside css */}
      <style>{`
        @keyframes waveFloat {
          0% { transform: scaleY(0.45); }
          100% { transform: scaleY(1.35); }
        }
      `}</style>
    </div>
  );
}
