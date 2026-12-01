const WEDDING_TRACK_URL =
  '/assets/aistudio/Bruno_Mars_-_Risk_It_All__Official_Music_Video__76e66e9b.mp3';

// Reff ("Say you want the moon, watch me learn to fly...") starts at 00:48
const REFF_START_SECONDS = 48;
// Loop smoothly right after final chorus (03:14) back to reff
const REFF_LOOP_END_SECONDS = 194;

class WeddingTrackAudio {
  private audio: HTMLAudioElement | null = null;
  private isPlayingState = false;
  private volumeValue = 0.7;
  private hasInitializedReffSeek = false;
  private onPlaybackChange?: (playing: boolean) => void;

  public setPlaybackChangeListener(cb: (playing: boolean) => void): void {
    this.onPlaybackChange = cb;
  }

  public preload(): void {
    this.ensureAudio();
  }

  private ensureAudio(): HTMLAudioElement | null {
    if (typeof window === 'undefined') return null;
    if (this.audio) return this.audio;

    const el = new Audio(WEDDING_TRACK_URL);
    el.preload = 'auto';
    el.volume = this.volumeValue;

    el.addEventListener('loadedmetadata', () => {
      if (!this.hasInitializedReffSeek && el.duration > REFF_START_SECONDS) {
        el.currentTime = REFF_START_SECONDS;
        this.hasInitializedReffSeek = true;
      }
    });

    el.addEventListener('timeupdate', () => {
      if (el.currentTime >= REFF_LOOP_END_SECONDS) {
        el.currentTime = REFF_START_SECONDS;
        if (this.isPlayingState && el.paused) {
          void el.play().catch(() => {});
        }
      }
    });

    el.addEventListener('ended', () => {
      el.currentTime = REFF_START_SECONDS;
      if (this.isPlayingState) {
        void el.play().catch(() => {});
      }
    });

    el.addEventListener('play', () => {
      this.isPlayingState = true;
      this.onPlaybackChange?.(true);
    });

    el.addEventListener('pause', () => {
      this.isPlayingState = false;
      this.onPlaybackChange?.(false);
    });

    this.audio = el;
    return el;
  }

  private seekToReff(el: HTMLAudioElement): void {
    if (this.hasInitializedReffSeek) return;
    if (el.readyState >= 1) {
      el.currentTime = REFF_START_SECONDS;
      this.hasInitializedReffSeek = true;
    } else {
      const handleMeta = () => {
        el.currentTime = REFF_START_SECONDS;
        this.hasInitializedReffSeek = true;
        el.removeEventListener('loadedmetadata', handleMeta);
      };
      el.addEventListener('loadedmetadata', handleMeta);
    }
  }

  public async start(): Promise<boolean> {
    const el = this.ensureAudio();
    if (!el) return false;

    el.volume = this.volumeValue;
    this.seekToReff(el);

    try {
      await el.play();
      if (!this.hasInitializedReffSeek && el.readyState >= 1) {
        el.currentTime = REFF_START_SECONDS;
        this.hasInitializedReffSeek = true;
      }
      this.isPlayingState = true;
      return true;
    } catch {
      this.isPlayingState = false;
      return false;
    }
  }

  public pause(): void {
    this.isPlayingState = false;
    if (this.audio && !this.audio.paused) {
      this.audio.pause();
    }
  }

  public setVolume(value: number): void {
    this.volumeValue = Math.max(0, Math.min(1, value));
    if (this.audio) {
      this.audio.volume = this.volumeValue;
    }
  }

  public getVolume(): number {
    return this.volumeValue;
  }

  public isPlaying(): boolean {
    return this.isPlayingState && Boolean(this.audio && !this.audio.paused);
  }
}

export const gamelanAudio = new WeddingTrackAudio();
