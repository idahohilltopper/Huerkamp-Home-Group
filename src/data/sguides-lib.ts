// Shared pieces for the selling and buying guides added Dec 4, 2026 (src/data/sguides-sell-*.ts, sguides-buy-*.ts).
// Statute facts were read on the Revisor's site (revisor.mn.gov, 2026 Minnesota Statutes) on Dec 4, 2026.
import type { SGuide } from './sellguides';

export const CHECKED = '2026-12-04';
/** A Minnesota statute as a source line. */
export const rev = (cite: string, what?: string) => ({ name: `Minnesota Statutes, section ${cite}${what ? ` (${what})` : ''}`, url: `https://www.revisor.mn.gov/statutes/cite/${cite}` });
export const NAR_FAQ = { name: 'National Association of REALTORS®, settlement FAQs', url: 'https://www.nar.realtor/the-facts/nar-settlement-faqs' };
export const NAR_BUYER = { name: 'National Association of REALTORS®, consumer guide to written buyer agreements', url: 'https://www.nar.realtor/the-facts/consumer-guide-to-written-buyer-agreements' };
export const MAAR = { name: 'Minneapolis Area REALTORS®, Local Market Update', url: 'https://maar.stats.10kresearch.com/reports/lmu' };
export const CFPB_HOME = { name: 'Consumer Financial Protection Bureau, Buying a house', url: 'https://www.consumerfinance.gov/owning-a-home/' };
export const ATTY = 'Every situation is different: for legal questions about your own sale, talk with a real estate attorney.';
export const CPA = 'Tax rules depend on your situation: confirm the details with your CPA or tax preparer.';
/** Fills in the shared defaults (checked date). */
export const guides = (list: Omit<SGuide, 'checked'>[]): SGuide[] => list.map((g) => ({ checked: CHECKED, ...g }));
