import assert from 'node:assert/strict';
import test from 'node:test';
import { isNormalizationEquivalent, normalizeTokenForComparison } from '../src/normalization.ts';

test('normalization equivalence depends on structured identity, not spelling only', () => {
  assert.equal(isNormalizationEquivalent({
    left: 'Tokyo',
    right: 'Tokyo-to',
    sameCountryModel: true,
    sameAdministrativeId: true,
    sameAliasClass: true,
  }), true);

  assert.equal(isNormalizationEquivalent({
    left: 'Tokyo',
    right: 'Tokyo',
    sameCountryModel: true,
    sameAdministrativeId: false,
    sameAliasClass: true,
  }), false);
});

test('comparison token removes common administrative suffix noise', () => {
  assert.equal(normalizeTokenForComparison('Tokyo-to'), 'tokyo');
  assert.equal(normalizeTokenForComparison('Tokyo Prefecture'), 'tokyo');
});

