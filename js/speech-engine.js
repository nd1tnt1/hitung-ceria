/**
 * Unified Speech & Audio Engine (AI Neural Sprites + Custom Recordings + Web Speech TTS/STT)
 * Supports Bahasa Indonesia, English, Arabic, and Jawa Banyumasan (Ngapak)
 */

import { LANGUAGES } from './numbers-data.js';
import { NeuralAudioPlayer, VOICE_CHARACTERS } from './neural-audio.js';
import { VoiceRecorder } from './voice-recorder.js';

export { VOICE_CHARACTERS };

export class SpeechEngine {
  constructor() {
    this.neural = new NeuralAudioPlayer();
    this.recorder = new VoiceRecorder();

    this.voices = [];
    // Voice preference per language:
    // '' = auto (prefers AI Neural if available, else best browser voice)
    // 'neural:<id>' = specific AI Neural voice sprite
    // 'custom' = parent/teacher recorded voice (falls back to default neural / browser)
    // 'tts:<voiceURI>' = specific browser speechSynthesis voice
    this.selectedVoiceId = { id: '', en: '', ar: '', jv: '' };
    this.character = 'normal';
    this.preferCustomRecording = true;

    this.rate = 0.88;
    this.pitch = 1.05;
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

    // Load Neural audio manifest lazily
    this.neural.loadManifest().then(() => {
      this._notifyVoicesReady();
    });
  }

  _notifyVoicesReady() {
    this._onVoicesReadyCallbacks.forEach((cb) => cb(this.voices));
  }

  _loadVoices() {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    const list = window.speechSynthesis.getVoices();
    if (list && list.length > 0) {
      this.voices = list;
      this._notifyVoicesReady();
    }
  }

  onVoicesReady(cb) {
    this._onVoicesReadyCallbacks.push(cb);
    if (this.voices.length > 0 || this.neural.manifest) cb(this.voices);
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

  getNeuralVoicesForLanguage(langCode) {
    return this.neural.getVoicesForLanguage(langCode);
  }

  getVoicesForLanguage(langCode) {
    const cfg = LANGUAGES[langCode];
    if (!cfg || this.voices.length === 0) return [];
    const prefixes = cfg.ttsLangs.map((l) => l.toLowerCase());

    const matched = this.voices.filter((v) => {
      const vl = (v.lang || '').toLowerCase().replace('_', '-');
      return prefixes.some(
        (p) => vl === p || vl.startsWith(p.split('-')[0] + '-') || vl === p.split('-')[0]
      );
    });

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

  getOtherBrowserVoices(langCode) {
    const matchedURIs = new Set(this.getVoicesForLanguage(langCode).map((v) => v.voiceURI));
    return this.voices.filter((v) => !matchedURIs.has(v.voiceURI));
  }

  pickBestBrowserVoice(langCode, explicitURI = '') {
    if (this.voices.length === 0) this._loadVoices();
    if (explicitURI) {
      const custom = this.voices.find((v) => v.voiceURI === explicitURI);
      if (custom) return custom;
    }
    const candidates = this.getVoicesForLanguage(langCode);
    return candidates[0] || null;
  }

  setCustomVoice(langCode, voiceSelection) {
    this.selectedVoiceId[langCode] = voiceSelection || '';
    if (voiceSelection?.startsWith('neural:')) {
      this.neural.preloadVoice(voiceSelection.slice(7));
    }
  }

  setCharacter(charId) {
    this.character = VOICE_CHARACTERS[charId] ? charId : 'normal';
  }

  setPreferCustomRecording(flag) {
    this.preferCustomRecording = Boolean(flag);
  }

  setRate(rate) {
    this.rate = Math.max(0.6, Math.min(1.3, Number(rate) || 0.88));
  }

  stopSpeaking() {
    this.neural.stop();
    if (this.isTTSSupported()) {
      try {
        window.speechSynthesis.cancel();
      } catch {
        // ignore
      }
    }
  }

  _resolveNeuralVoiceId(langCode) {
    const sel = this.selectedVoiceId[langCode] || '';
    if (sel.startsWith('tts:')) return null;
    if (sel.startsWith('neural:')) return sel.slice(7);
    // Auto or 'custom' fallback -> default AI Neural voice for this language
    return this.neural.getDefaultVoiceId(langCode);
  }

  /**
   * Speak a number (1..100) using:
   *  1) Parent/Teacher custom recording (if available & enabled or selected)
   *  2) AI Neural voice sprite (if selected or auto)
   *  3) Browser Web Speech TTS fallback
   */
  async speakNumber(num, textFallback, langCode) {
    this.stopSpeaking();
    const sel = this.selectedVoiceId[langCode] || '';

    // 1. Check custom parent/teacher recording first (if 'custom' selected or preferCustomRecording on)
    if (sel === 'custom' || (this.preferCustomRecording && !sel.startsWith('tts:'))) {
      const blob = await this.recorder.getRecording(langCode, num);
      if (blob) {
        const played = await this.neural.playBlob(blob, {
          character: this.character,
        });
        if (played) return true;
      }
    }

    // 2. Try AI Neural audio sprite
    await this.neural.loadManifest();
    const neuralId = this._resolveNeuralVoiceId(langCode);
    if (neuralId) {
      const played = await this.neural.playClip(neuralId, String(num), {
        rate: this.rate,
        character: this.character,
      });
      if (played) return true;
    }

    // 3. Fallback to browser TTS
    return this.speak(textFallback, langCode);
  }

  /**
   * Speak a praise clip ('p0'..'p2' or 'done') via Neural sprite if available, else browser TTS.
   */
  async speakClipOrText(clipKey, textFallback, langCode) {
    await this.neural.loadManifest();
    const neuralId = this._resolveNeuralVoiceId(langCode);
    if (neuralId) {
      const played = await this.neural.playClip(neuralId, clipKey, {
        rate: this.rate,
        character: this.character,
      });
      if (played) return true;
    }
    return this.speak(textFallback, langCode);
  }

  /**
   * Speak arbitrary text via browser SpeechSynthesis (honoring character pitch/rate).
   */
  speak(text, langCode, { rateOverride = null } = {}) {
    return new Promise((resolve) => {
      if (!this.isTTSSupported() || !text) {
        resolve(false);
        return;
      }

      this.neural.stop();
      try {
        window.speechSynthesis.cancel();
      } catch {
        // ignore
      }

      const utter = new SpeechSynthesisUtterance(String(text));
      const cfg = LANGUAGES[langCode] || LANGUAGES.id;
      const sel = this.selectedVoiceId[langCode] || '';
      const explicitURI = sel.startsWith('tts:') ? sel.slice(4) : (!sel.startsWith('neural:') && sel !== 'custom' ? sel : '');
      const voice = this.pickBestBrowserVoice(langCode, explicitURI);

      if (voice) {
        utter.voice = voice;
        utter.lang = voice.lang;
      } else {
        utter.lang = cfg.ttsLangs[0];
      }

      const charCfg = VOICE_CHARACTERS[this.character] || VOICE_CHARACTERS.normal;
      const baseRate = rateOverride ?? this.rate;
      utter.rate = Math.max(0.55, Math.min(1.5, baseRate * charCfg.ttsRateMul));
      utter.pitch = Math.max(0.5, Math.min(1.8, charCfg.ttsPitch));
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
      // Silently fallback to CSS animation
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
