export type AddressAITask =
  | 'address-parsing'
  | 'normalization'
  | 'translation'
  | 'completion'
  | 'validation'
  | 'geocoding'
  | 'delivery-optimization'
  | 'llm-assistant';

export type AMTSafetyState =
  | 'verified'
  | 'partial'
  | 'ambiguous'
  | 'unresolved'
  | 'manual_review'
  | 'rejected';

export type TrainingSignal = {
  id: string;
  task: AddressAITask;
  taskGain: number;
  transferGain: number;
  humanCorrectionGain: number;
  dataCost: number;
  labelingCost: number;
  computeCost: number;
  riskCost: number;
};

export type LearningEfficiency = {
  signalId: string;
  score: number;
  usable: boolean;
  reason: string;
};

export type AddressAIOutputGate = {
  task: AddressAITask;
  amtState: AMTSafetyState;
  sourceBacked: boolean;
  exposesPrivateContent: boolean;
};

export type OutputDecision = 'allow' | 'allow_with_warning' | 'manual_review' | 'block';

export type NormalizationPair = {
  left: string;
  right: string;
  sameCountryModel: boolean;
  sameAdministrativeId: boolean;
  sameAliasClass: boolean;
};

