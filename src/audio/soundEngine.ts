import type { AmbientProfile, GameSettings, Language } from '../types/game';

/**
 * Lightweight Web Audio synthesizer for:
 * - Public-domain Christmas carols (Mennyből az angyal / Jingle Bells) in chiptune or jazzy mode
 * - Subtle procedural location ambience
 * - Crisp UI & adventure SFX
 * - Optional Web Speech API robotic "voice acting"
 */
export class SoundEngine {
  private ctx: AudioContext | null = null;
  private musicTimer: number | null = null;
  private ambienceNode: { stop: () => void } | null = null;
  private step = 0;
  private currentAmbient: AmbientProfile | null = null;
  private settings: Pick<
    GameSettings,
    'musicStyle' | 'ambienceEnabled' | 'sfxEnabled' | 'ttsEnabled' | 'language'
  > = {
    musicStyle: 'chiptune',
    ambienceEnabled: true,
    sfxEnabled: true,
    ttsEnabled: false,
    language: 'hu',
  };

  // Public-domain melody notes (Hz): Mennyből az angyal opening phrase
  private readonly carolMelody = [
    261.63, 329.63, 392.0, 392.0, 440.0, 392.0, 329.63, 261.63,
    293.66, 349.23, 392.0, 329.63, 293.66, 261.63, 261.63, 0,
  ];

  // Soft jazzy bassline accompaniment
  private readonly jazzBass = [
    130.81, 164.81, 196.0, 146.83, 174.61, 196.0, 164.81, 130.81,
    146.83, 174.61, 196.0, 164.81, 146.83, 196.0, 130.81, 130.81,
  ];

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
    return this.ctx;
  }

  unlock(): void {
    this.ensureContext();
    this.syncMusicLoop();
    if (this.currentAmbient) {
      this.setAmbience(this.currentAmbient);
    }
  }

  updateSettings(
    settings: Pick<
      GameSettings,
      'musicStyle' | 'ambienceEnabled' | 'sfxEnabled' | 'ttsEnabled' | 'language'
    >,
  ): void {
    this.settings = { ...settings };
    this.syncMusicLoop();
    if (!this.settings.ambienceEnabled) {
      this.stopAmbience();
    } else if (this.currentAmbient) {
      this.setAmbience(this.currentAmbient);
    }
    if (!this.settings.ttsEnabled) {
      this.stopSpeech();
    }
  }

  private syncMusicLoop(): void {
    if (this.musicTimer !== null) {
      window.clearInterval(this.musicTimer);
      this.musicTimer = null;
    }
    if (typeof window === 'undefined' || this.settings.musicStyle === 'off' || !this.ctx) {
      return;
    }

    const tempoMs = this.settings.musicStyle === 'jazzy' ? 420 : 320;
    this.musicTimer = window.setInterval(() => {
      this.playCarolStep();
    }, tempoMs);
  }

  private playCarolStep(): void {
    const ctx = this.ctx;
    if (!ctx || ctx.state !== 'running' || this.settings.musicStyle === 'off') return;

    const idx = this.step % this.carolMelody.length;
    const freq = this.carolMelody[idx];
    const bass = this.jazzBass[idx];
    this.step += 1;

    const now = ctx.currentTime;
    if (freq > 0) {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = this.settings.musicStyle === 'chiptune' ? 'square' : 'triangle';
      osc.frequency.setValueAtTime(freq, now);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(
        this.settings.musicStyle === 'chiptune' ? 0.03 : 0.045,
        now + 0.02,
      );
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.28);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.3);
    }

    if (this.settings.musicStyle === 'jazzy' && bass > 0) {
      const bOsc = ctx.createOscillator();
      const bGain = ctx.createGain();
      bOsc.type = 'sine';
      bOsc.frequency.setValueAtTime(bass, now);
      bGain.gain.setValueAtTime(0.0001, now);
      bGain.gain.exponentialRampToValueAtTime(0.035, now + 0.03);
      bGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.36);
      bOsc.connect(bGain);
      bGain.connect(ctx.destination);
      bOsc.start(now);
      bOsc.stop(now + 0.38);
    }
  }

  setAmbience(profile: AmbientProfile): void {
    this.currentAmbient = profile;
    this.stopAmbience();
    if (!this.settings.ambienceEnabled || !this.ctx || this.ctx.state !== 'running') return;

    const ctx = this.ctx;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    const baseFreqs: Record<AmbientProfile, number> = {
      panel_hum: 64,
      snow_street: 110,
      market_bustle: 145,
      pub_chatter: 98,
      church_bells: 220,
      mall_muzak: 174,
      tram_clatter: 82,
      village_hearth: 74,
    };

    osc.type = 'sine';
    osc.frequency.value = baseFreqs[profile];
    gain.gain.value = 0.012;
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();

    this.ambienceNode = {
      stop: () => {
        try {
          osc.stop();
          osc.disconnect();
          gain.disconnect();
        } catch {
          // ignore
        }
      },
    };
  }

  private stopAmbience(): void {
    if (this.ambienceNode) {
      this.ambienceNode.stop();
      this.ambienceNode = null;
    }
  }

  playSfx(kind: 'click' | 'pickup' | 'clue' | 'disaster' | 'jingle'): void {
    if (!this.settings.sfxEnabled) return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const tones: Record<typeof kind, number[]> = {
      click: [520],
      pickup: [440, 660],
      clue: [523.25, 659.25, 783.99],
      disaster: [240, 175],
      jingle: [523.25, 659.25, 783.99, 1046.5],
    };

    tones[kind].forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = kind === 'disaster' ? 'sawtooth' : 'triangle';
      const start = now + i * 0.08;
      osc.frequency.setValueAtTime(freq, start);
      gain.gain.setValueAtTime(0.001, start);
      gain.gain.exponentialRampToValueAtTime(0.06, start + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.001, start + 0.14);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(start);
      osc.stop(start + 0.15);
    });
  }

  speak(text: string, language?: Language): void {
    if (!this.settings.ttsEnabled) return;
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    try {
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(text);
      const lang = language ?? this.settings.language;
      utter.lang = lang === 'hu' ? 'hu-HU' : 'en-US';
      utter.pitch = 1.18; // Slightly robotic comedy cadence
      utter.rate = 1.08;
      window.speechSynthesis.speak(utter);
    } catch {
      // TTS optional; ignore unavailable engines
    }
  }

  stopSpeech(): void {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
  }
}
