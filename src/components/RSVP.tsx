import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Send, Check } from 'lucide-react';
import { AttendanceStatus, WishEntry } from '../data/weddingData';
import { Wishes } from './Wishes';

interface RSVPProps {
  defaultGuestName: string;
  wishes: WishEntry[];
  onAddWish: (wish: Omit<WishEntry, 'id' | 'createdAt'>) => void;
}

const REVEAL_EASE: [number, number, number, number] = [0.25, 0.1, 0.25, 1];
const STATUS_OPTIONS: AttendanceStatus[] = ['Hadir', 'Tidak hadir', 'Masih ragu'];

export const RSVP: React.FC<RSVPProps> = ({
  defaultGuestName,
  wishes,
  onAddWish,
}) => {
  const initialName =
    defaultGuestName && defaultGuestName !== 'Tamu Undangan'
      ? defaultGuestName
      : '';

  const [name, setName] = useState(initialName);
  const [status, setStatus] = useState<AttendanceStatus>('Hadir');
  const [guestCount, setGuestCount] = useState<number>(1);
  const [message, setMessage] = useState('');
  const [submittedNotice, setSubmittedNotice] = useState(false);

  useEffect(() => {
    if (defaultGuestName && defaultGuestName !== 'Tamu Undangan') {
      setName(defaultGuestName);
    }
  }, [defaultGuestName]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedMessage = message.trim();
    if (!trimmedName || !trimmedMessage) return;

    onAddWish({
      name: trimmedName,
      status,
      guestCount: status === 'Tidak hadir' ? 0 : guestCount,
      message: trimmedMessage,
    });

    setMessage('');
    setSubmittedNotice(true);
    window.setTimeout(() => setSubmittedNotice(false), 3000);
  };

  return (
    <section
      id="rsvp"
      className="relative w-full py-12 px-5 sm:px-7 bg-[#FFFCF3] text-[#000000] overflow-hidden"
    >
      <div className="max-w-md mx-auto">
        <motion.div
          className="text-center mb-6"
          initial={{ opacity: 0, y: 50, scale: 0.93 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 1.0, ease: REVEAL_EASE }}
        >
          <h2 className="font-parisienne text-[48px] text-[#000000] leading-tight">
            Wishes
          </h2>
          <p className="font-poppins text-[12px] text-[#000000]/85 mt-1">
            Ucapan Selamat &amp; Do&apos;a
          </p>
        </motion.div>

        <motion.form
          onSubmit={handleSubmit}
          className="space-y-3.5 font-urbanist"
          initial={{ opacity: 0, y: 40, scale: 0.95 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.9, ease: REVEAL_EASE }}
        >
          <div>
            <label htmlFor="rsvp-name" className="sr-only">
              Nama
            </label>
            <input
              id="rsvp-name"
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Nama"
              className="w-full px-4 py-2.5 rounded-[10px] bg-[#FFFFFF] border border-[#D7BB83]/60 text-[13px] font-medium text-[#000000] placeholder:text-[#000000]/45 focus:outline-none focus:border-[#472A1C]"
            />
          </div>

          <div className="grid grid-cols-3 gap-2">
            {STATUS_OPTIONS.map((option) => {
              const isActive = status === option;
              return (
                <button
                  key={option}
                  type="button"
                  onClick={() => setStatus(option)}
                  className={`px-2 py-2.5 min-h-[40px] rounded-[10px] text-[12px] font-urbanist font-medium transition-colors cursor-pointer whitespace-nowrap border ${
                    isActive
                      ? 'bg-[#472A1C] text-[#FFFFFF] border-[#472A1C]'
                      : 'bg-[#FFFFFF] text-[#000000] border-[#D7BB83]/50 hover:border-[#472A1C]'
                  }`}
                >
                  {option}
                </button>
              );
            })}
          </div>

          {status !== 'Tidak hadir' && (
            <div>
              <label htmlFor="rsvp-guests" className="sr-only">
                Jumlah Tamu
              </label>
              <select
                id="rsvp-guests"
                value={guestCount}
                onChange={(e) => setGuestCount(Number(e.target.value))}
                className="w-full px-4 py-2.5 rounded-[10px] bg-[#FFFFFF] border border-[#D7BB83]/60 text-[13px] font-medium text-[#000000] focus:outline-none focus:border-[#472A1C]"
              >
                {[1, 2, 3, 4, 5].map((count) => (
                  <option key={count} value={count}>
                    {count} Orang
                  </option>
                ))}
              </select>
            </div>
          )}

          <div>
            <label htmlFor="rsvp-message" className="sr-only">
              Ucapan dan doa
            </label>
            <textarea
              id="rsvp-message"
              rows={3}
              required
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Berikan Ucapan & Do'a..."
              className="w-full px-4 py-2.5 rounded-[10px] bg-[#FFFFFF] border border-[#D7BB83]/60 text-[13px] font-medium text-[#000000] placeholder:text-[#000000]/45 focus:outline-none focus:border-[#472A1C] resize-none"
            />
          </div>

          <button
            type="submit"
            className="btn-divit-gold w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 min-h-[42px] rounded-[20px] border border-[#FFFFFF] font-urbanist text-[13px] font-semibold text-[#000000] shadow-sm cursor-pointer whitespace-nowrap"
          >
            {submittedNotice ? (
              <>
                <Check className="w-4 h-4 shrink-0" />
                <span>Ucapan Terkirim</span>
              </>
            ) : (
              <>
                <Send className="w-3.5 h-3.5 shrink-0" />
                <span>Kirim Ucapan</span>
              </>
            )}
          </button>
        </motion.form>

        <Wishes wishes={wishes} />
      </div>
    </section>
  );
};
