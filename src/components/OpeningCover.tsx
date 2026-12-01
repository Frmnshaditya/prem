import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Mail } from 'lucide-react';
import { weddingData } from '../data/weddingData';
import { SafeImage } from './SafeImage';

interface OpeningCoverProps {
  guestName: string;
  onStartOpening: () => void;
  onFinishOpening: () => void;
}

const EXIT_EASE: [number, number, number, number] = [0.65, 0, 0.35, 1];

export const OpeningCover: React.FC<OpeningCoverProps> = ({
  guestName,
  onStartOpening,
  onFinishOpening,
}) => {
  const [isExiting, setIsExiting] = useState(false);

  // Lock page scroll while cover is shown (matching Divit 30ba626b script)
  useEffect(() => {
    const prevBodyOverflow = document.body.style.overflowY;
    const prevHtmlOverflow = document.documentElement.style.overflowY;
    document.body.style.overflowY = 'hidden';
    document.documentElement.style.overflowY = 'hidden';

    return () => {
      document.body.style.overflowY = prevBodyOverflow || 'unset';
      document.documentElement.style.overflowY = prevHtmlOverflow || 'unset';
    };
  }, []);

  const handleOpenClick = () => {
    if (isExiting) return;
    document.body.style.overflowY = 'unset';
    document.documentElement.style.overflowY = 'unset';
    setIsExiting(true);
    onStartOpening();

    window.setTimeout(() => {
      onFinishOpening();
    }, 850);
  };

  return (
    <motion.div
      id="cover-overlay"
      className="fixed inset-y-0 right-0 w-full md:w-[40%] lg:w-[40%] z-[90] pointer-events-auto min-h-[100dvh] h-[100dvh] overflow-hidden flex flex-col justify-between bg-[#000000] select-none"
      initial={{ y: '0%', opacity: 1 }}
      animate={
        isExiting
          ? { y: '-100%', opacity: 0 }
          : { y: '0%', opacity: 1 }
      }
      exit={{ y: '-100%', opacity: 0 }}
      transition={{ duration: 0.85, ease: EXIT_EASE }}
      role="dialog"
      aria-modal="true"
      aria-label="Sampul Undangan Pernikahan"
    >
      {/* Background Photo Layer (Heritage-4 style) */}
      <div className="absolute inset-0">
        <SafeImage
          src={weddingData.coverPhoto}
          alt="Potret Mempelai Adat Jawa"
          className="w-full h-full object-cover object-top"
        />
        {/* Exact Divit Gradient Overlay: linear-gradient(180deg, #00000070 70%, #472A1C 100%) */}
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: 'linear-gradient(180deg, rgba(0,0,0,0.44) 70%, #472A1C 100%)',
          }}
        />
      </div>

      {/* Top Title Block */}
      <motion.div
        className="relative z-10 pt-[max(3.5rem,env(safe-area-inset-top))] sm:pt-16 px-6 text-center"
        initial={{ opacity: 0, y: 16 }}
        animate={isExiting ? { opacity: 0, y: -20 } : { opacity: 1, y: 0 }}
        transition={{ duration: 0.65, ease: 'easeOut' }}
      >
        <p className="font-parisienne text-[24px] sm:text-[26px] text-[#FFFFFF] leading-tight">
          The Wedding of
        </p>
        <h1 className="font-cormorant text-[24px] sm:text-[28px] font-semibold uppercase tracking-wider text-[#FFFFFF] mt-1">
          {weddingData.coupleTitle}
        </h1>
      </motion.div>

      {/* Bottom Guest Salutation & Buka Undangan Button */}
      <motion.div
        className="relative z-10 pb-[max(3.25rem,calc(env(safe-area-inset-bottom)+2.25rem))] sm:pb-16 px-8 text-center flex flex-col items-center"
        initial={{ opacity: 0, y: 20 }}
        animate={isExiting ? { opacity: 0, y: 20 } : { opacity: 1, y: 0 }}
        transition={{ duration: 0.65, delay: isExiting ? 0 : 0.2, ease: 'easeOut' }}
      >
        <p className="font-poppins text-[12px] text-[#FFFFFF]/95 tracking-wide">
          Kepada Yth:
        </p>

        <p
          id="namatamu"
          className="font-cormorant text-[25px] font-medium text-[#FFFFFF] mt-1.5 mb-5 break-words max-w-xs"
        >
          {guestName}
        </p>

        <motion.button
          id="btnOpens"
          type="button"
          onClick={handleOpenClick}
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.95 }}
          className="btn-divit-gold inline-flex items-center justify-center gap-2 px-[30px] py-[10px] min-h-[42px] rounded-[20px] border border-[#FFFFFF] font-poppins text-[12px] font-medium text-[#FFFFFF] shadow-lg cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFFFFF]"
        >
          <Mail className="w-3.5 h-3.5 shrink-0" />
          <span className="whitespace-nowrap">Buka Undangan</span>
        </motion.button>
      </motion.div>
    </motion.div>
  );
};
