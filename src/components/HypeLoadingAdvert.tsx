'use client';

import { useState, useEffect, useRef } from 'react';

interface HypeLoadingAdvertProps {
  isOpen: boolean;
  onComplete: () => void;
  targetPath?: string;
}

const STATUS_LINES = [
  'Initializing builder profile...',
  'Rendering your identity...',
  'Applying poster template...',
  'Finalizing your badge...',
];

export default function HypeLoadingAdvert({ isOpen, onComplete }: HypeLoadingAdvertProps) {
  const [progress, setProgress] = useState(0);
  const [statusIdx, setStatusIdx] = useState(0);
  const [dotCount, setDotCount] = useState(1);
  const completedRef = useRef(false);

  useEffect(() => {
    if (!isOpen) {
      setProgress(0);
      setStatusIdx(0);
      setDotCount(1);
      completedRef.current = false;
      return;
    }

    const totalMs = 2800;
    const intervalMs = 25;
    const step = (intervalMs / totalMs) * 100;

    const timer = setInterval(() => {
      setProgress((prev) => {
        const next = prev + step;
        if (next >= 100) {
          clearInterval(timer);
          if (!completedRef.current) {
            completedRef.current = true;
            setTimeout(() => onComplete(), 80);
          }
          return 100;
        }
        return next;
      });
    }, intervalMs);

    const statusTimer = setInterval(() => {
      setStatusIdx((prev) => (prev + 1) % STATUS_LINES.length);
    }, 700);

    const dotTimer = setInterval(() => {
      setDotCount((prev) => (prev % 3) + 1);
    }, 350);

    return () => {
      clearInterval(timer);
      clearInterval(statusTimer);
      clearInterval(dotTimer);
    };
  }, [isOpen, onComplete]);

  if (!isOpen) return null;

  const pct = Math.min(100, Math.round(progress));

  return (
    <div className="fixed inset-0 z-[9999] bg-[#0a0a0a] flex items-center justify-center select-none overflow-hidden">
      {/* Subtle ambient glows */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-hh-green/8 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-1/4 right-1/4 w-72 h-72 bg-hh-pink/6 rounded-full blur-[100px] pointer-events-none" />

      {/* Center content */}
      <div className="relative z-10 flex flex-col items-center space-y-10 px-6 max-w-md w-full">

        {/* HH GOA Wordmark */}
        <div className="text-center space-y-2">
          <h1 className="text-5xl sm:text-6xl font-black tracking-tighter text-white font-display leading-none">
            HH<span className="text-hh-pink">GOA</span>
          </h1>
          <div className="flex items-center justify-center gap-2">
            <span className="w-8 h-px bg-white/20" />
            <span className="text-[10px] font-mono font-bold uppercase tracking-[0.3em] text-white/40">
              2026
            </span>
            <span className="w-8 h-px bg-white/20" />
          </div>
        </div>

        {/* Spinner ring */}
        <div className="relative w-16 h-16">
          <div
            className="absolute inset-0 rounded-full border-2 border-white/10"
          />
          <div
            className="absolute inset-0 rounded-full border-2 border-transparent border-t-hh-yellow border-r-hh-pink"
            style={{ animation: 'spin 0.8s linear infinite' }}
          />
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-[11px] font-mono font-bold text-white/70">
              {pct}%
            </span>
          </div>
        </div>

        {/* Status text */}
        <div className="text-center space-y-3">
          <p className="text-xs font-mono text-white/50 h-4 transition-opacity duration-200">
            {STATUS_LINES[statusIdx]}
          </p>
          <p className="text-lg font-mono font-bold text-white/30 tracking-widest">
            {'.'.repeat(dotCount)}
          </p>
        </div>

        {/* Thin progress bar */}
        <div className="w-full max-w-xs space-y-2">
          <div className="w-full h-1 bg-white/10 rounded-full overflow-hidden">
            <div
              className="h-full rounded-full transition-all duration-75 ease-linear"
              style={{
                width: `${progress}%`,
                background: `linear-gradient(90deg, #0b6839, #fee101, #ff0080)`,
              }}
            />
          </div>
          <p className="text-[10px] font-mono text-white/25 text-center tracking-wider">
            #FRAMEINGOA
          </p>
        </div>

      </div>

      {/* CSS keyframe for spinner */}
      <style jsx>{`
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
}
