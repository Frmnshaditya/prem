import React from 'react';
import { motion } from 'motion/react';
import { Instagram } from 'lucide-react';
import { weddingData, PersonProfile } from '../data/weddingData';
import { GununganMotif } from './JavaneseOrnaments';
import { SafeImage } from './SafeImage';
import wayangGununganImg from '../assets/images/wayang_gunungan_hd.png';

const REVEAL_EASE: [number, number, number, number] = [0.25, 0.1, 0.25, 1];

const DivitCoupleCard: React.FC<{ person: PersonProfile; align: 'left' | 'right' }> = ({
  person,
  align,
}) => {
  const isLeft = align === 'left';

  return (
    <motion.div
      className="w-full"
      initial={{ opacity: 0, y: 60, scale: 0.93 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{ duration: 1.0, ease: REVEAL_EASE }}
    >
      {/* Signature Divit Black Frame Split Portrait Panel */}
      <div
        className={`relative flex items-end ${
          isLeft ? 'justify-start' : 'justify-end'
        } py-4 px-5`}
      >
        <div
          className={`relative w-[78%] rounded-[20px] bg-[#000000] p-3 shadow-xl ${
            isLeft ? 'mr-auto' : 'ml-auto'
          }`}
        >
          <div className="overflow-hidden rounded-[16px] aspect-[3/4]">
            <SafeImage
              src={person.photo}
              alt={`${person.roleLabel} — ${person.fullName}`}
              className="w-full h-full object-cover object-top"
              fallbackTitle={person.fullName}
            />
          </div>

          {/* Overlapping Gunungan / Crest Accent */}
          <div
            className={`absolute -bottom-5 ${
              isLeft ? '-right-4' : '-left-4'
            } w-16 h-24 text-[#D7BB83] drop-shadow-md pointer-events-none`}
          >
            <GununganMotif className="w-full h-full" />
          </div>
        </div>
      </div>

      {/* Person Typography Details */}
      <div className="px-6 pt-5 pb-2 text-center">
        <h3 className="font-parisienne text-[48px] text-[#000000] leading-tight">
          {person.shortName}
        </h3>
        <p className="font-cormorant text-[20px] font-semibold text-[#000000] mt-1">
          {person.fullName}
        </p>
        <p className="font-poppins text-[12px] text-[#000000]/85 mt-2 leading-relaxed max-w-xs mx-auto">
          {person.childOrder} {person.parents.father} &amp; {person.parents.mother}
        </p>

        <div className="mt-4">
          <a
            href={person.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-divit-gold inline-flex items-center justify-center gap-1.5 px-5 py-2 min-h-[38px] rounded-[20px] font-poppins text-[12px] font-medium shadow-sm transition-transform hover:scale-[1.03]"
          >
            <Instagram className="w-3.5 h-3.5 shrink-0" />
            <span>{person.instagramHandle}</span>
          </a>
        </div>
      </div>
    </motion.div>
  );
};

export const CoupleProfile: React.FC = () => {
  return (
    <section
      id="mempelai"
      className="relative w-full py-12 px-4 sm:px-6 bg-[#FFFCF3] text-[#000000] overflow-hidden"
    >
      <div className="max-w-md mx-auto">
        {/* Gunungan & "We Are Getting Married!" Intro */}
        <motion.div
          className="text-center px-4 pb-8"
          initial={{ opacity: 0, y: 50, scale: 0.94 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 1.0, ease: REVEAL_EASE }}
        >
          <div className="flex justify-center mb-4">
            <img
              src={wayangGununganImg}
              alt="Ornamen Wayang Gunungan"
              referrerPolicy="no-referrer"
              className="w-20 h-28 object-contain drop-shadow-sm select-none"
            />
          </div>

          <h2 className="font-parisienne text-[36px] text-[#000000] leading-tight">
            We Are Getting Married!
          </h2>
          <p className="font-poppins text-[12px] text-[#000000]/85 leading-relaxed mt-3">
            {weddingData.gettingMarriedIntro}
          </p>
        </motion.div>

        {/* Bride */}
        <DivitCoupleCard person={weddingData.bride} align="left" />

        {/* Center "&" */}
        <motion.div
          className="text-center my-4"
          initial={{ opacity: 0, scale: 0.85 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.8, ease: REVEAL_EASE }}
        >
          <span className="font-cormorant text-[60px] text-[#000000] leading-none">
            &amp;
          </span>
        </motion.div>

        {/* Groom */}
        <DivitCoupleCard person={weddingData.groom} align="right" />
      </div>
    </section>
  );
};
