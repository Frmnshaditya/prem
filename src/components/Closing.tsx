import React from 'react';
import { motion } from 'motion/react';
import { weddingData } from '../data/weddingData';
import { SafeImage } from './SafeImage';

const REVEAL_EASE: [number, number, number, number] = [0.25, 0.1, 0.25, 1];

export const Closing: React.FC = () => {
  return (
    <footer
      id="penutup"
      className="relative min-h-screen w-full flex flex-col justify-end overflow-hidden bg-[#000000] text-[#FFFFFF]"
    >
      {/* Fullscreen Closing Portrait Backdrop (Heritage-12 style) */}
      <div className="absolute inset-0">
        <SafeImage
          src={weddingData.closingPhoto}
          alt="Sekar dan Bagas di pelataran adat Jawa"
          className="w-full h-full object-cover object-top"
        />
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              'linear-gradient(180deg, rgba(0,0,0,0.28) 0%, rgba(0,0,0,0.88) 100%)',
          }}
        />
      </div>

      <motion.div
        className="relative z-10 max-w-md mx-auto px-7 pb-16 pt-24 text-center"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 1.0, ease: REVEAL_EASE }}
      >
        <p className="font-poppins text-[12px] leading-[1.5em] tracking-[0.5px] text-[#FFFFFF]/95">
          {weddingData.closing.quote}
        </p>

        <p className="font-poppins text-[12px] leading-[1.5em] tracking-[0.5px] text-[#FFFFFF]/90 mt-6">
          {weddingData.closing.signOff}
        </p>

        <h2 className="font-parisienne text-[36px] leading-[1.3em] text-[#FFFFFF] mt-2">
          {weddingData.coupleTitle}
        </h2>
      </motion.div>
    </footer>
  );
};
