import React, { useState, useRef, useEffect } from 'react';
import { Play, Pause, SkipForward, SkipBack, Volume2, VolumeX, Volume1, Music, Plus, Minus } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface Track {
  id: number;
  title: string;
  artist: string;
  url: string;
  cover: string;
}

const TRACKS: Track[] = [
  {
    id: 1,
    title: "Neon Pulse",
    artist: "SynthAI",
    url: "https://cdn.pixabay.com/audio/2022/03/10/audio_c3e6224160.mp3",
    cover: "https://picsum.photos/seed/neon/200/200"
  },
  {
    id: 2,
    title: "Cyber City",
    artist: "GlitchBot",
    url: "https://cdn.pixabay.com/audio/2021/11/24/audio_83a303350e.mp3",
    cover: "https://picsum.photos/seed/cyber/200/200"
  },
  {
    id: 3,
    title: "Digital Dream",
    artist: "WaveGen",
    url: "https://cdn.pixabay.com/audio/2022/01/21/audio_6590a5015b.mp3",
    cover: "https://picsum.photos/seed/dream/200/200"
  }
];

const MusicPlayer: React.FC = () => {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [volume, setVolume] = useState(0.7);
  const audioRef = useRef<HTMLAudioElement>(null);

  const currentTrack = TRACKS[currentTrackIndex];

  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play().catch(e => console.error("Auto-play blocked or error:", e));
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying, currentTrackIndex]);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume;
    }
  }, [volume]);

  const togglePlay = () => setIsPlaying(!isPlaying);

  const nextTrack = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % TRACKS.length);
    setIsPlaying(true);
  };

  const prevTrack = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + TRACKS.length) % TRACKS.length);
    setIsPlaying(true);
  };

  const onTimeUpdate = () => {
    if (audioRef.current) {
      const p = (audioRef.current.currentTime / audioRef.current.duration) * 100;
      setProgress(p || 0);
    }
  };

  const handleProgressChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = parseFloat(e.target.value);
    if (audioRef.current) {
      audioRef.current.currentTime = (val / 100) * audioRef.current.duration;
      setProgress(val);
    }
  };

  const increaseVolume = () => setVolume(v => Math.min(1, v + 0.1));
  const decreaseVolume = () => setVolume(v => Math.max(0, v - 0.1));

  return (
    <div className="w-full bg-zinc-900/80 backdrop-blur-2xl border-t border-white/5 p-4 shadow-[0_-10px_40px_rgba(0,0,0,0.5)] relative overflow-hidden group">
      {/* Background Glow */}
      <div className="absolute top-0 left-1/4 w-96 h-24 bg-cyan-500/10 rounded-full blur-[80px] pointer-events-none group-hover:bg-cyan-500/20 transition-all duration-700"></div>

      <audio
        ref={audioRef}
        src={currentTrack.url}
        onTimeUpdate={onTimeUpdate}
        onEnded={nextTrack}
      />

      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-4 md:gap-8 relative z-10">
        
        {/* Track Info & Cover */}
        <div className="flex items-center gap-4 min-w-[240px]">
          <div className="relative w-12 h-12 rounded-lg overflow-hidden flex-shrink-0 shadow-lg border border-white/10">
            <AnimatePresence mode="wait">
              <motion.img
                key={currentTrack.id}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                src={currentTrack.cover}
                alt={currentTrack.title}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </AnimatePresence>
          </div>
          <div className="overflow-hidden">
            <motion.h3 
              key={currentTrack.title}
              initial={{ x: -10, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              className="text-sm font-bold text-white truncate"
            >
              {currentTrack.title}
            </motion.h3>
            <p className="text-zinc-500 text-[10px] uppercase tracking-widest truncate">{currentTrack.artist}</p>
          </div>
        </div>

        {/* Center: Controls & Progress */}
        <div className="flex-1 w-full flex flex-col gap-2">
          <div className="flex items-center justify-center gap-6">
            <button onClick={prevTrack} className="p-1 text-zinc-500 hover:text-white transition-colors">
              <SkipBack className="w-5 h-5" />
            </button>
            <button
              onClick={togglePlay}
              className="w-10 h-10 flex items-center justify-center bg-white text-black rounded-full hover:scale-110 active:scale-95 transition-all shadow-lg"
            >
              {isPlaying ? <Pause className="fill-current w-5 h-5" /> : <Play className="fill-current w-5 h-5 translate-x-0.5" />}
            </button>
            <button onClick={nextTrack} className="p-1 text-zinc-500 hover:text-white transition-colors">
              <SkipForward className="w-5 h-5" />
            </button>
          </div>

          <div className="flex items-center gap-3 w-full group/progress">
            <span className="text-[10px] font-mono text-zinc-500 min-w-[35px]">
              {audioRef.current ? Math.floor(audioRef.current.currentTime / 60) : 0}:
              {audioRef.current ? Math.floor(audioRef.current.currentTime % 60).toString().padStart(2, '0') : '00'}
            </span>
            <input
              type="range"
              min="0"
              max="100"
              step="0.1"
              value={progress}
              onChange={handleProgressChange}
              className="flex-1 h-1 bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-cyan-500 group-hover/progress:h-1.5 transition-all"
            />
            <span className="text-[10px] font-mono text-zinc-500 min-w-[35px]">
              {audioRef.current && !isNaN(audioRef.current.duration) ? Math.floor(audioRef.current.duration / 60) : 0}:
              {audioRef.current && !isNaN(audioRef.current.duration) ? Math.floor(audioRef.current.duration % 60).toString().padStart(2, '0') : '00'}
            </span>
          </div>
        </div>

        {/* Volume Controls */}
        <div className="flex items-center gap-3 min-w-[160px] justify-end">
          <button onClick={decreaseVolume} className="p-1.5 rounded-full bg-zinc-800 hover:bg-zinc-700 text-zinc-400 hover:text-white transition-all">
            <Minus className="w-3 h-3" />
          </button>
          
          <div className="flex items-center gap-2 group/vol">
            {volume === 0 ? <VolumeX className="w-4 h-4 text-zinc-600" /> : volume < 0.5 ? <Volume1 className="w-4 h-4 text-zinc-400" /> : <Volume2 className="w-4 h-4 text-cyan-400" />}
            <input
              type="range"
              min="0"
              max="1"
              step="0.01"
              value={volume}
              onChange={(e) => setVolume(parseFloat(e.target.value))}
              className="w-20 h-1 bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-cyan-500 group-hover/vol:w-24 transition-all"
            />
          </div>

          <button onClick={increaseVolume} className="p-1.5 rounded-full bg-zinc-800 hover:bg-zinc-700 text-zinc-400 hover:text-white transition-all">
            <Plus className="w-3 h-3" />
          </button>
        </div>

      </div>
    </div>
  );
};

export default MusicPlayer;
