import test from 'node:test';
import assert from 'node:assert/strict';
import { languageToScript, transliterateIast } from './indicTransliterator';

test('languageToScript maps each of the 12 Sangam languages to its appropriate script', () => {
  assert.equal(languageToScript('English'), 'iast');
  assert.equal(languageToScript('Malayalam'), 'malayalam');
  assert.equal(languageToScript('Tamil'), 'tamil');
  assert.equal(languageToScript('Telugu'), 'telugu');
  assert.equal(languageToScript('Kannada'), 'kannada');
  assert.equal(languageToScript('Hindi'), 'devanagari');
  assert.equal(languageToScript('Marathi'), 'devanagari');
  assert.equal(languageToScript('Bengali'), 'bengali');
  assert.equal(languageToScript('Odia'), 'odia');
  assert.equal(languageToScript('Gujarati'), 'gujarati');
  assert.equal(languageToScript('Punjabi'), 'gurmukhi');
});

test('transliterateIast renders Harivarasanam and Saranaghosham accurately across Indic scripts', () => {
  assert.equal(
    transliterateIast('Harivarāsanam viśwamohanam', 'malayalam'),
    'ഹരിവരാസനം വിശ്വമോഹനം'
  );
  assert.equal(
    transliterateIast('Harivarāsanam viśwamohanam', 'devanagari'),
    'हरिवरासनम् विश्वमोहनम्'
  );
  assert.equal(
    transliterateIast('Harivarāsanam viśwamohanam', 'telugu'),
    'హరివరాసనం విశ్వమోహనం'
  );
  assert.equal(
    transliterateIast('Harivarāsanam viśwamohanam', 'kannada'),
    'ಹರಿವರಾಸನಂ ವಿಶ್ವಮೋಹನಂ'
  );
  assert.equal(
    transliterateIast('Harivarāsanam viśwamohanam', 'tamil'),
    'ஹரிவராஸநம் விஸ்வமோஹநம்'
  );
});

test('transliterateIast preserves Om symbol and word boundaries cleanly', () => {
  assert.equal(
    transliterateIast('Om Śrī Swāmiye Śaraṇam Ayyappā', 'devanagari'),
    'ॐ श्री स्वामिये शरणम् अय्यप्पा'
  );
  assert.equal(
    transliterateIast('Om Śrī Swāmiye Śaraṇam Ayyappā', 'malayalam'),
    'ഓം ശ്രീ സ്വാമിയേ ശരണം അയ്യപ്പാ'
  );
});
