import React, { useState } from 'react';
import SnakeGame from './components/SnakeGame';
import MusicPlayer from './components/MusicPlayer';
import { Gamepad2, Info, Terminal, Activity } from 'lucide-react';
import { motion } from 'motion/react';

export default function App() {
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const handleScoreChange = (newScore: number) => {
    setScore(newScore);
    if (newScore > highScore) setHighScore(newScore);
  };

  React.useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsPaused(prev => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <div className="min-h-screen bg-[#050505] text-white font-sans selection:bg-cyan-500/30 selection:text-cyan-200 overflow-x-hidden relative">
      {/* Background Gradients */}
      <div className="fixed inset-0 pointer-events-none opacity-30">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-cyan-600 rounded-full blur-[150px]"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-purple-900 rounded-full blur-[200px]"></div>
      </div>

      {/* Grid Pattern */}
      <div className="fixed inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] pointer-events-none"></div>

      {/* Main Layout */}
      <div className="relative max-w-7xl mx-auto px-6 py-8 md:py-12 pb-32">
        {/* Header Section */}
        <header className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-12">
          <div className="space-y-2">
            <div className="flex items-center gap-3 text-cyan-400 font-mono text-xs tracking-[0.3em] uppercase">
              <span className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse shadow-[0_0_8px_rgba(34,211,238,1)]"></span>
              System Live / Sector 07
            </div>
            <h1 className="text-6xl md:text-8xl font-black italic tracking-tighter uppercase leading-none mix-blend-difference">
              Neon<span className="text-cyan-400">Sync</span>
            </h1>
            <p className="text-zinc-500 max-w-md font-medium text-sm leading-relaxed border-l-2 border-zinc-800 pl-4">
              Retro-futuristic synthesis of motion and sound. Navigate the grid. Control the pulse. Avoid the collapse.
            </p>
          </div>

          <div className="flex gap-8">
            <div className="text-right">
              <p className="text-[10px] uppercase tracking-[0.2em] text-zinc-500 mb-1">High Record</p>
              <p className="text-4xl font-mono font-bold tracking-tighter text-white tabular-nums">
                {highScore.toString().padStart(4, '0')}
              </p>
            </div>
            <div className="text-right">
              <p className="text-[10px] uppercase tracking-[0.2em] text-cyan-500/80 mb-1">Active Run</p>
              <p className="text-4xl font-mono font-bold tracking-tighter text-cyan-400 tabular-nums shadow-cyan-500/20">
                {score.toString().padStart(4, '0')}
              </p>
            </div>
          </div>
        </header>

        {/* content Grid */}
        <main className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Left Sidebar - Meta Info */}
          <section className="lg:col-span-3 space-y-8 order-2 lg:order-1">
            <div className="p-6 rounded-2xl border border-white/5 bg-zinc-900/30 backdrop-blur-md">
              <div className="flex items-center gap-2 text-zinc-400 mb-4 font-mono text-[10px] uppercase tracking-widest">
                <Terminal className="w-3 h-3" />
                <span>Instructions</span>
              </div>
              <ul className="space-y-3 text-sm text-zinc-400">
                <li className="flex gap-2 items-start leading-snug">
                  <span className="text-cyan-400 font-bold">↑↓←→</span>
                  <span>Navigate the pulse through the coordinate grid.</span>
                </li>
                <li className="flex gap-2 items-start leading-snug">
                  <span className="text-cyan-400 font-bold">ESC</span>
                  <span>Initiate pause / Emergency standby.</span>
                </li>
                <li className="flex gap-2 items-start leading-snug">
                  <span className="text-cyan-400 font-bold">CTRL</span>
                  <span>Avoid contact with internal systemic boundaries.</span>
                </li>
              </ul>
            </div>

            <div className="p-6 rounded-2xl border border-white/5 bg-zinc-900/30 backdrop-blur-md overflow-hidden relative group">
              <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
                <Activity className="w-24 h-24" />
              </div>
              <div className="flex items-center gap-2 text-zinc-400 mb-4 font-mono text-[10px] uppercase tracking-widest">
                <Gamepad2 className="w-3 h-3" />
                <span>Performance</span>
              </div>
              <div className="space-y-4">
                <div className="flex justify-between items-end border-b border-white/5 pb-2">
                  <span className="text-[10px] text-zinc-500 uppercase font-mono">Difficulty</span>
                  <span className="text-white text-xs font-bold font-mono">OVERLOAD</span>
                </div>
                <div className="flex justify-between items-end border-b border-white/5 pb-2">
                  <span className="text-[10px] text-zinc-500 uppercase font-mono">Stability</span>
                  <span className="text-green-400 text-xs font-bold font-mono">NOMINAL</span>
                </div>
              </div>
            </div>
          </section>

          {/* Center - Game Canvas */}
          <section className="lg:col-span-9 flex flex-col items-center justify-center order-1 lg:order-2">
            <div className="relative w-full max-w-[500px]">
              <div className="absolute -top-6 -left-6 flex gap-2">
                <div className="w-2 h-2 rounded-full bg-cyan-500 shadow-[0_0_8px_rgba(6,182,212,1)]" />
                <div className="w-2 h-2 rounded-full bg-cyan-500/30" />
                <div className="w-2 h-2 rounded-full bg-cyan-500/10" />
              </div>
              
              <div className="flex justify-between items-center mb-4 px-2">
                <div className="flex items-center gap-2 text-[10px] uppercase tracking-widest text-zinc-400 font-mono">
                  <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
                  Grid Active: 20x20
                </div>
                <button 
                  onClick={() => setIsPaused(!isPaused)}
                  className="px-3 py-1 border border-white/10 rounded-full text-[10px] uppercase font-bold tracking-widest hover:bg-white/5 transition-colors"
                >
                  {isPaused ? 'RESUME' : 'PAUSE'}
                </button>
              </div>

              <div className="group relative">
                <SnakeGame onScoreChange={handleScoreChange} isPaused={isPaused} />
                <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 w-48 h-1 bg-gradient-to-r from-transparent via-cyan-500/20 to-transparent blur-sm"></div>
              </div>
            </div>
          </section>

        </main>

        <footer className="mt-24 border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-zinc-600 font-mono text-[10px] uppercase tracking-[0.2em]">
          <div className="flex items-center gap-6">
            <span>© 2026 NeonSync Systems</span>
            <span className="hidden md:inline text-zinc-800">/</span>
            <span className="hover:text-cyan-400 transition-colors cursor-pointer">Security Protocol</span>
          </div>
          <div className="flex gap-4 items-center">
            <Info className="w-3 h-3" />
            <span>Prototype v0.4.2_beta</span>
          </div>
        </footer>
      </div>

      {/* Fixed Music Player Bar */}
      <div className="fixed bottom-0 left-0 right-0 z-50">
        <MusicPlayer />
      </div>
    </div>
  );
}
