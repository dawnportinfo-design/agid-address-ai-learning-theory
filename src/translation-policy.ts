export type AddressTermKind = 'proper_name' | 'administrative_unit' | 'descriptor' | 'delivery_instruction';

export type TranslationPolicy = 'transliterate' | 'translate' | 'preserve' | 'structured_format';

export function chooseTranslationPolicy(kind: AddressTermKind): TranslationPolicy {
  switch (kind) {
    case 'proper_name':
      return 'transliterate';
    case 'administrative_unit':
      return 'structured_format';
    case 'descriptor':
      return 'translate';
    case 'delivery_instruction':
      return 'preserve';
    default:
      return 'preserve';
  }
}

