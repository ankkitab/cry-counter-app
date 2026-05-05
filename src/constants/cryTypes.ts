import type { CryType } from '../storage/cryStorage';

/** UI metadata for each cry type. Swap `emoji` for custom art (e.g. Image) later. */
export const CRY_TYPE_OPTIONS: {
  type: CryType;
  label: string;
  emoji: string;
}[] = [
  { type: 'soft', label: 'Soft cry', emoji: '🥹' },
  { type: 'ugly', label: 'Ugly cry', emoji: '😭' },
  { type: 'major', label: 'Major crash out', emoji: '💥' },
];
