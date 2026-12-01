import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { AttendanceStatus, WishEntry } from '../data/weddingData';
import verifiedBadgeImg from '../assets/images/verified_badge_hd.png';

interface WishesProps {
  wishes: WishEntry[];
}

const REVEAL_EASE: [number, number, number, number] = [0.25, 0.1, 0.25, 1];

const statusBadgeColor: Record<AttendanceStatus, string> = {
  Hadir: 'text-[#3D9A62]',
  'Tidak hadir': 'text-[#d90a11]',
  'Masih ragu': 'text-[#d7a916]',
};

export const Wishes: React.FC<WishesProps> = ({ wishes }) => {
  const hadirCount = wishes.filter((w) => w.status === 'Hadir').length;
  const tidakHadirCount = wishes.filter((w) => w.status === 'Tidak hadir').length;
  const raguCount = wishes.filter((w) => w.status === 'Masih ragu').length;

  return (
    <div className="mt-6">
      {/* Exact Divit CUI Attendance Count Cards (#3D9A62, #d90a11, #d7a916) */}
      <div className="grid grid-cols-3 gap-2 mb-5 text-center text-[#FFFFFF]">
        <div className="rounded-[10px] bg-[#3D9A62] py-2.5 px-2 shadow-sm">
          <p className="font-urbanist text-[20px] font-bold tabular-nums leading-none">
            {hadirCount}
          </p>
          <p className="font-urbanist text-[11px] font-medium mt-1">Hadir</p>
        </div>
        <div className="rounded-[10px] bg-[#d90a11] py-2.5 px-2 shadow-sm">
          <p className="font-urbanist text-[20px] font-bold tabular-nums leading-none">
            {tidakHadirCount}
          </p>
          <p className="font-urbanist text-[11px] font-medium mt-1">Tidak Hadir</p>
        </div>
        <div className="rounded-[10px] bg-[#d7a916] py-2.5 px-2 shadow-sm">
          <p className="font-urbanist text-[20px] font-bold tabular-nums leading-none">
            {raguCount}
          </p>
          <p className="font-urbanist text-[11px] font-medium mt-1">Masih Ragu</p>
        </div>
      </div>

      {/* Scrollable Wishes Feed */}
      <div className="wishes-scroll max-h-[360px] overflow-y-auto pr-1 space-y-3">
        <AnimatePresence initial={false}>
          {wishes.map((wish) => (
            <motion.article
              key={wish.id}
              layout
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              transition={{ duration: 0.4, ease: REVEAL_EASE }}
              className="p-4 rounded-[12px] bg-[#FFFFFF] border border-[#D7BB83]/35 shadow-xs text-left"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h4 className="inline-flex items-center gap-1.5 font-urbanist text-[14px] font-semibold text-[#000000]">
                  <span>{wish.name}</span>
                  <img
                    src={verifiedBadgeImg}
                    alt="Terverifikasi"
                    referrerPolicy="no-referrer"
                    className="w-4 h-4 object-contain shrink-0 select-none"
                  />
                </h4>
                <span
                  className={`font-urbanist text-[11px] font-semibold ${statusBadgeColor[wish.status]}`}
                >
                  {wish.status}
                  {wish.status === 'Hadir' ? ` · ${wish.guestCount} tamu` : ''}
                </span>
              </div>

              <p className="font-urbanist text-[13px] text-[#000000]/85 leading-relaxed mt-1.5">
                {wish.message}
              </p>

              <p className="font-urbanist text-[11px] text-[#000000]/45 mt-1.5">
                {wish.createdAt}
              </p>
            </motion.article>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
};
