import { useState, useEffect, useRef, ChangeEvent } from "react";
import { Play, Pause, SkipForward, SkipBack, Volume2, Plus, Check } from "lucide-react";

export default function AudioPlayer() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(223); // 3:43 = 223 seconds
  const [isAdded, setIsAdded] = useState(false);
  const [volume, setVolume] = useState(0.8);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  // Initialize beautiful background soundtrack (Romantic serene instrumental)
  useEffect(() => {
    // Beautiful romantic lofi acoustic guitar track
    const audio = new Audio("https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3");
    audio.loop = true;
    audio.volume = volume;
    audioRef.current = audio;

    const updateTime = () => {
      setCurrentTime(audio.currentTime);
    };

    const handleLoadedMetadata = () => {
      setDuration(audio.duration || 223);
    };

    audio.addEventListener("timeupdate", updateTime);
    audio.addEventListener("loadedmetadata", handleLoadedMetadata);

    return () => {
      audio.pause();
      audio.removeEventListener("timeupdate", updateTime);
      audio.removeEventListener("loadedmetadata", handleLoadedMetadata);
    };
  }, []);

  // Sync volume level
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume;
    }
  }, [volume]);

  // Sync play state
  const togglePlay = () => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current.play().catch((err) => console.log("Audio play deferred till user interactions:", err));
      setIsPlaying(true);
    }
  };

  const handleSeek = (e: ChangeEvent<HTMLInputElement>) => {
    const time = parseFloat(e.target.value);
    setCurrentTime(time);
    if (audioRef.current) {
      audioRef.current.currentTime = time;
    }
  };

  const formatTime = (time: number) => {
    const mins = Math.floor(time / 60);
    const secs = Math.floor(time % 60);
    return `${mins}:${secs < 10 ? "0" : ""}${secs}`;
  };

  return (
    <div className="w-full max-w-sm bg-zinc-950/85 backdrop-blur-xl rounded-2xl border border-white/10 p-5 shadow-2xl text-white flex flex-col gap-4 select-none relative transition-all duration-300 hover:border-pink-500/30">
      
      {/* Top player deck: Avatar & title */}
      <div className="flex items-center gap-4">
        {/* Album Cover Art (Starboy custom SVG cover) */}
        <div className="relative w-16 h-16 rounded-lg overflow-hidden bg-gradient-to-tr from-rose-950 via-indigo-950 to-pink-900 border border-white/5 shadow-inner flex flex-col items-center justify-center">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(219,139,144,0.15)_0,transparent_100%)] animate-pulse" />
          <svg viewBox="0 0 100 100" className="w-10 h-10 text-rose-500 animate-spin-slow" fill="none" stroke="currentColor" strokeWidth="2.5">
            <path d="M50,15 L60,38 L85,38 L65,54 L73,78 L50,62 L27,78 L35,54 L15,38 L40,38 Z" className="fill-rose-500/25" />
          </svg>
          <span className="absolute bottom-1 font-mono text-[6px] tracking-widest text-[#DB8B90]/80">STARBOY</span>
        </div>

        {/* Track Title */}
        <div className="flex-1 min-w-0">
          <h4 className="font-sans font-semibold text-sm leading-tight tracking-wide truncate text-[#FAD5D8]">
            Die For You
          </h4>
          <p className="font-sans text-xs text-zinc-400 mt-0.5 truncate">
            The Weeknd
          </p>
          <span className="inline-block mt-1 font-mono text-[8px] bg-rose-500/15 border border-rose-500/30 text-rose-300 rounded px-1 py-0.5 uppercase tracking-wide">
            Preview Playback
          </span>
        </div>

        {/* Action Controls */}
        <button 
          onClick={() => setIsAdded(!isAdded)}
          className={`w-9 h-9 rounded-full flex items-center justify-center border transition-all ${
            isAdded 
            ? "bg-rose-500/20 border-rose-500 text-rose-300 hvr:scale-105" 
            : "border-white/10 bg-white/5 hover:bg-white/10 text-zinc-300"
          }`}
        >
          {isAdded ? <Check size={15} /> : <Plus size={15} />}
        </button>
      </div>

      {/* Music Timeline Progress Bar */}
      <div className="flex flex-col gap-1.5">
        <input
          type="range"
          min="0"
          max={duration}
          value={currentTime}
          onChange={handleSeek}
          className="w-full h-1 bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-rose-500 focus:outline-none"
          style={{
            background: `linear-gradient(to right, #f43f5e 0%, #f43f5e ${(currentTime / duration) * 100}%, #27272a ${(currentTime / duration) * 100}%, #27272a 100%)`
          }}
        />
        <div className="flex justify-between items-center text-[10px] font-mono text-zinc-400">
          <span>{formatTime(currentTime)}</span>
          <span>{formatTime(duration)}</span>
        </div>
      </div>

      {/* Navigation Buttons Row */}
      <div className="flex justify-between items-center px-4 mt-1">
        <div className="flex items-center gap-2">
          <Volume2 size={14} className="text-zinc-500" />
          <input
            type="range"
            min="0"
            max="1"
            step="0.05"
            value={volume}
            onChange={(e) => setVolume(parseFloat(e.target.value))}
            className="w-14 h-1 bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-zinc-400"
            style={{
              background: `linear-gradient(to right, #a1a1aa 0%, #a1a1aa ${volume * 100}%, #27272a ${volume * 100}%, #27272a 100%)`
            }}
          />
        </div>

        <div className="flex items-center gap-3">
          <button className="p-2 text-zinc-400 hover:text-white transition-colors">
            <SkipBack size={16} />
          </button>
          
          <button 
            onClick={togglePlay}
            className="w-11 h-11 bg-white hover:bg-zinc-150 text-zinc-950 rounded-full flex items-center justify-center transition-all cursor-pointer shadow-lg hover:scale-105"
          >
            {isPlaying ? <Pause size={18} fill="currentColor" /> : <Play size={18} className="translate-x-0.5" fill="currentColor" />}
          </button>

          <button className="p-2 text-zinc-400 hover:text-white transition-colors">
            <SkipForward size={16} />
          </button>
        </div>

        <div className="w-14 flex justify-end">
          {/* Decorative small playlist icon */}
          <svg viewBox="0 0 24 24" className="w-4 h-4 text-zinc-500 hover:text-rose-400 transition-colors" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M12 5 L20 5 M12 11 L20 11 M12 17 L18 17 M4 6 C4 4.5 5.5 3 7 3 C8.5 3 10 4.5 10 6 C10 8 4 10 4 11 L10 11" />
          </svg>
        </div>
      </div>

      {/* Spotify Marketing Callout banner underneath */}
      <div className="mt-2 bg-emerald-950/40 border border-emerald-500/20 rounded-xl p-3 flex items-center justify-between gap-3 bg-[radial-gradient(ellipse_at_bottom_right,rgba(16,185,129,0.08)_0,transparent_100%)]">
        <div className="flex-1">
          <p className="text-[10px] text-emerald-100 font-sans leading-tight">
            Listen to the full track on Spotify
          </p>
          <span className="text-[8px] font-mono text-emerald-400/70">Connect Account Available</span>
        </div>
        <a 
          href="https://open.spotify.com/track/7sz7g8p888S0A6g8Ctf9Xv?si=spotify-track-uri" 
          target="_blank" 
          rel="noopener noreferrer"
          className="text-[9px] font-sans font-bold uppercase tracking-wider bg-[#1DB954] hover:bg-[#1ed760] text-black px-3 py-1.5 rounded-full transition-colors flex items-center gap-1 shrink-0"
        >
          {/* Small Spotify circle logo symbol */}
          <span className="text-xs">🔊</span> Get Spotify
        </a>
      </div>
    </div>
  );
}
