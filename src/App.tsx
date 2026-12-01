import React, { useState, useEffect, useMemo, useRef } from 'react';
import { AnimatePresence } from 'motion/react';
import { weddingData, WishEntry } from './data/weddingData';
import { gamelanAudio } from './utils/gamelanAudio';
import { SafeImage } from './components/SafeImage';
import { OpeningCover } from './components/OpeningCover';
import { MainHero } from './components/MainHero';
import { QuranicVerse } from './components/QuranicVerse';
import { CoupleProfile } from './components/CoupleProfile';
import { Countdown } from './components/Countdown';
import { EventDetails } from './components/EventDetails';
import { DressCode } from './components/DressCode';
import { LiveStreaming } from './components/LiveStreaming';
import { Gallery } from './components/Gallery';
import { LoveStory } from './components/LoveStory';
import { LoveGift } from './components/LoveGift';
import { RSVP } from './components/RSVP';
import { Closing } from './components/Closing';
import { MusicPlayer } from './components/MusicPlayer';

const WISHES_STORAGE_KEY = 'sekar_bagas_divit_wishes_v1';

function parseGuestNameFromUrl(): string {
  if (typeof window === 'undefined') return 'Tamu Undangan';
  const params = new URLSearchParams(window.location.search);
  const raw = params.get('to') || params.get('dear') || params.get('kepada');
  if (!raw || !raw.trim()) return 'Tamu Undangan';
  return raw.trim();
}

export default function App() {
  const guestName = useMemo(() => parseGuestNameFromUrl(), []);

  const [coverPhase, setCoverPhase] = useState<'cover' | 'opening' | 'opened'>('cover');
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);
  const [volume, setVolume] = useState(0.7);
  const [gmpQuotaExceeded, setGmpQuotaExceeded] = useState(false);

  const coverPhaseRef = useRef(coverPhase);
  const isMusicPlayingRef = useRef(isMusicPlaying);
  const manualPausedRef = useRef(false);
  const pausedByTabLeaveRef = useRef(false);

  useEffect(() => {
    coverPhaseRef.current = coverPhase;
  }, [coverPhase]);

  useEffect(() => {
    isMusicPlayingRef.current = isMusicPlaying;
  }, [isMusicPlaying]);

  useEffect(() => {
    const handleQuotaExceeded = () => setGmpQuotaExceeded(true);
    window.addEventListener('gmp-quota-exceeded', handleQuotaExceeded);
    return () => window.removeEventListener('gmp-quota-exceeded', handleQuotaExceeded);
  }, []);

  useEffect(() => {
    gamelanAudio.preload();
    gamelanAudio.setPlaybackChangeListener((playing) => {
      setIsMusicPlaying(playing);
    });

    let cleanupGestureRetry: (() => void) | null = null;

    const clearGestureRetry = () => {
      if (cleanupGestureRetry) {
        cleanupGestureRetry();
        cleanupGestureRetry = null;
      }
    };

    const attachGestureRetry = () => {
      clearGestureRetry();
      const onResumeGesture = () => {
        clearGestureRetry();
        if (
          coverPhaseRef.current !== 'cover' &&
          !manualPausedRef.current &&
          !document.hidden
        ) {
          void gamelanAudio.start().then((ok) => {
            setIsMusicPlaying(ok);
          });
        }
      };
      window.addEventListener('pointerdown', onResumeGesture, {
        once: true,
        passive: true,
      });
      window.addEventListener('touchstart', onResumeGesture, {
        once: true,
        passive: true,
      });
      cleanupGestureRetry = () => {
        window.removeEventListener('pointerdown', onResumeGesture);
        window.removeEventListener('touchstart', onResumeGesture);
      };
    };

    const handleLeaveTab = () => {
      clearGestureRetry();
      if (isMusicPlayingRef.current || gamelanAudio.isPlaying()) {
        pausedByTabLeaveRef.current = true;
        gamelanAudio.pause();
        setIsMusicPlaying(false);
      }
    };

    const handleReturnTab = () => {
      if (
        coverPhaseRef.current !== 'cover' &&
        pausedByTabLeaveRef.current &&
        !manualPausedRef.current
      ) {
        pausedByTabLeaveRef.current = false;
        void gamelanAudio.start().then((ok) => {
          setIsMusicPlaying(ok);
          if (!ok) {
            attachGestureRetry();
          }
        });
      }
    };

    const handleVisibilityChange = () => {
      if (document.hidden) {
        handleLeaveTab();
      } else {
        handleReturnTab();
      }
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);
    window.addEventListener('pagehide', handleLeaveTab);
    window.addEventListener('pageshow', handleReturnTab);

    return () => {
      clearGestureRetry();
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      window.removeEventListener('pagehide', handleLeaveTab);
      window.removeEventListener('pageshow', handleReturnTab);
    };
  }, []);

  const [wishes, setWishes] = useState<WishEntry[]>(() => {
    try {
      const saved = window.localStorage.getItem(WISHES_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as WishEntry[];
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed;
        }
      }
    } catch {
      // Fallback to initial wishes
    }
    return weddingData.initialWishes;
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(WISHES_STORAGE_KEY, JSON.stringify(wishes));
    } catch {
      // Ignore storage quota errors
    }
  }, [wishes]);

  const handleStartOpening = () => {
    setCoverPhase('opening');
    manualPausedRef.current = false;
    pausedByTabLeaveRef.current = false;
    try {
      gamelanAudio.setVolume(volume);
      setIsMusicPlaying(true);
      void gamelanAudio.start().then((ok) => {
        if (!ok) setIsMusicPlaying(false);
      });
    } catch {
      setIsMusicPlaying(false);
    }
  };

  const handleFinishOpening = () => {
    setCoverPhase('opened');
  };

  const handleToggleMusic = () => {
    try {
      if (isMusicPlaying || gamelanAudio.isPlaying()) {
        manualPausedRef.current = true;
        pausedByTabLeaveRef.current = false;
        gamelanAudio.pause();
        setIsMusicPlaying(false);
      } else {
        manualPausedRef.current = false;
        pausedByTabLeaveRef.current = false;
        void gamelanAudio.start().then((ok) => {
          setIsMusicPlaying(ok);
        });
      }
    } catch {
      setIsMusicPlaying(false);
    }
  };

  const handleVolumeChange = (nextVolume: number) => {
    setVolume(nextVolume);
    gamelanAudio.setVolume(nextVolume);
  };

  const handleAddWish = (entry: Omit<WishEntry, 'id' | 'createdAt'>) => {
    const newWish: WishEntry = {
      ...entry,
      id: `wish-${Date.now()}`,
      createdAt: 'Baru saja',
    };
    setWishes((prev) => [newWish, ...prev]);
  };

  const isHeroRevealed = coverPhase !== 'cover';
  const showCover = coverPhase !== 'opened';

  return (
    <div className="min-h-[100dvh] w-full bg-[#472A1C] relative flex flex-col">
      {gmpQuotaExceeded && (
        <div className="bg-amber-50 border-b border-amber-200 text-amber-900 px-4 py-2.5 text-xs md:text-sm text-center sticky top-0 z-50 shadow-sm">
          <span>
            Google Maps Platform quota reached. If you are the app owner, visit{' '}
            <a
              href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
              target="_blank"
              rel="noopener noreferrer"
              className="underline font-semibold text-amber-950 hover:text-amber-800"
            >
              maps developer site
            </a>{' '}
            for instructions to update your account.
          </span>
        </div>
      )}
      <div className="min-h-[100dvh] w-full relative flex flex-1">
      {/* Desktop Sticky Left Showcase Panel (60% width on md+, hidden on mobile — exact Divit 54bd4388 / 132d417b) */}
      <aside className="hidden md:flex md:w-[60%] fixed inset-y-0 left-0 z-10 overflow-hidden bg-[#000000] flex-col justify-end">
        <div className="absolute inset-0">
          <SafeImage
            src={weddingData.desktopShowcasePhoto}
            alt="Sekar & Bagas Adat Jawa"
            className="w-full h-full object-cover object-[center_22%]"
          />
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: 'linear-gradient(180deg, rgba(2,1,1,0) 0%, #000000 100%)',
            }}
          />
        </div>

        <div className="relative z-10 p-10 lg:p-14 text-left">
          <p className="font-parisienne text-[28px] font-medium text-[#FFFFFF] leading-snug">
            The Wedding of
          </p>
          <h1 className="font-cormorant text-[36px] font-semibold uppercase tracking-wide text-[#FFFFFF] mt-1 leading-tight">
            {weddingData.coupleTitle}
          </h1>
          <p className="font-poppins text-[14px] font-semibold text-[#FFFFFF]/95 mt-1.5">
            {weddingData.weddingDateDisplay}
          </p>
        </div>
      </aside>

      {/* Right Scrollable Invitation Column (40% on desktop, 100% on mobile — exact Divit 3a4b8f62) */}
      <div className="w-full md:w-[40%] md:ml-[60%] min-h-[100dvh] relative z-20 bg-[#472A1C] shadow-[-12px_0_40px_rgba(0,0,0,0.45)]">
        {/* Main Invitation Sections in Exact Divit Sequence */}
        <main>
          <MainHero isRevealed={isHeroRevealed} />
          <QuranicVerse />
          <CoupleProfile />
          <Countdown />
          <EventDetails />
          <DressCode />
          <LiveStreaming />
          <Gallery />
          <LoveStory />
          <LoveGift />
          <RSVP
            defaultGuestName={guestName}
            wishes={wishes}
            onAddWish={handleAddWish}
          />
        </main>

        <Closing />
      </div>

      {/* Opening Cover Overlay (Top-level stacking above everything until Buka Undangan is clicked) */}
      <AnimatePresence>
        {showCover && (
          <OpeningCover
            key="opening-cover"
            guestName={guestName}
            onStartOpening={handleStartOpening}
            onFinishOpening={handleFinishOpening}
          />
        )}
      </AnimatePresence>

      <MusicPlayer
        visible={coverPhase !== 'cover'}
        isPlaying={isMusicPlaying}
        volume={volume}
        onTogglePlay={handleToggleMusic}
        onVolumeChange={handleVolumeChange}
      />
      </div>
    </div>
  );
}
