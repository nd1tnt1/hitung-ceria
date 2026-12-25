import test from 'node:test';
import assert from 'node:assert/strict';
import {
  LANGUAGES,
  NUMBER_DATA,
  evaluateSpokenAnswer,
  toArabicIndic,
} from '../js/numbers-data.js';

test('All 100 numbers exist and self-match across all 4 languages', () => {
  const langs = Object.keys(LANGUAGES);
  assert.deepEqual(langs.sort(), ['ar', 'en', 'id', 'jv']);

  for (let n = 1; n <= 100; n++) {
    assert.ok(NUMBER_DATA[n], `Missing data for ${n}`);
    for (const lang of langs) {
      const entry = NUMBER_DATA[n][lang];
      assert.ok(entry.word && entry.word.length > 0, `Missing word for ${lang}:${n}`);

      // Canonical word must evaluate correct
      const resWord = evaluateSpokenAnswer([entry.word], n, lang);
      assert.equal(resWord.isCorrect, true, `Canonical failed for ${lang}:${n} (${entry.word})`);
      assert.equal(resWord.detectedNumber, n);

      // Digit string must evaluate correct
      const resDigit = evaluateSpokenAnswer([String(n)], n, lang);
      assert.equal(resDigit.isCorrect, true, `Digit failed for ${lang}:${n}`);
    }
  }
});

test('Authentic Jawa Banyumasan (Ngapak) vocabulary & speech matching', () => {
  assert.equal(NUMBER_DATA[1].jv.word, 'siji');
  assert.equal(NUMBER_DATA[5].jv.word, 'lima');
  assert.equal(NUMBER_DATA[9].jv.word, 'sanga');
  assert.equal(NUMBER_DATA[11].jv.word, 'sewelas');
  assert.equal(NUMBER_DATA[12].jv.word, 'rolas');
  assert.equal(NUMBER_DATA[15].jv.word, 'limalas');
  assert.equal(NUMBER_DATA[19].jv.word, 'sangalas');
  assert.equal(NUMBER_DATA[21].jv.word, 'selikur');
  assert.equal(NUMBER_DATA[25].jv.word, 'selawe');
  assert.equal(NUMBER_DATA[29].jv.word, 'sangalikur');
  assert.equal(NUMBER_DATA[50].jv.word, 'seket');
  assert.equal(NUMBER_DATA[60].jv.word, 'sewidak');
  assert.equal(NUMBER_DATA[99].jv.word, 'sangang puluh sanga');
  assert.equal(NUMBER_DATA[100].jv.word, 'satus');

  // Variants and fillers
  assert.equal(evaluateSpokenAnswer(['angka selawe'], 25, 'jv').isCorrect, true);
  assert.equal(evaluateSpokenAnswer(['swidak'], 60, 'jv').isCorrect, true);
  assert.equal(evaluateSpokenAnswer(['songo'], 9, 'jv').isCorrect, true);
  assert.equal(evaluateSpokenAnswer(['rong puluh lima'], 25, 'jv').isCorrect, true);

  // Wrong number detection
  const wrong = evaluateSpokenAnswer(['seket'], 25, 'jv');
  assert.equal(wrong.isCorrect, false);
  assert.equal(wrong.detectedNumber, 50);
});

test('Arabic vocabulary, Arabic-Indic numerals, variants & wrong detection', () => {
  assert.equal(NUMBER_DATA[1].ar.word, 'واحد');
  assert.equal(NUMBER_DATA[11].ar.word, 'أحد عشر');
  assert.equal(NUMBER_DATA[25].ar.word, 'خمسة وعشرون');
  assert.equal(NUMBER_DATA[100].ar.word, 'مئة');
  assert.equal(toArabicIndic(25), '٢٥');

  // Colloquial / accusative / numeral variants
  assert.equal(evaluateSpokenAnswer(['خمسة وعشرين'], 25, 'ar').isCorrect, true);
  assert.equal(evaluateSpokenAnswer(['٢٥'], 25, 'ar').isCorrect, true);
  assert.equal(evaluateSpokenAnswer(['مية'], 100, 'ar').isCorrect, true);
  assert.equal(evaluateSpokenAnswer(['الرقم سبعة'], 7, 'ar').isCorrect, true);

  const wrong = evaluateSpokenAnswer(['ثلاثون'], 20, 'ar');
  assert.equal(wrong.isCorrect, false);
  assert.equal(wrong.detectedNumber, 30);
});

test('Indonesian and English homophones, fillers, and multi-alternative matching', () => {
  // Indonesian
  assert.equal(evaluateSpokenAnswer(['angka delapan belas'], 18, 'id').isCorrect, true);
  assert.equal(evaluateSpokenAnswer(['lapan puluh satu'], 81, 'id').isCorrect, true);
  const wrongId = evaluateSpokenAnswer(['tujuh belas'], 18, 'id');
  assert.equal(wrongId.isCorrect, false);
  assert.equal(wrongId.detectedNumber, 17);

  // English kid homophones & multi-alternatives
  assert.equal(evaluateSpokenAnswer(['won'], 1, 'en').isCorrect, true);
  assert.equal(evaluateSpokenAnswer(['tree'], 3, 'en').isCorrect, true);
  assert.equal(evaluateSpokenAnswer(['ate'], 8, 'en').isCorrect, true);
  assert.equal(evaluateSpokenAnswer(['fourty two'], 42, 'en').isCorrect, true);
  assert.equal(evaluateSpokenAnswer(['a hundred'], 100, 'en').isCorrect, true);
  // Second ASR alternative matches!
  assert.equal(evaluateSpokenAnswer(['some noise', 'twenty five'], 25, 'en').isCorrect, true);

  const wrongEn = evaluateSpokenAnswer(['number fourteen'], 40, 'en');
  assert.equal(wrongEn.isCorrect, false);
  assert.equal(wrongEn.detectedNumber, 14);
});
