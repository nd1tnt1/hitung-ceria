/**
 * Neural Audio Sprite Player + Fun Kid Voice Character FX (Web Audio API)
 * Loads compact per-voice MP3 sprites (audio/<voiceId>.mp3) defined in audio/manifest.json
 * and supports live character effects (Natural, Bubu Kid, Gentle Teacher, Friendly Giant, Fun Robot).
 */

export const VOICE_CHARACTERS = {
  normal: {
    id: 'normal',
    icon: '✨',
    labels: {
      id: 'Natural',
      en: 'Natural',
      ar: 'طبيعي',
      jv: 'Asli',
    },
    audioRateMul: 1.0,
    ttsPitch: 1.02,
    ttsRateMul: 1.0,
    robot: false,
  },
  bubu: {
    id: 'bubu',
    icon: '🦉',
    labels: {
      id: 'Bubu Lucu',
      en: 'Cute Bubu',
      ar: 'بوبو اللطيف',
      jv: 'Bubu Lucu',
    },
    audioRateMul: 1.15,
    ttsPitch: 1.38,
    ttsRateMul: 1.06,
    robot: false,
  },
  teacher: {
    id: 'teacher',
    icon: '👩‍🏫',
    labels: {
      id: 'Ibu Guru',
      en: 'Calm Teacher',
      ar: 'المعلّمة',
      jv: 'Bu Guru',
    },
    audioRateMul: 0.92,
    ttsPitch: 1.04,
    ttsRateMul: 0.88,
    robot: false,
  },
  giant: {
    id: 'giant',
    icon: '🐻',
    labels: {
      id: 'Beruang Ramah',
      en: 'Friendly Bear',
      ar: 'الدبّ اللطيف',
      jv: 'Pak Guru',
    },
    audioRateMul: 0.84,
    ttsPitch: 0.72,
    ttsRateMul: 0.90,
    robot: false,
  },
  robot: {
    id: 'robot',
    icon: '🤖',
    labels: {
      id: 'Robot Lucu',
      en: 'Fun Robot',
      ar: 'روبوت مرح',
      jv: 'Robot Lucu',
    },
    audioRateMul: 1.02,
    ttsPitch: 0.82,
    ttsRateMul: 0.96,
    robot: true,
  },
};

export class NeuralAudioPlayer {
  constructor() {
    this.manifest = null;
    this._manifestPromise = null;
    this._bufferCache = new Map();
    this._loadingCache = new Map();
    this._ctx = null;
    this._activeNodes = [];
    this._activeTimer = null;
    this._activeResolve = null;
  }

  _ensureCtx() {
    if (typeof window === 'undefined') return null;
    const Ctor = window.AudioContext || window.webkitAudioContext;
    if (!Ctor) return null;
    if (!this._ctx) this._ctx = new Ctor();
    if (this._ctx.state === 'suspended') {
      this._ctx.resume().catch(() => {});
    }
    return this._ctx;
  }

  async loadManifest() {
    if (this.manifest) return this.manifest;
    if (!this._manifestPromise) {
      this._manifestPromise = fetch('audio/manifest.json')
        .then((res) => (res.ok ? res.json() : null))
        .then((data) => {
          this.manifest = data;
          return data;
        })
        .catch(() => null);
    }
    return this._manifestPromise;
  }

  getVoicesForLanguage(langCode) {
    if (!this.manifest?.voices) return [];
    return Object.values(this.manifest.voices).filter((v) => v.lang === langCode);
  }

  getDefaultVoiceId(langCode) {
    const list = this.getVoicesForLanguage(langCode);
    return list[0]?.id || null;
  }

  async _loadVoiceBuffer(voiceId) {
    if (this._bufferCache.has(voiceId)) return this._bufferCache.get(voiceId);
    if (this._loadingCache.has(voiceId)) return this._loadingCache.get(voiceId);

    const voiceMeta = this.manifest?.voices?.[voiceId];
    if (!voiceMeta) return null;

    const promise = (async () => {
      try {
        const ctx = this._ensureCtx();
        if (!ctx) return null;
        const res = await fetch(voiceMeta.file);
        if (!res.ok) return null;
        const arrBuf = await res.arrayBuffer();
        const audioBuf = await ctx.decodeAudioData(arrBuf);
        this._bufferCache.set(voiceId, audioBuf);
        return audioBuf;
      } catch {
        return null;
      } finally {
        this._loadingCache.delete(voiceId);
      }
    })();

    this._loadingCache.set(voiceId, promise);
    return promise;
  }

  preloadVoice(voiceId) {
    if (voiceId && this.manifest?.voices?.[voiceId]) {
      this._loadVoiceBuffer(voiceId);
    }
  }

  stop() {
    if (this._activeTimer) {
      clearTimeout(this._activeTimer);
      this._activeTimer = null;
    }
    for (const node of this._activeNodes) {
      try {
        node.stop?.();
      } catch {
        // ignore
      }
      try {
        node.disconnect?.();
      } catch {
        // ignore
      }
    }
    this._activeNodes = [];
    if (this._activeResolve) {
      const r = this._activeResolve;
      this._activeResolve = null;
      r(false);
    }
  }

  _playBufferSlice(audioBuf, offsetSec, durationSec, { rate = 1.0, character = 'normal' } = {}) {
    return new Promise((resolve) => {
      const ctx = this._ensureCtx();
      if (!ctx || !audioBuf) {
        resolve(false);
        return;
      }

      this.stop();

      const charCfg = VOICE_CHARACTERS[character] || VOICE_CHARACTERS.normal;
      // Map user speed slider (0.65..1.15, default ~0.88-1.0) gently around 1.0 for neural audio
      const normalizedUserRate = Math.max(0.75, Math.min(1.25, rate / 0.88));
      const finalRate = Math.max(0.65, Math.min(1.45, normalizedUserRate * charCfg.audioRateMul));

      const source = ctx.createBufferSource();
      source.buffer = audioBuf;
      source.playbackRate.value = finalRate;

      const nodes = [source];

      if (charCfg.robot) {
        // Playful intelligible robot effect: 55% dry + 45% ring-modulated at 42 Hz
        const dryGain = ctx.createGain();
        dryGain.gain.value = 0.6;

        const modGain = ctx.createGain();
        modGain.gain.value = 0.0;

        const wetOut = ctx.createGain();
        wetOut.gain.value = 0.55;

        const lfo = ctx.createOscillator();
        lfo.type = 'sine';
        lfo.frequency.value = 42;

        const lfoDepth = ctx.createGain();
        lfoDepth.gain.value = 0.85;

        lfo.connect(lfoDepth);
        lfoDepth.connect(modGain.gain);

        source.connect(dryGain);
        dryGain.connect(ctx.destination);

        source.connect(modGain);
        modGain.connect(wetOut);
        wetOut.connect(ctx.destination);

        lfo.start();
        nodes.push(lfo, dryGain, modGain, wetOut, lfoDepth);
      } else {
        const gain = ctx.createGain();
        gain.gain.value = 1.0;
        source.connect(gain);
        gain.connect(ctx.destination);
        nodes.push(gain);
      }

      this._activeNodes = nodes;
      this._activeResolve = resolve;

      const safeOffset = Math.max(0, Math.min(offsetSec, audioBuf.duration - 0.02));
      const safeDur = durationSec
        ? Math.min(durationSec + 0.05, audioBuf.duration - safeOffset)
        : audioBuf.duration - safeOffset;

      const finish = () => {
        if (this._activeResolve === resolve) {
          this._activeResolve = null;
          this.stop();
          resolve(true);
        }
      };

      source.onended = finish;
      const expectedMs = Math.ceil((safeDur / finalRate) * 1000) + 250;
      this._activeTimer = setTimeout(finish, expectedMs);

      try {
        source.start(0, safeOffset, safeDur);
      } catch {
        finish();
      }
    });
  }

  /**
   * Play a single clip key ('1'..'100', 'p0'..'p2', 'done') from a Neural voice sprite.
   */
  async playClip(voiceId, clipKey, opts = {}) {
    await this.loadManifest();
    const voiceMeta = this.manifest?.voices?.[voiceId];
    const slice = voiceMeta?.clips?.[String(clipKey)];
    if (!slice) return false;

    const audioBuf = await this._loadVoiceBuffer(voiceId);
    if (!audioBuf) return false;

    const [startSec, durSec] = slice;
    return this._playBufferSlice(audioBuf, startSec, durSec, opts);
  }

  /**
   * Play an Audio Blob (e.g., from parent/teacher VoiceRecorder) with optional character FX.
   */
  async playBlob(blob, opts = {}) {
    if (!blob) return false;
    const ctx = this._ensureCtx();
    if (!ctx) return false;
    try {
      const arrBuf = await blob.arrayBuffer();
      const audioBuf = await ctx.decodeAudioData(arrBuf);
      return await this._playBufferSlice(audioBuf, 0, audioBuf.duration, {
        ...opts,
        rate: 0.88, // Keep custom recordings at natural recorded speed unless character shifts it
      });
    } catch {
      return false;
    }
  }
}
