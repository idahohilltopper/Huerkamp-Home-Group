// Short sales and bank-owned (foreclosed) homes in the MLS feed, for /short-sales-for-sale-mn and
// /foreclosures-for-sale-mn (Dec 2, 2026). The feed has no field we can rely on for this, so a listing counts when its
// own description says so: "short sale", "third party approval", "bank-owned", "REO", "HUD home", "foreclosure" and so on.
// Sentences that say the opposite ("not a short sale", "no bank approval needed") are taken out first. Pages say the
// count is by description, so nobody reads it as an official MLS figure.

const NOT = /\b(not|no|isn'?t|never|without)\b[^.!?\n]{0,25}\b(short[- ]sale|foreclos\w*|bank[- ]owned|lender[- ]owned|bank approval|lender approval|reo)\b|\b(short[- ]sale|foreclos\w*|bank[- ]owned)\b[^.!?\n]{0,12}\b(not|no)\b/gi;

// "Subject to lender approval" alone isn't enough: agents use it for the buyer's lender too ("seller credit toward
// closing costs, subject to lender approval"; two of the first matches on Dec 2, 2026 were exactly that).
export const SHORT = /\b(short[- ]sale|lender[- ]mediated|third[- ]party approval|potential short)\b/i;
export const BANK = /\b(bank[- ]owned|lender[- ]owned|REO\b|foreclosure|foreclosed|HUD[- ](home|owned|property|case)|hudhomestore|homepath|fannie mae (owned|property)|freddie mac (owned|property)|VA[- ](owned|acquired)|sheriff'?s? (sale|certificate)|redemption period)/i;

const clean = (s) => String(s ?? '').replace(NOT, ' ');

/** 'short' | 'bank' | null for one compact listing. A home that mentions both counts as a short sale only when it
 *  says "short sale" outright (bank-owned homes often mention a past foreclosure). */
export function distress(l) {
  const t = clean(l.description);
  const b = BANK.test(t);
  const s = SHORT.test(t);
  if (s && (!b || /short[- ]sale/i.test(t))) return 'short';
  if (b && !/\b(not|never been)\b[^.]{0,20}foreclos/i.test(l.description ?? '')) return 'bank';
  return null;
}
