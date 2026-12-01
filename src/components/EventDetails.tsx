import React from 'react';
import { motion } from 'motion/react';
import { APIProvider } from '@vis.gl/react-google-maps';
import { MapPin } from 'lucide-react';
import { weddingData } from '../data/weddingData';
import { EventMap } from './EventMap';
import { JavaneseForestBackdropSVG } from './JavaneseOrnaments';

const REVEAL_EASE: [number, number, number, number] = [0.25, 0.1, 0.25, 1];
const MAPS_API_KEY = import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined;

export const EventDetails: React.FC = () => {
  const eventCards = (
    <div className="max-w-md mx-auto space-y-6">
      {weddingData.events.map((event, idx) => (
        <motion.article
          key={event.id}
          className="relative overflow-hidden rounded-[6px] bg-[#FFFCF3] px-5 sm:px-6 py-8 text-center text-[#1F1A17] shadow-xl border border-[#C9A86A]/75"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.8, delay: idx * 0.1, ease: REVEAL_EASE }}
        >
          {/* Subtle vintage etched Javanese floral/woodland backdrop texture matching reference */}
          <div
            className="pointer-events-none absolute inset-0 opacity-[0.14]"
            aria-hidden="true"
          >
            <JavaneseForestBackdropSVG className="w-full h-full" />
          </div>

          <div className="relative z-10">
            <h3 className="font-parisienne text-[32px] text-[#472A1C] leading-tight">
              {event.title}
            </h3>

            <div className="w-10 h-px bg-[#C9A86A]/80 mx-auto my-3" aria-hidden="true" />

            <p className="font-cormorant text-[25px] font-medium tracking-[0.06em] uppercase text-[#1F1A17] leading-snug">
              {event.day}
            </p>
            <p className="font-cormorant text-[24px] font-medium tracking-[0.05em] uppercase text-[#1F1A17] leading-snug mt-0.5">
              {event.date}
            </p>
            <p className="font-poppins text-[13.5px] font-normal text-[#2D241E] mt-1.5">
              {event.time}
            </p>

            {/* Clean Antique Gold Pin Silhouette matching screenshot */}
            <div className="flex justify-center my-4" aria-hidden="true">
              <svg width="24" height="30" viewBox="0 0 24 30" fill="none">
                <path
                  d="M12 1C6.201 1 1.5 5.701 1.5 11.5C1.5 19.375 12 29 12 29C12 29 22.5 19.375 22.5 11.5C22.5 5.701 17.799 1 12 1ZM12 15.25C9.929 15.25 8.25 13.571 8.25 11.5C8.25 9.429 9.929 7.75 12 7.75C14.071 7.75 15.75 9.429 15.75 11.5C15.75 13.571 14.071 15.25 12 15.25Z"
                  fill="#C7AD74"
                />
              </svg>
            </div>

            <p className="font-cormorant text-[19px] font-semibold tracking-[0.08em] uppercase text-[#1F1A17]">
              {event.venue}
            </p>
            <p className="font-poppins text-[12px] text-[#2D241E]/85 mt-1.5 leading-relaxed max-w-[265px] mx-auto">
              {event.address}
            </p>

            {/* Interactive Embedded Google Map */}
            <div className="mt-5">
              <EventMap
                mapInstanceId={event.id}
                venue={event.venue}
                address={event.address}
                fallbackMapsUrl={event.mapsUrl}
              />
            </div>

            {/* Gold Pill 'Google Map' Button matching screenshot */}
            <div className="mt-5">
              <a
                href={event.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 px-6 py-2.5 min-h-[40px] rounded-full bg-gradient-to-b from-[#CDB077] to-[#B08E52] text-[#FFFFFF] font-poppins text-[13px] font-medium shadow-sm hover:brightness-105 transition whitespace-nowrap"
              >
                <MapPin className="w-3.5 h-3.5 fill-current shrink-0" />
                <span>Google Map</span>
              </a>
            </div>
          </div>
        </motion.article>
      ))}
    </div>
  );

  return (
    <section
      id="acara"
      className="relative w-full py-10 px-5 sm:px-7 bg-[#472A1C] overflow-hidden"
    >
      {MAPS_API_KEY ? (
        <APIProvider
          apiKey={MAPS_API_KEY}
          language="id"
          region="ID"
          libraries={['marker', 'places']}
        >
          {eventCards}
        </APIProvider>
      ) : (
        eventCards
      )}
    </section>
  );
};
