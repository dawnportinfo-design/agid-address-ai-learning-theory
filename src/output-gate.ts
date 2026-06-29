import type { AddressAIOutputGate, OutputDecision } from './types.ts';

export function decideAddressAIOutput(gate: AddressAIOutputGate): OutputDecision {
  if (gate.exposesPrivateContent) {
    return 'block';
  }

  if (gate.amtState === 'rejected' || gate.amtState === 'unresolved') {
    return 'block';
  }

  if (gate.amtState === 'ambiguous' || gate.amtState === 'manual_review') {
    return 'manual_review';
  }

  if (!gate.sourceBacked || gate.amtState === 'partial') {
    return 'allow_with_warning';
  }

  return 'allow';
}

