import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Copy, Check, Gift } from 'lucide-react';
import { weddingData } from '../data/weddingData';
import bcaLogoImg from '../assets/images/bca_logo_hd.png';

const REVEAL_EASE: [number, number, number, number] = [0.25, 0.1, 0.25, 1];

const EmvChipSVG: React.FC = () => (
  <svg
    width="42"
    height="30"
    viewBox="0 0 42 30"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    <rect x="0.75" y="0.75" width="40.5" height="28.5" rx="5.25" fill="#DFBE74" stroke="#8F6E2A" strokeWidth="1.2" />
    <line x1="14" y1="1" x2="14" y2="29" stroke="#8F6E2A" strokeWidth="1" />
    <line x1="28" y1="1" x2="28" y2="29" stroke="#8F6E2A" strokeWidth="1" />
    <line x1="1" y1="10" x2="14" y2="10" stroke="#8F6E2A" strokeWidth="1" />
    <line x1="1" y1="20" x2="14" y2="20" stroke="#8F6E2A" strokeWidth="1" />
    <line x1="28" y1="10" x2="41" y2="10" stroke="#8F6E2A" strokeWidth="1" />
    <line x1="28" y1="20" x2="41" y2="20" stroke="#8F6E2A" strokeWidth="1" />
    <rect x="14" y="10" width="14" height="10" rx="2" fill="#EBD08E" stroke="#8F6E2A" strokeWidth="1" />
  </svg>
);

export const LoveGift: React.FC = () => {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [showPhysicalGift, setShowPhysicalGift] = useState(false);

  const handleCopy = async (text: string, key: string) => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
    setCopiedKey(key);
    window.setTimeout(() => {
      setCopiedKey((curr) => (curr === key ? null : curr));
    }, 2200);
  };

  return (
    <section
      id="hadiah"
      className="relative w-full py-14 px-5 sm:px-7 bg-[#FFFCF3] text-[#35251D] overflow-hidden"
    >
      <div className="relative z-10 max-w-md mx-auto text-center">
        {/* Heading matching attached Amplop Digital screenshot */}
        <motion.div
          initial={{ opacity: 0, y: 40, scale: 0.95 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.85, ease: REVEAL_EASE }}
        >
          <h2 className="font-cormorant text-[40px] font-light tracking-wide text-[#35251D] leading-tight">
            Amplop Digital
          </h2>

          <p className="font-poppins text-[12.5px] text-[#35251D]/85 leading-[1.7] mt-4 px-1">
            {weddingData.loveGift.intro}
          </p>
        </motion.div>

        {/* Silver ATM-style Bank Cards */}
        <div className="mt-8 space-y-5 text-left">
          {weddingData.loveGift.banks.map((bank, idx) => {
            const key = `bank-${idx}`;
            const isCopied = copiedKey === key;
            return (
              <motion.div
                key={`${bank.accountNumber}-${idx}`}
                initial={{ opacity: 0, y: 32, scale: 0.96 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.75, delay: idx * 0.1, ease: REVEAL_EASE }}
                className="relative overflow-hidden rounded-[16px] bg-gradient-to-br from-[#FFFFFF] via-[#F5F6F7] to-[#E6E8EA] border border-[#E5E3DE] px-6 py-5 shadow-[0_10px_28px_rgba(53,37,29,0.09)]"
              >
                {/* Decorative Platinum Geometric Diagonal Planes & Soft Halftone Dots */}
                <svg
                  className="pointer-events-none absolute inset-0 w-full h-full"
                  viewBox="0 0 400 220"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                >
                  <circle cx="128" cy="112" r="76" fill="#EBEDED" fillOpacity="0.6" />
                  <circle cx="215" cy="52" r="56" fill="#F0F1F2" fillOpacity="0.7" />
                  <polygon points="150,220 400,60 400,220" fill="#E3E6E8" fillOpacity="0.6" />
                  <polygon points="240,220 400,120 400,220" fill="#D7DBDE" fillOpacity="0.55" />
                  {/* Subtle dot cluster at bottom right */}
                  {[0, 1, 2, 3, 4].map((row) =>
                    [0, 1, 2, 3, 4, 5].map((col) => (
                      <circle
                        key={`${row}-${col}`}
                        cx={310 + col * 14}
                        cy={152 + row * 13}
                        r="1.8"
                        fill="#FFFFFF"
                        fillOpacity={0.75 - col * 0.08}
                      />
                    ))
                  )}
                </svg>

                <div className="relative z-10 flex flex-col justify-between min-h-[164px]">
                  {/* Top Row: Transparent BCA Logo Aligned Right */}
                  <div className="flex justify-end">
                    <img
                      src={bcaLogoImg}
                      alt={`Logo ${bank.bankName}`}
                      referrerPolicy="no-referrer"
                      className="h-[26px] sm:h-[28px] w-auto object-contain select-none"
                    />
                  </div>

                  {/* Middle Row: Gold EMV Chip */}
                  <div className="my-2">
                    <EmvChipSVG />
                  </div>

                  {/* Bottom Row: Account Name/Number Left + Salin Button Right */}
                  <div className="flex items-end justify-between gap-3 pt-2">
                    <div className="min-w-0">
                      <p className="font-poppins text-[14px] font-semibold text-[#9B5B13] leading-snug truncate">
                        {bank.accountHolder}
                      </p>
                      <p className="font-poppins text-[16px] font-normal tracking-wide text-[#2A2A2A] tabular-nums mt-0.5">
                        {bank.accountNumber}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleCopy(bank.accountNumber, key)}
                      className="shrink-0 inline-flex items-center justify-center gap-1.5 px-4 py-1.5 min-h-[34px] rounded-[8px] bg-[#6E6E6E] hover:bg-[#555555] text-[#FFFFFF] font-poppins text-[12px] font-medium shadow-sm transition-colors cursor-pointer whitespace-nowrap"
                    >
                      {isCopied ? (
                        <>
                          <Check className="w-3.5 h-3.5 shrink-0" />
                          <span>Tersalin</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5 shrink-0" />
                          <span>Salin</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Subtle Optional Physical Gift Address Toggle */}
        <div className="mt-7">
          <button
            type="button"
            onClick={() => setShowPhysicalGift((prev) => !prev)}
            className="inline-flex items-center gap-1.5 font-poppins text-[12px] font-medium text-[#7A5B36] hover:text-[#472A1C] underline underline-offset-4 cursor-pointer"
          >
            <Gift className="w-3.5 h-3.5" />
            <span>{showPhysicalGift ? 'Tutup Alamat Kirim Kado' : 'Lihat Alamat Kirim Kado'}</span>
          </button>

          <AnimatePresence>
            {showPhysicalGift && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="overflow-hidden"
              >
                <div className="mt-4 rounded-[14px] bg-[#FFFFFF] border border-[#E5E3DE] px-5 py-4 shadow-sm text-center">
                  <p className="font-poppins text-[13px] font-semibold text-[#9B5B13]">
                    {weddingData.loveGift.physicalGift.recipient}
                  </p>
                  <p className="font-poppins text-[12px] text-[#35251D]/85 mt-1 leading-relaxed">
                    {weddingData.loveGift.physicalGift.address}
                  </p>
                  <button
                    type="button"
                    onClick={() =>
                      handleCopy(weddingData.loveGift.physicalGift.address, 'gift-address')
                    }
                    className="mt-3 inline-flex items-center justify-center gap-1.5 px-4 py-1.5 rounded-[8px] bg-[#6E6E6E] hover:bg-[#555555] text-[#FFFFFF] font-poppins text-[11.5px] font-medium cursor-pointer"
                  >
                    {copiedKey === 'gift-address' ? (
                      <>
                        <Check className="w-3.5 h-3.5 shrink-0" />
                        <span>Tersalin</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5 shrink-0" />
                        <span>Salin Alamat</span>
                      </>
                    )}
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};
