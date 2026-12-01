import React from 'react';
import { motion } from 'motion/react';
import { weddingData } from '../data/weddingData';
import { JawaMotifTop } from './JavaneseOrnaments';
import { SafeImage } from './SafeImage';

const REVEAL_EASE: [number, number, number, number] = [0.25, 0.1, 0.25, 1];

export const QuranicVerse: React.FC = () => {
  return (
    <section
      id="ayat"
      className="relative w-full py-12 px-5 sm:px-7 overflow-hidden"
      style={{
        backgroundImage: 'radial-gradient(at center center, #92614B 0%, #472A1C 80%)',
      }}
    >
      {/* Subtle Batik Pattern Overlay */}
      <div className="pointer-events-none absolute inset-0 bg-jawa-pattern opacity-35 mix-blend-multiply" />

      <div className="relative z-10 max-w-md mx-auto">
        {/* Overlapping Couple Photo (Divit 4cf7cc70 style: margin-bottom -50px, z-index 1) */}
        <motion.div
          className="relative z-10 mx-4 -mb-12 rounded-[20px] overflow-hidden shadow-[0_14px_34px_rgba(0,0,0,0.45)] border border-[#D7BB83]/45 aspect-[4/5]"
          initial={{ opacity: 0, y: 60, scale: 0.93 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 1.0, ease: REVEAL_EASE }}
        >
          <SafeImage
            src={weddingData.versePhoto}
            alt="Sekar dan Bagas dalam busana tradisional Jawa"
            className="w-full h-full object-cover object-top"
          />
        </motion.div>

        {/* Ivory Quranic Verse Card (Divit 12ff010 style: #FFFCF3, border-radius 20px, inset shadow) */}
        <motion.div
          className="relative bg-jawa-ivory-motif rounded-[20px] pt-16 pb-10 px-6 sm:px-8 text-center"
          style={{
            boxShadow: '0px 0px 10px 0px rgba(0, 0, 0, 0.5) inset',
          }}
          initial={{ opacity: 0, y: 60, scale: 0.93 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 1.0, delay: 0.1, ease: REVEAL_EASE }}
        >
          <JawaMotifTop className="w-full h-12 mx-auto mb-3 opacity-80" />

          {/* Monogram Initials: S & B (Cormorant Infant 48px #D7BB83 + Pinyon Script 36px #000000) */}
          <div className="flex items-center justify-center gap-2 mb-5">
            <span className="font-cormorant text-[48px] font-medium text-[#D7BB83] leading-none">
              {weddingData.bride.initial}
            </span>
            <span className="font-pinyon text-[36px] text-[#000000] leading-none mx-1">
              &amp;
            </span>
            <span className="font-cormorant text-[48px] font-medium text-[#D7BB83] leading-none">
              {weddingData.groom.initial}
            </span>
          </div>

          <p
            dir="rtl"
            lang="ar"
            className="font-serif text-[18px] leading-[1.9] text-[#000000] mb-4"
          >
            {weddingData.quranicVerse.arabic}
          </p>

          <p className="font-cormorant text-[14px] leading-relaxed text-[#000000]">
            {weddingData.quranicVerse.translation}
          </p>

          <p className="font-cormorant text-[16px] font-semibold text-[#000000] mt-4">
            {weddingData.quranicVerse.reference}
          </p>
        </motion.div>
      </div>
    </section>
  );
};
