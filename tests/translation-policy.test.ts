import assert from 'node:assert/strict';
import test from 'node:test';
import { chooseTranslationPolicy } from '../src/translation-policy.ts';

test('proper names are transliterated rather than translated by meaning', () => {
  assert.equal(chooseTranslationPolicy('proper_name'), 'transliterate');
});

test('administrative units use structured formatting', () => {
  assert.equal(chooseTranslationPolicy('administrative_unit'), 'structured_format');
});

