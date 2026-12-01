import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Music } from 'lucide-react';

interface MusicPlayerProps {
  isPlaying: boolean;
  volume: number;
  visible: boolean;
  onTogglePlay: () => void;
  onVolumeChange: (val: number) => void;
}

const ExpandArrowsSVG: React.FC<{ isFullscreen: boolean }> = ({ isFullscreen }) => (
  <svg
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.4"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    {isFullscreen ? (
      <>
        <polyline points="4 14 10 14 10 20" />
        <polyline points="20 10 14 10 14 4" />
        <line x1="14" y1="10" x2="21" y2="3" />
        <line x1="3" y1="21" x2="10" y2="14" />
      </>
    ) : (
      <>
        <polyline points="15 3 21 3 21 9" />
        <polyline points="9 21 3 21 3 15" />
        <polyline points="21 15 21 21 15 21" />
        <polyline points="3 9 3 3 9 3" />
        <line x1="21" y1="3" x2="14" y2="10" />
        <line x1="3" y1="21" x2="10" y2="14" />
        <line x1="21" y1="21" x2="14" y2="14" />
        <line x1="3" y1="3" x2="10" y2="10" />
      </>
    )}
  </svg>
);

export const MusicPlayer: React.FC<MusicPlayerProps> = ({
  isPlaying,
  visible,
  onTogglePlay,
}) => {
  const [isFullscreen, setIsFullscreen] = useState(false);

  useEffect(() => {
    const handleFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', handleFsChange);
    return () => document.removeEventListener('fullscreenchange', handleFsChange);
  }, []);

  const handleToggleFullscreen = () => {
    if (!document.fullscreenElement) {
      void document.documentElement.requestFullscreen?.().catch(() => {});
    } else {
      void document.exitFullscreen?.().catch(() => {});
    }
  };

  if (!visible) return null;

  return (
    <motion.div
      className="fixed bottom-5 right-3.5 z-[80] flex flex-col items-center gap-2.5"
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45 }}
    >
      {/* Top Circular Black Fullscreen Button matching screenshot */}
      <button
        id="btnFullscreen"
        type="button"
        onClick={handleToggleFullscreen}
        aria-label={isFullscreen ? 'Keluar layar penuh' : 'Layar penuh'}
        className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-[#121212]/90 hover:bg-[#000000] text-[#FFFFFF] shadow-[0_3px_12px_rgba(0,0,0,0.35)] transition-transform active:scale-95 cursor-pointer"
      >
        <ExpandArrowsSVG isFullscreen={isFullscreen} />
      </button>

      {/* Bottom Circular Black Music Note Button matching screenshot */}
      <button
        type="button"
        onClick={onTogglePlay}
        aria-label={isPlaying ? 'Jeda musik latar' : 'Putar musik latar'}
        className="relative inline-flex items-center justify-center w-10 h-10 rounded-full bg-[#121212]/90 hover:bg-[#000000] text-[#FFFFFF] shadow-[0_3px_12px_rgba(0,0,0,0.35)] transition-transform active:scale-95 cursor-pointer"
      >
        <motion.span
          className="inline-flex items-center justify-center"
          animate={
            isPlaying
              ? { scale: [1, 1.08, 1], rotate: [0, -6, 6, 0] }
              : { scale: 1, rotate: 0 }
          }
          transition={
            isPlaying
              ? { duration: 2.2, repeat: Infinity, ease: 'easeInOut' }
              : { duration: 0.25 }
          }
        >
          <Music
            className={`w-[18px] h-[18px] ${isPlaying ? 'opacity-100' : 'opacity-65'}`}
            strokeWidth={2.2}
          />
        </motion.span>
        {!isPlaying && (
          <span
            className="pointer-events-none absolute w-5 h-[2px] bg-[#FFFFFF]/90 rotate-45 rounded-full"
            aria-hidden="true"
          />
        )}
      </button>
    </motion.div>
  );
};
