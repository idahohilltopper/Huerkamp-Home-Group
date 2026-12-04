// Buying guides added Dec 4, 2026, in parts by hub section. See src/data/sellguides.ts for the rules.
import type { SGuide } from './sellguides';
import { buy1 } from './sguides-buy-1';
import { buy2 } from './sguides-buy-2';
import { buy3 } from './sguides-buy-3';
import { buy4 } from './sguides-buy-4';
import { buy5 } from './sguides-buy-5';
import { buy6 } from './sguides-buy-6';
export const buyMore: SGuide[] = [...buy1, ...buy2, ...buy3, ...buy4, ...buy5, ...buy6];
