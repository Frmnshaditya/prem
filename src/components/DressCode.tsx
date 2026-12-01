import React from 'react';
import { motion } from 'motion/react';
import { weddingData } from '../data/weddingData';

const REVEAL_EASE: [number, number, number, number] = [0.25, 0.1, 0.25, 1];

export const DressCode: React.FC = () => {
  return (
    <section
      id="dress-code"
      className="relative w-full py-6 px-5 sm:px-7 bg-[#472A1C] overflow-hidden"
    >
      <motion.div
        className="max-w-md mx-auto rounded-[20px] bg-[#FFFCF3]/95 px-6 py-8 text-center text-[#000000] shadow-xl border border-[#D7BB83]/45"
        initial={{ opacity: 0, y: 60, scale: 0.93 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 1.0, ease: REVEAL_EASE }}
      >
        <h2 className="font-parisienne text-[38px] text-[#000000] leading-tight">
          {weddingData.dressCode.title}
        </h2>

        <p className="font-poppins text-[12px] text-[#000000]/85 leading-relaxed mt-3 max-w-xs mx-auto">
          {weddingData.dressCode.description}
        </p>

        {/* Exact 4-column Divit circular color swatches */}
        <div className="grid grid-cols-4 gap-3 max-w-[260px] mx-auto mt-6">
          {weddingData.dressCode.swatches.map((swatch) => (
            <div key={swatch.hex} className="flex flex-col items-center">
              <div
                className="w-11 h-11 rounded-full border-2 border-[#FFFFFF] shadow-[0_3px_10px_rgba(0,0,0,0.18)]"
                style={{ backgroundColor: swatch.hex }}
                title={swatch.name}
                aria-label={swatch.name}
              />
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};
