/**
 * Custom Parent / Teacher Voice Recorder backed by IndexedDB + MediaRecorder.
 * Allows recording authentic voices (e.g. real Jawa Banyumasan / Ibu & Ayah) per number 1..100.
 */

const DB_NAME = 'hitung_ceria_recordings_v1';
const STORE_NAME = 'clips';

export class VoiceRecorder {
  constructor() {
    this._dbPromise = null;
    this._mediaRecorder = null;
    this._stream = null;
    this._chunks = [];
    this._startTime = 0;
    this.isRecording = false;
  }

  isSupported() {
    return (
      typeof window !== 'undefined' &&
      Boolean(navigator.mediaDevices?.getUserMedia) &&
      typeof window.MediaRecorder !== 'undefined'
    );
  }

  _openDB() {
    if (this._dbPromise) return this._dbPromise;
    this._dbPromise = new Promise((resolve, reject) => {
      if (typeof indexedDB === 'undefined') {
        reject(new Error('IndexedDB unavailable'));
        return;
      }
      const req = indexedDB.open(DB_NAME, 1);
      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains(STORE_NAME)) {
          db.createObjectStore(STORE_NAME);
        }
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
    return this._dbPromise;
  }

  _key(lang, num) {
    return `${lang}:${num}`;
  }

  async saveRecording(lang, num, blob) {
    const db = await this._openDB();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      tx.objectStore(STORE_NAME).put(blob, this._key(lang, num));
      tx.oncomplete = () => resolve(true);
      tx.onerror = () => reject(tx.error);
    });
  }

  async getRecording(lang, num) {
    try {
      const db = await this._openDB();
      return await new Promise((resolve, reject) => {
        const tx = db.transaction(STORE_NAME, 'readonly');
        const req = tx.objectStore(STORE_NAME).get(this._key(lang, num));
        req.onsuccess = () => resolve(req.result || null);
        req.onerror = () => reject(req.error);
      });
    } catch {
      return null;
    }
  }

  async deleteRecording(lang, num) {
    const db = await this._openDB();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      tx.objectStore(STORE_NAME).delete(this._key(lang, num));
      tx.oncomplete = () => resolve(true);
      tx.onerror = () => reject(tx.error);
    });
  }

  async listRecordedNumbers(lang) {
    try {
      const db = await this._openDB();
      return await new Promise((resolve, reject) => {
        const tx = db.transaction(STORE_NAME, 'readonly');
        const req = tx.objectStore(STORE_NAME).getAllKeys();
        req.onsuccess = () => {
          const prefix = `${lang}:`;
          const nums = (req.result || [])
            .filter((k) => typeof k === 'string' && k.startsWith(prefix))
            .map((k) => Number(k.slice(prefix.length)))
            .filter((n) => Number.isFinite(n))
            .sort((a, b) => a - b);
          resolve(nums);
        };
        req.onerror = () => reject(req.error);
      });
    } catch {
      return [];
    }
  }

  async clearLanguage(lang) {
    const nums = await this.listRecordedNumbers(lang);
    const db = await this._openDB();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      const store = tx.objectStore(STORE_NAME);
      for (const n of nums) {
        store.delete(this._key(lang, n));
      }
      tx.oncomplete = () => resolve(true);
      tx.onerror = () => reject(tx.error);
    });
  }

  async startRecording() {
    if (!this.isSupported()) {
      throw new Error('unsupported');
    }
    if (this.isRecording) {
      await this.cancelRecording();
    }

    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    this._stream = stream;
    this._chunks = [];

    const preferredTypes = [
      'audio/webm;codecs=opus',
      'audio/webm',
      'audio/mp4',
      'audio/ogg;codecs=opus',
    ];
    let mimeType = '';
    for (const t of preferredTypes) {
      if (MediaRecorder.isTypeSupported?.(t)) {
        mimeType = t;
        break;
      }
    }

    const mr = mimeType ? new MediaRecorder(stream, { mimeType }) : new MediaRecorder(stream);
    this._mediaRecorder = mr;
    this._startTime = Date.now();
    this.isRecording = true;

    mr.ondataavailable = (e) => {
      if (e.data && e.data.size > 0) this._chunks.push(e.data);
    };

    mr.start();
    return true;
  }

  stopRecording() {
    return new Promise((resolve, reject) => {
      if (!this._mediaRecorder || !this.isRecording) {
        resolve(null);
        return;
      }
      const mr = this._mediaRecorder;
      const elapsed = Date.now() - this._startTime;

      mr.onstop = () => {
        const mimeType = mr.mimeType || 'audio/webm';
        const blob = new Blob(this._chunks, { type: mimeType });
        this._cleanupStream();
        resolve({ blob, mimeType, durationMs: elapsed });
      };
      mr.onerror = (err) => {
        this._cleanupStream();
        reject(err);
      };

      this.isRecording = false;
      try {
        mr.stop();
      } catch (e) {
        this._cleanupStream();
        reject(e);
      }
    });
  }

  async cancelRecording() {
    this.isRecording = false;
    if (this._mediaRecorder && this._mediaRecorder.state !== 'inactive') {
      try {
        this._mediaRecorder.stop();
      } catch {
        // ignore
      }
    }
    this._cleanupStream();
  }

  _cleanupStream() {
    this._mediaRecorder = null;
    this._chunks = [];
    if (this._stream) {
      this._stream.getTracks().forEach((t) => t.stop());
      this._stream = null;
    }
  }
}
