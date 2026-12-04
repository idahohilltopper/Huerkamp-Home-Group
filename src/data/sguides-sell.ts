// Selling guides added Dec 4, 2026, in parts by hub section. See src/data/sellguides.ts for the rules.
import type { SGuide } from './sellguides';
import { sell1 } from './sguides-sell-1';
import { sell2 } from './sguides-sell-2';
import { sell3 } from './sguides-sell-3';
export const sellMore: SGuide[] = [...sell1, ...sell2, ...sell3];
