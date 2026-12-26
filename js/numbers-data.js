/**
 * Multilingual Number Dictionary (1 to 100) & Speech Matching Engine
 * Languages:
 *  - id: Bahasa Indonesia (id-ID)
 *  - en: English (en-US)
 *  - ar: Bahasa Arab / العربية (ar-SA)
 *  - jv: Jawa Banyumasan / Ngapak (jv-ID with id-ID fallback)
 */

export const LANGUAGES = {
  id: {
    code: 'id',
    name: 'Indonesia',
    shortName: 'ID',
    flag: '🇮🇩',
    badge: 'ID',
    speechLang: 'id-ID',
    ttsLangs: ['id-ID', 'id'],
    dir: 'ltr',
    ui: {
      appTitle: 'Hitung Ceria 1–100',
      subtitle: 'Ayo belajar mengucapkan angka!',
      modes: {
        sequential: 'Berhitung Urut',
        random: 'Tebak Acak',
        board: 'Papan 100',
      },
      rangeLabel: 'Rentang:',
      tapToSpeak: 'Tekan & Ucapkan!',
      listening: 'Mendengarkan...',
      stopListening: 'Berhenti',
      listenSample: 'Dengar Suara',
      nextNumber: 'Angka Berikutnya',
      prevNumber: 'Sebelumnya',
      skipNumber: 'Lewati',
      heardPrefix: 'Terdengar:',
      promptSay: (word, num) => `Ayo ucapkan angka ${num}!`,
      hintSpeak: (word) => `Dengarkan ya: ${word}`,
      correctPhrases: [
        'Hebat! Benar sekali!',
        'Pintar! Kamu benar!',
        'Keren banget! Tepat!',
        'Yey! Luar biasa!',
        'Mantap! Ayo lanjut!',
      ],
      wrongHeardNumber: (heardNum, targetNum) =>
        `Kamu bilang ${heardNum}. Coba ucapkan angka ${targetNum} ya!`,
      wrongGeneric: (targetWord) =>
        `Belum pas, coba ucapkan "${targetWord}" lagi ya!`,
      noSpeechDetected: 'Suaramu belum terdengar. Coba bicara lebih keras ya!',
      micUnsupported:
        'Browser ini belum mendukung pengenalan suara. Gunakan Chrome/Edge atau tombol Uji Ketik di bawah!',
      micDenied:
        'Izin mikrofon belum aktif. Izinkan mikrofon di browser atau gunakan Uji Ketik!',
      roundCompleteTitle: 'Hore! Selesai!',
      roundCompleteSpeak: 'Hore! Kamu hebat sekali, semua selesai!',
      playAgain: 'Main Lagi',
      masteredLabel: 'Dikuasai',
      streakLabel: 'Beruntun',
      scoreLabel: 'Bintang',
      showWord: 'Tampilkan Ejaan',
      autoSpeak: 'Suara Otomatis',
      soundFx: 'Efek Suara',
      speechRate: 'Kecepatan Suara',
      voiceSelect: 'Pilih Suara (TTS)',
      settingsTitle: 'Pengaturan Suara & Game',
      testVoice: 'Tes',
      autoVoiceLabel: 'Otomatis',
      defaultBrowserVoice: 'Default Browser',
      voicesAvailable: (n) => `${n} suara tersedia untuk bahasa ini.`,
      noLocalVoiceNote: 'Suara lokal untuk bahasa ini belum terpasang. Gunakan Chrome/Edge untuk suara terbaik.',
      resetProgress: 'Reset Progres Bahasa Ini',
      voiceLabel: 'Suara:',
      characterLabel: 'Karakter:',
      recordBtn: 'Rekam Suara',
      studioTitle: 'Studio Rekam Suara Sendiri',
      studioSubtitle: 'Rekam suara Ayah/Ibu/Guru untuk tiap angka! Cocok untuk logat daerah asli.',
      preferCustomLabel: 'Utamakan suara rekaman sendiri saat bermain',
      startRecord: 'Mulai Rekam',
      stopRecord: 'Berhenti Rekam',
      playRecording: 'Putar Rekaman',
      deleteRecording: 'Hapus',
      recordedCount: (n) => `${n}/100 angka terekam`,
      recordingStatusReady: 'Tekan tombol merah lalu ucapkan angkanya.',
      recordingStatusActive: 'Sedang merekam... ucapkan angkanya!',
      recordingStatusSaved: 'Rekaman tersimpan! Tekan Putar untuk mengecek.',
      recordingUnsupported: 'Browser ini belum mendukung rekaman mikrofon.',
      recordingDenied: 'Izin mikrofon belum aktif. Izinkan mikrofon untuk merekam.',
      groupNeural: '🌟 Suara AI Neural (HD)',
      groupCustom: '🎙️ Suara Rekaman Sendiri',
      groupBrowserLang: '💻 Suara Browser (Bahasa Ini)',
      groupBrowserOther: '🌍 Semua Suara Browser Lainnya',
      customVoiceOption: '🎙️ Suara Rekaman Sendiri (Fallback AI)',
      voiceNoteNeural: (n) => `${n} suara AI Neural HD + suara browser & rekaman sendiri tersedia!`,
      simulatePlaceholder: 'Ketik jawaban suara (contoh: dua puluh lima / 25)',
      simulateBtn: 'Cek',
      simulateToggle: 'Uji Ketik',
      boardHint: 'Ketuk angka untuk mendengar, atau klik "Latih" untuk mengucapkan!',
      practiceThis: 'Latih Angka Ini',
      tensLabel: 'puluhan',
      onesLabel: 'satuan',
      hundredLabel: 'seratus',
    },
  },
  en: {
    code: 'en',
    name: 'English',
    shortName: 'EN',
    flag: '🇬🇧',
    badge: 'EN',
    speechLang: 'en-US',
    ttsLangs: ['en-US', 'en-GB', 'en'],
    dir: 'ltr',
    ui: {
      appTitle: 'Happy Count 1–100',
      subtitle: "Let's practice saying numbers!",
      modes: {
        sequential: 'Count in Order',
        random: 'Random Quiz',
        board: '100 Board',
      },
      rangeLabel: 'Range:',
      tapToSpeak: 'Tap & Say It!',
      listening: 'Listening...',
      stopListening: 'Stop',
      listenSample: 'Hear Number',
      nextNumber: 'Next Number',
      prevNumber: 'Previous',
      skipNumber: 'Skip',
      heardPrefix: 'I heard:',
      promptSay: (word, num) => `Say the number ${num}!`,
      hintSpeak: (word) => `Listen closely: ${word}`,
      correctPhrases: [
        'Awesome! You got it!',
        'Great job! That is right!',
        'Super star! Well done!',
        'Yay! Spot on!',
        'Fantastic! Keep going!',
      ],
      wrongHeardNumber: (heardNum, targetNum) =>
        `I heard ${heardNum}. Try saying ${targetNum}!`,
      wrongGeneric: (targetWord) =>
        `Almost! Try saying "${targetWord}" again!`,
      noSpeechDetected: "I didn't hear anything. Try speaking a bit louder!",
      micUnsupported:
        'Speech recognition is not supported in this browser. Try Chrome/Edge or use Type Test below!',
      micDenied:
        'Microphone permission is blocked. Allow mic access or use Type Test!',
      roundCompleteTitle: 'Hooray! All Done!',
      roundCompleteSpeak: 'Hooray! You did an amazing job!',
      playAgain: 'Play Again',
      masteredLabel: 'Mastered',
      streakLabel: 'Streak',
      scoreLabel: 'Stars',
      showWord: 'Show Spelling',
      autoSpeak: 'Auto Prompt Voice',
      soundFx: 'Sound Effects',
      speechRate: 'Voice Speed',
      voiceSelect: 'Choose Voice (TTS)',
      settingsTitle: 'Voice & Game Settings',
      testVoice: 'Test',
      autoVoiceLabel: 'Auto',
      defaultBrowserVoice: 'Browser Default',
      voicesAvailable: (n) => `${n} voice(s) available for this language.`,
      noLocalVoiceNote: 'No local voice installed for this language. Use Chrome/Edge for best voices.',
      resetProgress: 'Reset Progress for This Language',
      voiceLabel: 'Voice:',
      characterLabel: 'Character:',
      recordBtn: 'Record Voice',
      studioTitle: 'Custom Voice Recording Studio',
      studioSubtitle: "Record mom, dad, or teacher's real voice for any number 1–100!",
      preferCustomLabel: 'Automatically use my recorded voice when available',
      startRecord: 'Start Recording',
      stopRecord: 'Stop Recording',
      playRecording: 'Play Recording',
      deleteRecording: 'Delete',
      recordedCount: (n) => `${n}/100 recorded`,
      recordingStatusReady: 'Tap the red button and say the number clearly.',
      recordingStatusActive: 'Recording... say the number now!',
      recordingStatusSaved: 'Saved! Tap Play to hear your recording.',
      recordingUnsupported: 'Microphone recording is not supported in this browser.',
      recordingDenied: 'Microphone access was denied. Allow mic permission to record.',
      groupNeural: '🌟 AI Neural Voices (HD)',
      groupCustom: '🎙️ My Recorded Voice',
      groupBrowserLang: '💻 Browser Voices (This Language)',
      groupBrowserOther: '🌍 All Other Browser Voices',
      customVoiceOption: '🎙️ My Recorded Voice (AI Fallback)',
      voiceNoteNeural: (n) => `${n} HD AI Neural voices + browser voices & custom recording ready!`,
      simulatePlaceholder: 'Type spoken answer (e.g. twenty five / 25)',
      simulateBtn: 'Check',
      simulateToggle: 'Type Test',
      boardHint: 'Tap any number to hear it, or press "Practice" to speak it!',
      practiceThis: 'Practice This',
      tensLabel: 'tens',
      onesLabel: 'ones',
      hundredLabel: 'one hundred',
    },
  },
  ar: {
    code: 'ar',
    name: 'العربية (Arab)',
    shortName: 'AR',
    flag: '🇸🇦',
    badge: 'AR',
    speechLang: 'ar-SA',
    ttsLangs: ['ar-SA', 'ar-EG', 'ar-AE', 'ar'],
    dir: 'rtl',
    ui: {
      appTitle: 'هَيَّا نَعُدّ ١–١٠٠',
      subtitle: 'تَعَلَّمْ نُطْقَ الأَرْقَامِ بِالْعَرَبِيَّة!',
      modes: {
        sequential: 'العدّ بالترتيب',
        random: 'تحدّي عشوائي',
        board: 'لوحة ١٠٠',
      },
      rangeLabel: 'النطاق:',
      tapToSpeak: 'اضغط وتكلم!',
      listening: 'أستمع إليك...',
      stopListening: 'إيقاف',
      listenSample: 'استمع للنطق',
      nextNumber: 'الرقم التالي',
      prevNumber: 'السابق',
      skipNumber: 'تخطّي',
      heardPrefix: 'سمعت:',
      promptSay: (word, num) => `انطق الرقم ${word}`,
      hintSpeak: (word) => `استمع جيداً: ${word}`,
      correctPhrases: [
        'أحسنت! إجابة صحيحة!',
        'ممتاز! رائع جداً!',
        'بطل! إجابة موفقة!',
        'أبدعت! استمر هكذا!',
      ],
      wrongHeardNumber: (heardNum, targetNum) =>
        `سمعتُ ${toArabicIndic(heardNum)}. حاول نطق الرقم ${toArabicIndic(targetNum)}!`,
      wrongGeneric: (targetWord) =>
        `حاول مرة أخرى! قل "${targetWord}"`,
      noSpeechDetected: 'لم أسمع صوتك. تحدث بصوت أعلى قليلاً!',
      micUnsupported:
        'المتصفح لا يدعم التعرف على الصوت. استخدم Chrome أو جرب الكتابة بالأسفل!',
      micDenied:
        'لم يتم السماح بالميكروفون. اسمح بالوصول أو استخدم اختبار الكتابة!',
      roundCompleteTitle: 'أحسنت! انتهيت!',
      roundCompleteSpeak: 'أحسنت! رائع جداً! لقد أنهيت التحدي!',
      playAgain: 'العب مجدداً',
      masteredLabel: 'متقن',
      streakLabel: 'متتالي',
      scoreLabel: 'نجوم',
      showWord: 'إظهار الكلمة',
      autoSpeak: 'نطق تلقائي',
      soundFx: 'المؤثرات الصوتية',
      speechRate: 'سرعة الصوت',
      voiceSelect: 'اختيار الصوت (TTS)',
      settingsTitle: 'إعدادات الصوت واللعبة',
      testVoice: 'تجربة',
      autoVoiceLabel: 'تلقائي',
      defaultBrowserVoice: 'الافتراضي للمتصفح',
      voicesAvailable: (n) => `يتوفر ${toArabicIndic(n)} صوت لهذه اللغة.`,
      noLocalVoiceNote: 'لم يتم تثبيت صوت عربي محلي. يُنصح باستخدام Chrome أو Edge.',
      resetProgress: 'إعادة تعيين تقدم هذه اللغة',
      voiceLabel: 'الصوت:',
      characterLabel: 'الشخصية:',
      recordBtn: 'سجّل صوتك',
      studioTitle: 'استوديو تسجيل الصوت الشخصي',
      studioSubtitle: 'سجّل صوت الأب أو الأم أو المعلّم لكل رقم من ١ إلى ١٠٠!',
      preferCustomLabel: 'استخدام صوتي المسجّل تلقائياً عند توفره',
      startRecord: 'ابدأ التسجيل',
      stopRecord: 'إيقاف التسجيل',
      playRecording: 'تشغيل التسجيل',
      deleteRecording: 'حذف',
      recordedCount: (n) => `تم تسجيل ${toArabicIndic(n)}/١٠٠`,
      recordingStatusReady: 'اضغط الزر الأحمر ثم انطق الرقم بوضوح.',
      recordingStatusActive: 'جارٍ التسجيل... انطق الرقم الآن!',
      recordingStatusSaved: 'تم الحفظ! اضغط تشغيل للاستماع.',
      recordingUnsupported: 'المتصفح لا يدعم تسجيل الميكروفون.',
      recordingDenied: 'تم رفض إذن الميكروفون. اسمح بالوصول للتسجيل.',
      groupNeural: '🌟 أصوات الذكاء الاصطناعي (HD)',
      groupCustom: '🎙️ صوتي المسجّل',
      groupBrowserLang: '💻 أصوات المتصفح (هذه اللغة)',
      groupBrowserOther: '🌍 جميع أصوات المتصفح الأخرى',
      customVoiceOption: '🎙️ صوتي المسجّل (مع بديل AI)',
      voiceNoteNeural: (n) => `يتوفر ${toArabicIndic(n)} صوت ذكاء اصطناعي عالي الجودة + أصوات المتصفح والتسجيل الشخصي!`,
      simulatePlaceholder: 'اكتب الرقم منطوقاً (مثال: خمسة وعشرون أو 25)',
      simulateBtn: 'تحقق',
      simulateToggle: 'اختبار كتابي',
      boardHint: 'اضغط على أي رقم للاستماع إليه، أو اضغط "تدرّب" لنطقه!',
      practiceThis: 'تدرّب على هذا الرقم',
      tensLabel: 'عشرات',
      onesLabel: 'آحاد',
      hundredLabel: 'مئة',
    },
  },
  jv: {
    code: 'jv',
    name: 'Banyumasan',
    shortName: 'NGAPAK',
    flag: '🎭',
    badge: 'BMS',
    // Google Chrome supports jv-ID for recognition; for TTS, id-ID preserves the authentic Ngapak /a/ vowel!
    speechLang: 'jv-ID',
    fallbackSpeechLang: 'id-ID',
    ttsLangs: ['id-ID', 'jv-ID', 'id'],
    dir: 'ltr',
    ui: {
      appTitle: 'Ngitung Ceria 1–100',
      subtitle: 'Ayo sinau ngomong angka basa Banyumasan!',
      modes: {
        sequential: 'Ngitung Urut',
        random: 'Bedhekan Acak',
        board: 'Papan 100',
      },
      rangeLabel: 'Rentang:',
      tapToSpeak: 'Pencet & Ngomong!',
      listening: 'Lagi ngrungokna...',
      stopListening: 'Mandheg',
      listenSample: 'Rungokna Swara',
      nextNumber: 'Angka Sateruse',
      prevNumber: 'Sadurunge',
      skipNumber: 'Liwati',
      heardPrefix: 'Keprungu:',
      promptSay: (word) => `Jajal ngomong angka ${word}!`,
      hintSpeak: (word) => `Rungokna disit ya: ${word}`,
      correctPhrases: [
        'Bener banget! Pinter temen kowe!',
        'Mantap pol! Bener!',
        'Jos gandos! Pinter banget!',
        'Wah hebat temen, bener!',
        'Top markotop! Ayo lanjut!',
      ],
      wrongHeardNumber: (heardNum, targetNum) =>
        `Kowe mau ngomong ${heardNum}. Jajal ngomong angka ${targetNum} maning ya!`,
      wrongGeneric: (targetWord) =>
        `Urung pas, jajal ngomong "${targetWord}" maning ya!`,
      noSpeechDetected: 'Swaramu urung keprungu. Jajal sing banter sithik ya!',
      micUnsupported:
        'Browser kiye urung ndukung swara. Nganggo Chrome/Edge utawa tombol Uji Ketik bae!',
      micDenied:
        'Izin mikrofon urung dibukak. Bukak izin mikrofon utawa nganggo Uji Ketik!',
      roundCompleteTitle: 'Hore! Rampung Kabeh!',
      roundCompleteSpeak: 'Hore! Rampung kabeh! Kowe pinter pol!',
      playAgain: 'Dolanan Maning',
      masteredLabel: 'Wis Bisa',
      streakLabel: 'Urut Bener',
      scoreLabel: 'Lintang',
      showWord: 'Tuduhna Ejaan',
      autoSpeak: 'Swara Otomatis',
      soundFx: 'Efek Swara',
      speechRate: 'Kacepetan Swara',
      voiceSelect: 'Pilih Swara (TTS)',
      settingsTitle: 'Setelan Swara & Dolanan',
      testVoice: 'Jajal',
      autoVoiceLabel: 'Otomatis',
      defaultBrowserVoice: 'Default Browser',
      voicesAvailable: (n) => `${n} swara wis siap nggo basa kiye.`,
      noLocalVoiceNote: 'Swara lokal urung dipasang. Nganggo Chrome/Edge ben swarane paling pas.',
      resetProgress: 'Reset Progres Basa Kiye',
      voiceLabel: 'Swara:',
      characterLabel: 'Karakter:',
      recordBtn: 'Rekam Swara',
      studioTitle: 'Studio Rekam Swara Dewek',
      studioSubtitle: 'Rekam swara Bapak/Ibu/Mbah nganggo logat Banyumasan asli!',
      preferCustomLabel: 'Utamakna swara rekaman dewek nek wis ana',
      startRecord: 'Mulai Rekam',
      stopRecord: 'Mandheg Rekam',
      playRecording: 'Puter Rekaman',
      deleteRecording: 'Busak',
      recordedCount: (n) => `${n}/100 angka wis direkam`,
      recordingStatusReady: 'Pencet tombol abang terus ngomong angkane.',
      recordingStatusActive: 'Lagi ngrekam... ayo ngomong angkane!',
      recordingStatusSaved: 'Rekaman kesimpen! Pencet Puter ben krungu.',
      recordingUnsupported: 'Browser kiye urung ndukung rekam mikrofon.',
      recordingDenied: 'Izin mikrofon urung dibukak. Bukak disit ben teyeng ngrekam.',
      groupNeural: '🌟 Swara AI Neural (HD)',
      groupCustom: '🎙️ Swara Rekaman Dewek',
      groupBrowserLang: '💻 Swara Browser (Basa Kiye)',
      groupBrowserOther: '🌍 Kabeh Swara Browser Liyane',
      customVoiceOption: '🎙️ Swara Rekaman Dewek (Cadangan AI)',
      voiceNoteNeural: (n) => `${n} swara AI Neural HD + swara browser & rekaman dewek siap dienggo!`,
      simulatePlaceholder: 'Ketik swara (contoh: selawe / seket / 25)',
      simulateBtn: 'Cek',
      simulateToggle: 'Uji Ketik',
      boardHint: 'Pencet angka ben krungu swarane, utawa pencet "Latihan" ben ngomong!',
      practiceThis: 'Latihan Angka Kiye',
      tensLabel: 'puluhan',
      onesLabel: 'satuan',
      hundredLabel: 'satus',
    },
  },
};

export function toArabicIndic(num) {
  const digits = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩'];
  return String(num).replace(/\d/g, (d) => digits[Number(d)]);
}

export function fromArabicIndic(str) {
  const map = {
    '٠': '0', '١': '1', '٢': '2', '٣': '3', '٤': '4',
    '٥': '5', '٦': '6', '٧': '7', '٨': '8', '٩': '9',
  };
  return str.replace(/[٠-٩]/g, (c) => map[c] || c);
}

// ---------- INDONESIAN (1-100) ----------
const ID_UNITS = [
  '', 'satu', 'dua', 'tiga', 'empat', 'lima', 'enam', 'tujuh', 'delapan', 'sembilan',
];

function buildIndonesian(n) {
  if (n === 100) return 'seratus';
  if (n < 10) return ID_UNITS[n];
  if (n === 10) return 'sepuluh';
  if (n === 11) return 'sebelas';
  if (n < 20) return `${ID_UNITS[n - 10]} belas`;
  const tens = Math.floor(n / 10);
  const ones = n % 10;
  return ones === 0 ? `${ID_UNITS[tens]} puluh` : `${ID_UNITS[tens]} puluh ${ID_UNITS[ones]}`;
}

function buildIndonesianAliases(n) {
  const canonical = buildIndonesian(n);
  const set = new Set([canonical, String(n)]);
  if (canonical.includes('delapan')) {
    set.add(canonical.replace(/delapan/g, 'lapan'));
  }
  if (n === 100) {
    set.add('satu ratus');
    set.add('ratus');
  }
  if (n === 11) set.add('satu belas');
  if (n === 10) set.add('satu puluh');
  // Without spaces for ASR concatenation like "duapuluh"
  set.add(canonical.replace(/\s+/g, ''));
  return [...set];
}

// ---------- ENGLISH (1-100) ----------
const EN_ONES = [
  '', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine',
  'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen',
  'seventeen', 'eighteen', 'nineteen',
];
const EN_TENS = [
  '', '', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety',
];

function buildEnglish(n) {
  if (n === 100) return 'one hundred';
  if (n < 20) return EN_ONES[n];
  const tens = Math.floor(n / 10);
  const ones = n % 10;
  return ones === 0 ? EN_TENS[tens] : `${EN_TENS[tens]}-${EN_ONES[ones]}`;
}

const EN_HOMOPHONES = {
  1: ['won', 'wan'],
  2: ['to', 'too', 'tu'],
  3: ['tree', 'free'],
  4: ['for', 'fore', 'pour'],
  5: ['fife'],
  6: ['sicks', 'sex', 'siks'],
  7: ['sven'],
  8: ['ate', 'ait'],
  9: ['nein', 'nigh'],
  10: ['tin', 'tan'],
  14: ['four teen'],
  40: ['fourty'],
  100: ['a hundred', 'hundred', '1 hundred'],
};

function buildEnglishAliases(n) {
  const canonical = buildEnglish(n);
  const spaced = canonical.replace(/-/g, ' ');
  const set = new Set([canonical, spaced, canonical.replace(/[-\s]+/g, ''), String(n)]);
  if (EN_HOMOPHONES[n]) {
    EN_HOMOPHONES[n].forEach((h) => set.add(h));
  }
  if (n > 20 && n < 100) {
    const tens = Math.floor(n / 10);
    const ones = n % 10;
    if (tens === 4) {
      set.add(ones === 0 ? 'fourty' : `fourty ${EN_ONES[ones]}`);
    }
    if (ones > 0 && EN_HOMOPHONES[ones]) {
      EN_HOMOPHONES[ones].forEach((h) => set.add(`${EN_TENS[tens]} ${h}`));
    }
  }
  return [...set];
}

// ---------- ARABIC (1-100) ----------
const AR_UNITS = [
  '', 'واحد', 'اثنان', 'ثلاثة', 'أربعة', 'خمسة', 'ستة', 'سبعة', 'ثمانية', 'تسعة',
];
const AR_UNITS_LATIN = [
  '', 'Wāḥid', 'Ithnān', 'Thalāthah', "Arba'ah", 'Khamsah', 'Sittah', "Sab'ah", 'Thamāniyah', "Tis'ah",
];
const AR_TENS = [
  '', 'عشرة', 'عشرون', 'ثلاثون', 'أربعون', 'خمسون', 'ستون', 'سبعون', 'ثمانون', 'تسعون',
];
const AR_TENS_LATIN = [
  '', "'Asharah", "'Ishrūn", 'Thalāthūn', "Arba'ūn", 'Khamsūn', 'Sittūn', "Sab'ūn", 'Thamānūn', "Tis'ūn",
];

const AR_TEENS = {
  11: ['أحد عشر', "Aḥada 'ashar"],
  12: ['اثنا عشر', "Ithnā 'ashar"],
  13: ['ثلاثة عشر', "Thalāthata 'ashar"],
  14: ['أربعة عشر', "Arba'ata 'ashar"],
  15: ['خمسة عشر', "Khamsata 'ashar"],
  16: ['ستة عشر', "Sittata 'ashar"],
  17: ['سبعة عشر', "Sab'ata 'ashar"],
  18: ['ثمانية عشر', "Thamāniyata 'ashar"],
  19: ['تسعة عشر', "Tis'ata 'ashar"],
};

function buildArabic(n) {
  if (n === 100) return { word: 'مئة', translit: "Mi'ah" };
  if (n < 10) return { word: AR_UNITS[n], translit: AR_UNITS_LATIN[n] };
  if (n === 10) return { word: AR_TENS[1], translit: AR_TENS_LATIN[1] };
  if (n < 20) return { word: AR_TEENS[n][0], translit: AR_TEENS[n][1] };
  const tens = Math.floor(n / 10);
  const ones = n % 10;
  if (ones === 0) {
    return { word: AR_TENS[tens], translit: AR_TENS_LATIN[tens] };
  }
  return {
    word: `${AR_UNITS[ones]} و${AR_TENS[tens]}`,
    translit: `${AR_UNITS_LATIN[ones]} wa ${AR_TENS_LATIN[tens].toLowerCase()}`,
  };
}

const AR_UNIT_VARIANTS = {
  1: ['واحد', 'احد', 'واحدة'],
  2: ['اثنان', 'اثنين', 'اتنين', 'تنين', 'إثنان', 'إثنين'],
  3: ['ثلاثة', 'ثلاثه', 'تلاتة', 'تلاته', 'ثلاث', 'تلات'],
  4: ['أربعة', 'اربعة', 'اربعه', 'أربع', 'اربع'],
  5: ['خمسة', 'خمسه', 'خمس'],
  6: ['ستة', 'سته', 'ست'],
  7: ['سبعة', 'سبعه', 'سبع'],
  8: ['ثمانية', 'ثمانيه', 'تمانية', 'تمانيه', 'ثماني', 'تماني', 'ثمان'],
  9: ['تسعة', 'تسعه', 'تسع'],
};

const AR_TENS_VARIANTS = {
  1: ['عشرة', 'عشره', 'عشر'],
  2: ['عشرون', 'عشرين'],
  3: ['ثلاثون', 'ثلاثين', 'تلاتون', 'تلاتين'],
  4: ['أربعون', 'اربعون', 'أربعين', 'اربعين'],
  5: ['خمسون', 'خمسين'],
  6: ['ستون', 'ستين'],
  7: ['سبعون', 'سبعين'],
  8: ['ثمانون', 'ثمانين', 'تمانون', 'تمانين'],
  9: ['تسعون', 'تسعين'],
};

const AR_TEEN_COLLOQUIAL = {
  11: ['احد عشر', 'احدى عشر', 'إحدى عشر', 'حداشر', 'احداشر', 'حدعشر', 'احدعشر'],
  12: ['اثنا عشر', 'اثني عشر', 'اثنى عشر', 'اتناشر', 'طناشر', 'اثناعشر', 'اتنعشر'],
  13: ['ثلاثة عشر', 'تلاتة عشر', 'تلتعشر', 'تلاتاشر', 'ثلاث عشر'],
  14: ['أربعة عشر', 'اربعة عشر', 'اربعتاشر', 'اربعطاشر', 'اربع عشر'],
  15: ['خمسة عشر', 'خمستاشر', 'خمسطاشر', 'خمس عشر'],
  16: ['ستة عشر', 'ستاشر', 'ستطاشر', 'ست عشر'],
  17: ['سبعة عشر', 'سبعتاشر', 'سبعطاشر', 'سبع عشر'],
  18: ['ثمانية عشر', 'تمانية عشر', 'تمنتاشر', 'تمنطاشر', 'ثماني عشر'],
  19: ['تسعة عشر', 'تسعتاشر', 'تسعطاشر', 'تسع عشر'],
};

function buildArabicAliases(n) {
  const { word, translit } = buildArabic(n);
  const set = new Set([word, String(n), toArabicIndic(n), translit.toLowerCase()]);
  if (n === 100) {
    ['مئة', 'مائة', 'مية', 'ميه', 'ماية', 'مايه', 'مئه', 'miah', 'miyah'].forEach((v) => set.add(v));
  } else if (n < 10) {
    AR_UNIT_VARIANTS[n].forEach((v) => set.add(v));
  } else if (n === 10) {
    AR_TENS_VARIANTS[1].forEach((v) => set.add(v));
  } else if (n < 20) {
    AR_TEEN_COLLOQUIAL[n].forEach((v) => set.add(v));
  } else {
    const tens = Math.floor(n / 10);
    const ones = n % 10;
    if (ones === 0) {
      AR_TENS_VARIANTS[tens].forEach((v) => set.add(v));
    } else {
      for (const u of AR_UNIT_VARIANTS[ones]) {
        for (const t of AR_TENS_VARIANTS[tens]) {
          set.add(`${u} و${t}`);
          set.add(`${u} و ${t}`);
        }
      }
    }
  }
  return [...set];
}

// ---------- JAWA BANYUMASAN / NGAPAK (1-100) ----------
// Authentic Banyumasan uses open /a/ (lima, sanga, limalas, sangalas, sangalikur, sangang puluh)
// and classic Javanese tens/twenties (selikur..sangalikur, selawe, seket, sewidak, satus).
const JV_UNITS = [
  '', 'siji', 'loro', 'telu', 'papat', 'lima', 'enem', 'pitu', 'wolu', 'sanga',
];
const JV_TEENS = {
  10: 'sepuluh',
  11: 'sewelas',
  12: 'rolas',
  13: 'telulas',
  14: 'patbelas',
  15: 'limalas',
  16: 'nembelas',
  17: 'pitulas',
  18: 'wolulas',
  19: 'sangalas',
};
const JV_TWENTIES = {
  20: 'rong puluh',
  21: 'selikur',
  22: 'rolikur',
  23: 'telulikur',
  24: 'patlikur',
  25: 'selawe',
  26: 'nemlikur',
  27: 'pitulikur',
  28: 'wolulikur',
  29: 'sangalikur',
};
const JV_TENS = {
  3: 'telung puluh',
  4: 'patang puluh',
  5: 'seket',
  6: 'sewidak',
  7: 'pitung puluh',
  8: 'wolung puluh',
  9: 'sangang puluh',
};

function buildBanyumasan(n) {
  if (n === 100) return 'satus';
  if (n < 10) return JV_UNITS[n];
  if (n < 20) return JV_TEENS[n];
  if (n < 30) return JV_TWENTIES[n];
  const tens = Math.floor(n / 10);
  const ones = n % 10;
  return ones === 0 ? JV_TENS[tens] : `${JV_TENS[tens]} ${JV_UNITS[ones]}`;
}

const JV_UNIT_VARIANTS = {
  1: ['siji'],
  2: ['loro', 'lora'],
  3: ['telu', 'telo'],
  4: ['papat'],
  5: ['lima', 'limo'],
  6: ['enem', 'nem'],
  7: ['pitu'],
  8: ['wolu'],
  9: ['sanga', 'songo', 'sango'],
};

function buildBanyumasanAliases(n) {
  const canonical = buildBanyumasan(n);
  const set = new Set([canonical, canonical.replace(/\s+/g, ''), String(n)]);

  if (n === 100) {
    ['satus', 'setus', 'sak atus'].forEach((v) => set.add(v));
  } else if (n < 10) {
    JV_UNIT_VARIANTS[n].forEach((v) => set.add(v));
  } else if (n === 10) {
    ['sepuluh', 'sapuluh', 'puluh'].forEach((v) => set.add(v));
  } else if (n < 20) {
    // Include spaced & Jogja/Solo ASR variants so speech recognition never unfairly fails
    const extra = {
      11: ['sewelas', 'sawelas', 'se welas'],
      12: ['rolas', 'ro las', 'loro las'],
      13: ['telulas', 'telu las', 'telu belas'],
      14: ['patbelas', 'pat belas', 'papat belas', 'patlas'],
      15: ['limalas', 'limolas', 'lima las', 'limo las', 'lima belas'],
      16: ['nembelas', 'nem belas', 'enem belas', 'nemlas'],
      17: ['pitulas', 'pitu las', 'pitu belas'],
      18: ['wolulas', 'wolu las', 'wolu belas'],
      19: ['sangalas', 'songolas', 'sanga las', 'songo las'],
    };
    extra[n].forEach((v) => set.add(v));
  } else if (n === 20) {
    ['rong puluh', 'rongpuluh', 'kalih dasa'].forEach((v) => set.add(v));
  } else if (n < 30) {
    const ones = n % 10;
    const extra = {
      21: ['selikur', 'salikur', 'se likur'],
      22: ['rolikur', 'ro likur'],
      23: ['telulikur', 'telu likur'],
      24: ['patlikur', 'pat likur', 'papat likur'],
      25: ['selawe', 'salawe', 'selawi', 'se lawe', 'selawe'],
      26: ['nemlikur', 'nem likur', 'enem likur'],
      27: ['pitulikur', 'pitu likur'],
      28: ['wolulikur', 'wolu likur'],
      29: ['sangalikur', 'songolikur', 'sanga likur', 'songo likur'],
    };
    extra[n].forEach((v) => set.add(v));
    // Also accept "rong puluh + unit" if a child counts regularly
    JV_UNIT_VARIANTS[ones].forEach((u) => set.add(`rong puluh ${u}`));
  } else {
    const tens = Math.floor(n / 10);
    const ones = n % 10;
    const tensVariants = {
      3: ['telung puluh', 'telungpuluh'],
      4: ['patang puluh', 'patangpuluh'],
      5: ['seket', 'saket', 'limang puluh', 'limangpuluh'],
      6: ['sewidak', 'swidak', 'suwidak', 'sawidak', 'enem puluh', 'nem puluh'],
      7: ['pitung puluh', 'pitungpuluh'],
      8: ['wolung puluh', 'wolungpuluh'],
      9: ['sangang puluh', 'songong puluh', 'sangangpuluh'],
    };
    for (const tv of tensVariants[tens]) {
      if (ones === 0) {
        set.add(tv);
      } else {
        for (const uv of JV_UNIT_VARIANTS[ones]) {
          set.add(`${tv} ${uv}`);
        }
      }
    }
  }
  return [...set];
}

// ---------- PRECOMPUTED DICTIONARY FOR 1..100 ----------
export const NUMBER_DATA = {};

for (let n = 1; n <= 100; n++) {
  const ar = buildArabic(n);
  NUMBER_DATA[n] = {
    value: n,
    arabicIndic: toArabicIndic(n),
    id: {
      word: buildIndonesian(n),
      tts: buildIndonesian(n),
      aliases: buildIndonesianAliases(n),
    },
    en: {
      word: buildEnglish(n),
      tts: buildEnglish(n),
      aliases: buildEnglishAliases(n),
    },
    ar: {
      word: ar.word,
      tts: ar.word,
      translit: ar.translit,
      aliases: buildArabicAliases(n),
    },
    jv: {
      word: buildBanyumasan(n),
      tts: buildBanyumasan(n),
      aliases: buildBanyumasanAliases(n),
    },
  };
}

// ---------- NORMALIZATION & SPEECH MATCHING ----------
export function normalizeText(raw, lang) {
  if (!raw) return '';
  let text = String(raw).trim().toLowerCase();
  text = fromArabicIndic(text);

  if (lang === 'ar') {
    // Strip Arabic diacritics (tashkeel), tatweel, and unify alef/teh marbuta/alef maksura
    text = text
      .replace(/[\u064B-\u065F\u0670\u0640]/g, '')
      .replace(/[أإآٱ]/g, 'ا')
      .replace(/ة/g, 'ه')
      .replace(/ى/g, 'ي')
      .replace(/[^\u0600-\u06FFa-z0-9\s]/g, ' ');
  } else {
    // Normalize accents (é -> e) and remove punctuation
    text = text
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[-_.,!?'"()]/g, ' ')
      .replace(/[^a-z0-9\s]/g, ' ');
  }

  return text.replace(/\s+/g, ' ').trim();
}

// Build fast lookup maps per language: normalized alias -> number
const ALIAS_MAP = { id: new Map(), en: new Map(), ar: new Map(), jv: new Map() };

for (const lang of Object.keys(ALIAS_MAP)) {
  // Insert longer/higher-specificity aliases cleanly; exact match preferred
  for (let n = 1; n <= 100; n++) {
    for (const alias of NUMBER_DATA[n][lang].aliases) {
      const norm = normalizeText(alias, lang);
      if (norm && !ALIAS_MAP[lang].has(norm)) {
        ALIAS_MAP[lang].set(norm, n);
      }
    }
  }
}

// Strip filler words kids often say before a number (e.g. "angka lima", "number five", "الرقم خمسة")
const FILLERS = {
  id: ['angka', 'nomor', 'nomer', 'ini', 'adalah', 'itu', 'ya', 'kak', 'bu', 'pak'],
  en: ['number', 'the', 'it', 'is', 'its', 'that', 'a', 'um', 'uh'],
  ar: ['رقم', 'الرقم', 'عدد', 'العدد', 'هو', 'هي', 'هذا'],
  jv: ['angka', 'nomer', 'nomor', 'kiye', 'kuwe', 'ya', 'iki', 'iku'],
};

function stripFillers(normText, lang) {
  const words = normText.split(' ').filter(Boolean);
  const fillerSet = new Set(FILLERS[lang].map((f) => normalizeText(f, lang)));
  const cleaned = words.filter((w) => !fillerSet.has(w));
  return cleaned.join(' ').trim();
}

/**
 * Evaluate one or more speech recognition alternatives against targetNumber (1..100).
 * Returns:
 *   { isCorrect: boolean, detectedNumber: number | null, matchedTranscript: string, bestTranscript: string }
 */
export function evaluateSpokenAnswer(transcriptsInput, targetNumber, lang) {
  const transcripts = Array.isArray(transcriptsInput)
    ? transcriptsInput.filter(Boolean)
    : [transcriptsInput].filter(Boolean);

  if (transcripts.length === 0) {
    return {
      isCorrect: false,
      detectedNumber: null,
      matchedTranscript: '',
      bestTranscript: '',
    };
  }

  const targetAliases = new Set(
    NUMBER_DATA[targetNumber][lang].aliases.map((a) => normalizeText(a, lang))
  );

  // Pass 1: Check if ANY alternative directly matches the target number!
  for (const raw of transcripts) {
    const norm = normalizeText(raw, lang);
    const cleaned = stripFillers(norm, lang);

    if (targetAliases.has(norm) || (cleaned && targetAliases.has(cleaned))) {
      return {
        isCorrect: true,
        detectedNumber: targetNumber,
        matchedTranscript: raw,
        bestTranscript: raw,
      };
    }

    // Check explicit standalone digits inside the transcript (e.g. "angka 25" or "25")
    const digitMatches = norm.match(/\b\d{1,3}\b/g);
    if (digitMatches && digitMatches.length === 1 && Number(digitMatches[0]) === targetNumber) {
      return {
        isCorrect: true,
        detectedNumber: targetNumber,
        matchedTranscript: raw,
        bestTranscript: raw,
      };
    }
  }

  // Pass 2: Check if a substring phrase inside a longer sentence matches a known number (prefer longest match)
  let detectedOther = null;
  const bestTranscript = transcripts[0];

  for (const raw of transcripts) {
    const norm = normalizeText(raw, lang);
    const cleaned = stripFillers(norm, lang);

    // Direct lookup in language alias map
    if (ALIAS_MAP[lang].has(norm)) {
      const val = ALIAS_MAP[lang].get(norm);
      if (val === targetNumber) {
        return { isCorrect: true, detectedNumber: val, matchedTranscript: raw, bestTranscript: raw };
      }
      if (detectedOther === null) detectedOther = val;
      continue;
    }
    if (cleaned && ALIAS_MAP[lang].has(cleaned)) {
      const val = ALIAS_MAP[lang].get(cleaned);
      if (val === targetNumber) {
        return { isCorrect: true, detectedNumber: val, matchedTranscript: raw, bestTranscript: raw };
      }
      if (detectedOther === null) detectedOther = val;
      continue;
    }

    // Check digits in transcript
    const digitMatches = norm.match(/\b\d{1,3}\b/g);
    if (digitMatches) {
      const nums = digitMatches.map(Number).filter((v) => v >= 1 && v <= 100);
      if (nums.includes(targetNumber) && nums.length === 1) {
        return { isCorrect: true, detectedNumber: targetNumber, matchedTranscript: raw, bestTranscript: raw };
      }
      if (nums.length > 0 && detectedOther === null) {
        detectedOther = nums[0];
      }
    }

    // Check longest matching alias token span inside transcript
    const tokens = cleaned.split(' ').filter(Boolean);
    for (let len = Math.min(tokens.length, 4); len >= 1; len--) {
      for (let start = 0; start <= tokens.length - len; start++) {
        const span = tokens.slice(start, start + len).join(' ');
        if (ALIAS_MAP[lang].has(span)) {
          const val = ALIAS_MAP[lang].get(span);
          if (val === targetNumber) {
            return { isCorrect: true, detectedNumber: val, matchedTranscript: raw, bestTranscript: raw };
          }
          if (detectedOther === null) detectedOther = val;
        }
      }
    }
  }

  return {
    isCorrect: false,
    detectedNumber: detectedOther,
    matchedTranscript: '',
    bestTranscript,
  };
}
