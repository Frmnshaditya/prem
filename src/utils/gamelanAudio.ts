const WEDDING_TRACK_URL = '/assets/aistudio/bruno_mars_risk_it_all_reff.mp3';

class WeddingTrackAudio {
  private audio: HTMLAudioElement | null = null;
  private isPlayingState = false;
  private volumeValue = 0.7;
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
    el.loop = true;
    el.volume = this.volumeValue;
    el.setAttribute('playsinline', 'true');
    el.setAttribute('webkit-playsinline', 'true');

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

  public start(): Promise<boolean> {
    const el = this.ensureAudio();
    if (!el) return Promise.resolve(false);

    el.volume = this.volumeValue;
    el.loop = true;

    try {
      // Invoke play() synchronously inside the user interaction stack for Safari/iOS compatibility
      const playPromise = el.play();
      if (playPromise && typeof playPromise.then === 'function') {
        return playPromise
          .then(() => {
            this.isPlayingState = true;
            return true;
          })
          .catch(() => {
            this.isPlayingState = false;
            return false;
          });
      }
      this.isPlayingState = true;
      return Promise.resolve(true);
    } catch {
      this.isPlayingState = false;
      return Promise.resolve(false);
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
