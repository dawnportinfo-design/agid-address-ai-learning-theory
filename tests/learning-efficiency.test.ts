import assert from 'node:assert/strict';
import test from 'node:test';
import { calculateLearningEfficiency, rankTrainingSignals } from '../src/learning-efficiency.ts';

test('learning efficiency rewards reusable low-risk signals', () => {
  const result = calculateLearningEfficiency({
    id: 'country-schema-labels',
    task: 'address-parsing',
    taskGain: 3,
    transferGain: 4,
    humanCorrectionGain: 2,
    dataCost: 1,
    labelingCost: 1,
    computeCost: 1,
    riskCost: 1,
  });

  assert.equal(result.usable, true);
  assert.equal(result.score, 2.25);
});

test('training signals are ranked by score', () => {
  const ranked = rankTrainingSignals([
    { id: 'low', task: 'validation', taskGain: 1, transferGain: 0, humanCorrectionGain: 0, dataCost: 2, labelingCost: 1, computeCost: 1, riskCost: 1 },
    { id: 'high', task: 'normalization', taskGain: 3, transferGain: 3, humanCorrectionGain: 2, dataCost: 1, labelingCost: 1, computeCost: 1, riskCost: 1 },
  ]);

  assert.equal(ranked[0].signalId, 'high');
});

