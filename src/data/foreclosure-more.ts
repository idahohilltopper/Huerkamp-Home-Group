// More short sale and foreclosure guides (Dec 2, 2026; Jason: "an extensive guide on foreclosures and an extensive guide
// on short sales ... a whole new part of the website that specifically deals in short sales and foreclosures").
// Same rules as src/data/foreclosure.ts: every legal or program point names its statute, rule or agency (sources[] on
// each guide), read Dec 2, 2026 from: revisor.mn.gov (2026 Minnesota Statutes), HUD Handbook 4000.1 (last revised
// 8/12/2026), Fannie Mae Selling Guide B3-5.3-07 and Servicing Guide D2-3.3-01/-02, 12 CFR 1024.39 to 1024.41,
// IRS Publication 4681 (2025) and Topic 431, HUDHomeStore FAQ, HomeSteps, VA and USDA REO pages, and each county
// sheriff's own foreclosure page. Freddie Mac, VA and USDA waiting periods couldn't be read (their guides don't load
// outside a browser), so those say "ask your lender" instead of a number. Not legal or tax advice; nothing promises to
// stop a foreclosure. Imported by src/data/foreclosure.ts.

const MN = (cite: string) => `https://www.revisor.mn.gov/statutes/cite/${cite}`;
const HOC_URL = 'https://www.hocmn.org/for-homeowners/foreclosure-prevention/';
const HOC = `the <a href="${HOC_URL}" rel="noopener">Minnesota Homeownership Center</a> (<a href="tel:+18664626466">866-462-6466</a>, free)`;
const CFPB41 = 'https://www.consumerfinance.gov/rules-policy/regulations/1024/41/';
const HUD4000 = 'https://www.hud.gov/sites/default/files/Housing/documents/40001-hsgh-Update-18.pdf';
const FNMA_WAIT = 'https://selling-guide.fanniemae.com/sel/b3-5.3-07/significant-derogatory-credit-events-waiting-periods-and-re-establishing-credit';
const FNMA_SS = 'https://servicing-guide.fanniemae.com/svc/d2-3.3-01/fannie-mae-short-sale';
const FNMA_DIL = 'https://servicing-guide.fanniemae.com/svc/d2-3.3-02/fannie-mae-mortgage-release-deed-lieu-foreclosure';
const AG_FORECLOSURE = 'https://www.ag.state.mn.us/Consumer/Publications/FacingMortgageForeclosure.asp';
const IRS4681 = 'https://www.irs.gov/publications/p4681';
const NOT_LEGAL = '<p class="fnote">This is general information, not legal or tax advice. Your notices, your loan and your lender’s rules decide the details; an attorney, a CPA or a free foreclosure prevention advisor can look at your papers.</p>';
const SHERIFF = {
  hennepin: 'https://www.hennepinsheriff.org/services/foreclosure-sales',
  ramsey: 'https://www.ramseycountymn.gov/your-government/leadership/sheriffs-office/sheriffs-office-divisions/court-security-services/mortgage-foreclosures',
  dakota: 'https://dakotacountymn.gov/residents/home-property/foreclosed/sales',
  anoka: 'https://www.anokacountymn.gov/593/Justice-ServicesCivil-Process',
  washington: 'https://www.washingtoncountymn.gov/3203/Civil-Unit',
  wright: 'https://www.wrightcountymn.gov/601/Mortgage-Foreclosures',
  sherburne: 'https://www.co.sherburne.mn.us/605/Mortgage-Foreclosure-Sales',
};

const COUNTY_LINKS = ['hennepin', 'ramsey', 'dakota', 'anoka', 'washington', 'wright', 'sherburne'].map((c) => `<a href="/foreclosure/sheriff-sales/${c}-county">${c[0].toUpperCase()}${c.slice(1)} County</a>`).join(', ');

export type MoreGuide = {
  slug: string; audience: 'owner' | 'seller' | 'buyer' | 'other'; title: string; seo: string; description: string;
  short: string; answer: string; topic: string; sections: { h: string; html: string }[]; faq: { q: string; a: string }[];
  sources: { name: string; url: string }[]; posts?: string[]; videos?: string[]; checked: string;
};

const D = '2026-12-02';

export const moreGuides: MoreGuide[] = [
  {
    slug: 'how-to-stop-foreclosure-minnesota',
    audience: 'owner', checked: D,
    title: 'Ways to stop or pause a foreclosure in Minnesota',
    seo: 'How to Stop a Foreclosure in Minnesota: Every Legal Option',
    description: 'The legal ways to stop, pause or get out ahead of a Minnesota foreclosure: reinstating, applying for loss mitigation in time, postponing the sheriff’s sale, selling, a short sale, redeeming, and the deadlines for each.',
    short: 'Reinstating, applying for help in time, postponing, selling, and the deadline for each.',
    answer: 'In Minnesota you can stop a foreclosure by paying what’s past due before the sheriff’s sale (reinstating), by getting a loan modification or other workout, by selling the home or closing an approved short sale, or, after the sale, by redeeming or selling during the redemption period. A complete application for help sent in time can also pause the sale while your servicer reviews it. Nobody can promise to stop a foreclosure for a fee.',
    topic: 'Stop foreclosure',
    sections: [
      { h: '1. Know your clock', html: `<p>The Minnesota Attorney General’s first piece of advice: “TAKE ACTION IMMEDIATELY!” Contact your lender and a reputable housing counselor at the first sign of trouble, and don’t ignore messages from the lender or its attorneys (<a href="${AG_FORECLOSURE}" rel="noopener">Facing Mortgage Foreclosure</a>).</p><p>Federal rules set the early deadlines. Your servicer has to try to reach you by phone no later than the <strong>36th day</strong> you’re behind and send a written notice about your options by the <strong>45th day</strong> (12 CFR 1024.39), and it generally can’t start a foreclosure until you’re <strong>more than 120 days</strong> behind (12 CFR 1024.41(f)). In Minnesota, the notice of sale then runs in the newspaper for six weeks, and you must be served at least four weeks before the sheriff’s sale (Minn. Stat. 580.03). Every notice from your servicer, its attorney and the sheriff has a date on it: write them down.</p><p>With the notice of sale you’ll get a “Help for Homeowners in Foreclosure” notice on colored paper. It lists the lender’s loss-mitigation phone number, the reinstatement amount as of a date, the sale date, time and place, and free help from ${HOC} and HUD (1-800-569-4287) (Minn. Stat. 580.041).</p>` },
      { h: '2. Reinstate before the sale', html: `<p>Paying everything that’s past due plus the allowed costs <strong>before the sheriff’s sale</strong> ends the foreclosure, and the lender has to give you the figure within three days of asking (Minn. Stat. 580.30). Family help, a 401(k) hardship withdrawal or a tax refund sometimes makes this possible; talk to a tax advisor before you tap retirement money.</p>` },
      { h: '3. Apply for help, completely and early', html: `<p>A loan modification, repayment plan or forbearance can stop a foreclosure for good. Timing matters:</p><ul><li><strong>Federal rule:</strong> if your servicer receives a <strong>complete</strong> application more than 37 days before a sale, it has 30 days to tell you in writing what you qualify for, and it can’t hold the sale while it reviews (12 CFR 1024.41(c) and (g)). It must tell you within 5 business days whether your application is complete (1024.41(b)).</li><li><strong>Minnesota rule:</strong> on an owner-occupied home of up to four units, a servicer can’t refer your loan to a foreclosure attorney while a complete application is pending. If you apply after a sale is scheduled but before midnight of the <strong>seventh business day</strong> before the sale, the servicer must halt the foreclosure and evaluate you, and can’t go ahead until 60 days after the triggering event. If a servicer breaks these rules, you can sue to stop or set aside the sale, and a homeowner who wins is entitled to reasonable attorney fees (Minn. Stat. 582.043).</li></ul><p>“Complete” is the key word: send every page asked for, keep copies and proof of delivery, and answer follow-up requests fast. A free advisor at ${HOC} can help you put the package together.</p>` },
      { h: '4. Postpone the sheriff’s sale (homestead only)', html: `<p>If the home is your homestead with one to four units, you can postpone the sale once by about five months (11 months on a 12-month redemption) by signing an affidavit, recording it and delivering it to the sheriff and the foreclosing attorney <strong>at least 15 days before the sale</strong>. The trade-off is real: your redemption period after the postponed sale drops to <strong>five weeks</strong> (Minn. Stat. 580.07, subd. 2). It buys time before the sale, which can be the time a sale or short sale needs; it doesn’t buy time after.</p>` },
      { h: '5. Sell or close a short sale', html: `<p>Selling pays off the loan at closing and ends the foreclosure. If you owe more than the home will sell for, the lender can approve a <a href="/foreclosure/short-sale">short sale</a>; under Minnesota law a servicer can’t proceed with the sale once a short sale is approved and the buyer has shown proof of funds (Minn. Stat. 582.043, subd. 6). Start early: a listing, an offer and a lender approval all take time. Check what you’d walk away with on our <a href="/calculators/seller-net-proceeds">net proceeds calculator</a>.</p>` },
      { h: '6. After the sale: redeem or sell', html: `<p>Most Minnesota homeowners have six months after the sheriff’s sale to <strong>redeem</strong> (pay the sale amount plus interest) or to <strong>sell</strong> and pay off the sheriff’s certificate at closing, and they can live in the home meanwhile (Minn. Stat. 580.23). See <a href="/foreclosure/redemption-period-minnesota">the redemption period, explained</a>.</p>` },
      { h: '7. Bankruptcy and lawsuits', html: `<p>Filing bankruptcy generally pauses a foreclosure, and a lawsuit with a recorded notice of lis pendens can challenge a foreclosure done wrong. Both are questions for an attorney, not a real estate agent. LawHelpMN.org lists free and low-cost legal help in Minnesota.</p>${NOT_LEGAL}` },
    ],
    faq: [
      { q: 'Can I stop a foreclosure in Minnesota by paying what I’m behind?', a: 'Yes. Paying the past-due amount plus allowed costs any time before the sheriff’s sale reinstates the loan, and the lender must give you the amount within three days of asking (Minn. Stat. 580.30).' },
      { q: 'Does applying for a loan modification stop a foreclosure sale?', a: 'A complete application can. Under federal rules, a complete application received more than 37 days before the sale stops the servicer from holding the sale while it reviews (12 CFR 1024.41(g)). Minnesota adds that an application received before midnight of the seventh business day before the sale makes the servicer halt and evaluate it (Minn. Stat. 582.043).' },
      { q: 'How do I postpone a sheriff’s sale in Minnesota?', a: 'If it’s your homestead (one to four units), record a sworn affidavit and deliver it to the sheriff and the foreclosing attorney at least 15 days before the sale. The sale moves about five months later, but your redemption period afterward drops to five weeks (Minn. Stat. 580.07).' },
      { q: 'Can someone stop my foreclosure for a fee?', a: 'Be very careful. Minnesota forbids foreclosure consultants from collecting any fee before the promised services are fully done (Minn. Stat. 325N.04), and the Minnesota Attorney General warns never to pay up front. Free help is available from the Minnesota Homeownership Center, 866-462-6466.' },
    ],
    sources: [
      { name: '12 CFR 1024.39 (early intervention: 36th and 45th day)', url: 'https://www.consumerfinance.gov/rules-policy/regulations/1024/39/' },
      { name: '12 CFR 1024.41 (loss mitigation; 120-day, 37-day and 30-day rules)', url: CFPB41 },
      { name: 'Minn. Stat. 582.043 (servicer duties; no dual tracking)', url: MN('582.043') },
      { name: 'Minn. Stat. 580.041 (Help for Homeowners in Foreclosure notice)', url: MN('580.041') },
      { name: 'Minn. Stat. 580.30 (reinstatement)', url: MN('580.30') },
      { name: 'Minn. Stat. 580.07 (postponement)', url: MN('580.07') },
      { name: 'Minn. Stat. 580.23 (redemption)', url: MN('580.23') },
      { name: 'Minnesota Attorney General, mortgage assistance scams', url: 'https://www.ag.state.mn.us/Consumer/Publications/MortgageAssistanceScams.asp' },
      { name: 'Minnesota Attorney General, Facing Mortgage Foreclosure', url: AG_FORECLOSURE },
      { name: 'Minnesota Homeownership Center, foreclosure prevention', url: HOC_URL },
    ],
    posts: ['2022/10/27/notice-of-intent-to-foreclose-know-your-options', '2022/10/27/how-to-properly-deal-with-the-threat-of-foreclosure'],
  },
  {
    slug: 'selling-a-house-in-foreclosure-minnesota',
    audience: 'seller', checked: D,
    title: 'Selling a house in foreclosure in Minnesota',
    seo: 'Can You Sell a House in Foreclosure in Minnesota? Yes: How',
    description: 'Yes, you can sell a house in foreclosure in Minnesota: before the sheriff’s sale, during the redemption period, or as a short sale. The deadlines, the payoff, cash offers vs. listing, and how to keep your equity.',
    short: 'Before the sale, during redemption, or as a short sale: deadlines and payoff.',
    answer: 'Yes. In Minnesota you can sell a house that’s in foreclosure right up to the sheriff’s sale, and in most cases during the redemption period after it, usually six months. The sale pays off the loan (or the sheriff’s certificate) at closing and any equity left is yours. If you owe more than the home is worth, the lender has to approve a short sale. The sale has to close before your deadline, so start early.',
    topic: 'Selling in foreclosure',
    sections: [
      { h: '1. Three windows to sell', html: `<ul><li><strong>Before the sheriff’s sale:</strong> sell, and the closing pays off the mortgage, past-due payments and the lender’s allowed foreclosure costs. The foreclosure ends.</li><li><strong>During the redemption period:</strong> you still own the home, usually for six months after the sale. The closing pays off the sheriff’s certificate (the sale price plus interest and allowed costs) instead (Minn. Stat. 580.23).</li><li><strong>As a short sale:</strong> if the price won’t cover what you owe, the lender can approve the sale for less. Under Minnesota law, a servicer can’t go ahead with the sheriff’s sale once a short sale is approved and the buyer has shown proof of funds (Minn. Stat. 582.043).</li></ul>` },
      { h: '2. Do the math first', html: `<p>Ask your servicer for a <strong>payoff statement</strong> (before the sale) or the sheriff for the <strong>redemption amount</strong> (after it), and compare it with what the home would sell for after commissions and closing costs. Our <a href="/calculators/seller-net-proceeds">net proceeds calculator</a> does the arithmetic, and we’ll give you a free <a href="/sell#value">home value</a> from recent sales. More than the payoff: a regular sale. Less: a short sale or another option.</p>` },
      { h: '3. Work backward from your deadline', html: `<p>Your deadline is the sheriff’s sale date or the last day of redemption, and the sale has to <strong>close</strong> by then, not just be under contract. Leave room for preparing the home, showings, an accepted offer, the buyer’s inspection and financing, and the title work for the payoff. If you’re a homeowner with a one-to-four-unit homestead and need more time before the sale, the five-month postponement (recorded at least 15 days before the sale) can make room for a sale, but it shortens redemption afterward to five weeks (Minn. Stat. 580.07).</p>` },
      { h: '4. Listing vs. a cash offer', html: `<p>Listing usually brings the highest price; a cash buyer can close faster. Compare the net, not the headline price: see <a href="/selling/cash-offer-vs-listing">cash offer or list?</a> and <a href="/cash-offer">get a cash offer</a>. Be careful with anyone offering to buy the home and rent it back to you while it’s in foreclosure: Minnesota’s equity purchaser law gives you a written contract, at least five business days to cancel, and bars any deed until then (Minn. Stat. 325N.10 to 325N.18; see <a href="/foreclosure/foreclosure-rescue-scams-minnesota">foreclosure rescue scams</a>).</p>` },
      { h: '5. Selling during redemption, in practice', html: `<p>The title company orders the redemption figure from the sheriff and pays the certificate holder at closing; redemption money is accepted only on business days, 9 a.m. to 4 p.m. (Minn. Stat. 580.23). If the sale won’t cover the full amount, the certificate holder can agree in writing to take less before the period ends, and the sheriff can then accept it. Junior lienholders (a second mortgage, a judgment) may also need to be paid or agree. Any surplus from the sheriff’s sale is yours to claim (Minn. Stat. 580.10). See <a href="/foreclosure/redemption-period-minnesota">the redemption period, explained</a>.</p>` },
      { h: '6. Get help', html: `<p>A free advisor at ${HOC} can review your options. Our team sells homes in foreclosure and has handled hundreds of short sales: call <a href="tel:+16125027653">(612) 502-7653</a> or <a href="#help">request a confidential call</a>.</p>${NOT_LEGAL}` },
    ],
    faq: [
      { q: 'Can you sell a house in foreclosure in Minnesota?', a: 'Yes, before the sheriff’s sale and, in most cases, during the redemption period after it (usually six months). The sale pays off the loan or the sheriff’s certificate at closing, and the rest is yours. If it won’t cover what you owe, the lender must approve a short sale.' },
      { q: 'Can I sell my house after the sheriff’s sale?', a: 'Yes, during the redemption period. The closing has to pay off the sheriff’s certificate, unless the certificate holder agrees in writing to accept less, and it has to close before the period ends (Minn. Stat. 580.23).' },
      { q: 'Does selling stop a foreclosure?', a: 'A closed sale does: the loan is paid off. Before closing, an approved short sale with the buyer’s proof of funds stops the servicer from going ahead with the sheriff’s sale (Minn. Stat. 582.043).' },
    ],
    sources: [
      { name: 'Minn. Stat. 580.23 (redemption)', url: MN('580.23') },
      { name: 'Minn. Stat. 580.07 (postponement)', url: MN('580.07') },
      { name: 'Minn. Stat. 580.10 (surplus)', url: MN('580.10') },
      { name: 'Minn. Stat. 582.043 (servicer duties)', url: MN('582.043') },
      { name: 'Minn. Stat. 325N.10 to 325N.18 (equity purchasers)', url: MN('325N.17') },
      { name: 'Minnesota Attorney General, Facing Mortgage Foreclosure', url: AG_FORECLOSURE },
    ],
    posts: ['2022/10/27/how-to-properly-deal-with-the-threat-of-foreclosure'],
  },
  {
    slug: 'redemption-period-minnesota',
    audience: 'owner', checked: D,
    title: 'The redemption period in Minnesota, explained',
    seo: 'Minnesota Foreclosure Redemption Period: How It Works',
    description: 'What happens after a Minnesota sheriff’s sale: how long the redemption period lasts, what it costs to redeem, selling your home during redemption, surplus money, junior creditors, and when you have to move.',
    short: 'Your time after the sheriff’s sale: how long, what it costs, and selling during it.',
    answer: 'After a Minnesota sheriff’s sale, the homeowner usually has six months to redeem the home by paying the sale amount plus interest, or to sell it and pay off the sheriff’s certificate at closing (Minn. Stat. 580.23). Some homes get 12 months and some five weeks. You can live in the home until the period ends, and if the home is worth more than the debt, selling during redemption keeps that equity for you.',
    topic: 'Redemption period',
    sections: [
      { h: '1. How long you have', html: `<ul><li><strong>Six months</strong> after the sale for most homes (Minn. Stat. 580.23, subd. 1).</li><li><strong>Twelve months</strong> if, for example, the amount due when the notice of sale ran was less than 66⅔% of the original loan, the mortgage was signed before July 1, 1967, it’s a reverse mortgage, or the land meets the agricultural-acreage rules (580.23, subd. 2).</li><li><strong>Five weeks</strong> if the owner postponed the sale (580.07) or a court found the home abandoned (582.032).</li><li>In a foreclosure through a court case, the same periods count from the court’s order confirming the sale, not the sale itself (Minn. Stat. 581.10).</li></ul><p>Your exact period is printed on the “Help for Homeowners in Foreclosure” notice and in the sheriff’s certificate of sale (Minn. Stat. 580.041 and 580.12). The certificate has to be recorded within 20 days of the sale (10 days for a five-week redemption).</p>` },
      { h: '2. What it costs to redeem', html: `<p>To redeem, you pay the amount the home sold for at the sheriff’s sale, plus interest at the rate in the certificate (6% if none is stated), plus certain allowed costs such as taxes or insurance the buyer paid (Minn. Stat. 580.23). Payment goes through the sheriff on a business day between 9 a.m. and 4 p.m. Each county has its own steps: Hennepin County charges a $250 sheriff’s redemption fee and accepts only a cashier’s check, cash or a wire (<a href="${SHERIFF.hennepin}" rel="noopener">Hennepin County Sheriff</a>); Ramsey County asks you to request a redemption at least seven days ahead (<a href="${SHERIFF.ramsey}" rel="noopener">Ramsey County Sheriff</a>). Call the sheriff’s civil unit well before your last day.</p>` },
      { h: '3. Selling during redemption', html: `<p>This is often the best move when the home has equity. You still own it, so you can list it, accept an offer and close, and the sale pays off the sheriff’s certificate. It has to <strong>close</strong> before the period ends, so start early, ideally right after the sale. If the home is worth less than the payoff, the certificate holder can agree in writing, before the period ends, to accept less; the sheriff can then accept that lesser sum (Minn. Stat. 580.23, subd. 1(c)). Ask us for a value and a net sheet: <a href="/sell#value">what’s my home worth?</a></p>` },
      { h: '4. Surplus money from the sale', html: `<p>If the sheriff’s sale brought in more than the mortgage, interest, taxes and costs, the extra is a <strong>surplus</strong>. A surplus of $100 or more is held by the sheriff through the redemption period, and the sheriff must mail the owner a notice about it with the Minnesota Homeownership Center’s contact information. The owner can ask to apply it toward redeeming. If nobody redeems, junior lienholders who demand it during redemption are paid first and the owner of record gets the rest (Minn. Stat. 580.10). Watch your mail and claim it.</p>` },
      { h: '5. Second mortgages and other creditors', html: `<p>If you don’t redeem, creditors with later liens (a second mortgage, a home equity line, a judgment) can redeem in order of priority, each within 14 days after the one before, if they recorded a notice of intent at least a week before your period ends (Minn. Stat. 580.24). That’s why a buyer at a sheriff’s sale may wait a few extra weeks past your date before the home is final.</p>` },
      { h: '6. Living there, and moving out', html: `<p>You can stay in the home during redemption. Keep it insured and maintained; if you plan to sell, keep it ready to show. If you don’t redeem or sell, you must be out by 11:59 p.m. on the date in your notice (Minn. Stat. 580.04). Renters in a foreclosed home get at least 90 days’ written notice after redemption ends (Minn. Stat. 504B.285; see <a href="/foreclosure/renters-in-foreclosure-minnesota">renters in a foreclosure</a>).</p>` },
      { h: '7. Condos and townhomes', html: `<p>In a condo or townhome association, up to six months of association dues that came due just before the end of redemption survive the foreclosure and are owed by whoever ends up with the home (Minn. Stat. 515B.3-116(c)). If you’re selling during redemption, the dues get paid at closing like any other bill.</p>${NOT_LEGAL}` },
    ],
    faq: [
      { q: 'How long is the redemption period in Minnesota?', a: 'Usually six months after the sheriff’s sale. It’s 12 months in some cases (for example when the amount owed was under 66⅔% of the original loan) and five weeks if the owner postponed the sale or the home was found abandoned (Minn. Stat. 580.23, 580.07, 582.032).' },
      { q: 'Can I sell my house during the redemption period?', a: 'Yes. You still own it until the period ends. The sale pays off the sheriff’s certificate at closing, and any equity above that is yours. It has to close before the period ends.' },
      { q: 'Can I live in my house during the redemption period?', a: 'Yes. You can stay until the period ends. If you don’t redeem or sell, you must move out by 11:59 p.m. on the date in your notice (Minn. Stat. 580.04).' },
      { q: 'What happens to extra money from a sheriff’s sale?', a: 'A surplus of $100 or more is held by the sheriff through the redemption period and the owner is mailed a notice. Junior lienholders who claim it during redemption are paid first; the owner of record gets the rest (Minn. Stat. 580.10).' },
    ],
    sources: [
      { name: 'Minn. Stat. 580.23 (redemption by the owner)', url: MN('580.23') },
      { name: 'Minn. Stat. 580.24 (redemption by creditors)', url: MN('580.24') },
      { name: 'Minn. Stat. 580.10 (surplus)', url: MN('580.10') },
      { name: 'Minn. Stat. 580.12 (sheriff’s certificate)', url: MN('580.12') },
      { name: 'Minn. Stat. 581.10 (redemption after a court foreclosure)', url: MN('581.10') },
      { name: 'Minn. Stat. 580.041 (notices to homeowners)', url: MN('580.041') },
      { name: 'Minn. Stat. 515B.3-116 (association liens)', url: MN('515B.3-116') },
      { name: 'Minn. Stat. 504B.285 (tenants after foreclosure)', url: MN('504B.285') },
      { name: 'Hennepin County Sheriff, foreclosure sales and redemptions', url: SHERIFF.hennepin },
      { name: 'Ramsey County Sheriff, mortgage foreclosures', url: SHERIFF.ramsey },
    ],
  },
  {
    slug: 'deed-in-lieu-of-foreclosure',
    audience: 'seller', checked: D,
    title: 'Deed in lieu of foreclosure in Minnesota',
    seo: 'Deed in Lieu of Foreclosure in Minnesota: How It Works',
    description: 'What a deed in lieu of foreclosure is, when lenders accept one, FHA and Fannie Mae rules, relocation money, deficiency and taxes, credit effects, and how it compares with a short sale or foreclosure in Minnesota.',
    short: 'Handing the home back to the lender: when it fits, and what to get in writing.',
    answer: 'A deed in lieu of foreclosure means you sign the home over to your lender, and in exchange the lender releases you from the mortgage instead of foreclosing. Lenders usually want you to try a short sale first and want clear title, so a second mortgage or other liens can get in the way. Get the deficiency release in writing before you sign, and ask about relocation money: FHA offers owner-occupants up to $3,000 and Fannie Mae $7,500.',
    topic: 'Deed in lieu',
    sections: [
      { h: '1. What it is', html: `<p>In a deed in lieu (often “DIL”), you voluntarily deed the home to the lender, or to HUD on an FHA loan, “in exchange for a release from all obligations under the Mortgage” (HUD Handbook 4000.1). There’s no sheriff’s sale and no redemption period: you agree on a move-out date and hand over the keys.</p>` },
      { h: '2. When lenders accept one', html: `<ul><li><strong>FHA:</strong> you must have tried a pre-foreclosure sale (short sale) first, meet the short sale rules, and be <strong>61 days or more behind</strong> when the lender approves. Owner-occupants can get up to <strong>$3,000</strong> in relocation help once they move out and meet the agreement’s terms; HUD won’t pay it if the home is still occupied at conveyance (HUD Handbook 4000.1, III.A.2).</li><li><strong>Fannie Mae</strong> calls it a “mortgage release.” The servicer evaluates you on a complete application (or without one if you’re more than 18 months behind); you must be able to convey clear title; second-lien holders can be paid no more than <strong>$6,000</strong> total to release you; and the deed must be in at least 30 days before a scheduled sale. Owner-occupants can get a <strong>$7,500</strong> relocation payment, and you can choose to move right away, stay up to three months rent-free in a transition, or, if you qualify, lease the home for 12 months at market rent (Fannie Mae Servicing Guide D2-3.3-02).</li><li><strong>Other investors and banks</strong> have their own programs; your servicer evaluates you as part of a loss-mitigation application.</li><li>Almost every lender wants <strong>clear title</strong>. If you have a second mortgage, home equity line, judgment or tax lien, those have to be resolved, which is why a short sale is often more workable.</li></ul>` },
      { h: '3. What to get in writing', html: `<ul><li>That the lender <strong>releases you from any deficiency</strong> (the gap between the debt and the home’s value).</li><li>The move-out date and the condition the home must be in.</li><li>Any relocation payment, and when it’s paid.</li><li>What happens to escrow money, unpaid property taxes, association dues and utilities. FHA, for example, wants utilities, assessments and association dues paid through the transfer date unless everyone agrees otherwise.</li></ul><p>Have an attorney read the agreement before you sign the deed.</p>` },
      { h: '4. Credit, and buying again', html: `<p>A deed in lieu is reported to the credit bureaus. Before a new Fannie Mae loan, the usual wait is <strong>four years</strong> from the deed in lieu (two with documented extenuating circumstances) versus seven after a foreclosure (Fannie Mae Selling Guide B3-5.3-07). For a new FHA loan it’s generally <strong>three years</strong>, the same as a foreclosure (HUD Handbook 4000.1). See <a href="/foreclosure/buying-a-home-after-foreclosure-or-short-sale">buying again after a foreclosure or short sale</a>.</p>` },
      { h: '5. Taxes', html: `<p>Forgiven mortgage debt is generally taxable income, and the federal exclusion for forgiven debt on a main home only covers debt forgiven before January 1, 2026, or under a written arrangement made before then (<a href="${IRS4681}" rel="noopener">IRS Publication 4681</a>). Other exclusions, such as insolvency, can still apply. See <a href="/foreclosure/taxes-after-short-sale-or-foreclosure">taxes after a short sale or foreclosure</a>, and talk to a CPA.</p>` },
      { h: '6. Deed in lieu, short sale or foreclosure?', html: `<p>A deed in lieu is quicker and quieter than a foreclosure, but you give up the Minnesota redemption period and any chance to sell for more. If the home has equity, a regular sale almost always leaves you better off. If it doesn’t, a <a href="/foreclosure/short-sale">short sale</a> usually comes first and a deed in lieu is the fallback. Compare them on <a href="/foreclosure/short-sale-vs-foreclosure">short sale vs. foreclosure vs. deed in lieu</a>, and talk it through with a free advisor at ${HOC}.</p>${NOT_LEGAL}` },
    ],
    faq: [
      { q: 'What is a deed in lieu of foreclosure?', a: 'An agreement where you sign the home over to your lender and the lender releases you from the mortgage instead of foreclosing. You agree on a move-out date and there’s no sheriff’s sale.' },
      { q: 'Do I have to try a short sale first?', a: 'Usually. FHA requires the borrower to have attempted a pre-foreclosure sale (short sale) before a deed in lieu (HUD Handbook 4000.1), and most other lenders expect the home to be marketed first.' },
      { q: 'Can I get money to move after a deed in lieu?', a: 'Often. FHA offers owner-occupants up to $3,000 after they move out and meet the agreement’s terms (HUD Handbook 4000.1), and Fannie Mae pays eligible owner-occupants $7,500 (Servicing Guide D2-3.3-02). Other lenders set their own amounts; ask your servicer.' },
      { q: 'Can I stay in the home after a deed in lieu?', a: 'With Fannie Mae, sometimes: its mortgage release offers a three-month rent-free transition for owner-occupants, or a 12-month lease at market rent if you qualify (Servicing Guide D2-3.3-02). Ask your servicer what your loan allows.' },
      { q: 'How long after a deed in lieu can I buy a house?', a: 'Generally four years for a Fannie Mae loan (two with documented extenuating circumstances) and three years for an FHA loan. Other loan types have their own rules; ask a lender.' },
    ],
    sources: [
      { name: 'HUD Handbook 4000.1, III.A.2 (Deed-in-Lieu of Foreclosure), last revised 8/12/2026', url: HUD4000 },
      { name: 'Fannie Mae Servicing Guide D2-3.3-02 (Mortgage Release, deed in lieu)', url: FNMA_DIL },
      { name: 'Fannie Mae Selling Guide B3-5.3-07 (waiting periods)', url: FNMA_WAIT },
      { name: 'IRS Publication 4681', url: IRS4681 },
      { name: 'Minnesota Homeownership Center', url: HOC_URL },
    ],
    posts: ['2023/6/9/what-is-the-difference-between-short-sales-and-foreclosures'],
  },
  {
    slug: 'short-sale-vs-foreclosure',
    audience: 'seller', checked: D,
    title: 'Short sale vs. foreclosure vs. deed in lieu',
    seo: 'Short Sale vs. Foreclosure vs. Deed in Lieu in Minnesota',
    description: 'A side-by-side comparison for Minnesota homeowners: who sells the home, how long it takes, what you might owe afterward, credit and waiting periods to buy again, taxes, and when each one makes sense.',
    short: 'Side by side: timeline, what you might owe, credit, and buying again.',
    answer: 'In a short sale you sell the home yourself with the lender’s approval; in a foreclosure the home is sold at a sheriff’s sale and you usually get six months to redeem; in a deed in lieu you hand the home to the lender. A short sale or deed in lieu generally shortens the wait for a new Fannie Mae loan to four years, versus seven after a foreclosure. Which is best depends on your equity, your lender’s terms and your timeline.',
    topic: 'Short sale vs foreclosure',
    sections: [
      { h: '1. Side by side', html: `<div class="table-scroll"><table class="data"><thead><tr><th scope="col"></th><th scope="col">Short sale</th><th scope="col">Foreclosure</th><th scope="col">Deed in lieu</th></tr></thead><tbody>
<tr><th scope="row">Who sells</th><td>You, to a buyer you choose, with lender approval</td><td>The sheriff, at an auction</td><td>Nobody; you deed it to the lender</td></tr>
<tr><th scope="row">Time in the home</th><td>Until closing</td><td>Through the redemption period, usually six months after the sale (Minn. Stat. 580.23)</td><td>Until the agreed move-out date</td></tr>
<tr><th scope="row">Could you owe the rest?</th><td>Depends on the approval letter; FHA and Fannie Mae short sales release it (see below)</td><td>Not after a foreclosure by advertisement with a six-month or five-week redemption (Minn. Stat. 582.30)</td><td>Depends on the agreement; FHA releases it</td></tr>
<tr><th scope="row">Wait for a new Fannie Mae loan</th><td>4 years (2 with extenuating circumstances)</td><td>7 years (3 with extenuating circumstances, with limits)</td><td>4 years (2)</td></tr>
<tr><th scope="row">Wait for a new FHA loan</th><td>3 years, or none if you were current for the 12 months before the short sale</td><td>3 years</td><td>3 years</td></tr>
<tr><th scope="row">Any equity</th><td>Usually none</td><td>Surplus from the sale goes to you after liens (Minn. Stat. 580.10)</td><td>None</td></tr>
</tbody></table></div><p class="fnote">Waiting periods: Fannie Mae Selling Guide B3-5.3-07 and HUD Handbook 4000.1 (II.A), measured from the completion date. Freddie Mac, VA and USDA set their own; ask a lender.</p>` },
      { h: '2. What you might owe afterward', html: `<p>In an FHA short sale (a “pre-foreclosure sale”), the lien holders agree to release their liens and forgive the deficiency (HUD Handbook 4000.1). Fannie Mae’s short sale rules release the borrower from the deficiency on loans without mortgage insurance, or where the insurer has delegated that to Fannie Mae, and cap what a second-mortgage holder can be paid at $6,000 total in exchange for releasing you (Fannie Mae Servicing Guide D2-3.3-01). Other lenders decide case by case, so read the approval letter. After a Minnesota foreclosure by advertisement with a six-month or five-week redemption, no deficiency judgment is allowed (Minn. Stat. 582.30); other cases, including a second mortgage that wasn’t foreclosed, can be different.</p>` },
      { h: '3. Taxes', html: `<p>Forgiven debt in any of the three can be taxable, because the federal exclusion for forgiven debt on a main home ended for debt forgiven after 2025 (<a href="${IRS4681}" rel="noopener">IRS Publication 4681</a>). See <a href="/foreclosure/taxes-after-short-sale-or-foreclosure">taxes after a short sale or foreclosure</a>.</p>` },
      { h: '4. Which one fits', html: `<ul><li><strong>You have equity:</strong> a regular sale, before the sheriff’s sale or during redemption. You keep the difference.</li><li><strong>You owe more than it’s worth and want to buy again sooner:</strong> a short sale, if your lender approves one.</li><li><strong>You owe more, there are no other liens, and a short sale didn’t work:</strong> a deed in lieu.</li><li><strong>You need the most time in the home:</strong> foreclosure gives the longest stay, but the longest wait to buy again with a conventional loan.</li></ul><p>Talk with a free advisor at ${HOC} and, if a sale is on the table, with us at <a href="tel:+16125027653">(612) 502-7653</a>. Our team has handled hundreds of short sales.</p>${NOT_LEGAL}` },
    ],
    faq: [
      { q: 'Is a short sale better than a foreclosure?', a: 'For buying again it usually is: Fannie Mae’s wait is four years after a short sale versus seven after a foreclosure, and FHA has no wait if you were current for the 12 months before the short sale. A foreclosure gives you more time in the home. Compare your own numbers with a free advisor.' },
      { q: 'Do I owe the difference after a short sale in Minnesota?', a: 'It depends on the lender’s approval letter. FHA and Fannie Mae short sale rules release the deficiency in most cases; other lenders decide case by case, so get it in writing before closing.' },
      { q: 'Which hurts credit more, a short sale or foreclosure?', a: 'Both are reported and both hurt. The clearest difference is in how lenders treat them afterward: Fannie Mae waits four years after a short sale and seven after a foreclosure before a new loan.' },
    ],
    sources: [
      { name: 'Fannie Mae Selling Guide B3-5.3-07 (waiting periods)', url: FNMA_WAIT },
      { name: 'Fannie Mae Servicing Guide D2-3.3-01 (short sales)', url: FNMA_SS },
      { name: 'HUD Handbook 4000.1 (pre-foreclosure sales; waiting periods), last revised 8/12/2026', url: HUD4000 },
      { name: 'Minn. Stat. 582.30 (deficiency judgments)', url: MN('582.30') },
      { name: 'Minn. Stat. 580.23 (redemption)', url: MN('580.23') },
      { name: 'Minn. Stat. 580.10 (surplus)', url: MN('580.10') },
      { name: 'IRS Publication 4681', url: IRS4681 },
    ],
    posts: ['2023/6/9/what-is-the-difference-between-short-sales-and-foreclosures'],
  },
  {
    slug: 'short-sale-rules-by-loan-type',
    audience: 'seller', checked: D,
    title: 'Short sale rules for FHA, Fannie Mae and VA loans',
    seo: 'Short Sale Rules by Loan Type: FHA, Fannie Mae, VA',
    description: 'What each loan type requires for a short sale: FHA’s pre-foreclosure sale (61 days behind, appraisal, 88% to 84% net, up to $3,000), Fannie Mae’s standard short sale (timelines, second liens, deficiency), and VA.',
    short: 'FHA, Fannie Mae and VA short sale rules: delinquency, timelines, money to move.',
    answer: 'Who owns or insures your loan sets the short sale rules. FHA’s pre-foreclosure sale requires you to be at least 61 days behind, prices the home off an FHA appraisal, forgives the deficiency and offers owner-occupants up to $3,000. Fannie Mae’s standard short sale gives the servicer 30 days to answer a complete package with an offer, caps second-lien payoffs at $6,000, releases the deficiency and pays owner-occupants $7,500 to relocate. VA’s short sale accepts the proceeds as full payment but can reduce your future VA loan benefit.',
    topic: 'Short sale by loan type',
    sections: [
      { h: '1. Find out who owns your loan', html: `<p>Your servicer (the company you pay) may not own the loan. Ask your servicer who owns or insures it, or look it up: Fannie Mae and Freddie Mac each have a free loan lookup on their websites. FHA and VA loans are usually named on your closing papers.</p>` },
      { h: '2. FHA: the pre-foreclosure sale (PFS)', html: `<ul><li><strong>Who qualifies:</strong> owner-occupants and non-occupants with a financial hardship, <strong>61 days or more behind</strong> when the servicer approves, who have used up or don’t qualify for ways to keep the home. Servicemembers with orders to move 50+ miles can use a streamlined version.</li><li><strong>Price:</strong> an FHA roster appraiser sets an “as-is” value, and the home must be listed at no less than that. It has to be in the MLS at least 15 days before offers are reviewed.</li><li><strong>Minimum net:</strong> during days 1-30 of marketing the lender can approve only offers netting at least <strong>88%</strong> of the as-is value; days 31-60, <strong>86%</strong>; days 61-120, <strong>84%</strong>.</li><li><strong>Time:</strong> four months from the approval to participate to get a signed contract, with an automatic two-month extension if a contract is signed but not closed.</li><li><strong>Deficiency:</strong> lien holders agree to release their liens and forgive the deficiency. If a foreclosure follows a good-faith PFS attempt, neither the lender nor HUD will pursue a deficiency judgment.</li><li><strong>Money to you:</strong> up to <strong>$3,000</strong> for owner-occupants who sell in good faith, usable for liens, closing costs or moving.</li></ul><p>Source: HUD Handbook 4000.1, III.A.2 (last revised 8/12/2026).</p>` },
      { h: '3. Fannie Mae: the standard short sale', html: `<ul><li><strong>Who qualifies:</strong> borrowers current or behind can be evaluated; under 90 days behind (and from 90 days to 18 months) the servicer needs a complete Borrower Response Package, including Fannie Mae’s Form 710 Mortgage Assistance Application with your hardship.</li><li><strong>Listing:</strong> active in the MLS for at least five days, including a Saturday and Sunday, before the servicer submits it; commission capped at 6% of the price.</li><li><strong>Timelines:</strong> the servicer acknowledges an offer within 5 business days, answers within <strong>30 calendar days</strong> of a complete package and offer (approve, counter or decline), decides a revised offer within 10 business days, and the sale must close within 60 days of approval unless Fannie Mae extends it.</li><li><strong>Second liens:</strong> total payments to subordinate lien holders can’t exceed <strong>$6,000</strong>, and they must agree in writing to release the lien and you.</li><li><strong>Cash contribution:</strong> may be requested if you have more than $10,000 in non-retirement savings or your housing cost is 40% or less of income.</li><li><strong>Deficiency:</strong> “The servicer must release the borrower from liability for any deficiency” once the short sale closes (on loans with mortgage insurance, only if the insurer delegated that to Fannie Mae).</li><li><strong>Money to you:</strong> a <strong>$7,500</strong> relocation payment if the home was your principal residence, unless you’re asked for a cash contribution; otherwise you and the buyer can’t receive any money from the sale. Everyone signs a Short Sale Affidavit (Form 191) at closing.</li></ul><p>Source: Fannie Mae Servicing Guide D2-3.3-01 (08/13/2025).</p>` },
      { h: '4. VA loans', html: `<p>VA lists a short sale among the options for veterans who can’t keep the home: the servicer accepts the total sale proceeds “as full payment of the debt.” VA warns it “could result in a loss or reduction in your future home loan benefit,” and you’d need to pay back VA’s loss to restore it (<a href="https://www.va.gov/housing-assistance/home-loans/trouble-making-payments/" rel="noopener">VA.gov, trouble making payments</a>). Call VA’s loan technicians or your servicer before you list.</p>` },
      { h: '5. Freddie Mac, USDA and private loans', html: `<p>Freddie Mac and USDA also have short sale programs, and banks that keep loans in their own portfolio set their own rules. Your servicer will tell you the package it needs. Our partner law firm’s short sale team handles the lender side every day; <a href="/short-sales">see how we handle short sales</a>.</p>${NOT_LEGAL}` },
    ],
    faq: [
      { q: 'How far behind do I have to be for an FHA short sale?', a: 'At least 61 days (three monthly payments due and unpaid) on the date the servicer approves you, with a financial hardship (HUD Handbook 4000.1). Servicemembers with relocation orders have a streamlined option.' },
      { q: 'Can I do a short sale if I’m current on my mortgage?', a: 'Sometimes. Fannie Mae evaluates borrowers who are current or less than 90 days behind with a complete application, including a check for imminent default. FHA requires 61 days or more. Ask your servicer.' },
      { q: 'How long does the lender take to approve a short sale?', a: 'Fannie Mae gives servicers 30 calendar days to answer a complete package with an offer. FHA gives the seller four months to get a contract. Other lenders vary, so plan for the review to take weeks, not days.' },
      { q: 'Do I get money to move after a short sale?', a: 'Often. FHA offers owner-occupants up to $3,000 and Fannie Mae $7,500, with conditions. Other programs and lenders have their own rules; ask your servicer before you list.' },
    ],
    sources: [
      { name: 'HUD Handbook 4000.1, III.A.2 (Pre-Foreclosure Sales), last revised 8/12/2026', url: HUD4000 },
      { name: 'Fannie Mae Servicing Guide D2-3.3-01 (Fannie Mae Short Sale)', url: FNMA_SS },
      { name: 'VA.gov, trouble making payments', url: 'https://www.va.gov/housing-assistance/home-loans/trouble-making-payments/' },
    ],
    posts: ['2022/10/27/how-to-find-the-best-agent-for-a-short-sale', '2022/10/27/top-qualities-to-look-for-in-a-short-sales-agent'],
  },
  {
    slug: 'taxes-after-short-sale-or-foreclosure',
    audience: 'seller', checked: D,
    title: 'Taxes after a short sale, foreclosure or deed in lieu',
    seo: 'Taxes on a Short Sale or Foreclosure in 2026 (1099-C)',
    description: 'Is forgiven mortgage debt taxable in 2026? Forms 1099-C and 1099-A, the end of the main-home exclusion after 2025, the insolvency exclusion and Form 982, and gain or loss on a foreclosure.',
    short: '1099-C, the end of the main-home exclusion, insolvency, and gain or loss.',
    answer: 'Generally, yes: forgiven mortgage debt counts as income unless an exclusion applies. The federal exclusion for forgiven debt on a main home covers only debt forgiven before January 1, 2026, or under a written arrangement made before then (IRS Publication 4681). The insolvency exclusion still applies if your debts were more than your assets right before the debt was forgiven. Talk to a CPA before you agree to terms.',
    topic: 'Short sale taxes',
    sections: [
      { h: '1. The forms you may get', html: `<ul><li><strong>Form 1099-C</strong> (cancellation of debt): the lender reports debt it forgave. Per the IRS, getting one “means an applicable entity has reported an identifiable event,” and your responsibility to report the right amount stands whether or not the form is accurate (IRS Topic 431).</li><li><strong>Form 1099-A</strong> (acquisition or abandonment): reports that the lender took the property, used to figure gain or loss.</li></ul>` },
      { h: '2. The main-home exclusion ended after 2025', html: `<p>For years, forgiven debt on a main home (“qualified principal residence indebtedness”) could be left out of income. The IRS now says it “cannot be excluded from income for discharges completed or discharge agreements entered into after December 31, 2025” (<a href="${IRS4681}" rel="noopener">Publication 4681</a>). A short sale or deed in lieu agreed in writing before January 1, 2026 may still qualify. Laws change: check the IRS page or your CPA for anything newer.</p>` },
      { h: '3. Exclusions that still apply', html: `<ul><li><strong>Insolvency:</strong> you don’t count forgiven debt as income to the extent you were insolvent (debts more than assets, including retirement accounts) immediately before it was forgiven. You claim it on Form 982.</li><li><strong>Bankruptcy:</strong> debt discharged in a bankruptcy case isn’t income.</li><li><strong>Nonrecourse debt:</strong> if you weren’t personally liable, the IRS treats the whole debt as the sale price, and “you will not have ordinary income resulting from debt cancellation” (IRS Topic 431). Whether a loan is recourse depends on state law and the loan documents, so ask a CPA or attorney.</li></ul>` },
      { h: '4. Gain or loss on the home itself', html: `<p>A foreclosure, short sale or deed in lieu is also treated as a sale. For recourse debt the sale price is the home’s fair market value; for nonrecourse debt it’s the full debt (IRS Topic 431). A loss on a personal home isn’t deductible, and a gain may be covered by the regular home-sale exclusion if you lived there long enough. Your CPA works this out from the 1099-A or 1099-C.</p>` },
      { h: '5. Minnesota', html: `<p>Minnesota starts from your federal income, so what’s taxable federally generally flows to your state return. Ask your tax preparer whether any Minnesota addition or subtraction applies to your year.</p>${NOT_LEGAL}` },
    ],
    faq: [
      { q: 'Is a short sale taxable in 2026?', a: 'Forgiven debt from a short sale is generally taxable income unless an exclusion applies. The main-home exclusion covers only debt forgiven before January 1, 2026, or under a written arrangement made before then (IRS Publication 4681). Insolvency and bankruptcy exclusions still apply.' },
      { q: 'What do I do with a 1099-C?', a: 'Report the canceled debt on your return, or claim an exclusion such as insolvency on Form 982. The IRS says you are responsible for reporting the correct taxable amount even if the 1099-C is wrong (IRS Topic 431). A CPA can help.' },
      { q: 'What is the insolvency exclusion?', a: 'If your total debts were more than your total assets right before the debt was forgiven, you can leave the forgiven debt out of income up to the amount you were insolvent, using Form 982.' },
    ],
    sources: [
      { name: 'IRS Publication 4681 (2025): canceled debts, foreclosures, repossessions and abandonments', url: IRS4681 },
      { name: 'IRS Topic 431, canceled debt', url: 'https://www.irs.gov/taxtopics/tc431' },
    ],
  },
  {
    slug: 'buying-a-home-after-foreclosure-or-short-sale',
    audience: 'owner', checked: D,
    title: 'Buying a home again after a foreclosure or short sale',
    seo: 'How Long After Foreclosure or Short Sale Can I Buy a House?',
    description: 'Waiting periods before a new mortgage after a foreclosure, short sale or deed in lieu: Fannie Mae (7 and 4 years), FHA (3 years, with an exception if you were current), extenuating circumstances, and rebuilding credit.',
    short: 'Waiting periods for a new loan, the exceptions, and rebuilding credit.',
    answer: 'For a Fannie Mae loan, the usual wait is seven years after a foreclosure and four years after a short sale or deed in lieu, shortened to three and two years with documented extenuating circumstances. For an FHA loan it’s generally three years after any of them, and an FHA borrower who stayed current for the 12 months before a short sale doesn’t have to wait at all. The clock starts on the completion date.',
    topic: 'Buying after foreclosure',
    sections: [
      { h: '1. Fannie Mae (most conventional loans)', html: `<ul><li><strong>Foreclosure:</strong> seven years from the completion date. With documented extenuating circumstances, three years, but from three to seven years you can only buy a principal residence (or do a limited cash-out refinance), with at most 90% loan-to-value.</li><li><strong>Short sale (preforeclosure sale), deed in lieu or a charged-off mortgage:</strong> four years, or two with documented extenuating circumstances.</li><li>You also need re-established credit: an acceptable automated approval and traditional credit lines; a “thin file” isn’t enough.</li></ul><p>Source: <a href="${FNMA_WAIT}" rel="noopener">Fannie Mae Selling Guide B3-5.3-07</a>.</p>` },
      { h: '2. FHA', html: `<ul><li><strong>Foreclosure or deed in lieu:</strong> generally not eligible within three years before the new loan’s case number, counted from the date the deed in lieu was signed or ownership passed to the foreclosing lender.</li><li><strong>Short sale:</strong> three years from the transfer of title, <strong>unless</strong> every mortgage payment was made within the month due for the 12 months before the short sale, and installment debts were too. Then there’s no wait.</li><li><strong>Extenuating circumstances</strong> beyond your control, such as a serious illness or the death of a wage earner, can shorten the wait if you’ve re-established good credit. Divorce alone doesn’t count, and neither does being unable to sell because of a job move.</li></ul><p>Source: HUD Handbook 4000.1, II.A (last revised 8/12/2026).</p>` },
      { h: '3. VA, USDA and Freddie Mac', html: `<p>Each sets its own waiting periods and exceptions, and lenders can add their own “overlays.” A short conversation with a loan officer, with your completion date in hand, tells you exactly where you stand. We can connect you with one.</p>` },
      { h: '4. Your credit report', html: `<p>Under the Fair Credit Reporting Act, most negative items, including late payments tied to a foreclosure, drop off a credit report after seven years (15 U.S.C. 1681c). Check your reports free at AnnualCreditReport.com and dispute anything wrong.</p>` },
      { h: '5. Getting ready', html: `<ul><li>Pay every bill on time from now on; recent history counts most.</li><li>Keep one or two credit cards open with low balances.</li><li>Save for the down payment and reserves; see <a href="/down-payment-assistance-minnesota">down payment assistance in Minnesota</a>.</li><li>Keep your foreclosure, short sale or deed-in-lieu papers showing the completion date, plus proof of any extenuating circumstances.</li></ul><p>When you’re close, <a href="/buy">tell us what you’re looking for</a>.</p>` },
    ],
    faq: [
      { q: 'How long after a foreclosure can I buy a house?', a: 'Seven years for a Fannie Mae loan (three with documented extenuating circumstances, with limits) and generally three years for an FHA loan, from the completion date. VA, USDA and Freddie Mac set their own periods; ask a lender.' },
      { q: 'How long after a short sale can I buy a house?', a: 'Four years for a Fannie Mae loan (two with extenuating circumstances). Three years for FHA, or no wait if all your mortgage and installment payments were on time for the 12 months before the short sale (HUD Handbook 4000.1).' },
      { q: 'How long does a foreclosure stay on my credit report?', a: 'Generally seven years under the Fair Credit Reporting Act (15 U.S.C. 1681c).' },
    ],
    sources: [
      { name: 'Fannie Mae Selling Guide B3-5.3-07 (significant derogatory credit events)', url: FNMA_WAIT },
      { name: 'HUD Handbook 4000.1, II.A (foreclosure, deed in lieu and short sale), last revised 8/12/2026', url: HUD4000 },
      { name: '15 U.S.C. 1681c (Fair Credit Reporting Act)', url: 'https://www.law.cornell.edu/uscode/text/15/1681c' },
    ],
  },
  {
    slug: 'buying-a-short-sale',
    audience: 'buyer', checked: D,
    title: 'Buying a short sale in the Twin Cities',
    seo: 'Buying a Short Sale in Minnesota: Process, Timeline, Tips',
    description: 'How buying a short sale works in Minnesota: lender approval, how long it takes, how lenders price FHA and Fannie Mae short sales, inspections, financing, and how to write an offer that gets approved.',
    short: 'Lender approval, timelines, pricing, and offers that get approved.',
    answer: 'You buy a short sale from the owner, like any listing, but the owner’s lender has to approve the price. Expect weeks of waiting: Fannie Mae, for example, gives the servicer 30 days to answer a complete package and offer. Lenders price off their own valuations (FHA requires offers netting at least 84% to 88% of an as-is appraisal), so offers near market value get approved; lowball offers rarely do.',
    topic: 'Buying a short sale',
    sections: [
      { h: '1. How it works', html: `<ol><li>You make an offer to the owner, who accepts it “subject to third-party approval.” In NorthstarMLS that status means “final acceptance is dependent on acceptance by a third party,” and the home stays open for showings and backup offers.</li><li>The listing side sends your offer and the owner’s financial package to the lender (and to any second-mortgage holder).</li><li>The lender orders its own valuation and approves, counters or declines.</li><li>Once approved, you close by the deadline in the approval letter.</li></ol>` },
      { h: '2. How long it takes', html: `<p>It varies by lender. Fannie Mae’s rules: acknowledge the offer within 5 business days, answer within 30 calendar days of a complete package and offer, decide a revised offer within 10 business days, and close within 60 days of approval (Fannie Mae Servicing Guide D2-3.3-01). Two lenders, or a missing document, add time. Ask your loan officer how long your rate lock and approval can last.</p>` },
      { h: '3. How lenders decide the price', html: `<ul><li><strong>FHA loans:</strong> the home must be listed at no less than an FHA appraiser’s as-is value, and the lender can approve only offers that net at least 88% of that value in the first 30 days of marketing, 86% in days 31-60 and 84% in days 61-120 (HUD Handbook 4000.1).</li><li><strong>Fannie Mae loans:</strong> the servicer evaluates the offer against its own valuation; second-mortgage holders can get no more than $6,000 total from the sale (Servicing Guide D2-3.3-01).</li><li><strong>Investors, note:</strong> a Fannie Mae short sale deed bars reselling the home for 30 days after closing, and for more than 120% of the short sale price until 90 days after closing (D2-3.3-01).</li><li><strong>Others:</strong> each lender has its own threshold, and the listing agent often knows from experience what gets approved.</li></ul>` },
      { h: '4. Inspection and condition', html: `<p>You can inspect and use normal financing. Many short sale sellers have had money trouble for a while, so maintenance may have slipped; budget for repairs and have the inspection done before your inspection period ends. Approval letters often say the lender won’t pay for repairs or extra closing costs.</p>` },
      { h: '5. An offer that gets approved', html: `<ul><li>Offer close to market value; we’ll pull recent sales.</li><li>Include a strong preapproval and proof of down payment.</li><li>Be flexible on the closing date, and keep the contract simple.</li><li>Don’t ask the seller to pay your closing costs unless the lender is likely to allow it.</li><li>Keep looking: you can usually cancel while you wait if you write the contract that way.</li></ul><p>See every <a href="/short-sales-for-sale-mn">short sale for sale in Minnesota now</a>, or tell us what you want below.</p>` },
    ],
    faq: [
      { q: 'How long does it take to buy a short sale?', a: 'Longer than a regular sale. Fannie Mae gives the servicer 30 days to answer a complete package and offer and then 60 days to close; other lenders vary. Plan for weeks to a few months.' },
      { q: 'Can I get a good deal on a short sale?', a: 'Sometimes, but the lender sets the floor using its own valuation, so short sales tend to sell near market value for their condition. The bigger advantage is often less competition from buyers who won’t wait.' },
      { q: 'Can I back out of a short sale while I wait?', a: 'Often yes, depending on how the purchase agreement is written. Ask us to write in a deadline for the lender’s approval.' },
    ],
    sources: [
      { name: 'Fannie Mae Servicing Guide D2-3.3-01 (Fannie Mae Short Sale)', url: FNMA_SS },
      { name: 'HUD Handbook 4000.1, III.A.2 (Pre-Foreclosure Sales), last revised 8/12/2026', url: HUD4000 },
      { name: 'NorthstarMLS Rules and Regulations, Section 10 (contingency definitions)', url: 'https://www.northstarmls.com/wp-content/uploads/2025/01/Rules-and-Regs-Dec-6-2024.pdf' },
    ],
    posts: ['2023/6/9/what-is-the-difference-between-short-sales-and-foreclosures'],
  },
  {
    slug: 'sheriff-sales',
    audience: 'buyer', checked: D,
    title: 'Sheriff’s sales in the Twin Cities, county by county',
    seo: 'Sheriff’s Foreclosure Sales: Hennepin, Ramsey, Dakota, Anoka',
    description: 'How Minnesota sheriff’s foreclosure sales work and where they happen: Hennepin, Ramsey, Dakota, Anoka, Washington, Wright and Sherburne counties, how to pay, the redemption period, and the risks.',
    short: 'When and where each county holds sales, how to pay, and the risks.',
    answer: 'Minnesota mortgage foreclosure sales are held by each county sheriff, usually on weekdays at 10 a.m. at the sheriff’s civil unit. The foreclosing lender bids first; an outside bidder who wins pays in full that day in cash or certified funds and gets a sheriff’s certificate, not the house. The owner then usually has six months to redeem. Most counties don’t publish a list of upcoming sales; sales are announced in legal newspapers.',
    topic: 'Sheriff sales',
    sections: [
      { h: '1. How a sheriff’s sale works', html: `<ul><li>The foreclosing lender’s attorney publishes the notice of sale for six weeks in a legal newspaper (Minn. Stat. 580.03). That notice, not the sheriff, is where you learn about a sale.</li><li>At the sale, the lender usually bids what it’s owed (a “credit bid”). Anyone can bid more.</li><li>A winning outside bidder pays the full amount right away and receives a <strong>sheriff’s certificate of sale</strong>, which must be recorded within 20 days (Minn. Stat. 580.12).</li><li>The owner can redeem for usually six months (Minn. Stat. 580.23), and junior creditors can redeem after that (580.24). If someone redeems, you get your money back with interest, not the house.</li></ul>` },
      { h: '2. County by county', html: `<div class="table-scroll"><table class="data"><thead><tr><th scope="col">County</th><th scope="col">When and where</th><th scope="col">How a winning bidder pays</th><th scope="col">List of upcoming sales?</th></tr></thead><tbody>
<tr><th scope="row"><a href="${SHERIFF.hennepin}" rel="noopener">Hennepin</a></th><td>Weekdays at the advertised time, Civil Unit, 350 South 5th St., Room 190, Minneapolis</td><td>Cashier’s check payable to Hennepin County Sheriff, or cash, plus a $200 fee</td><td>No; a database of sales from the last 12 months</td></tr>
<tr><th scope="row"><a href="${SHERIFF.ramsey}" rel="noopener">Ramsey</a></th><td>Usually weekdays at 10 and 11 a.m., Civil Process Unit, Saint Paul</td><td>Cash or certified funds payable to the Ramsey County Sheriff’s Office, plus a third-party bidder fee</td><td>No</td></tr>
<tr><th scope="row"><a href="${SHERIFF.dakota}" rel="noopener">Dakota</a></th><td>Tuesday, Wednesday and Thursday at 10 a.m., Civil Unit, 1580 Highway 55, Hastings</td><td>Cash or certified check, due immediately; bids at least $1 over the last</td><td>No; a search and map of completed sales</td></tr>
<tr><th scope="row"><a href="${SHERIFF.anoka}" rel="noopener">Anoka</a></th><td>Scheduled for 10 a.m. Tuesdays or Thursdays</td><td>Ask the Civil Process unit</td><td>The county links a foreclosure sales list</td></tr>
<tr><th scope="row"><a href="${SHERIFF.washington}" rel="noopener">Washington</a></th><td>Monday to Friday at 10 a.m., Law Enforcement Center, Stillwater</td><td>Cash or cashier’s check for the full amount, payable to the Washington County Sheriff’s Office, plus an information sheet and W-9</td><td>Posts notices of sale as PDFs</td></tr>
<tr><th scope="row"><a href="${SHERIFF.wright}" rel="noopener">Wright</a></th><td>Weekdays at 10 a.m., Law Enforcement Center, 3800 Braddock Ave. NE, Buffalo</td><td>Cash or certified funds payable to the Wright County Sheriff</td><td>No; a list of completed sales</td></tr>
<tr><th scope="row"><a href="${SHERIFF.sherburne}" rel="noopener">Sherburne</a></th><td>See the published notice</td><td>Ask the Civil Division (763-765-3571)</td><td>No; a list of completed sales</td></tr>
</tbody></table></div><p class="fnote">From each sheriff’s own website, read December 2, 2026. Scott and Carver counties’ websites didn’t load for us; call their sheriff’s civil units. Procedures and fees change: confirm with the sheriff before a sale.</p><p>County pages, with foreclosures for sale in each: ${COUNTY_LINKS}.</p>` },
      { h: '3. The risks', html: `<ul><li>You usually can’t go inside or inspect before you bid.</li><li>You can’t use a mortgage for the bid; it’s paid in full that day.</li><li>The owner can redeem for months, and you may get only your money back with interest.</li><li>Other liens may survive, and in a condo or townhome up to six months of association dues before redemption ends come with the unit (Minn. Stat. 515B.3-116).</li><li>When redemption ends, an owner or tenant may still be in the home; renters get at least 90 days’ notice (Minn. Stat. 504B.285).</li></ul><p>Sheriff’s sales are for experienced cash buyers who check title with an attorney or title company first. Most buyers do better with <a href="/foreclosures-for-sale-mn">bank-owned homes listed for sale</a>, where you can inspect and finance.</p>${NOT_LEGAL}` },
    ],
    faq: [
      { q: 'Where can I find a list of upcoming sheriff’s sales in Hennepin County?', a: 'The Hennepin County Sheriff says it does not keep a list or calendar of scheduled sales. Sales are announced in published notices of sale in legal newspapers. The county does have a database of sales from the last 12 months.' },
      { q: 'How do I pay at a Minnesota sheriff’s sale?', a: 'In full, at the sale, in cash or certified or cashier’s funds. Hennepin County also charges a successful outside bidder a $200 fee. Check the county sheriff’s page for its exact rules.' },
      { q: 'Do I get the house after I win a sheriff’s sale?', a: 'Not right away. You get a sheriff’s certificate of sale. The owner usually has six months to redeem, and junior creditors can redeem after that. If nobody redeems, the certificate becomes your title.' },
    ],
    sources: [
      { name: 'Hennepin County Sheriff, foreclosure sales', url: SHERIFF.hennepin },
      { name: 'Ramsey County Sheriff, mortgage foreclosures', url: SHERIFF.ramsey },
      { name: 'Dakota County, foreclosure sales', url: SHERIFF.dakota },
      { name: 'Anoka County, civil process and foreclosure sales', url: SHERIFF.anoka },
      { name: 'Washington County Sheriff, Civil Unit', url: SHERIFF.washington },
      { name: 'Wright County Sheriff, mortgage foreclosures', url: SHERIFF.wright },
      { name: 'Sherburne County Sheriff, mortgage foreclosure sales', url: SHERIFF.sherburne },
      { name: 'Minn. Stat. 580.12 (certificate of sale)', url: MN('580.12') },
      { name: 'Minn. Stat. 580.23 and 580.24 (redemption)', url: MN('580.23') },
    ],
    posts: ['2022/10/27/turning-foreclosure-homes-into-profit'],
  },
  {
    slug: 'hud-homes-and-bank-owned-homes',
    audience: 'buyer', checked: D,
    title: 'HUD homes and bank-owned homes in Minnesota',
    seo: 'HUD Homes and Bank-Owned (REO) Homes in Minnesota',
    description: 'How to buy a HUD home, a Freddie Mac HomeSteps home, a VA-owned home, a USDA property or a bank-owned (REO) home in Minnesota: owner-occupant priority periods, Good Neighbor Next Door, and as-is offers.',
    short: 'HUD, HomeSteps, VA and USDA homes: who can bid, and when.',
    answer: 'Government and bank-owned homes are sold through real estate agents. HUD homes are listed on HUDHomeStore.gov, and owner-occupants get an exclusive bidding window before investors (15 days for FHA-insurable homes, 5 for uninsured ones). Freddie Mac gives owner-occupants the first 30 days on its HomeSteps homes. VA and USDA homes are sold through local agents too. Expect as-is sales and the seller’s own contract forms.',
    topic: 'HUD and bank-owned',
    sections: [
      { h: '1. HUD homes', html: `<ul><li><strong>Where:</strong> <a href="https://www.hudhomestore.gov/" rel="noopener">HUDHomeStore.gov</a>. Buyers “must use a HUD-registered Selling Broker or Selling Agent to make an offer.”</li><li><strong>Bidding periods:</strong> a 7-day lottery period for some homes, then an <strong>exclusive</strong> period for owner-occupants (and government and nonprofit buyers): <strong>15 days</strong> for FHA-insurable homes and <strong>5 days</strong> for uninsured ones. Investors can bid only in the extended period that follows.</li><li><strong>Owner-occupant:</strong> you must live there and not have bought a HUD home as an owner-occupant in the past two years.</li><li><strong>Good Neighbor Next Door:</strong> law enforcement officers, pre-K to 12th grade teachers, firefighters and EMTs can buy certain homes in HUD revitalization areas at a 50% discount, if they live there 36 months as their only residence; the down payment can be $100 with FHA financing.</li></ul><p>Source: HUDHomeStore.gov and its FAQ, read December 2, 2026.</p>` },
      { h: '2. Freddie Mac HomeSteps', html: `<p>Freddie Mac sells its foreclosed homes through <a href="https://www.homesteps.com/" rel="noopener">HomeSteps.com</a> and local listing agents. Its <strong>First Look</strong> program gives owner-occupants, public entities and designated partners the first 30 days of a home’s MLS listing; investors can offer after that. You don’t have to be a first-time buyer, but you sign an affidavit that it will be your primary residence (HomeSteps, First Look).</p>` },
      { h: '3. Fannie Mae, VA and USDA homes', html: `<ul><li><strong>Fannie Mae</strong> lists its homes on HomePath.com and in the MLS.</li><li><strong>VA-owned homes</strong> are managed by VA’s contractor, Vendor Resource Management, and “listed by local listing agents through local Multi Listing Service (MLS)” (<a href="https://www.benefits.va.gov/homeloans/realtors_property_mgmt.asp" rel="noopener">VA</a>).</li><li><strong>USDA Rural Development</strong> homes are listed at <a href="https://properties.sc.egov.usda.gov/" rel="noopener">properties.sc.egov.usda.gov</a>; “you must work with a real estate agent, broker, or servicing representative to submit an offer or bid.”</li></ul>` },
      { h: '4. Buying from a bank (REO)', html: `<ul><li>Offers go through the listing agent on the bank’s own addendums, which usually override parts of the standard Minnesota purchase agreement. Read them, or let us walk you through them.</li><li>Sold <strong>as-is</strong>: the seller never lived there and usually won’t repair or give the usual disclosures. Get a full inspection, and check the furnace, water heater, plumbing (winterized homes need a pressure test) and the roof.</li><li>Title insurance at closing protects you against old liens.</li><li>Financing works if the home meets the loan’s condition rules; a home with major damage may need cash or a renovation loan.</li></ul><p>See <a href="/foreclosures-for-sale-mn">every foreclosure for sale in Minnesota now</a>.</p>` },
    ],
    faq: [
      { q: 'How do I buy a HUD home in Minnesota?', a: 'Find it on HUDHomeStore.gov and have a HUD-registered real estate agent submit your bid. Owner-occupants get an exclusive bidding period before investors: 15 days for FHA-insurable homes and 5 days for uninsured ones.' },
      { q: 'What is the Good Neighbor Next Door program?', a: 'A HUD program that lets law enforcement officers, pre-K through 12th grade teachers, firefighters and EMTs buy certain HUD homes in revitalization areas at a 50% discount, if they live there for 36 months as their only residence.' },
      { q: 'Can investors buy HUD homes?', a: 'Yes, but only after the owner-occupant period ends, during the extended listing period.' },
    ],
    sources: [
      { name: 'HUDHomeStore.gov and FAQ', url: 'https://www.hudhomestore.gov/FAQ' },
      { name: 'Freddie Mac HomeSteps, First Look', url: 'https://www.homesteps.com/homebuyer/firstlook' },
      { name: 'VA, property management (VA-acquired homes)', url: 'https://www.benefits.va.gov/homeloans/realtors_property_mgmt.asp' },
      { name: 'USDA Rural Development, properties for sale: how to buy', url: 'https://properties.sc.egov.usda.gov/resales/public/howToBuy' },
    ],
  },
  {
    slug: 'tax-forfeited-property-minnesota',
    audience: 'other', checked: D,
    title: 'Tax forfeiture in Minnesota: losing a home over property taxes',
    seo: 'Minnesota Tax-Forfeited Land and Property Tax Forfeiture',
    description: 'How Minnesota property tax forfeiture works: when taxes go delinquent, the three-year redemption period, payment plans, the Tyler v. Hennepin County ruling, claiming surplus money after a forfeiture sale, and buying tax-forfeited land.',
    short: 'Delinquent taxes, payment plans, surplus after Tyler, and buying forfeited land.',
    answer: 'In Minnesota, a home with unpaid property taxes goes through a tax judgment sale to the state, and the owner usually has three years to pay before the property forfeits. A confession-of-judgment payment plan can spread the debt over 10 years. Since the Supreme Court’s 2023 ruling in Tyler v. Hennepin County and Minnesota’s 2024 law, former owners and other interested parties can claim surplus money when a county sells forfeited property, but the claim has a deadline.',
    topic: 'Tax forfeiture',
    sections: [
      { h: '1. When taxes go delinquent', html: `<p>For taxes over $100, half is due before May 16 and half before October 16, and penalties and interest start after that (Minn. Stat. 279.01). Unpaid taxes become delinquent and go into the county’s tax judgment process.</p>` },
      { h: '2. Three years to redeem', html: `<p>The redemption period for land sold to the state at a tax judgment sale is generally <strong>three years</strong>, one year in some cases (Minn. Stat. 281.17). The county auditor must send notice that redemption is expiring; the period ends 60 days after that notice or on the second Monday in May, whichever is later (Minn. Stat. 281.23). Read every letter from the county.</p>` },
      { h: '3. A payment plan', html: `<p>Under a <strong>confession of judgment</strong>, you pay one-tenth of the delinquent taxes, costs, penalty and interest, plus the current year’s taxes, and the rest in nine yearly installments with interest, each due by December 31. Missing one leads to a notice that the property can forfeit if you don’t pay within 60 days (Minn. Stat. 279.37). Ask the county auditor-treasurer’s office.</p>` },
      { h: '4. Tyler v. Hennepin County and surplus money', html: `<p>In 2023 the U.S. Supreme Court held that Hennepin County’s keeping the value of Geraldine Tyler’s condo above her roughly $15,000 tax debt plausibly violated the Takings Clause: a county can sell a home to collect taxes, but it “could not use the tax debt to confiscate more property than was due” (<a href="https://www.supremecourt.gov/opinions/22pdf/22-166_8n59.pdf" rel="noopener">Tyler v. Hennepin County, May 25, 2023</a>).</p><p>Minnesota changed its law in 2024 (Minn. Stat. 282.005):</p><ul><li>Before the public sale, an <strong>interested party</strong> (an owner or lienholder) can <strong>repurchase</strong> by paying the delinquent taxes, penalties, interest and costs.</li><li>The county must sell within six months of forfeiture or the home being vacated, with 30 days’ notice.</li><li>Within 60 days after the sale, the county must notify interested parties of any <strong>surplus</strong> and send a claim form. You have <strong>six months</strong> from the first notice to file a claim. Miss it and the money goes to the county.</li></ul>` },
      { h: '5. Selling before forfeiture', html: `<p>If you can’t pay the taxes, selling the home before forfeiture pays them at closing and keeps all your equity, instead of waiting on a surplus claim. <a href="/sell#value">Get a free home value</a> and a net sheet.</p>` },
      { h: '6. Buying tax-forfeited land', html: `<p>Counties sell forfeited parcels at public sale, and lists are posted on county websites (search your county’s “tax-forfeited land” page). Many parcels are vacant lots, and sales have their own rules and terms. Check title, access, zoning and any assessments first.</p>${NOT_LEGAL}` },
    ],
    faq: [
      { q: 'How long until a home forfeits for unpaid property taxes in Minnesota?', a: 'After the tax judgment sale to the state, the redemption period is generally three years (one year in some cases), and it ends 60 days after the county’s expiration notice or on the second Monday in May, whichever is later (Minn. Stat. 281.17 and 281.23).' },
      { q: 'Can I get money back after my property is tax-forfeited?', a: 'If the county sells it for more than what was owed, yes, if you claim it. Minnesota Statutes 282.005 requires the county to notify interested parties within 60 days after the sale; you then have six months from the first notice to file a claim.' },
      { q: 'Is there a payment plan for delinquent property taxes in Minnesota?', a: 'Yes. A confession of judgment lets you pay 10% down plus current taxes and the rest over nine yearly installments with interest (Minn. Stat. 279.37). Contact your county auditor-treasurer.' },
    ],
    sources: [
      { name: 'Minn. Stat. 279.01 (due dates and penalties)', url: MN('279.01') },
      { name: 'Minn. Stat. 279.37 (confession of judgment)', url: MN('279.37') },
      { name: 'Minn. Stat. 281.17 (redemption period)', url: MN('281.17') },
      { name: 'Minn. Stat. 281.23 (notice of expiration)', url: MN('281.23') },
      { name: 'Minn. Stat. 282.005 (sale, repurchase and surplus claims)', url: MN('282.005') },
      { name: 'Tyler v. Hennepin County, 598 U.S. ___ (2023), slip opinion', url: 'https://www.supremecourt.gov/opinions/22pdf/22-166_8n59.pdf' },
    ],
  },
  {
    slug: 'contract-for-deed-cancellation-minnesota',
    audience: 'other', checked: D,
    title: 'Behind on a contract for deed in Minnesota',
    seo: 'Contract for Deed Cancellation in Minnesota: Your Rights',
    description: 'How a Minnesota contract for deed is canceled when payments are missed: the 60-day (or 90-day) notice, what it takes to stop the cancellation, the $1,000 attorney fee and 2% charge, and asking a court to suspend it.',
    short: 'The 60-day notice, how to stop cancellation, and when a court can step in.',
    answer: 'If you fall behind on a Minnesota contract for deed, the seller can cancel it with a written notice. For contracts signed since August 1, 1985, the contract ends 60 days after you’re served (90 days if the seller is an investor) unless, before then, you catch up the payments, pay the service costs, 2% of the amount in default and the allowed attorney fee ($1,000 for contracts signed since August 1, 2024). You can also ask a court to suspend the cancellation.',
    topic: 'Contract for deed',
    sections: [
      { h: '1. How cancellation works', html: `<p>A contract for deed isn’t a mortgage, so there’s no sheriff’s sale. Instead, the seller serves a statutory notice of cancellation. For contracts made on or after August 1, 1985, the contract terminates <strong>60 days</strong> after service; if the seller is an investor seller, <strong>90 days</strong>, and the seller must first send notice of the default at least 30 days ahead (Minn. Stat. 559.21).</p>` },
      { h: '2. How to stop it', html: `<p>Before the period runs out, you must:</p><ul><li>cure the default and make all payments due through the payment date;</li><li>pay the costs of serving the notice;</li><li>pay 2% of the amount in default when the notice was served;</li><li>pay the allowed attorney fee: <strong>$1,000</strong> for contracts signed on or after August 1, 2024 (less for older contracts).</li></ul><p>Get the exact figure in writing and pay in a way you can prove (Minn. Stat. 559.21, subd. 2a).</p>` },
      { h: '3. Asking a court to step in', html: `<p>The notice itself must tell you that you can get a court order suspending the cancellation until your claims or defenses are decided. Do it before the period ends. The law also blocks cancellation in some situations, for example if the seller didn’t make a good-faith effort to record a residential contract for deed (559.21, subd. 4b). Talk to an attorney right away.</p>` },
      { h: '4. Selling or refinancing instead', html: `<p>If you have equity, refinancing into a mortgage or selling the home (and paying off the contract at closing) can protect it. Equity purchaser rules also cover anyone offering to “buy and rent back” (see <a href="/foreclosure/foreclosure-rescue-scams-minnesota">foreclosure rescue scams</a>). Renters living in a home under a contract for deed get two months’ written notice if the contract is canceled (Minn. Stat. 504B.285, subd. 1b).</p>${NOT_LEGAL}` },
    ],
    faq: [
      { q: 'How long do I have to catch up on a contract for deed in Minnesota?', a: 'For contracts made on or after August 1, 1985: 60 days after the cancellation notice is served, or 90 days if the seller is an investor seller (Minn. Stat. 559.21).' },
      { q: 'What does it cost to reinstate a contract for deed?', a: 'All payments due, the service costs, 2% of the amount in default when the notice was served, and the allowed attorney fee, which is $1,000 for contracts signed on or after August 1, 2024 (Minn. Stat. 559.21).' },
    ],
    sources: [
      { name: 'Minn. Stat. 559.21 (termination of contract for deed)', url: MN('559.21') },
      { name: 'Minn. Stat. 504B.285 (tenants)', url: MN('504B.285') },
    ],
  },
  {
    slug: 'condo-hoa-foreclosure-minnesota',
    audience: 'other', checked: D,
    title: 'Behind on condo or HOA dues in Minnesota',
    seo: 'Can an HOA Foreclose in Minnesota? Condo and HOA Liens',
    description: 'Minnesota condo and townhome associations can foreclose for unpaid dues after three months. How the association lien works, the six-month redemption, the six months of dues that survive a mortgage foreclosure, and what to do.',
    short: 'When an association can foreclose, and the dues that follow a foreclosed unit.',
    answer: 'Yes. In Minnesota a condominium or planned community association has a lien for unpaid assessments and can foreclose it, by advertisement or through the courts, once the dues are more than three months delinquent. The owner gets a six-month redemption period. And when a first mortgage is foreclosed, up to six months of dues that came due just before redemption ended stay with the unit.',
    topic: 'HOA foreclosure',
    sections: [
      { h: '1. The association’s lien', html: `<p>Unpaid assessments are a lien on the unit, ahead of most other liens except earlier-recorded liens, first mortgages and certain tax liens (Minn. Stat. 515B.3-116(b)). The association has three years after the last installment came due to enforce it.</p>` },
      { h: '2. When the association can foreclose', html: `<p>A condominium or planned community association can foreclose its lien by advertisement (like a mortgage) or by court action, but not until the assessments are <strong>more than three months</strong> delinquent. The unit owner then gets a <strong>six-month</strong> redemption period, unless the law allows less (Minn. Stat. 515B.3-116(h)). Housing cooperatives follow different rules.</p>` },
      { h: '3. Dues after a mortgage foreclosure', html: `<p>When a first mortgage is foreclosed and nobody redeems, whoever takes the unit must pay the assessments that came due, without acceleration, in the <strong>six months</strong> before the owner’s redemption period ended (515B.3-116(c)). Buyers of foreclosed condos and townhomes should ask the association for a payoff before bidding or closing.</p>` },
      { h: '4. What to do if you’re behind', html: `<ul><li>Call the association’s manager and ask for a payment plan in writing; many will work with you before turning it over to an attorney.</li><li>Ask for an itemized statement; late fees and attorney fees add up fast.</li><li>If you also can’t make the mortgage, talk to a free advisor at ${HOC}.</li><li>If the unit has equity, selling pays the association at closing.</li></ul>${NOT_LEGAL}` },
    ],
    faq: [
      { q: 'Can an HOA foreclose on my home in Minnesota?', a: 'Yes. A condominium or planned community association can foreclose its lien for unpaid assessments once they are more than three months delinquent, and the owner gets a six-month redemption period (Minn. Stat. 515B.3-116).' },
      { q: 'Do I owe HOA dues when I buy a foreclosed condo?', a: 'Possibly. Up to six months of assessments that came due before the end of the owner’s redemption period stay with the unit after a first-mortgage foreclosure (Minn. Stat. 515B.3-116(c)). Get a payoff from the association first.' },
    ],
    sources: [
      { name: 'Minn. Stat. 515B.3-116 (association lien for assessments)', url: MN('515B.3-116') },
    ],
  },
  {
    slug: 'renters-in-foreclosure-minnesota',
    audience: 'other', checked: D,
    title: 'Renting a home that’s in foreclosure in Minnesota',
    seo: 'Renters in Foreclosure in Minnesota: Your 90-Day Rights',
    description: 'What happens to Minnesota renters when the landlord’s home is foreclosed: the 90-day notice after redemption, when a lease lets you stay longer, contract for deed tenants, and where to get help.',
    short: 'Your 90-day notice, when a lease lets you stay longer, and where to get help.',
    answer: 'If your landlord’s home is foreclosed in Minnesota, you can generally stay through the owner’s redemption period, and the new owner must give you at least 90 days’ written notice to move, effective no sooner than 90 days after redemption ends, as long as you pay rent and follow the lease. A bona fide lease running longer can let you stay to its end unless the new owner will live there (Minn. Stat. 504B.285).',
    topic: 'Renters in foreclosure',
    sections: [
      { h: '1. Your 90-day notice', html: `<p>For a tenant whose lease began after the mortgage but before redemption ended, the new owner must give <strong>at least 90 days’ written notice</strong> to vacate, and the notice can’t take effect sooner than 90 days after the redemption period ends, if you pay rent and follow the lease (Minn. Stat. 504B.285, subd. 1a).</p>` },
      { h: '2. When your lease lets you stay longer', html: `<p>If you have a <strong>bona fide lease</strong> that runs more than 90 days past the end of redemption, you can stay until the lease ends, with 90 days’ notice from its end, unless the new owner or a later buyer will live in the home, in which case the 90 days runs from the end of redemption. A lease is bona fide if it was an arm’s-length deal, you aren’t the owner or the owner’s relative, and the rent isn’t far below market (unless subsidized). Section 8 tenancies are treated similarly.</p>` },
      { h: '3. Contract for deed homes', html: `<p>If the home was under a contract for deed that’s canceled, tenants get two months’ written notice (504B.285, subd. 1b).</p>` },
      { h: '4. Keep paying, keep records', html: `<p>Keep paying rent to whoever is legally entitled to it, and keep receipts. If you’re not sure who that is, ask in writing. HOME Line (homelinemn.org) gives Minnesota renters free legal advice.</p>${NOT_LEGAL}` },
    ],
    faq: [
      { q: 'Do I have to move if my landlord’s house is foreclosed in Minnesota?', a: 'Not right away. You can generally stay through the redemption period, and the new owner must give at least 90 days’ written notice effective no sooner than 90 days after redemption ends, if you pay rent and follow the lease (Minn. Stat. 504B.285).' },
    ],
    sources: [
      { name: 'Minn. Stat. 504B.285 (tenants after foreclosure)', url: MN('504B.285') },
    ],
  },
  {
    slug: 'risks-of-buying-a-foreclosure',
    audience: 'buyer', checked: '2026-12-04',
    title: 'What makes buying a foreclosed property risky?',
    seo: 'What Makes Buying a Foreclosed Property Risky? (Minnesota)',
    description: 'The real risks of buying a foreclosure in Minnesota (as-is condition, little seller knowledge, vacancy damage, title and redemption issues at sheriff’s sales, financing and bank addenda) and how to protect yourself.',
    short: 'As-is condition, vacancy damage, title, redemption and financing: the risks and the fixes.',
    answer: 'Foreclosures are risky mainly because they’re sold as-is by a seller who never lived there, so problems are harder to see and the seller won’t fix them, and because vacant homes can hide damage like frozen pipes. At a Minnesota sheriff’s sale the risks are bigger: you usually can’t inspect, you get a sheriff’s certificate rather than a deed, and the owner can redeem, usually within six months. Each risk has a fix: inspect, get title insurance, use the right financing and read the bank’s addendum.',
    topic: 'Foreclosure risks',
    sections: [
      { h: '1. The main risks', html: `<ul><li><strong>As-is condition:</strong> bank and government sellers rarely repair or give credits (<a href="/foreclosure/hud-homes-and-bank-owned-homes">HUD and bank-owned homes</a>).</li><li><strong>Limited seller knowledge:</strong> the seller never lived there, so disclosures are thin. Minnesota’s radon disclosure law, for example, exempts foreclosure transfers (${'<a href="' + MN('144.496') + '" rel="noopener">Minn. Stat. 144.496</a>'}).</li><li><strong>Vacancy damage:</strong> winterized plumbing, frozen pipes, mold, missing appliances or copper, and deferred maintenance.</li><li><strong>Financing:</strong> a home with safety or major condition problems may not qualify for FHA, VA or some conventional loans without repairs.</li><li><strong>The bank’s paperwork:</strong> addendums that override parts of the standard purchase agreement, limit deadlines and remedies, and can mean slow responses.</li><li><strong>Competition:</strong> foreclosures draw investors and cash offers.</li></ul>` },
      { h: '2. Extra risks at a sheriff’s sale', html: `<ul><li>Usually no interior inspection, and you pay at the sale.</li><li>You get a sheriff’s certificate, not the keys: in most Minnesota foreclosures the former owner has a redemption period, usually six months, to redeem or sell (${'<a href="' + MN('580.23') + '" rel="noopener">Minn. Stat. 580.23</a>'}).</li><li>Other liens may survive, depending on their priority; research title before bidding.</li><li>Occupants may still be living there until redemption ends.</li></ul><p>See <a href="/foreclosure/sheriff-sales">how Minnesota sheriff’s sales work</a>.</p>` },
      { h: '3. How to protect yourself', html: `<ul><li>Get a full inspection; for a winterized home, ask the seller to allow utilities on and a plumbing pressure test.</li><li>Buy an owner’s title insurance policy (<a href="/buying/title-insurance-minnesota">title insurance</a>).</li><li>Budget for repairs, and consider a renovation loan (<a href="/buying/renovation-loans">renovation loans</a>).</li><li>Read the bank’s addendum with your agent before you sign.</li><li>Check special assessments, unpaid utilities and association dues (<a href="/buying/special-assessments-minnesota">assessments</a>).</li></ul><p>Start with <a href="/foreclosures-for-sale-mn">foreclosures for sale in Minnesota now</a> and our <a href="/foreclosure/buying-foreclosures">guide to buying foreclosures</a>.</p>${NOT_LEGAL}` },
    ],
    faq: [
      { q: 'What makes buying a foreclosed property risky?', a: 'Mainly two things: it’s sold as-is by a seller who knows little about its condition, and vacant homes can hide damage. At a sheriff’s sale, add no inspection, a redemption period and possible surviving liens.' },
      { q: 'Can you inspect a foreclosed home before buying?', a: 'For bank-owned (REO) and HUD homes, usually yes, during an inspection period; at a sheriff’s sale, usually not.' },
      { q: 'Are foreclosures a good deal?', a: 'Sometimes, but the discount has to cover repairs, risk and holding costs. Compare with recent sales of similar homes in good condition.' },
    ],
    sources: [
      { name: 'Minn. Stat. 580.23 (redemption)', url: MN('580.23') },
      { name: 'Minn. Stat. 144.496 (radon disclosure; foreclosure exemption)', url: MN('144.496') },
      { name: 'HUDHomeStore.gov FAQ', url: 'https://www.hudhomestore.gov/FAQ' },
    ],
  },
  {
    slug: 'foreclosure-rescue-scams-minnesota',
    audience: 'owner', checked: D,
    title: 'Foreclosure rescue scams: how Minnesota law protects you',
    seo: 'Foreclosure Rescue Scams in Minnesota: Know the Law',
    description: 'How to spot a foreclosure rescue scam in Minnesota: upfront fees, “sign over your deed,” buy-and-rent-back deals, and the protections in Minnesota’s foreclosure consultant and equity purchaser laws.',
    short: 'Upfront fees, deed transfers and rent-back deals, and the laws against them.',
    answer: 'The Minnesota Attorney General’s advice is blunt: never pay fees up front to anyone who promises to help with a foreclosure. Minnesota law bans foreclosure consultants from collecting a fee before the work is done, and anyone who buys your home while it’s in foreclosure (an “equity purchaser”) must give you a written contract, at least five business days to cancel, and can’t have you sign a deed until that time is up.',
    topic: 'Foreclosure scams',
    sections: [
      { h: '1. Warning signs', html: `<ul><li>An upfront fee to “stop” or “save” your foreclosure.</li><li>A request to sign over your deed, or to sign papers you can’t read or take home.</li><li>An offer to buy your home and rent it back to you, with a promise you can buy it back later.</li><li>Pressure to stop talking to your lender, or to make payments to someone other than your servicer.</li><li>A guarantee of a loan modification.</li></ul><p>The Attorney General: “BORROWERS SHOULD NEVER PAY FEES UP FRONT TO OBTAIN ASSISTANCE FROM A FORECLOSURE CONSULTANT.” Report scams to the Minnesota Attorney General’s office, (651) 296-3353 or (800) 657-3787.</p>` },
      { h: '2. Foreclosure consultants', html: `<p>A paid foreclosure consultant must give you a written contract and can’t collect any fee until the promised services are fully done, can’t take a deed, lien or mortgage on your home, and you can cancel until midnight of the third business day after signing (Minn. Stat. 325N.02 to 325N.04).</p>` },
      { h: '3. Equity purchasers (“buy and rent back” deals)', html: `<ul><li>A written contract in at least 12-point boldface type, in the language you negotiated in, with the price, payment terms, possession date and any rent-back or buy-back terms (Minn. Stat. 325N.11 and 325N.12).</li><li>You can <strong>cancel until midnight of the fifth business day</strong> after signing (or until 8 a.m. on the last day of redemption, if sooner), and the buyer can’t have you sign a deed or record anything until then (325N.13 and 325N.17).</li><li>The buyer must check that you can actually afford any buy-back; housing plus debt payments over 60% of gross income is presumed unaffordable. If you’re evicted or leave, the buyer must reconvey the home or pay you at least 82% of its fair market value within 150 days (325N.17).</li><li>Most waivers of these rights are void, and violations can bring damages of at least 1½ times your actual damages (325N.15 and 325N.18).</li></ul>` },
      { h: '4. Free, legitimate help', html: `<ul><li>${HOC.replace(/^the /, 'The ')}: free, nonprofit foreclosure prevention advisors.</li><li>HUD-approved housing counselors: find one through the CFPB at consumerfinance.gov/find-a-housing-counselor or call 1-855-411-2372.</li><li>Your servicer’s loss-mitigation department, the number on your “Help for Homeowners in Foreclosure” notice.</li></ul><p>A real estate agent who lists your home is paid at closing by the sale, like any listing, never by an upfront fee. Questions? Call us at <a href="tel:+16125027653">(612) 502-7653</a>.</p>${NOT_LEGAL}` },
    ],
    faq: [
      { q: 'Is it legal to charge a fee to stop a foreclosure in Minnesota?', a: 'A foreclosure consultant can’t collect any fee until the promised services are fully performed (Minn. Stat. 325N.04), and the Minnesota Attorney General warns never to pay upfront.' },
      { q: 'Someone offered to buy my house and rent it back. Is that allowed?', a: 'It can be, but Minnesota’s equity purchaser law requires a detailed written contract, gives you at least five business days to cancel, bars any deed until then, and requires the buyer to check that you can afford the buy-back (Minn. Stat. 325N.10 to 325N.18). Talk to a free advisor or attorney before you sign.' },
    ],
    sources: [
      { name: 'Minnesota Attorney General, mortgage assistance scams', url: 'https://www.ag.state.mn.us/Consumer/Publications/MortgageAssistanceScams.asp' },
      { name: 'Minn. Stat. 325N.01 to 325N.09 (foreclosure consultants)', url: 'https://www.revisor.mn.gov/statutes/cite/325N/full' },
      { name: 'Minn. Stat. 325N.10 to 325N.18 (equity purchasers)', url: MN('325N.17') },
      { name: 'CFPB, find a housing counselor', url: 'https://www.consumerfinance.gov/find-a-housing-counselor/' },
    ],
  },
];
