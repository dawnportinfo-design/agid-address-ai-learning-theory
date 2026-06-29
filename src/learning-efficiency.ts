import type { LearningEfficiency, TrainingSignal } from './types.ts';

export function calculateLearningEfficiency(signal: TrainingSignal): LearningEfficiency {
  const gain = signal.taskGain + signal.transferGain + signal.humanCorrectionGain;
  const cost = signal.dataCost + signal.labelingCost + signal.computeCost + signal.riskCost;

  if (cost <= 0) {
    return {
      signalId: signal.id,
      score: 0,
      usable: false,
      reason: 'positive cost is required',
    };
  }

  const score = gain / cost;
  return {
    signalId: signal.id,
    score,
    usable: score > 1 && signal.riskCost <= gain,
    reason: score > 1 ? 'gain exceeds cost' : 'cost exceeds gain',
  };
}

export function rankTrainingSignals(signals: TrainingSignal[]): LearningEfficiency[] {
  return signals
    .map(calculateLearningEfficiency)
    .sort((a, b) => b.score - a.score);
}

