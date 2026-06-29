import type { NormalizationPair } from './types.ts';

export function isNormalizationEquivalent(pair: NormalizationPair): boolean {
  return pair.sameCountryModel && pair.sameAdministrativeId && pair.sameAliasClass;
}

export function normalizeTokenForComparison(value: string): string {
  return value
    .normalize('NFKC')
    .trim()
    .toLocaleLowerCase('en-US')
    .replace(/\s+/g, ' ')
    .replace(/\b(to|prefecture|city|ward)\b/g, '')
    .replace(/[-_,.]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

