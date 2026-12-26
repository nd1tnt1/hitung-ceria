/**
 * Main Game Controller — Hitung Ceria 1-100
 * Connects multilingual 1-100 data, AI Neural Voices, Voice Characters,
 * Custom Parent/Teacher Voice Recorder, Web Speech TTS/STT, sound FX, and visual aids.
 */

import {
  LANGUAGES,
  NUMBER_DATA,
  evaluateSpokenAnswer,
  toArabicIndic,
} from './numbers-data.js';
import { SpeechEngine, VOICE_CHARACTERS } from './speech-engine.js';
import { SoundFX } from './sound-fx.js';
import { ConfettiCanvas } from './confetti.js';

const STORAGE_KEY = 'hitung_ceria_state_v1';

class CountingGame {
  constructor() {
    this.speech = new SpeechEngine();
    this.sfx = new SoundFX();
    this.confetti = new ConfettiCanvas(document.getElementById('confetti-canvas'));

    this.state = {
      lang: 'id', // 'id' | 'en' | 'ar' | 'jv'
      mode: 'sequential', // 'sequential' | 'random' | 'board'
      rangeMin: 1,
      rangeMax: 10,
      currentNumber: 1,
      randomQueue: [],
      randomIndex: 0,
      randomCorrect: 0,
      boardSelected: 1,
      studioNumber: 1,
      recordedNumbers: [],
      stars: 0,
      streak: 0,
      mastered: { id: [], en: [], ar: [], jv: [] },
      settings: {
        showWord: true,
        autoSpeak: true,
        sfx: true,
        rate: 0.88,
        character: 'normal',
        preferCustomRecording: true,
        voices: { id: '', en: '', ar: '', jv: '' },
      },
      autoAdvanceTimer: null,
      recTimer: null,
      recStartedAt: 0,
    };

    this._loadState();
    this._cacheDOM();
    this._bindEvents();

    this.speech.onVoicesReady(() => this._populateVoiceSelectors());
    this.speech.setRate(this.state.settings.rate);
    this.speech.setCharacter(this.state.settings.character);
    this.speech.setPreferCustomRecording(this.state.settings.preferCustomRecording);
    Object.entries(this.state.settings.voices).forEach(([l, sel]) => {
      this.speech.setCustomVoice(l, sel);
    });
    this.sfx.enabled = this.state.settings.sfx;

    this._renderAll();
    this._refreshRecordedNumbers();
  }

  _loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      const saved = JSON.parse(raw);
      if (saved.lang && LANGUAGES[saved.lang]) this.state.lang = saved.lang;
      if (typeof saved.stars === 'number') this.state.stars = saved.stars;
      if (saved.mastered) {
        for (const k of ['id', 'en', 'ar', 'jv']) {
          if (Array.isArray(saved.mastered[k])) this.state.mastered[k] = saved.mastered[k];
        }
      }
      if (saved.settings) {
        this.state.settings = {
          ...this.state.settings,
          ...saved.settings,
          voices: { ...this.state.settings.voices, ...(saved.settings.voices || {}) },
        };
      }
    } catch {
      // Ignore storage errors
    }
  }

  _saveState() {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          lang: this.state.lang,
          stars: this.state.stars,
          mastered: this.state.mastered,
          settings: this.state.settings,
        })
      );
    } catch {
      // Ignore storage errors
    }
  }

  _cacheDOM() {
    const $ = (id) => document.getElementById(id);
    this.el = {
      appTitle: $('app-title'),
      appSubtitle: $('app-subtitle'),
      langBtns: document.querySelectorAll('.lang-btn'),
      modeTabs: document.querySelectorAll('.mode-tab'),
      rangePills: document.querySelectorAll('.range-pill'),
      rangeBar: $('range-bar'),
      rangeLabel: $('range-label'),
      tabSequential: $('tab-sequential'),
      tabRandom: $('tab-random'),
      tabBoard: $('tab-board'),

      statStars: $('stat-stars'),
      statStreak: $('stat-streak'),
      statMastered: $('stat-mastered'),
      btnStudio: $('btn-studio'),
      labelRecordBtn: $('label-record-btn'),

      labelVoiceBar: $('label-voice-bar'),
      quickVoiceSelect: $('quick-voice-select'),
      labelCharBar: $('label-char-bar'),
      charPills: $('char-pills'),

      playStage: $('play-stage'),
      boardStage: $('board-stage'),

      progressLabel: $('progress-label'),
      progressFill: $('progress-fill'),
      btnToggleWord: $('btn-toggle-word'),
      labelToggleWord: $('label-toggle-word'),

      mascot: $('mascot'),
      feedbackBubble: $('feedback-bubble'),
      feedbackText: $('feedback-text'),
      heardPill: $('heard-pill'),
      heardPrefix: $('heard-prefix'),
      heardText: $('heard-text'),

      numberCard: $('number-card'),
      cardLangBadge: $('card-lang-badge'),
      cardMasteredBadge: $('card-mastered-badge'),
      bigNumber: $('big-number'),
      secondaryNumber: $('secondary-number'),
      numberWord: $('number-word'),
      numberTranslit: $('number-translit'),
      visualAid: $('visual-aid'),
      visualAidCaption: $('visual-aid-caption'),

      btnPrev: $('btn-prev'),
      btnNext: $('btn-next'),
      btnListen: $('btn-listen'),
      btnMic: $('btn-mic'),
      micIcon: $('mic-icon'),
      micBars: $('mic-bars'),
      labelPrev: $('label-prev'),
      labelNext: $('label-next'),
      labelListen: $('label-listen'),
      labelMic: $('label-mic'),

      btnToggleSim: $('btn-toggle-sim'),
      labelSimToggle: $('label-sim-toggle'),
      simForm: $('sim-form'),
      simInput: $('sim-input'),
      simSubmit: $('sim-submit'),

      boardPreviewNum: $('board-preview-num'),
      boardPreviewWord: $('board-preview-word'),
      boardPreviewSub: $('board-preview-sub'),
      boardHint: $('board-hint'),
      btnBoardSpeak: $('btn-board-speak'),
      btnBoardPractice: $('btn-board-practice'),
      labelBoardSpeak: $('label-board-speak'),
      labelBoardPractice: $('label-board-practice'),
      numberGrid: $('number-grid'),

      celebrateModal: $('celebrate-modal'),
      celebrateTitle: $('celebrate-title'),
      celebrateDesc: $('celebrate-desc'),
      celebrateStars: $('celebrate-stars'),
      btnPlayAgain: $('btn-play-again'),
      labelPlayAgain: $('label-play-again'),

      btnSettings: $('btn-settings'),
      settingsModal: $('settings-modal'),
      btnCloseSettings: $('btn-close-settings'),
      settingsTitle: $('settings-title'),
      lblSetWord: $('lbl-set-word'),
      lblSetAuto: $('lbl-set-auto'),
      lblSetSfx: $('lbl-set-sfx'),
      lblSetChar: $('lbl-set-char'),
      lblSetRate: $('lbl-set-rate'),
      lblSetVoice: $('lbl-set-voice'),
      optShowWord: $('opt-show-word'),
      optAutoSpeak: $('opt-auto-speak'),
      optSfx: $('opt-sfx'),
      optCharacter: $('opt-character'),
      optRate: $('opt-rate'),
      valRate: $('val-rate'),
      optVoice: $('opt-voice'),
      btnTestVoice: $('btn-test-voice'),
      voiceNote: $('voice-note'),
      btnResetProgress: $('btn-reset-progress'),

      // Recorder Studio Modal
      recorderModal: $('recorder-modal'),
      btnCloseStudio: $('btn-close-studio'),
      studioTitle: $('studio-title'),
      studioSubtitle: $('studio-subtitle'),
      studioLangChip: $('studio-lang-chip'),
      studioCountChip: $('studio-count-chip'),
      lblPreferCustom: $('lbl-prefer-custom'),
      optPreferCustom: $('opt-prefer-custom'),
      btnRecPrev: $('btn-rec-prev'),
      btnRecNext: $('btn-rec-next'),
      recTargetNum: $('rec-target-num'),
      recTargetWord: $('rec-target-word'),
      recStatus: $('rec-status'),
      btnRecToggle: $('btn-rec-toggle'),
      recBtnIcon: $('rec-btn-icon'),
      recBtnLabel: $('rec-btn-label'),
      btnRecPlay: $('btn-rec-play'),
      recPlayLabel: $('rec-play-label'),
      btnRecDelete: $('btn-rec-delete'),
      recDelLabel: $('rec-del-label'),
      recGrid: $('rec-grid'),
    };
  }

  _bindEvents() {
    // Language switcher
    this.el.langBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        this.sfx.playClick();
        this.setLanguage(btn.dataset.lang);
      });
    });

    // Mode tabs
    this.el.modeTabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        this.sfx.playClick();
        this.setMode(tab.dataset.mode);
      });
    });

    // Range pills
    this.el.rangePills.forEach((pill) => {
      pill.addEventListener('click', () => {
        this.sfx.playClick();
        this.setRange(Number(pill.dataset.min), Number(pill.dataset.max));
      });
    });

    // Quick Voice dropdown
    this.el.quickVoiceSelect.addEventListener('change', (e) => {
      this._setSelectedVoice(e.target.value, true);
    });

    // Card click speaks the number
    this.el.bigNumber.addEventListener('click', () => this.speakCurrentNumber());

    // Action dock
    this.el.btnListen.addEventListener('click', () => this.speakCurrentNumber());
    this.el.btnMic.addEventListener('click', () => this.toggleListening());
    this.el.btnPrev.addEventListener('click', () => this.prevNumber());
    this.el.btnNext.addEventListener('click', () => this.nextNumber());

    // Show/hide word toggle
    this.el.btnToggleWord.addEventListener('click', () => {
      this.sfx.playClick();
      this.state.settings.showWord = !this.state.settings.showWord;
      this.el.optShowWord.checked = this.state.settings.showWord;
      this._saveState();
      this._renderNumberCard();
    });

    // Type simulation drawer
    this.el.btnToggleSim.addEventListener('click', () => {
      this.sfx.playClick();
      this.el.simForm.classList.toggle('hidden');
      if (!this.el.simForm.classList.contains('hidden')) {
        this.el.simInput.focus();
      }
    });

    this.el.simForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const val = this.el.simInput.value.trim();
      if (!val) return;
      this.el.simInput.value = '';
      this._handleSpokenTranscripts([val]);
    });

    // 100-Board buttons
    this.el.btnBoardSpeak.addEventListener('click', () => {
      this.speakNumber(this.state.boardSelected);
    });
    this.el.btnBoardPractice.addEventListener('click', () => {
      this.sfx.playClick();
      const target = this.state.boardSelected;
      if (target > this.state.rangeMax) {
        if (target <= 20) this.state.rangeMax = 20;
        else if (target <= 50) this.state.rangeMax = 50;
        else this.state.rangeMax = 100;
      }
      this.state.mode = 'sequential';
      this.state.currentNumber = target;
      this._renderAll();
      this._onNewPrompt();
    });

    // Celebrate modal
    this.el.btnPlayAgain.addEventListener('click', () => {
      this.sfx.playClick();
      this.el.celebrateModal.classList.add('hidden');
      if (this.state.mode === 'random') {
        this._startRandomRound();
      } else {
        this.state.currentNumber = this.state.rangeMin;
      }
      this._renderAll();
      this._onNewPrompt();
    });

    // Settings modal
    this.el.btnSettings.addEventListener('click', () => {
      this.sfx.playClick();
      this._populateVoiceSelectors();
      this.el.settingsModal.classList.remove('hidden');
    });
    this.el.btnCloseSettings.addEventListener('click', () => {
      this.el.settingsModal.classList.add('hidden');
    });
    this.el.settingsModal.addEventListener('click', (e) => {
      if (e.target === this.el.settingsModal) this.el.settingsModal.classList.add('hidden');
    });

    this.el.optShowWord.addEventListener('change', (e) => {
      this.state.settings.showWord = e.target.checked;
      this._saveState();
      this._renderNumberCard();
    });
    this.el.optAutoSpeak.addEventListener('change', (e) => {
      this.state.settings.autoSpeak = e.target.checked;
      this._saveState();
    });
    this.el.optSfx.addEventListener('change', (e) => {
      this.state.settings.sfx = e.target.checked;
      this.sfx.enabled = e.target.checked;
      this._saveState();
    });
    this.el.optCharacter.addEventListener('change', (e) => {
      this._setCharacter(e.target.value, true);
    });
    this.el.optRate.addEventListener('input', (e) => {
      const r = Number(e.target.value);
      this.state.settings.rate = r;
      this.el.valRate.textContent = `${r.toFixed(2)}x`;
      this.speech.setRate(r);
      this._saveState();
    });
    this.el.optVoice.addEventListener('change', (e) => {
      this._setSelectedVoice(e.target.value, false);
    });
    this.el.btnTestVoice.addEventListener('click', () => {
      const sampleNum = this.state.mode === 'board' ? this.state.boardSelected : this.state.currentNumber;
      this.speakNumber(sampleNum);
    });
    this.el.btnResetProgress.addEventListener('click', () => {
      this.state.mastered[this.state.lang] = [];
      this.state.streak = 0;
      this._saveState();
      this._renderAll();
      this.el.settingsModal.classList.add('hidden');
    });

    // Custom Voice Recorder Studio modal
    this.el.btnStudio.addEventListener('click', () => {
      this.sfx.playClick();
      this.openRecorderStudio();
    });
    this.el.btnCloseStudio.addEventListener('click', () => this.closeRecorderStudio());
    this.el.recorderModal.addEventListener('click', (e) => {
      if (e.target === this.el.recorderModal) this.closeRecorderStudio();
    });
    this.el.optPreferCustom.addEventListener('change', (e) => {
      this.state.settings.preferCustomRecording = e.target.checked;
      this.speech.setPreferCustomRecording(e.target.checked);
      this._saveState();
    });
    this.el.btnRecPrev.addEventListener('click', () => {
      if (this.state.studioNumber > 1) {
        this.state.studioNumber -= 1;
        this._renderStudioTarget();
      }
    });
    this.el.btnRecNext.addEventListener('click', () => {
      if (this.state.studioNumber < 100) {
        this.state.studioNumber += 1;
        this._renderStudioTarget();
      }
    });
    this.el.btnRecToggle.addEventListener('click', () => this._toggleCustomRecording());
    this.el.btnRecPlay.addEventListener('click', () => this._playCustomRecording());
    this.el.btnRecDelete.addEventListener('click', () => this._deleteCustomRecording());

    // Keyboard shortcuts
    window.addEventListener('keydown', (e) => {
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'SELECT') return;
      if (!this.el.recorderModal.classList.contains('hidden')) return;
      if (this.state.mode === 'board') return;
      if (e.code === 'ArrowRight') this.nextNumber();
      else if (e.code === 'ArrowLeft') this.prevNumber();
    });
  }

  _setSelectedVoice(value, speakPreview = false) {
    this.state.settings.voices[this.state.lang] = value || '';
    this.speech.setCustomVoice(this.state.lang, value || '');
    this.el.quickVoiceSelect.value = value || '';
    this.el.optVoice.value = value || '';
    this._saveState();
    if (speakPreview) {
      const sampleNum = this.state.mode === 'board' ? this.state.boardSelected : this.state.currentNumber;
      this.speakNumber(sampleNum);
    }
  }

  _setCharacter(charId, speakPreview = false) {
    if (!VOICE_CHARACTERS[charId]) return;
    this.state.settings.character = charId;
    this.speech.setCharacter(charId);
    this._saveState();
    this._renderCharacterControls();
    if (speakPreview) {
      const sampleNum = this.state.mode === 'board' ? this.state.boardSelected : this.state.currentNumber;
      this.speakNumber(sampleNum);
    }
  }

  _clearPendingTimers() {
    if (this.state.autoAdvanceTimer) {
      clearTimeout(this.state.autoAdvanceTimer);
      this.state.autoAdvanceTimer = null;
    }
  }

  get langCfg() {
    return LANGUAGES[this.state.lang];
  }

  setLanguage(lang) {
    if (!LANGUAGES[lang]) return;
    this._clearPendingTimers();
    this.speech.stopListening();
    this.speech.stopSpeaking();
    this.state.lang = lang;
    this._saveState();
    this._renderAll();
    this._populateVoiceSelectors();
    this._refreshRecordedNumbers();

    if (this.state.mode === 'board') {
      this.speakNumber(this.state.boardSelected);
    } else if (this.state.settings.autoSpeak) {
      this.speakCurrentNumber();
    }
  }

  setMode(mode) {
    this._clearPendingTimers();
    this.speech.stopListening();
    this.speech.stopSpeaking();
    this.state.mode = mode;

    if (mode === 'random') {
      this._startRandomRound();
    } else if (mode === 'sequential') {
      if (this.state.currentNumber < this.state.rangeMin || this.state.currentNumber > this.state.rangeMax) {
        this.state.currentNumber = this.state.rangeMin;
      }
    }

    this._renderAll();
    if (mode !== 'board') {
      this._onNewPrompt();
    }
  }

  setRange(min, max) {
    this._clearPendingTimers();
    this.speech.stopListening();
    this.state.rangeMin = min;
    this.state.rangeMax = max;

    if (this.state.mode === 'random') {
      this._startRandomRound();
    } else {
      this.state.currentNumber = min;
    }

    this._renderAll();
    if (this.state.mode !== 'board') {
      this._onNewPrompt();
    }
  }

  _startRandomRound() {
    const pool = [];
    for (let n = this.state.rangeMin; n <= this.state.rangeMax; n++) pool.push(n);
    for (let i = pool.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [pool[i], pool[j]] = [pool[j], pool[i]];
    }
    const roundSize = Math.min(10, pool.length);
    this.state.randomQueue = pool.slice(0, roundSize);
    this.state.randomIndex = 0;
    this.state.randomCorrect = 0;
    this.state.currentNumber = this.state.randomQueue[0];
  }

  prevNumber() {
    this._clearPendingTimers();
    this.speech.stopListening();
    this.sfx.playClick();
    if (this.state.mode === 'sequential') {
      if (this.state.currentNumber > this.state.rangeMin) {
        this.state.currentNumber -= 1;
        this._renderPlayStage();
        this._onNewPrompt();
      }
    } else if (this.state.mode === 'random') {
      if (this.state.randomIndex > 0) {
        this.state.randomIndex -= 1;
        this.state.currentNumber = this.state.randomQueue[this.state.randomIndex];
        this._renderPlayStage();
        this._onNewPrompt();
      }
    }
  }

  nextNumber({ fromCorrect = false } = {}) {
    this._clearPendingTimers();
    this.speech.stopListening();
    if (!fromCorrect) this.sfx.playClick();

    if (this.state.mode === 'sequential') {
      if (this.state.currentNumber < this.state.rangeMax) {
        this.state.currentNumber += 1;
        this._renderPlayStage();
        this._onNewPrompt();
      } else if (fromCorrect) {
        this._showCelebration();
      }
    } else if (this.state.mode === 'random') {
      if (this.state.randomIndex < this.state.randomQueue.length - 1) {
        this.state.randomIndex += 1;
        this.state.currentNumber = this.state.randomQueue[this.state.randomIndex];
        this._renderPlayStage();
        this._onNewPrompt();
      } else {
        this._showCelebration();
      }
    }
  }

  _onNewPrompt() {
    const num = this.state.currentNumber;
    const entry = NUMBER_DATA[num][this.state.lang];
    const ui = this.langCfg.ui;

    this._setMascotState('idle');
    this._setFeedback(ui.promptSay(entry.word, num), 'neutral');
    this.el.heardPill.classList.add('hidden');

    if (this.state.settings.autoSpeak && this.state.settings.showWord) {
      this.speakNumber(num);
    }
  }

  speakNumber(num) {
    const entry = NUMBER_DATA[num][this.state.lang];
    return this.speech.speakNumber(num, entry.tts, this.state.lang);
  }

  speakCurrentNumber() {
    this.sfx.playClick();
    this.speakNumber(this.state.currentNumber);
  }

  toggleListening() {
    if (this.speech.isListening) {
      this.speech.stopListening();
      this._setMicUI(false);
      this._setMascotState('idle');
      return;
    }

    this._clearPendingTimers();
    this.sfx.playListenStart();

    const ui = this.langCfg.ui;
    const started = this.speech.startListening(this.state.lang, {
      onStart: () => {
        this._setMicUI(true);
        this._setMascotState('listening');
        this._setFeedback(ui.listening, 'listening');
        this.el.heardPill.classList.add('hidden');
      },
      onInterim: (text) => {
        this.el.heardText.textContent = text;
        this.el.heardPill.classList.remove('hidden');
      },
      onResult: (alternatives) => {
        this._setMicUI(false);
        this._handleSpokenTranscripts(alternatives);
      },
      onError: (err) => {
        this._setMicUI(false);
        this._setMascotState('oops');
        if (err === 'unsupported') {
          this._setFeedback(ui.micUnsupported, 'wrong');
          this.el.simForm.classList.remove('hidden');
        } else if (err === 'not-allowed' || err === 'service-not-allowed') {
          this._setFeedback(ui.micDenied, 'wrong');
          this.el.simForm.classList.remove('hidden');
        } else {
          this._setFeedback(ui.noSpeechDetected, 'wrong');
        }
      },
      onEnd: ({ noResult }) => {
        this._setMicUI(false);
        if (noResult) {
          this._setMascotState('idle');
        }
      },
      onLevel: (level) => {
        const spans = this.el.micBars.querySelectorAll('span');
        spans.forEach((s, i) => {
          const factor = 0.55 + Math.sin(Date.now() / 90 + i) * 0.45;
          const h = Math.max(6, Math.min(24, 6 + level * 22 * factor));
          s.style.height = `${h}px`;
        });
      },
    });

    if (!started) {
      this._setMicUI(false);
    }
  }

  async _handleSpokenTranscripts(alternatives) {
    const target = this.state.currentNumber;
    const lang = this.state.lang;
    const ui = this.langCfg.ui;
    const entry = NUMBER_DATA[target][lang];

    const result = evaluateSpokenAnswer(alternatives, target, lang);

    const displayHeard = result.isCorrect
      ? entry.word
      : result.bestTranscript || '...';

    this.el.heardText.textContent = displayHeard;
    this.el.heardPill.classList.remove('hidden');

    if (result.isCorrect) {
      this.sfx.playCorrect();
      this.confetti.burst(60);
      this._setMascotState('happy');
      this._pulseCard('pop-correct');

      this.state.stars += 1;
      this.state.streak += 1;
      if (this.state.mode === 'random') {
        this.state.randomCorrect += 1;
      }

      const list = this.state.mastered[lang];
      if (!list.includes(target)) {
        list.push(target);
      }
      this._saveState();
      this._renderStats();
      this._renderNumberCard();

      const praiseIdx = Math.floor(Math.random() * Math.min(3, ui.correctPhrases.length));
      const praise = ui.correctPhrases[praiseIdx];
      this._setFeedback(`🎉 ${praise}`, 'correct');

      // Speak the number + Neural praise cleanly
      await this.speech.speakNumber(target, entry.tts, lang);
      await this.speech.speakClipOrText(`p${praiseIdx}`, praise, lang);

      this.state.autoAdvanceTimer = setTimeout(() => {
        this.nextNumber({ fromCorrect: true });
      }, 650);
    } else {
      this.sfx.playWrong();
      this._setMascotState('oops');
      this._pulseCard('pop-wrong');
      this.state.streak = 0;
      this._renderStats();

      let msg;
      if (result.detectedNumber !== null && result.detectedNumber !== target) {
        msg = ui.wrongHeardNumber(result.detectedNumber, target);
      } else {
        msg = ui.wrongGeneric(entry.word);
      }
      this._setFeedback(`💡 ${msg}`, 'wrong');
      this.speech.speak(msg, lang);
    }
  }

  _showCelebration() {
    const ui = this.langCfg.ui;
    this.sfx.playFanfare();
    this.confetti.burst(110);

    this.el.celebrateTitle.textContent = ui.roundCompleteTitle;
    if (this.state.mode === 'random') {
      const total = this.state.randomQueue.length;
      const right = this.state.randomCorrect;
      const starsCount = right >= total * 0.9 ? 3 : right >= total * 0.6 ? 2 : 1;
      this.el.celebrateStars.textContent = '⭐'.repeat(starsCount);
      this.el.celebrateDesc.textContent =
        this.state.lang === 'en'
          ? `You got ${right} out of ${total} numbers right!`
          : this.state.lang === 'ar'
          ? `أجبت عن ${toArabicIndic(right)} من ${toArabicIndic(total)} أرقام بشكل صحيح!`
          : this.state.lang === 'jv'
          ? `Kowe bener ${right} sekang ${total} angka! Pinter pol!`
          : `Kamu menjawab ${right} dari ${total} angka dengan benar!`;
    } else {
      this.el.celebrateStars.textContent = '⭐⭐⭐';
      this.el.celebrateDesc.textContent =
        this.state.lang === 'en'
          ? `You counted from ${this.state.rangeMin} to ${this.state.rangeMax}!`
          : this.state.lang === 'ar'
          ? `أكملت العدّ من ${toArabicIndic(this.state.rangeMin)} إلى ${toArabicIndic(this.state.rangeMax)}!`
          : this.state.lang === 'jv'
          ? `Kowe wis ngitung sekang ${this.state.rangeMin} nganti ${this.state.rangeMax}!`
          : `Kamu berhasil berhitung dari ${this.state.rangeMin} sampai ${this.state.rangeMax}!`;
    }

    this.el.celebrateModal.classList.remove('hidden');
    this.speech.speakClipOrText('done', ui.roundCompleteSpeak, this.state.lang);
  }

  // ---------- CUSTOM PARENT / TEACHER VOICE RECORDER STUDIO ----------
  async _refreshRecordedNumbers() {
    this.state.recordedNumbers = await this.speech.recorder.listRecordedNumbers(this.state.lang);
    this._renderStudioMeta();
    if (!this.el.recorderModal.classList.contains('hidden')) {
      this._renderStudioGrid();
      this._renderStudioTarget();
    }
  }

  async openRecorderStudio() {
    this.speech.stopListening();
    this.speech.stopSpeaking();
    this.state.studioNumber =
      this.state.mode === 'board' ? this.state.boardSelected : this.state.currentNumber;
    await this._refreshRecordedNumbers();
    this._renderStudioUI();
    this.el.recorderModal.classList.remove('hidden');
  }

  async closeRecorderStudio() {
    if (this.speech.recorder.isRecording) {
      await this.speech.recorder.cancelRecording();
      this._stopRecTimer();
    }
    this.el.recorderModal.classList.add('hidden');
  }

  _renderStudioUI() {
    const ui = this.langCfg.ui;
    this.el.studioTitle.textContent = `🎙️ ${ui.studioTitle}`;
    this.el.studioSubtitle.textContent = ui.studioSubtitle;
    this.el.studioLangChip.textContent = this.langCfg.name;
    this.el.lblPreferCustom.textContent = ui.preferCustomLabel;
    this.el.optPreferCustom.checked = this.state.settings.preferCustomRecording;
    this.el.recPlayLabel.textContent = ui.playRecording;
    this.el.recDelLabel.textContent = ui.deleteRecording;
    this._renderStudioMeta();
    this._renderStudioTarget();
    this._renderStudioGrid();
  }

  _renderStudioMeta() {
    const ui = this.langCfg.ui;
    if (this.el.studioCountChip) {
      this.el.studioCountChip.textContent = `🎙️ ${ui.recordedCount(this.state.recordedNumbers.length)}`;
    }
  }

  _renderStudioTarget() {
    const n = this.state.studioNumber;
    const data = NUMBER_DATA[n];
    const entry = data[this.state.lang];
    const ui = this.langCfg.ui;
    const hasRec = this.state.recordedNumbers.includes(n);

    this.el.recTargetNum.textContent = this.state.lang === 'ar' ? data.arabicIndic : String(n);
    this.el.recTargetWord.textContent = entry.translit
      ? `${entry.word} (${entry.translit})`
      : entry.word;

    this.el.btnRecPrev.disabled = n <= 1;
    this.el.btnRecNext.disabled = n >= 100;
    this.el.btnRecPlay.disabled = !hasRec;
    this.el.btnRecDelete.disabled = !hasRec;

    if (!this.speech.recorder.isRecording) {
      this.el.recBtnIcon.textContent = '🔴';
      this.el.recBtnLabel.textContent = ui.startRecord;
      this.el.btnRecToggle.classList.remove('listening');
      this.el.recStatus.className = hasRec ? 'rec-status saved' : 'rec-status';
      this.el.recStatus.textContent = hasRec ? ui.recordingStatusSaved : ui.recordingStatusReady;
    }

    this.el.recGrid.querySelectorAll('.rec-tile').forEach((tile) => {
      tile.classList.toggle('selected', Number(tile.dataset.num) === n);
    });
  }

  _renderStudioGrid() {
    const recordedSet = new Set(this.state.recordedNumbers);
    this.el.recGrid.innerHTML = '';
    for (let n = 1; n <= 100; n++) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.dataset.num = String(n);
      btn.className = 'rec-tile';
      if (recordedSet.has(n)) btn.classList.add('recorded');
      if (n === this.state.studioNumber) btn.classList.add('selected');
      btn.textContent = this.state.lang === 'ar' ? toArabicIndic(n) : String(n);
      btn.addEventListener('click', () => {
        this.state.studioNumber = n;
        this._renderStudioTarget();
      });
      this.el.recGrid.appendChild(btn);
    }
  }

  _stopRecTimer() {
    if (this.state.recTimer) {
      clearInterval(this.state.recTimer);
      this.state.recTimer = null;
    }
  }

  async _toggleCustomRecording() {
    const ui = this.langCfg.ui;
    const rec = this.speech.recorder;

    if (!rec.isSupported()) {
      this.el.recStatus.className = 'rec-status';
      this.el.recStatus.textContent = ui.recordingUnsupported;
      return;
    }

    if (rec.isRecording) {
      this._stopRecTimer();
      try {
        const result = await rec.stopRecording();
        if (result?.blob) {
          await rec.saveRecording(this.state.lang, this.state.studioNumber, result.blob);
          this.sfx.playCorrect();
          await this._refreshRecordedNumbers();
          this._renderStudioTarget();
        }
      } catch {
        this.el.recStatus.textContent = ui.recordingStatusReady;
      }
      return;
    }

    try {
      this.speech.stopSpeaking();
      await rec.startRecording();
      this.state.recStartedAt = Date.now();
      this.el.btnRecToggle.classList.add('listening');
      this.el.recBtnIcon.textContent = '⏹️';
      this.el.recBtnLabel.textContent = ui.stopRecord;
      this.el.recStatus.className = 'rec-status recording';
      this.el.recStatus.textContent = `${ui.recordingStatusActive} (00:00)`;

      this.state.recTimer = setInterval(() => {
        const sec = Math.floor((Date.now() - this.state.recStartedAt) / 1000);
        const mm = String(Math.floor(sec / 60)).padStart(2, '0');
        const ss = String(sec % 60).padStart(2, '0');
        this.el.recStatus.textContent = `${ui.recordingStatusActive} (${mm}:${ss})`;
        if (sec >= 8) {
          // Auto-stop after 8s so clips stay clean
          this._toggleCustomRecording();
        }
      }, 300);
    } catch {
      this.el.recStatus.className = 'rec-status';
      this.el.recStatus.textContent = ui.recordingDenied;
    }
  }

  async _playCustomRecording() {
    const blob = await this.speech.recorder.getRecording(this.state.lang, this.state.studioNumber);
    if (blob) {
      await this.speech.neural.playBlob(blob, { character: this.state.settings.character });
    }
  }

  async _deleteCustomRecording() {
    await this.speech.recorder.deleteRecording(this.state.lang, this.state.studioNumber);
    this.sfx.playClick();
    await this._refreshRecordedNumbers();
    this._renderStudioTarget();
  }

  // ---------- UI RENDERING ----------
  _setMascotState(state) {
    this.el.mascot.className = `mascot state-${state}`;
  }

  _setFeedback(text, tone = 'neutral') {
    this.el.feedbackText.textContent = text;
    this.el.feedbackBubble.className = `feedback-bubble tone-${tone}`;
  }

  _pulseCard(cls) {
    this.el.numberCard.classList.remove('pop-correct', 'pop-wrong');
    void this.el.numberCard.offsetWidth;
    this.el.numberCard.classList.add(cls);
  }

  _setMicUI(listening) {
    const ui = this.langCfg.ui;
    this.el.btnMic.classList.toggle('listening', listening);
    this.el.btnMic.setAttribute('aria-pressed', String(listening));
    this.el.micIcon.textContent = listening ? '⏹️' : '🎤';
    this.el.labelMic.textContent = listening ? ui.listening : ui.tapToSpeak;
    this.el.micBars.classList.toggle('hidden', !listening);
  }

  _renderCharacterControls() {
    const lang = this.state.lang;
    const active = this.state.settings.character;

    // Quick character pill bar
    this.el.charPills.innerHTML = '';
    for (const ch of Object.values(VOICE_CHARACTERS)) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `char-pill${ch.id === active ? ' active' : ''}`;
      btn.dataset.char = ch.id;
      btn.textContent = `${ch.icon} ${ch.labels[lang] || ch.labels.id}`;
      btn.addEventListener('click', () => {
        this.sfx.playClick();
        this._setCharacter(ch.id, true);
      });
      this.el.charPills.appendChild(btn);
    }

    // Settings character dropdown
    this.el.optCharacter.innerHTML = '';
    for (const ch of Object.values(VOICE_CHARACTERS)) {
      const opt = document.createElement('option');
      opt.value = ch.id;
      opt.textContent = `${ch.icon} ${ch.labels[lang] || ch.labels.id}`;
      this.el.optCharacter.appendChild(opt);
    }
    this.el.optCharacter.value = active;
  }

  _renderAll() {
    const cfg = this.langCfg;
    const ui = cfg.ui;

    document.documentElement.lang = cfg.code;
    document.documentElement.dir = cfg.dir;
    document.body.classList.toggle('lang-ar', cfg.code === 'ar');

    this.el.appTitle.textContent = ui.appTitle;
    this.el.appSubtitle.textContent = ui.subtitle;
    this.el.labelRecordBtn.textContent = ui.recordBtn;

    this.el.labelVoiceBar.textContent = `🗣️ ${ui.voiceLabel}`;
    this.el.labelCharBar.textContent = `🎭 ${ui.characterLabel}`;

    this.el.langBtns.forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.lang === this.state.lang);
    });

    this.el.tabSequential.textContent = ui.modes.sequential;
    this.el.tabRandom.textContent = ui.modes.random;
    this.el.tabBoard.textContent = ui.modes.board;
    this.el.modeTabs.forEach((t) => {
      const active = t.dataset.mode === this.state.mode;
      t.classList.toggle('active', active);
      t.setAttribute('aria-selected', String(active));
    });

    this.el.rangeLabel.textContent = ui.rangeLabel;
    this.el.rangeBar.classList.toggle('hidden', this.state.mode === 'board');
    this.el.rangePills.forEach((p) => {
      const active =
        Number(p.dataset.min) === this.state.rangeMin &&
        Number(p.dataset.max) === this.state.rangeMax;
      p.classList.toggle('active', active);
    });

    this.el.labelPrev.textContent = ui.prevNumber;
    this.el.labelNext.textContent =
      this.state.mode === 'random' ? ui.skipNumber : ui.nextNumber;
    this.el.labelListen.textContent = ui.listenSample;
    this.el.labelMic.textContent = this.speech.isListening ? ui.listening : ui.tapToSpeak;
    this.el.heardPrefix.textContent = ui.heardPrefix;
    this.el.labelToggleWord.textContent = ui.showWord;
    this.el.labelSimToggle.textContent = ui.simulateToggle;
    this.el.simInput.placeholder = ui.simulatePlaceholder;
    this.el.simSubmit.textContent = ui.simulateBtn;
    this.el.labelPlayAgain.textContent = ui.playAgain;

    this.el.settingsTitle.textContent = ui.settingsTitle;
    this.el.lblSetWord.textContent = ui.showWord;
    this.el.lblSetAuto.textContent = ui.autoSpeak;
    this.el.lblSetSfx.textContent = ui.soundFx;
    this.el.lblSetChar.textContent = ui.characterLabel.replace(/:$/, '');
    this.el.lblSetRate.textContent = ui.speechRate;
    this.el.lblSetVoice.textContent = ui.voiceSelect;
    this.el.btnTestVoice.textContent = `🔊 ${ui.testVoice}`;
    this.el.btnResetProgress.textContent = `🗑️ ${ui.resetProgress}`;
    this.el.optShowWord.checked = this.state.settings.showWord;
    this.el.optAutoSpeak.checked = this.state.settings.autoSpeak;
    this.el.optSfx.checked = this.state.settings.sfx;
    this.el.optRate.value = String(this.state.settings.rate);
    this.el.valRate.textContent = `${this.state.settings.rate.toFixed(2)}x`;

    this._renderCharacterControls();
    this._renderStats();

    const isBoard = this.state.mode === 'board';
    this.el.playStage.classList.toggle('hidden', isBoard);
    this.el.boardStage.classList.toggle('hidden', !isBoard);

    if (isBoard) {
      this._renderBoard();
    } else {
      this._renderPlayStage();
    }
  }

  _renderStats() {
    this.el.statStars.textContent = String(this.state.stars);
    this.el.statStreak.textContent = String(this.state.streak);
    const masteredCount = this.state.mastered[this.state.lang].length;
    this.el.statMastered.textContent = `${masteredCount}/100`;
  }

  _renderPlayStage() {
    const num = this.state.currentNumber;
    const ui = this.langCfg.ui;

    let pct = 10;
    let label = '';
    if (this.state.mode === 'sequential') {
      const total = this.state.rangeMax - this.state.rangeMin + 1;
      const pos = num - this.state.rangeMin + 1;
      pct = Math.round((pos / total) * 100);
      label =
        this.state.lang === 'ar'
          ? `${toArabicIndic(pos)} / ${toArabicIndic(total)}`
          : `${pos} / ${total}`;
      this.el.btnPrev.disabled = num <= this.state.rangeMin;
      this.el.btnNext.disabled = num >= this.state.rangeMax;
    } else {
      const total = this.state.randomQueue.length || 10;
      const pos = this.state.randomIndex + 1;
      pct = Math.round((pos / total) * 100);
      label =
        this.state.lang === 'ar'
          ? `${toArabicIndic(pos)} / ${toArabicIndic(total)}`
          : `${pos} / ${total}`;
      this.el.btnPrev.disabled = this.state.randomIndex <= 0;
      this.el.btnNext.disabled = false;
    }
    this.el.progressLabel.textContent = label;
    this.el.progressFill.style.width = `${pct}%`;

    this._renderNumberCard();

    if (!this.speech.isListening) {
      const entry = NUMBER_DATA[num][this.state.lang];
      this._setFeedback(ui.promptSay(entry.word, num), 'neutral');
    }
  }

  _renderNumberCard() {
    const num = this.state.currentNumber;
    const cfg = this.langCfg;
    const data = NUMBER_DATA[num];
    const entry = data[this.state.lang];

    const accentIdx = Math.min(9, Math.floor((num - 1) / 10));
    this.el.numberCard.className = `number-card accent-${accentIdx}`;

    this.el.cardLangBadge.textContent = cfg.name;

    const isMastered = this.state.mastered[this.state.lang].includes(num);
    this.el.cardMasteredBadge.classList.toggle('hidden', !isMastered);
    this.el.cardMasteredBadge.textContent =
      this.state.lang === 'en'
        ? '⭐ Mastered!'
        : this.state.lang === 'ar'
        ? '⭐ متقن!'
        : this.state.lang === 'jv'
        ? '⭐ Wis Bisa!'
        : '⭐ Sudah Bisa!';

    if (this.state.lang === 'ar') {
      this.el.bigNumber.textContent = data.arabicIndic;
      this.el.secondaryNumber.textContent = String(num);
      this.el.secondaryNumber.classList.remove('hidden');
    } else {
      this.el.bigNumber.textContent = String(num);
      this.el.secondaryNumber.classList.add('hidden');
    }

    if (this.state.settings.showWord) {
      this.el.numberWord.textContent = entry.word;
      this.el.numberWord.classList.remove('word-masked');
      if (entry.translit) {
        this.el.numberTranslit.textContent = entry.translit;
        this.el.numberTranslit.classList.remove('hidden');
      } else {
        this.el.numberTranslit.classList.add('hidden');
      }
    } else {
      this.el.numberWord.textContent = '• • • •';
      this.el.numberWord.classList.add('word-masked');
      this.el.numberTranslit.classList.add('hidden');
    }

    this._renderVisualAid(num);
  }

  _renderVisualAid(num) {
    const container = this.el.visualAid;
    const caption = this.el.visualAidCaption;
    const ui = this.langCfg.ui;
    container.innerHTML = '';

    if (num <= 20) {
      for (let i = 1; i <= num; i++) {
        const bead = document.createElement('button');
        bead.type = 'button';
        bead.className = 'count-bead';
        bead.textContent = this.state.lang === 'ar' ? toArabicIndic(i) : String(i);
        bead.addEventListener('click', () => {
          bead.classList.add('tapped');
          this.sfx.playCountTick(i - 1);
          setTimeout(() => bead.classList.remove('tapped'), 350);
        });
        container.appendChild(bead);
      }
      caption.textContent = '';
    } else {
      const tens = Math.floor(num / 10);
      const ones = num % 10;

      const tensWrap = document.createElement('div');
      tensWrap.className = 'tens-group';

      for (let t = 0; t < tens; t++) {
        const rod = document.createElement('div');
        rod.className = 'ten-rod';
        rod.title = '10';
        for (let k = 0; k < 10; k++) {
          rod.appendChild(document.createElement('span'));
        }
        rod.addEventListener('click', () => this.sfx.playCountTick(t));
        tensWrap.appendChild(rod);
      }
      container.appendChild(tensWrap);

      if (ones > 0) {
        const onesWrap = document.createElement('div');
        onesWrap.className = 'ones-group';
        for (let o = 0; o < ones; o++) {
          const cube = document.createElement('div');
          cube.className = 'one-cube';
          cube.addEventListener('click', () => this.sfx.playCountTick(o));
          onesWrap.appendChild(cube);
        }
        container.appendChild(onesWrap);
      }

      const fmt = (v) => (this.state.lang === 'ar' ? toArabicIndic(v) : String(v));
      if (num === 100) {
        caption.textContent = `10 ${ui.tensLabel} • ${ui.hundredLabel}`;
      } else if (ones === 0) {
        caption.textContent = `${fmt(tens)} ${ui.tensLabel}`;
      } else {
        caption.textContent = `${fmt(tens)} ${ui.tensLabel} • ${fmt(ones)} ${ui.onesLabel}`;
      }
    }
  }

  _renderBoard() {
    const ui = this.langCfg.ui;
    const lang = this.state.lang;
    const masteredSet = new Set(this.state.mastered[lang]);

    this.el.boardHint.textContent = ui.boardHint;
    this.el.labelBoardSpeak.textContent = ui.listenSample;
    this.el.labelBoardPractice.textContent = ui.practiceThis;

    this._renderBoardPreview();

    this.el.numberGrid.innerHTML = '';
    for (let n = 1; n <= 100; n++) {
      const tile = document.createElement('button');
      tile.type = 'button';
      const rowIdx = Math.floor((n - 1) / 10);
      tile.className = `grid-tile row-c${rowIdx}`;
      if (n === this.state.boardSelected) tile.classList.add('selected');

      tile.textContent = lang === 'ar' ? toArabicIndic(n) : String(n);

      if (masteredSet.has(n)) {
        const star = document.createElement('span');
        star.className = 'tile-star';
        star.textContent = '⭐';
        tile.appendChild(star);
      }

      tile.addEventListener('click', () => {
        this.sfx.playClick();
        this.state.boardSelected = n;
        this.el.numberGrid.querySelectorAll('.grid-tile.selected').forEach((el) =>
          el.classList.remove('selected')
        );
        tile.classList.add('selected');
        this._renderBoardPreview();
        this.speakNumber(n);
      });

      this.el.numberGrid.appendChild(tile);
    }
  }

  _renderBoardPreview() {
    const n = this.state.boardSelected;
    const data = NUMBER_DATA[n];
    const entry = data[this.state.lang];

    this.el.boardPreviewNum.textContent =
      this.state.lang === 'ar' ? data.arabicIndic : String(n);
    this.el.boardPreviewWord.textContent = entry.word;
    this.el.boardPreviewSub.textContent = entry.translit
      ? `${entry.translit} (${n})`
      : '';
  }

  _populateVoiceSelectors() {
    const selects = [this.el.quickVoiceSelect, this.el.optVoice].filter(Boolean);
    if (selects.length === 0) return;

    const lang = this.state.lang;
    const ui = this.langCfg.ui;
    const neuralVoices = this.speech.getNeuralVoicesForLanguage(lang);
    const matchedBrowser = this.speech.getVoicesForLanguage(lang);
    const otherBrowser = this.speech.getOtherBrowserVoices(lang);
    const currentVal = this.state.settings.voices[lang] || '';

    for (const select of selects) {
      select.innerHTML = '';

      // Auto option (prefers Neural HD)
      const autoOpt = document.createElement('option');
      autoOpt.value = '';
      autoOpt.textContent =
        neuralVoices.length > 0
          ? `✨ ${ui.autoVoiceLabel} (${neuralVoices[0].label})`
          : matchedBrowser.length > 0
          ? `✨ ${ui.autoVoiceLabel} (${matchedBrowser[0].name})`
          : `✨ ${ui.autoVoiceLabel} (${ui.defaultBrowserVoice})`;
      select.appendChild(autoOpt);

      // Group 1: Built-in HD AI Neural Voices
      if (neuralVoices.length > 0) {
        const grp = document.createElement('optgroup');
        grp.label = ui.groupNeural;
        for (const nv of neuralVoices) {
          const opt = document.createElement('option');
          opt.value = `neural:${nv.id}`;
          opt.textContent = nv.label;
          grp.appendChild(opt);
        }
        select.appendChild(grp);
      }

      // Group 2: Custom Parent/Teacher Recording
      const customGrp = document.createElement('optgroup');
      customGrp.label = ui.groupCustom;
      const customOpt = document.createElement('option');
      customOpt.value = 'custom';
      customOpt.textContent = ui.customVoiceOption;
      customGrp.appendChild(customOpt);
      select.appendChild(customGrp);

      // Group 3: Browser Voices matching language
      if (matchedBrowser.length > 0) {
        const grp = document.createElement('optgroup');
        grp.label = ui.groupBrowserLang;
        for (const v of matchedBrowser) {
          const opt = document.createElement('option');
          opt.value = `tts:${v.voiceURI}`;
          opt.textContent = `${v.name} (${v.lang})`;
          grp.appendChild(opt);
        }
        select.appendChild(grp);
      }

      // Group 4: ALL other browser/OS voices
      if (otherBrowser.length > 0) {
        const grp = document.createElement('optgroup');
        grp.label = ui.groupBrowserOther;
        for (const v of otherBrowser) {
          const opt = document.createElement('option');
          opt.value = `tts:${v.voiceURI}`;
          opt.textContent = `${v.name} (${v.lang})`;
          grp.appendChild(opt);
        }
        select.appendChild(grp);
      }

      select.value = currentVal;
    }

    if (neuralVoices.length > 0) {
      this.el.voiceNote.textContent = ui.voiceNoteNeural(neuralVoices.length);
    } else if (matchedBrowser.length === 0) {
      this.el.voiceNote.textContent = ui.noLocalVoiceNote;
    } else {
      this.el.voiceNote.textContent = ui.voicesAvailable(matchedBrowser.length);
    }
  }
}

window.addEventListener('DOMContentLoaded', () => {
  window.__countingGame = new CountingGame();
});
