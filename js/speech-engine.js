/**
 * Web Speech API Engine (TTS + STT) & Mic Volume Visualizer
 * Supports Bahasa Indonesia, English, Arabic, and Jawa Banyumasan (Ngapak)
 */

import { LANGUAGES } from './numbers-data.js';

export class SpeechEngine {
  constructor() {
    this.voices = [];
    this.customVoiceURIs = { id: '', en: '', ar: '', jv: '' };
    this.rate = 0.88; // Slightly slower & clearer for kids
    this.pitch = 1.05; // Warm, friendly tone
    this.recognition = null;
    this.isListening = false;
    this.micStream = null;
    this.audioCtx = null;
    this.levelRaf = null;
    this._onVoicesReadyCallbacks = [];

    this._loadVoices();
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.addEventListener('voiceschanged', () => {
        this._loadVoices();
      });
    }
  }

  _loadVoices() {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    const list = window.speechSynthesis.getVoices();
    if (list && list.length > 0) {
      this.voices = list;
      this._onVoicesReadyCallbacks.forEach((cb) => cb(this.voices));
    }
  }

  onVoicesReady(cb) {
    this._onVoicesReadyCallbacks.push(cb);
    if (this.voices.length > 0) cb(this.voices);
  }

  isTTSSupported() {
    return typeof window !== 'undefined' && 'speechSynthesis' in window;
  }

  isSTTSupported() {
    return (
      typeof window !== 'undefined' &&
      Boolean(window.SpeechRecognition || window.webkitSpeechRecognition)
    );
  }

  getVoicesForLanguage(langCode) {
    const cfg = LANGUAGES[langCode];
    if (!cfg || this.voices.length === 0) return [];
    const prefixes = cfg.ttsLangs.map((l) => l.toLowerCase());

    const matched = this.voices.filter((v) => {
      const vl = (v.lang || '').toLowerCase().replace('_', '-');
      return prefixes.some((p) => vl === p || vl.startsWith(p.split('-')[0] + '-') || vl === p.split('-')[0]);
    });

    // Sort by preferred order in cfg.ttsLangs, preferring Google / Microsoft Natural voices
    return matched.sort((a, b) => {
      const score = (v) => {
        const vl = (v.lang || '').toLowerCase().replace('_', '-');
        const idx = prefixes.findIndex((p) => vl === p || vl.startsWith(p));
        let s = idx === -1 ? 50 : idx * 10;
        const name = (v.name || '').toLowerCase();
        if (name.includes('natural') || name.includes('google') || name.includes('online')) s -= 3;
        return s;
      };
      return score(a) - score(b);
    });
  }

  pickBestVoice(langCode) {
    if (this.voices.length === 0) this._loadVoices();
    const preferredURI = this.customVoiceURIs[langCode];
    if (preferredURI) {
      const custom = this.voices.find((v) => v.voiceURI === preferredURI);
      if (custom) return custom;
    }
    const candidates = this.getVoicesForLanguage(langCode);
    return candidates[0] || null;
  }

  setCustomVoice(langCode, voiceURI) {
    this.customVoiceURIs[langCode] = voiceURI || '';
  }

  setRate(rate) {
    this.rate = Math.max(0.6, Math.min(1.3, Number(rate) || 0.88));
  }

  stopSpeaking() {
    if (this.isTTSSupported()) {
      window.speechSynthesis.cancel();
    }
  }

  /**
   * Speak text in the selected language.
   * Returns a Promise that resolves once playback ends (or fails safely).
   */
  speak(text, langCode, { rateOverride = null } = {}) {
    return new Promise((resolve) => {
      if (!this.isTTSSupported() || !text) {
        resolve(false);
        return;
      }

      try {
        window.speechSynthesis.cancel();
      } catch {
        // Ignore cancel errors on some browsers
      }

      const utter = new SpeechSynthesisUtterance(String(text));
      const cfg = LANGUAGES[langCode] || LANGUAGES.id;
      const voice = this.pickBestVoice(langCode);

      if (voice) {
        utter.voice = voice;
        utter.lang = voice.lang;
      } else {
        utter.lang = cfg.ttsLangs[0];
      }

      utter.rate = rateOverride ?? this.rate;
      utter.pitch = this.pitch;
      utter.volume = 1.0;

      let settled = false;
      const done = (ok) => {
        if (settled) return;
        settled = true;
        clearTimeout(safetyTimer);
        resolve(ok);
      };

      utter.onend = () => done(true);
      utter.onerror = () => done(false);

      // Safety timeout so UI never freezes if speechSynthesis doesn't fire onend
      const safetyTimer = setTimeout(() => done(true), Math.max(3500, text.length * 140));

      try {
        window.speechSynthesis.speak(utter);
      } catch {
        done(false);
      }
    });
  }

  async _startMicVisualizer(onLevel) {
    if (!onLevel || !navigator.mediaDevices?.getUserMedia) return;
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      this.micStream = stream;
      const AudioContextCtor = window.AudioContext || window.webkitAudioContext;
      if (!AudioContextCtor) return;

      this.audioCtx = new AudioContextCtor();
      const source = this.audioCtx.createMediaStreamSource(stream);
      const analyser = this.audioCtx.createAnalyser();
      analyser.fftSize = 256;
      source.connect(analyser);

      const data = new Uint8Array(analyser.frequencyBinCount);
      const tick = () => {
        if (!this.isListening) return;
        analyser.getByteFrequencyData(data);
        let sum = 0;
        for (let i = 0; i < data.length; i++) sum += data[i];
        const avg = sum / data.length;
        const normalized = Math.min(1, avg / 70);
        onLevel(normalized);
        this.levelRaf = requestAnimationFrame(tick);
      };
      this.levelRaf = requestAnimationFrame(tick);
    } catch {
      // Silently fallback to CSS animation if getUserMedia isn't granted
    }
  }

  _stopMicVisualizer() {
    if (this.levelRaf) {
      cancelAnimationFrame(this.levelRaf);
      this.levelRaf = null;
    }
    if (this.micStream) {
      this.micStream.getTracks().forEach((t) => t.stop());
      this.micStream = null;
    }
    if (this.audioCtx) {
      try {
        this.audioCtx.close();
      } catch {
        // ignore
      }
      this.audioCtx = null;
    }
  }

  /**
   * Start speech recognition for a single spoken number attempt.
   */
  startListening(langCode, callbacks = {}) {
    const { onStart, onInterim, onResult, onError, onEnd, onLevel } = callbacks;

    if (!this.isSTTSupported()) {
      onError?.('unsupported');
      return false;
    }

    this.stopListening();
    this.stopSpeaking();

    const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
    const cfg = LANGUAGES[langCode] || LANGUAGES.id;

    const launch = (recLang, allowFallback) => {
      const rec = new SpeechRec();
      this.recognition = rec;
      rec.lang = recLang;
      rec.continuous = false;
      rec.interimResults = true;
      rec.maxAlternatives = 6;

      let gotFinal = false;

      rec.onstart = () => {
        this.isListening = true;
        this._startMicVisualizer(onLevel);
        onStart?.();
      };

      rec.onresult = (event) => {
        const lastIdx = event.results.length - 1;
        const res = event.results[lastIdx];
        const alternatives = [];
        for (let i = 0; i < res.length; i++) {
          if (res[i]?.transcript) {
            alternatives.push(res[i].transcript.trim());
          }
        }
        if (res.isFinal) {
          gotFinal = true;
          onResult?.(alternatives);
        } else if (alternatives[0]) {
          onInterim?.(alternatives[0]);
        }
      };

      rec.onerror = (event) => {
        const err = event.error || 'unknown';
        if (err === 'language-not-supported' && allowFallback && cfg.fallbackSpeechLang) {
          this.isListening = false;
          this._stopMicVisualizer();
          launch(cfg.fallbackSpeechLang, false);
          return;
        }
        this.isListening = false;
        this._stopMicVisualizer();
        onError?.(err);
      };

      rec.onend = () => {
        const wasListening = this.isListening;
        this.isListening = false;
        this._stopMicVisualizer();
        if (wasListening && !gotFinal) {
          onEnd?.({ noResult: true });
        } else {
          onEnd?.({ noResult: false });
        }
      };

      try {
        rec.start();
      } catch (e) {
        this.isListening = false;
        this._stopMicVisualizer();
        onError?.(e?.name || 'start-error');
      }
    };

    launch(cfg.speechLang, true);
    return true;
  }

  stopListening() {
    this.isListening = false;
    this._stopMicVisualizer();
    if (this.recognition) {
      try {
        this.recognition.abort();
      } catch {
        // ignore
      }
      this.recognition = null;
    }
  }
}
