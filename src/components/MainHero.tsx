import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { weddingData } from '../data/weddingData';
import {
  ButterflySVG,
  FloralGardenBaseSVG,
  JanurKuningSVG,
  JavaneseForestBackdropSVG,
} from './JavaneseOrnaments';
import bingkaiJawaImg from '../assets/images/bingkai_jawa_hd.png';
import rumahJogloImg from '../assets/images/rumah_joglo_hd.png';
import wayangGununganImg from '../assets/images/wayang_gunungan_hd.png';

interface MainHeroProps {
  isRevealed: boolean;
}

const REGAL_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];
const CURTAIN_EASE: [number, number, number, number] = [0.65, 0, 0.35, 1];

export const MainHero: React.FC<MainHeroProps> = ({ isRevealed }) => {
  const [motionStarted, setMotionStarted] = useState(false);
  const [showKolomPertama, setShowKolomPertama] = useState(false);

  // Fast, cohesive Javanese reveal sequence (~2.4s until typography enters)
  useEffect(() => {
    if (!isRevealed) return;

    const startTimer = window.setTimeout(() => {
      setMotionStarted(true);
    }, 80);

    const textDelayTimer = window.setTimeout(() => {
      setShowKolomPertama(true);
    }, 2400);

    return () => {
      window.clearTimeout(startTimer);
      window.clearTimeout(textDelayTimer);
    };
  }, [isRevealed]);

  return (
    <section
      id="open"
      className="isolate relative min-h-[100dvh] w-full overflow-hidden flex flex-col items-center justify-center bg-[#DEC5BC]"
    >
      {/* Layer 0: Vintage Sepia-Blush Etched Javanese Woodland Backdrop (sec_03 - sec_16) */}
      <motion.div
        className="pointer-events-none absolute inset-0 z-0"
        initial={{ scale: 1.05 }}
        animate={motionStarted ? { scale: 1 } : { scale: 1.05 }}
        transition={{ duration: 4.0, ease: REGAL_EASE }}
      >
        <JavaneseForestBackdropSVG className="w-full h-full" />
      </motion.div>

      {/* Layer 0b: Small Gliding Bird Silhouettes across Upper Canopy (sec_03 - sec_06) */}
      {motionStarted && (
        <div
          className="pointer-events-none absolute inset-x-0 top-[14%] h-40 z-[5] overflow-hidden"
          aria-hidden="true"
        >
          {[
            { top: '18%', delay: 1.8, duration: 5.5, size: 12 },
            { top: '34%', delay: 2.1, duration: 5.8, size: 10 },
            { top: '24%', delay: 2.5, duration: 5.2, size: 9 },
            { top: '42%', delay: 2.8, duration: 5.6, size: 11 },
          ].map((bird, idx) => (
            <motion.svg
              key={idx}
              width={bird.size}
              height={bird.size * 0.6}
              viewBox="0 0 20 12"
              fill="none"
              className="absolute left-0"
              style={{ top: bird.top }}
              initial={{ x: -30, y: 18, opacity: 0 }}
              animate={{
                x: ['0%', '460%'],
                y: [18, -14, 6, -24],
                opacity: [0, 0.85, 0.85, 0],
              }}
              transition={{
                duration: bird.duration,
                delay: bird.delay,
                ease: 'easeInOut',
              }}
            >
              <path
                d="M1 8 C4 2, 8 2, 10 6 C12 2, 16 2, 19 8 C15 6, 12 7, 10 10 C8 7, 5 6, 1 8 Z"
                fill="#2E1D14"
              />
            </motion.svg>
          ))}
        </div>
      )}

      {/* Layer 1 (z-10): Subtle Sogan Center Shading + Transparent HD Bingkai Adat Jawa (1.6s -> 2.7s) */}
      <motion.div
        className="pointer-events-none absolute inset-0 z-10 origin-center flex items-start justify-center"
        initial={{ opacity: 0, scale: 0.88 }}
        animate={
          motionStarted
            ? { opacity: 1, scale: 1 }
            : { opacity: 0, scale: 0.88 }
        }
        transition={{ duration: 1.15, delay: 1.55, ease: REGAL_EASE }}
      >
        {/* Warm translucent sogan arch glow inside hollow center so white & gold text stays crisp */}
        <div
          className="absolute inset-x-[16%] top-[20%] bottom-[22%] rounded-t-[45%] pointer-events-none"
          style={{
            background:
              'radial-gradient(ellipse at 50% 48%, rgba(71, 42, 28, 0.86) 0%, rgba(92, 67, 36, 0.7) 68%, transparent 100%)',
          }}
        />
        <img
          src={bingkaiJawaImg}
          alt="Bingkai Adat Jawa"
          referrerPolicy="no-referrer"
          className="relative w-full h-[86%] object-fill drop-shadow-[0_12px_28px_rgba(45,26,12,0.45)]"
        />
      </motion.div>

      {/* Layer 2 (z-20): Transparent HD Rumah Adat Jawa Joglo Rising at Bottom Center (0.8s -> 2.0s) */}
      <motion.div
        className="pointer-events-none absolute bottom-[3%] left-1/2 -translate-x-1/2 z-20"
        initial={{ y: 120, opacity: 0, scale: 0.92 }}
        animate={
          motionStarted
            ? { y: 0, opacity: 1, scale: 1 }
            : { y: 120, opacity: 0, scale: 0.92 }
        }
        transition={{ duration: 1.15, delay: 0.8, ease: REGAL_EASE }}
      >
        <img
          src={rumahJogloImg}
          alt="Rumah Adat Jawa Joglo"
          referrerPolicy="no-referrer"
          className="w-[62vw] max-w-[265px] max-h-[20vh] h-auto object-contain drop-shadow-[0_14px_24px_rgba(45,26,12,0.5)]"
        />
      </motion.div>

      {/* Layer 2b (z-20): Left & Right Golden Janur Kuning Archways Flanking Outer Edges (1.1s -> 2.2s) */}
      <motion.div
        className="pointer-events-none absolute bottom-[8%] -left-5 sm:-left-3 z-20 origin-bottom-left"
        initial={{ x: -65, rotate: -14, opacity: 0 }}
        animate={
          motionStarted
            ? { x: 0, rotate: [0, 1.4, 0], opacity: 0.96 }
            : { x: -65, rotate: -14, opacity: 0 }
        }
        transition={{
          x: { duration: 1.05, delay: 1.1, ease: REGAL_EASE },
          opacity: { duration: 0.9, delay: 1.1, ease: REGAL_EASE },
          rotate: { duration: 5.0, delay: 2.2, repeat: Infinity, ease: 'easeInOut' },
        }}
      >
        <JanurKuningSVG className="w-20 sm:w-28 h-40 sm:h-48" />
      </motion.div>

      <motion.div
        className="pointer-events-none absolute bottom-[8%] -right-5 sm:-right-3 z-20 origin-bottom-right"
        initial={{ x: 65, rotate: 14, opacity: 0 }}
        animate={
          motionStarted
            ? { x: 0, rotate: [0, -1.4, 0], opacity: 0.96 }
            : { x: 65, rotate: 14, opacity: 0 }
        }
        transition={{
          x: { duration: 1.05, delay: 1.1, ease: REGAL_EASE },
          opacity: { duration: 0.9, delay: 1.1, ease: REGAL_EASE },
          rotate: { duration: 5.0, delay: 2.2, repeat: Infinity, ease: 'easeInOut' },
        }}
      >
        <JanurKuningSVG className="w-20 sm:w-28 h-40 sm:h-48" flip />
      </motion.div>

      {/* Layer 2c (z-20): Fluttering Monarch Butterflies hovering neatly above Joglo Roof below text zone */}
      {motionStarted && (
        <div
          className="pointer-events-none absolute inset-0 z-20 overflow-hidden"
          aria-hidden="true"
        >
          <motion.div
            className="absolute"
            style={{ left: '36%', bottom: '21%' }}
            initial={{ x: -120, y: 75, opacity: 0, scale: 0.8 }}
            animate={{
              x: [-120, -30, 14, -5, 6, -4],
              y: [75, 18, -10, 0, -6, 0],
              opacity: [0, 1, 1, 1, 1, 1],
              rotate: [-16, 12, -8, 6, -5, 4],
            }}
            transition={{ duration: 4.5, delay: 1.4, ease: 'easeInOut' }}
          >
            <motion.div
              animate={{ scaleX: [1, 0.35, 1] }}
              transition={{ duration: 0.42, repeat: Infinity, ease: 'easeInOut' }}
            >
              <ButterflySVG className="w-6 h-4 drop-shadow" />
            </motion.div>
          </motion.div>

          <motion.div
            className="absolute"
            style={{ left: '54%', bottom: '23%' }}
            initial={{ x: -150, y: 90, opacity: 0, scale: 0.7 }}
            animate={{
              x: [-150, -18, 34, 8, 14, 6],
              y: [90, 32, -8, 4, -5, 2],
              opacity: [0, 1, 1, 1, 1, 1],
              rotate: [10, -14, 8, -6, 5, -4],
            }}
            transition={{ duration: 4.8, delay: 1.6, ease: 'easeInOut' }}
          >
            <motion.div
              animate={{ scaleX: [1, 0.3, 1] }}
              transition={{ duration: 0.36, repeat: Infinity, ease: 'easeInOut' }}
            >
              <ButterflySVG className="w-5 h-3.5 drop-shadow" />
            </motion.div>
          </motion.div>

          <motion.div
            className="absolute"
            style={{ left: '62%', bottom: '24%' }}
            initial={{ x: -170, y: 100, opacity: 0, scale: 0.65 }}
            animate={{
              x: [-170, 10, 48, 16, 10],
              y: [100, 22, -6, -2, 3],
              opacity: [0, 0.95, 0.95, 0.9, 0.9],
              rotate: [-10, 14, -10, 4, -2],
            }}
            transition={{ duration: 5.0, delay: 1.8, ease: 'easeInOut' }}
          >
            <motion.div
              animate={{ scaleX: [1, 0.4, 1] }}
              transition={{ duration: 0.48, repeat: Infinity, ease: 'easeInOut' }}
            >
              <ButterflySVG className="w-4 h-3 drop-shadow" />
            </motion.div>
          </motion.div>
        </div>
      )}

      {/* Layer 3 (z-30): Blooming Watercolor Floral Garden Base along Bottom Foreground (1.3s -> 2.6s) */}
      <motion.div
        className="pointer-events-none absolute inset-x-0 bottom-0 z-30 origin-bottom"
        initial={{ y: 70, opacity: 0, scale: 0.95 }}
        animate={
          motionStarted
            ? { y: 0, opacity: 1, scale: 1 }
            : { y: 70, opacity: 0, scale: 0.95 }
        }
        transition={{ duration: 1.25, delay: 1.3, ease: REGAL_EASE }}
      >
        <FloralGardenBaseSVG className="w-full h-28 sm:h-36" />
      </motion.div>

      {/* Layer 4 (z-50): Parting Transparent HD Gunungan Wayang Split Gates (0.15s -> 1.65s) */}
      <motion.div
        className="pointer-events-none absolute inset-y-0 left-0 w-1/2 z-50 overflow-hidden origin-left shadow-[8px_0_24px_rgba(0,0,0,0.45)] border-r border-[#D7BB83]/45"
        initial={{ x: '0%', rotate: 0, opacity: 1 }}
        animate={
          motionStarted
            ? { x: '-105%', rotate: -3, opacity: 0 }
            : { x: '0%', rotate: 0, opacity: 1 }
        }
        transition={{
          x: { duration: 1.45, delay: 0.15, ease: CURTAIN_EASE },
          rotate: { duration: 1.45, delay: 0.15, ease: CURTAIN_EASE },
          opacity: { duration: 0.4, delay: 1.35 },
        }}
      >
        <div className="w-[200%] h-full flex items-center justify-center bg-[#3F2416] bg-jawa-pattern">
          <img
            src={wayangGununganImg}
            alt="Wayang Gunungan Kiri"
            referrerPolicy="no-referrer"
            className="w-[82%] max-w-[340px] max-h-[82%] object-contain drop-shadow-[0_14px_28px_rgba(0,0,0,0.65)]"
          />
        </div>
      </motion.div>

      <motion.div
        className="pointer-events-none absolute inset-y-0 right-0 w-1/2 z-50 overflow-hidden origin-right shadow-[-8px_0_24px_rgba(0,0,0,0.45)] border-l border-[#D7BB83]/45"
        initial={{ x: '0%', rotate: 0, opacity: 1 }}
        animate={
          motionStarted
            ? { x: '105%', rotate: 3, opacity: 0 }
            : { x: '0%', rotate: 0, opacity: 1 }
        }
        transition={{
          x: { duration: 1.45, delay: 0.15, ease: CURTAIN_EASE },
          rotate: { duration: 1.45, delay: 0.15, ease: CURTAIN_EASE },
          opacity: { duration: 0.4, delay: 1.35 },
        }}
      >
        <div className="w-[200%] -translate-x-1/2 h-full flex items-center justify-center bg-[#3F2416] bg-jawa-pattern">
          <img
            src={wayangGununganImg}
            alt="Wayang Gunungan Kanan"
            referrerPolicy="no-referrer"
            className="w-[82%] max-w-[340px] max-h-[82%] object-contain drop-shadow-[0_14px_28px_rgba(0,0,0,0.65)]"
          />
        </div>
      </motion.div>

      {/* Layer 5 (z-40): .kolomPertama Center Lockup — fast, crisp staggered zoomIn at 2.4s */}
      {showKolomPertama && (
        <div className="kolomPertama absolute inset-x-14 sm:inset-x-18 top-[31%] bottom-[27%] z-40 flex flex-col items-center justify-center text-center">
          <motion.p
            className="font-parisienne text-[22px] sm:text-[24px] text-[#FFFFFF] mb-2 drop-shadow-[0_2px_6px_rgba(0,0,0,0.55)]"
            initial={{ opacity: 0, scale: 0.65 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.45, delay: 0.1, ease: REGAL_EASE }}
          >
            The Wedding of
          </motion.p>

          <motion.h2
            className="font-cormorant text-[34px] sm:text-[38px] font-semibold uppercase text-[#D7BB83] leading-none drop-shadow-[0_2px_8px_rgba(0,0,0,0.55)]"
            initial={{ opacity: 0, scale: 0.65 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.45, delay: 0.28, ease: REGAL_EASE }}
          >
            {weddingData.bride.shortName}
          </motion.h2>

          <motion.span
            className="font-alex text-[26px] sm:text-[28px] text-[#D7BB83] my-1 leading-none drop-shadow-[0_2px_6px_rgba(0,0,0,0.5)]"
            initial={{ opacity: 0, scale: 0.65 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4, delay: 0.38, ease: REGAL_EASE }}
          >
            &amp;
          </motion.span>

          <motion.h2
            className="font-cormorant text-[34px] sm:text-[38px] font-semibold uppercase text-[#D7BB83] leading-none drop-shadow-[0_2px_8px_rgba(0,0,0,0.55)]"
            initial={{ opacity: 0, scale: 0.65 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.45, delay: 0.5, ease: REGAL_EASE }}
          >
            {weddingData.groom.shortName}
          </motion.h2>

          <motion.p
            className="font-cormorant text-[16px] sm:text-[18px] font-bold tracking-[3.5px] text-[#FFFFFF] mt-3 drop-shadow-[0_2px_6px_rgba(0,0,0,0.5)]"
            initial={{ opacity: 0, scale: 0.65 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.45, delay: 0.65, ease: REGAL_EASE }}
          >
            {weddingData.weddingDateNumeric}
          </motion.p>
        </div>
      )}
    </section>
  );
};
