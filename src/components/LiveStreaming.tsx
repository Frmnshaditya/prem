import React from 'react';
import { motion } from 'motion/react';
import { Youtube, Instagram } from 'lucide-react';
import { weddingData } from '../data/weddingData';

const REVEAL_EASE: [number, number, number, number] = [0.25, 0.1, 0.25, 1];

export const LiveStreaming: React.FC = () => {
  const { youtubeUrl, instagramUrl, description } = weddingData.liveStreaming;

  if (!youtubeUrl?.trim() && !instagramUrl?.trim()) {
    return null;
  }

  return (
    <section
      id="live-streaming"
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
          Live Streaming
        </h2>

        <p className="font-poppins text-[12px] text-[#000000]/85 leading-relaxed mt-3 max-w-xs mx-auto">
          {description}
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3 mt-6">
          {youtubeUrl?.trim() && (
            <a
              href={youtubeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-divit-gold inline-flex items-center justify-center gap-2 px-5 py-2.5 min-h-[40px] rounded-[20px] font-poppins text-[12px] font-medium shadow-sm transition-transform hover:scale-[1.03] whitespace-nowrap"
            >
              <Youtube className="w-4 h-4 shrink-0" />
              <span>Tonton Live Streaming</span>
            </a>
          )}

          {instagramUrl?.trim() && (
            <a
              href={instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-divit-gold inline-flex items-center justify-center gap-2 px-5 py-2.5 min-h-[40px] rounded-[20px] font-poppins text-[12px] font-medium shadow-sm transition-transform hover:scale-[1.03] whitespace-nowrap"
            >
              <Instagram className="w-4 h-4 shrink-0" />
              <span>Instagram Live</span>
            </a>
          )}
        </div>
      </motion.div>
    </section>
  );
};
