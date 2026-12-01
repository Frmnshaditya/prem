import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CalendarPlus } from 'lucide-react';
import { weddingData } from '../data/weddingData';
import { SafeImage } from './SafeImage';
import wayangGununganImg from '../assets/images/wayang_gunungan_hd.png';

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isPast: boolean;
}

const REVEAL_EASE: [number, number, number, number] = [0.25, 0.1, 0.25, 1];

function calculateTimeLeft(targetIso: string): TimeLeft {
  const targetMs = new Date(targetIso).getTime();
  const diff = targetMs - Date.now();
  if (Number.isNaN(targetMs) || diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isPast: true };
  }
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
    isPast: false,
  };
}

export const Countdown: React.FC = () => {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(() =>
    calculateTimeLeft(weddingData.weddingIsoDateTime)
  );
  const [slideIndex, setSlideIndex] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setTimeLeft(calculateTimeLeft(weddingData.weddingIsoDateTime));
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  // Matching Divit slideshow fade transition (1500ms)
  useEffect(() => {
    const slides = weddingData.saveDateSlides;
    if (slides.length <= 1) return;
    const slider = window.setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % slides.length);
    }, 3500);
    return () => window.clearInterval(slider);
  }, []);

  const units = [
    { label: 'Hari', value: timeLeft.days },
    { label: 'Jam', value: timeLeft.hours },
    { label: 'Menit', value: timeLeft.minutes },
    { label: 'Detik', value: timeLeft.seconds },
  ];

  // Google Calendar Save-the-Date Link
  const googleCalendarUrl = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(
    `The Wedding of ${weddingData.coupleTitle}`
  )}&dates=20270327T010000Z/20270327T073000Z&location=${encodeURIComponent(
    weddingData.locationSummary
  )}`;

  return (
    <section
      id="hitung-mundur"
      className="relative w-full py-12 px-5 sm:px-7 bg-[#5C4324] overflow-hidden"
    >
      {/* Background Fading Slideshow + JAWA-PATTERN multiply overlay */}
      <div className="pointer-events-none absolute inset-0">
        <AnimatePresence mode="sync">
          <motion.div
            key={slideIndex}
            className="absolute inset-0"
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.45 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.5, ease: 'easeInOut' }}
          >
            <SafeImage
              src={weddingData.saveDateSlides[slideIndex]}
              alt="Latar Belakang Save The Date"
              className="w-full h-full object-cover"
            />
          </motion.div>
        </AnimatePresence>
        <div className="absolute inset-0 bg-jawa-pattern opacity-45 mix-blend-multiply" />
      </div>

      {/* Main #472A1C Countdown Card */}
      <motion.div
        className="relative z-10 max-w-md mx-auto rounded-[20px] bg-[#472A1C]/95 px-6 py-10 text-center text-[#FFFFFF] shadow-2xl border border-[#D7BB83]/30"
        initial={{ opacity: 0, y: 60, scale: 0.93 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 1.0, ease: REVEAL_EASE }}
      >
        <div className="flex justify-center mb-3">
          <img
            src={wayangGununganImg}
            alt="Ornamen Wayang Gunungan"
            referrerPolicy="no-referrer"
            className="w-16 h-24 object-contain drop-shadow-md select-none"
          />
        </div>

        <h2 className="font-parisienne text-[42px] text-[#FFFFFF] leading-tight">
          Save The Date
        </h2>

        {timeLeft.isPast ? (
          <div className="my-6 px-4 py-5 rounded-[10px] bg-[#D7BB83] text-[#472A1C]">
            <p className="font-cormorant text-[22px] font-semibold italic">
              Alhamdulillah, acara telah terlaksana.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-4 gap-2 my-6 px-1">
            {units.map((unit) => (
              <div
                key={unit.label}
                className="rounded-[10px] bg-[#D7BB83] py-2.5 px-1.5 flex flex-col items-center justify-center"
              >
                <span className="font-cormorant text-[28px] font-bold text-[#472A1C] tabular-nums leading-none">
                  {String(unit.value).padStart(2, '0')}
                </span>
                <span className="font-poppins text-[10px] font-medium text-[#472A1C] mt-1">
                  {unit.label}
                </span>
              </div>
            ))}
          </div>
        )}

        <div className="my-5">
          <a
            href={googleCalendarUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 min-h-[40px] rounded-[20px] bg-[#D7BB83] hover:bg-[#e1c896] text-[#472A1C] border border-[#FFFFFF] font-poppins text-[12px] font-medium transition-colors whitespace-nowrap"
          >
            <CalendarPlus className="w-3.5 h-3.5 shrink-0" />
            <span>Simpan Tanggal</span>
          </a>
        </div>

        <p className="font-poppins text-[12px] text-[#FFFFFF]/90 leading-relaxed mt-4">
          {weddingData.saveTheDateIntro}
        </p>
      </motion.div>
    </section>
  );
};
