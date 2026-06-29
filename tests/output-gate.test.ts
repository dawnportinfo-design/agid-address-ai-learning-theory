import assert from 'node:assert/strict';
import test from 'node:test';
import { decideAddressAIOutput } from '../src/output-gate.ts';

test('output gate blocks private content exposure', () => {
  assert.equal(decideAddressAIOutput({
    task: 'completion',
    amtState: 'verified',
    sourceBacked: true,
    exposesPrivateContent: true,
  }), 'block');
});

test('output gate respects AMT unresolved and ambiguous states', () => {
  assert.equal(decideAddressAIOutput({
    task: 'validation',
    amtState: 'unresolved',
    sourceBacked: true,
    exposesPrivateContent: false,
  }), 'block');

  assert.equal(decideAddressAIOutput({
    task: 'geocoding',
    amtState: 'ambiguous',
    sourceBacked: true,
    exposesPrivateContent: false,
  }), 'manual_review');
});

test('output gate warns on partial or source-light outputs', () => {
  assert.equal(decideAddressAIOutput({
    task: 'translation',
    amtState: 'partial',
    sourceBacked: true,
    exposesPrivateContent: false,
  }), 'allow_with_warning');
});

