// Buying guides, part 3: loans and down payment. Added Dec 4, 2026.
// Loan facts: CFPB (PMI), FHFA (2026 conforming limit), HUD Mortgagee Letter 2023-05 (FHA premiums), Fannie Mae
// Selling Guide (seller contributions). Program rules change: each guide sends readers to a lender for current terms.
import { guides, CFPB_HOME } from './sguides-lib';

const M = 'Loans & down payment';
const PMI = { name: 'Consumer Financial Protection Bureau, When can I remove PMI?', url: 'https://www.consumerfinance.gov/ask-cfpb/when-can-i-remove-private-mortgage-insurance-pmi-from-my-loan-en-202/' };
const FHFA = { name: 'FHFA, conforming loan limit values for 2026', url: 'https://www.fhfa.gov/news/news-release/fhfa-announces-conforming-loan-limit-values-for-2026' };
const ML = { name: 'HUD Mortgagee Letter 2023-05 (FHA mortgage insurance premiums)', url: 'https://www.hud.gov/sites/dfiles/OCHCO/documents/2023-05hsgml.pdf' };
const HB = { name: 'HUD Single Family Housing Policy Handbook 4000.1', url: 'https://www.hud.gov/hud-partners/single-family-handbook-4000-1' };
const USDA = { name: 'USDA Rural Development, income and property eligibility', url: 'https://eligibility.sc.egov.usda.gov/eligibility/welcomeAction.do' };
const MHFA = { name: 'Minnesota Housing, homebuyer programs', url: 'https://www.mnhousing.gov/homeownership.html' };
const LENDER = '<p>Program rules and pricing change; your lender confirms the current terms for your loan.</p>';

export const buy3 = guides([
  {
    slug: 'mortgage-pre-approval', cat: M,
    eyebrow: 'Getting ready',
    title: 'Mortgage pre-approval: what it is and how to get one',
    seo: 'Mortgage Pre-Approval: What It Is & How to Get One',
    description: 'What a mortgage pre-approval is, how it differs from pre-qualification and full underwriting approval, the documents lenders ask for, how long it lasts, and why sellers care.',
    answer: 'A pre-approval is a lender’s written statement that you qualify for a loan up to a certain amount, based on your credit, income, assets and debts. It’s stronger than a pre-qualification (based on what you tell the lender) and weaker than a full underwriting approval. Get one before you shop: sellers expect it with an offer.',
    topic: 'Pre-approval', lead: 'buyer-guide',
    sections: [
      { h: 'What lenders ask for', html: `<ul><li>Pay stubs and W-2s (or tax returns if self-employed)</li><li>Bank and investment statements</li><li>Permission to pull credit</li><li>Information on debts and any down payment gift</li></ul>` },
      { h: 'Levels of approval', html: `<ul><li><strong>Pre-qualification:</strong> a quick estimate from what you report.</li><li><strong>Pre-approval:</strong> documents and credit reviewed.</li><li><strong>Underwritten approval:</strong> an underwriter has signed off, pending only the home; the strongest letter you can bring.</li></ul>` },
      { h: 'Tips', html: `<ul><li>Shop more than one lender within a short window and compare Loan Estimates (<a href="/buying/loan-estimate-and-closing-disclosure">how to read them</a>).</li><li>Don’t open new credit, change jobs or move large sums before closing.</li><li>Ask your lender to update the letter to match each offer’s price.</li></ul><p>See <a href="/calculators/affordability">how much house you can afford</a>.</p>` },
    ],
    faq: [
      { q: 'How long is a pre-approval good for?', a: 'Often 60 to 90 days, depending on the lender; it’s updated as your documents age.' },
      { q: 'Does pre-approval hurt my credit?', a: 'It involves a credit check; rate shopping for a mortgage within a short period is generally treated as one inquiry for scoring.' },
      { q: 'Is pre-approval a guarantee?', a: 'No. Final approval depends on the home, the appraisal and your finances staying the same.' },
    ],
    sources: [CFPB_HOME],
  },
  {
    slug: 'credit-score-to-buy-a-house', cat: M,
    eyebrow: 'Getting ready',
    title: 'What credit score do you need to buy a house?',
    seo: 'What Credit Score Do You Need to Buy a House?',
    description: 'Credit scores and home loans: how scores affect your rate and options for conventional, FHA, VA and USDA loans, and practical steps to improve your score before you apply.',
    answer: 'There isn’t one minimum score: each loan program and lender sets its own. FHA loans are available to borrowers with lower scores (HUD sets a 3.5% minimum down payment, with more required at the lowest scores), and conventional loans generally price better as scores rise. Your score affects both whether you qualify and your rate, so it pays to check it before you apply.',
    topic: 'Credit scores', lead: 'buyer-guide',
    sections: [
      { h: 'How scores affect your loan', html: `<ul><li><strong>Conventional:</strong> rates and mortgage insurance cost improve with higher scores.</li><li><strong>FHA:</strong> designed for more flexible credit, with tiers in HUD’s handbook.</li><li><strong>VA and USDA:</strong> the agencies don’t set one score; lenders do.</li></ul>${LENDER}` },
      { h: 'Improve your score', html: `<ul><li>Pay every bill on time.</li><li>Lower credit card balances relative to limits.</li><li>Don’t open new accounts before buying.</li><li>Check your reports for errors at AnnualCreditReport.com and dispute them.</li></ul>` },
      { h: 'Talk to a lender early', html: `<p>A lender can run scenarios and tell you which changes would help most (<a href="/buying/mortgage-pre-approval">pre-approval</a>). Minnesota Housing programs have their own requirements (<a href="/first-time-home-buyer-minnesota">first-time buyer programs</a>).</p>` },
    ],
    faq: [
      { q: 'Can I buy a house with a 600 credit score?', a: 'Possibly, often with an FHA loan; it depends on the lender and the rest of your finances.' },
      { q: 'Which credit score do lenders use?', a: 'Mortgage lenders typically pull scores from all three bureaus and use the middle score.' },
      { q: 'How fast can I raise my score?', a: 'Paying down card balances can help within a billing cycle or two; late payments take longer to fade.' },
    ],
    sources: [HB, { name: 'AnnualCreditReport.com (free credit reports)', url: 'https://www.annualcreditreport.com/' }],
  },
  {
    slug: 'debt-to-income-ratio', cat: M,
    eyebrow: 'Getting ready',
    title: 'Debt-to-income ratio: how lenders measure what you can afford',
    seo: 'Debt-to-Income Ratio for a Mortgage: How It’s Figured',
    description: 'How lenders calculate your debt-to-income ratio (DTI) for a mortgage, what counts as debt and income, a worked example, and ways to improve it before you buy.',
    answer: 'Your debt-to-income ratio is your total monthly debt payments, including the new house payment, divided by your gross monthly income. Lenders use it to decide how much you can borrow. Each loan program and lender sets its own limits, so ask yours what applies.',
    topic: 'Debt-to-income', lead: 'buyer-guide',
    sections: [
      { h: 'How it’s figured', html: `<p><strong>Example:</strong> gross income $8,000 a month. New house payment (principal, interest, taxes, insurance, any HOA and mortgage insurance) $2,400, car $450, student loan $250, card minimums $100. Total $3,200 ÷ $8,000 = <strong>40%</strong>.</p>` },
      { h: 'What counts', html: `<ul><li><strong>Debts:</strong> the new housing payment and minimum payments on cards, car, student and personal loans, child support.</li><li><strong>Not usually counted:</strong> utilities, phone, groceries, insurance other than homeowners.</li><li><strong>Income:</strong> documented, stable income before taxes.</li></ul>` },
      { h: 'Improve it', html: `<ul><li>Pay off a small loan or lower card balances.</li><li>Choose a lower price or a home with lower taxes and dues.</li><li>Add a co-borrower with income.</li></ul><p>Run scenarios in the <a href="/calculators/affordability">affordability calculator</a>, which uses each Twin Cities city’s property tax rate.</p>` },
    ],
    faq: [
      { q: 'What DTI do I need for a mortgage?', a: 'It depends on the program and lender; ask yours for its limit on your loan type.' },
      { q: 'Does DTI use gross or net income?', a: 'Gross (before-tax) income.' },
      { q: 'Do property taxes count in DTI?', a: 'Yes, the full housing payment including taxes, insurance and dues counts.' },
    ],
    sources: [CFPB_HOME],
  },
  {
    slug: 'how-much-down-payment', cat: M,
    eyebrow: 'Down payment',
    title: 'How much down payment do you need for a house?',
    seo: 'How Much Down Payment Do You Need for a House?',
    description: 'Minimum down payments by loan type (VA and USDA 0%, FHA 3.5%, conventional from 3% on some programs, 20% to avoid PMI), Minnesota down payment assistance, and how to decide how much to put down.',
    answer: 'You don’t need 20% down. VA and USDA loans can require no down payment for eligible buyers, FHA requires at least 3.5%, and some conventional programs allow 3%. Putting 20% down on a conventional loan avoids private mortgage insurance. Minnesota Housing and local programs offer down payment and closing cost help.',
    topic: 'Down payment', lead: 'buyer-guide',
    sections: [
      { h: 'Minimums by loan type', html: `<ul><li><strong>VA:</strong> no down payment if the price isn’t above the appraised value (<a href="/buying/veterans-and-military-home-buyers-minnesota">VA loans</a>).</li><li><strong>USDA:</strong> no down payment in eligible areas for eligible incomes (<a href="/buying/usda-loan-minnesota">USDA loans</a>).</li><li><strong>FHA:</strong> 3.5% minimum (<a href="/buying/fha-loan-minnesota">FHA loans</a>).</li><li><strong>Conventional:</strong> from 3% on some programs; less than 20% means PMI (<a href="/buying/private-mortgage-insurance">PMI</a>).</li></ul>${LENDER}` },
      { h: 'Help in Minnesota', html: `<p>See <a href="/down-payment-assistance-minnesota">down payment assistance in Minnesota</a> and <a href="/first-time-home-buyer-minnesota">first-time buyer programs</a>.</p>` },
      { h: 'How much should you put down?', html: `<p>More down means a smaller loan and payment and less mortgage insurance, but keep cash for closing costs, moving and an emergency fund. Many Minnesota homes need furnace, roof or water heater work sooner than expected.</p>` },
    ],
    faq: [
      { q: 'Can I buy a house with no money down in Minnesota?', a: 'With a VA or USDA loan, or with down payment assistance, possibly. You’ll still have closing costs unless the seller or a program covers them.' },
      { q: 'Is 20% down required?', a: 'No. It avoids PMI on a conventional loan but isn’t required.' },
      { q: 'Can my down payment be a gift?', a: 'Most programs allow gifts from family with documentation; your lender will tell you what’s needed.' },
    ],
    sources: [HB, MHFA, { name: 'VA, Purchase loan', url: 'https://www.va.gov/housing-assistance/home-loans/loan-types/purchase-loan/' }],
  },
  {
    slug: 'conventional-loan', cat: M,
    eyebrow: 'Loan types',
    title: 'What is a conventional loan?',
    seo: 'Conventional Loan: Requirements, Limits & PMI',
    description: 'What a conventional mortgage is, conforming vs. jumbo, the 2026 conforming loan limit ($832,750 for most areas), down payment and PMI, and how it compares with FHA.',
    answer: 'A conventional loan is a mortgage not insured by a government agency. Most follow Fannie Mae and Freddie Mac rules (conforming loans), up to a limit set each year: $832,750 for a one-unit home in most of the U.S. in 2026, including the Twin Cities. Above that is a jumbo loan. With less than 20% down you pay private mortgage insurance, which can be removed later.',
    topic: 'Conventional loans', lead: 'buyer-guide',
    sections: [
      { h: 'Conforming vs. jumbo', html: `<p>The Federal Housing Finance Agency sets the conforming loan limit each year. For 2026, the one-unit limit is $832,750 in most of the country. Loans above it are jumbo loans with their own requirements (<a href="/jumbo-loans-minnesota">jumbo loans in Minnesota</a>).</p>` },
      { h: 'Down payment and PMI', html: `<p>Some conventional programs allow as little as 3% down. Below 20% down, you pay private mortgage insurance until you reach the cancellation points (<a href="/buying/private-mortgage-insurance">removing PMI</a>).</p>` },
      { h: 'Conventional vs. FHA', html: `<ul><li>Conventional often costs less for borrowers with stronger credit, and PMI can be removed.</li><li>FHA can be easier to qualify for, but its annual premium usually lasts for the life of the loan with less than 10% down (<a href="/buying/fha-loan-minnesota">FHA loans</a>).</li></ul>${LENDER}` },
    ],
    faq: [
      { q: 'What is the conforming loan limit in Minnesota for 2026?', a: '$832,750 for a one-unit home in most of the U.S., including the Twin Cities, according to FHFA.' },
      { q: 'What is the minimum down payment on a conventional loan?', a: 'Some programs allow 3%; many buyers put 5% to 20% down.' },
      { q: 'Is a conventional loan better than FHA?', a: 'It depends on your credit and down payment; compare Loan Estimates for both.' },
    ],
    sources: [FHFA, PMI],
  },
  {
    slug: 'fha-loan-minnesota', cat: M,
    eyebrow: 'Loan types',
    title: 'FHA loans in Minnesota: down payment, mortgage insurance and rules',
    seo: 'FHA Loan in Minnesota: Down Payment, MIP & Requirements',
    description: 'How FHA loans work for Minnesota buyers: 3.5% minimum down payment, the 1.75% upfront premium and annual MIP from HUD’s rate table, property condition, condos, and FHA vs. conventional.',
    answer: 'An FHA loan is insured by the Federal Housing Administration, which lets lenders offer more flexible credit and a down payment as low as 3.5%. You pay an upfront mortgage insurance premium of 1.75% of the base loan (usually financed into the loan) and an annual premium; under HUD’s current table, most 30-year FHA loans with less than 5% down pay 0.55% a year for the life of the loan.',
    topic: 'FHA loans', lead: 'buyer-guide',
    sections: [
      { h: 'Mortgage insurance', html: `<p>HUD Mortgagee Letter 2023-05 set FHA premiums for loans endorsed from March 20, 2023: an upfront premium of <strong>1.75%</strong> of the base loan, and for terms over 15 years with a base loan up to $726,200, an annual premium of <strong>0.50%</strong> (loan-to-value 95% or less) or <strong>0.55%</strong> (over 95%). With 10% or more down, the annual premium ends after 11 years; otherwise it lasts the life of the loan.</p>` },
      { h: 'Other rules', html: `<ul><li>Minimum down payment of 3.5%.</li><li>The home must be your primary residence (one to four units).</li><li>FHA loan limits vary by county.</li><li>The appraisal checks for health and safety issues that may need repair before closing.</li><li>Condos generally need FHA project approval (<a href="/buying/buying-a-condo-minnesota">buying a condo</a>).</li></ul>${LENDER}` },
      { h: 'FHA or conventional?', html: `<p>FHA often helps borrowers with lower scores or higher debt ratios; conventional can cost less with stronger credit because PMI can be removed (<a href="/buying/conventional-loan">conventional loans</a>). FHA loans are also assumable with lender approval (<a href="/buying/assumable-mortgage">assumable mortgages</a>).</p>` },
    ],
    faq: [
      { q: 'What is the minimum down payment for an FHA loan?', a: '3.5% of the price, under HUD’s rules; your lender confirms what applies to your credit.' },
      { q: 'How much is FHA mortgage insurance?', a: 'An upfront premium of 1.75% of the base loan plus an annual premium; for most 30-year loans with under 5% down, 0.55% a year under HUD’s 2023 rate table.' },
      { q: 'Can I remove FHA mortgage insurance?', a: 'With 10% or more down, the annual premium ends after 11 years; otherwise it lasts the loan’s life, so many owners later refinance to conventional.' },
    ],
    sources: [ML, HB],
  },
  {
    slug: 'usda-loan-minnesota', cat: M,
    eyebrow: 'Loan types',
    title: 'USDA loans in Minnesota: no down payment outside the core cities',
    seo: 'USDA Loan in Minnesota: Eligible Areas & Requirements',
    description: 'How USDA Rural Development guaranteed loans work in Minnesota: no down payment, eligible areas (including many towns around the Twin Cities), household income limits, and the guarantee fees.',
    answer: 'A USDA guaranteed loan lets eligible buyers purchase a primary home in an eligible area with no down payment. “Rural” is broader than it sounds: many small towns and some outer-ring areas around the Twin Cities qualify. There are household income limits by county, and the loan carries an upfront guarantee fee and an annual fee set by USDA.',
    topic: 'USDA loans', lead: 'buyer-guide',
    sections: [
      { h: 'Is the home eligible?', html: `<p>Check the address on USDA’s property eligibility map. Eligibility can change when maps are updated, so check before you write an offer.</p>` },
      { h: 'Are you eligible?', html: `<ul><li>Household income under USDA’s limit for the county</li><li>The home will be your primary residence</li><li>You meet the lender’s credit and income requirements</li></ul>` },
      { h: 'Costs', html: `<p>USDA charges an upfront guarantee fee (which can be financed) and an annual fee; your lender will show both on your Loan Estimate. Seller-paid closing costs are allowed within program limits.${LENDER}</p>` },
      { h: 'Find homes', html: `<p>See <a href="/minnesota-homes-for-sale">Greater Minnesota towns</a> and <a href="/hobby-farms-for-sale-mn">acreage</a>; we can check USDA eligibility for any home you like.</p>` },
    ],
    faq: [
      { q: 'Are there USDA-eligible areas near the Twin Cities?', a: 'Yes, many towns and outer areas qualify; check the address on USDA’s eligibility map.' },
      { q: 'Do USDA loans have income limits?', a: 'Yes, household income limits by county; USDA’s eligibility site checks them.' },
      { q: 'Is there mortgage insurance on a USDA loan?', a: 'USDA charges an upfront guarantee fee and an annual fee instead of PMI.' },
    ],
    sources: [USDA],
  },
  {
    slug: 'private-mortgage-insurance', cat: M,
    eyebrow: 'Mortgage insurance',
    title: 'Private mortgage insurance (PMI): what it costs and how to remove it',
    seo: 'PMI: What It Is and How to Remove Private Mortgage Insurance',
    description: 'What private mortgage insurance is, when it applies, your right to request cancellation at 80% of the original value and automatic termination at 78%, and other ways to remove PMI.',
    answer: 'Private mortgage insurance protects the lender on a conventional loan with less than 20% down; you pay for it, usually monthly. Federal law lets you ask to cancel it when your balance is scheduled to reach 80% of the home’s original value, and your servicer must end it automatically when the balance is scheduled to reach 78%, if you’re current on payments.',
    topic: 'PMI', lead: 'buyer-guide',
    sections: [
      { h: 'Removing PMI', html: `<ul><li><strong>Request at 80%:</strong> you can ask your servicer to cancel when your principal balance is scheduled to fall to 80% of the original value (you can get there sooner with extra payments).</li><li><strong>Automatic at 78%:</strong> the servicer must end it when the balance is scheduled to reach 78% of the original value, if you’re current.</li><li><strong>New appraisal:</strong> some servicers will consider current value after a set time; ask about their rules.</li></ul>` },
      { h: 'Cost', html: `<p>PMI pricing depends on your credit score, down payment and loan type; your Loan Estimate shows it. Compare with FHA, whose premiums work differently (<a href="/buying/fha-loan-minnesota">FHA</a>).</p>` },
      { h: 'Pay it down faster', html: `<p>Our <a href="/calculators/mortgage-payoff">mortgage payoff calculator</a> shows how extra payments move up the date you reach 80%.</p>` },
    ],
    faq: [
      { q: 'When can I stop paying PMI?', a: 'You can request cancellation when your balance is scheduled to reach 80% of the original value; it ends automatically at 78% if you’re current.' },
      { q: 'Does PMI apply to FHA loans?', a: 'No, FHA has its own mortgage insurance premiums with different rules.' },
      { q: 'Can I avoid PMI with less than 20% down?', a: 'Some lenders offer lender-paid mortgage insurance built into the rate, and VA loans don’t have it.' },
    ],
    sources: [PMI],
  },
  {
    slug: 'rate-buydowns', cat: M,
    eyebrow: 'Interest rates',
    title: 'Rate buydowns: 2-1 buydowns and discount points',
    seo: '2-1 Buydown & Discount Points: How Rate Buydowns Work',
    description: 'How mortgage rate buydowns work: permanent buydowns with discount points, temporary 2-1 and 1-0 buydowns paid by a seller or builder, qualification rules, and how to tell if one pays off.',
    answer: 'A buydown lowers your mortgage rate by paying interest up front. Discount points buy a permanently lower rate. A temporary buydown, like a 2-1, lowers the payment by 2 percentage points in year one and 1 point in year two, funded by a seller, builder or you; from year three you pay the full note rate. Lenders generally qualify you at the full rate.',
    topic: 'Rate buydowns', lead: 'buyer-guide',
    sections: [
      { h: 'Permanent: discount points', html: `<p>Each point costs 1% of the loan and lowers the rate by an amount the lender quotes. Divide the cost by the monthly savings to see how many months until you break even, and compare that with how long you expect to keep the loan.</p>` },
      { h: 'Temporary: 2-1 and 1-0', html: `<p>The money for the lower early payments is set aside at closing. It’s popular as a seller or builder incentive. If you refinance or sell early, how leftover funds are handled depends on the loan; ask your lender.</p>` },
      { h: 'Seller-paid', html: `<p>Seller-paid buydowns count toward the loan’s limit on seller contributions (<a href="/selling/seller-concessions">seller concessions</a>).${LENDER}</p>` },
    ],
    faq: [
      { q: 'What is a 2-1 buydown?', a: 'A temporary buydown that reduces your rate by 2 points the first year and 1 point the second, then returns to the note rate.' },
      { q: 'Is a buydown better than a price cut?', a: 'It depends on how long you’ll keep the loan; a lower payment early can matter more than a slightly lower price. Compare both with your lender.' },
      { q: 'Do I qualify at the bought-down rate?', a: 'For temporary buydowns, lenders generally qualify you at the full note rate.' },
    ],
    sources: [{ name: 'Fannie Mae Selling Guide (temporary interest rate buydowns)', url: 'https://selling-guide.fanniemae.com/' }, { name: 'Consumer Financial Protection Bureau, discount points', url: 'https://www.consumerfinance.gov/owning-a-home/' }],
  },
  {
    slug: 'arm-vs-fixed', cat: M,
    eyebrow: 'Interest rates',
    title: 'Adjustable-rate vs. fixed-rate mortgages',
    seo: 'ARM vs. Fixed-Rate Mortgage: How to Choose',
    description: 'How adjustable-rate mortgages work (5/6 and 7/6 ARMs, index, margin and caps), how they compare with 15- and 30-year fixed loans, and when an ARM can make sense.',
    answer: 'A fixed-rate mortgage keeps the same rate and principal-and-interest payment for the whole term. An adjustable-rate mortgage (ARM) has a fixed rate for an initial period, such as 5 or 7 years, then adjusts periodically based on an index plus a margin, within caps. ARMs can start lower, but your payment can rise later.',
    topic: 'ARM vs. fixed', lead: 'buyer-guide',
    sections: [
      { h: 'How an ARM adjusts', html: `<ul><li><strong>Initial period:</strong> 5, 7 or 10 years fixed.</li><li><strong>Index + margin:</strong> the new rate after that period.</li><li><strong>Caps:</strong> limits on the first adjustment, each later adjustment and over the life of the loan.</li></ul><p>Your Loan Estimate shows the highest possible payment; read it.</p>` },
      { h: 'When an ARM can make sense', html: `<ul><li>You expect to sell or refinance before the fixed period ends.</li><li>The starting rate is meaningfully lower.</li><li>You could afford the payment at its cap.</li></ul>` },
      { h: 'Compare', html: `<p>Use our <a href="/calculators/mortgage">mortgage calculator</a> and see today’s averages on <a href="/mortgage-rates-minnesota">Minnesota mortgage rates</a>.${LENDER}</p>` },
    ],
    faq: [
      { q: 'What does 5/6 ARM mean?', a: 'Fixed for 5 years, then adjusting every 6 months.' },
      { q: 'Is an ARM risky?', a: 'Your payment can rise after the fixed period, within the caps; it fits buyers with a shorter time horizon or room in the budget.' },
      { q: 'Can I refinance an ARM to a fixed rate?', a: 'Yes, if you qualify at the time; rates then may be higher or lower.' },
    ],
    sources: [{ name: 'Consumer Financial Protection Bureau, Buying a house (loan options)', url: 'https://www.consumerfinance.gov/owning-a-home/' }],
  },
  {
    slug: 'assumable-mortgage', cat: M,
    eyebrow: 'Loan types',
    title: 'Assumable mortgages: taking over a seller’s low rate',
    seo: 'Assumable Mortgage: How to Take Over a Low Rate',
    description: 'How assuming a seller’s FHA, VA or USDA mortgage works, why most conventional loans can’t be assumed, paying the seller’s equity, VA entitlement, and the timeline.',
    answer: 'With an assumable mortgage, you take over the seller’s existing loan, including its interest rate, with the lender’s approval. FHA, VA and USDA loans are generally assumable by a qualified buyer; most conventional loans aren’t, because of a due-on-sale clause. You pay the seller the difference between the price and the loan balance in cash or with a second loan.',
    topic: 'Assumable mortgages', lead: 'buyer-guide',
    sections: [
      { h: 'How it works', html: `<ol><li>Confirm with the seller’s servicer that the loan is assumable and get the balance.</li><li>Apply with the servicer; you must qualify.</li><li>Pay the equity gap at closing (cash, or a second mortgage if allowed).</li><li>The servicer approves and releases the seller, when the program allows.</li></ol><p>Assumptions can take longer than a new loan, so build time into the purchase agreement.</p>` },
      { h: 'VA assumptions', html: `<p>If a non-veteran assumes a VA loan, the seller’s VA entitlement can stay tied to the loan until it’s paid off; a veteran buyer can substitute their entitlement. Sellers should understand this before agreeing.</p>` },
      { h: 'Is it worth it?', html: `<p>When the existing rate is much lower than today’s and the equity gap is manageable, the payment savings can be large. Compare with a new loan with a <a href="/buying/rate-buydowns">rate buydown</a>.</p>` },
    ],
    faq: [
      { q: 'Which mortgages are assumable?', a: 'FHA, VA and USDA loans generally are, with lender approval; most conventional loans are not.' },
      { q: 'Do I have to qualify to assume a mortgage?', a: 'Yes, the servicer reviews your credit and income.' },
      { q: 'How do I pay the seller’s equity?', a: 'In cash or, if allowed, with a second loan.' },
    ],
    sources: [HB, { name: 'VA, Purchase loan', url: 'https://www.va.gov/housing-assistance/home-loans/loan-types/purchase-loan/' }],
  },
  {
    slug: 'renovation-loans', cat: M,
    eyebrow: 'Loan types',
    title: 'Renovation loans: FHA 203(k) and other fixer-upper financing',
    seo: 'Renovation Loans: FHA 203(k) & Fixer-Upper Financing',
    description: 'How renovation loans let you finance a home and its repairs in one mortgage: FHA 203(k) Standard and Limited (up to $75,000 of repairs), conventional renovation loans, contractors and timelines.',
    answer: 'A renovation loan rolls the purchase and the cost of repairs into one mortgage. HUD’s Limited 203(k) lets buyers finance up to $75,000 of repairs and improvements; the Standard 203(k) handles larger and structural projects with a 203(k) consultant. Conventional renovation loans work similarly. Expect more paperwork and contractor bids before closing.',
    topic: 'Renovation loans', lead: 'buyer-guide',
    sections: [
      { h: 'FHA 203(k)', html: `<ul><li><strong>Limited:</strong> up to $75,000 to repair, improve or upgrade the home, according to HUD.</li><li><strong>Standard:</strong> larger projects, including structural work, with a HUD consultant overseeing draws.</li></ul><p>FHA’s down payment and mortgage insurance rules apply (<a href="/buying/fha-loan-minnesota">FHA loans</a>).</p>` },
      { h: 'How it works', html: `<ol><li>Find the home and get contractor bids.</li><li>The appraisal estimates the value after repairs.</li><li>Repair money is held after closing and paid to contractors as work is completed.</li></ol>` },
      { h: 'Tips', html: `<p>Use a lender that closes renovation loans often, choose licensed contractors with realistic bids, and add a contingency for surprises in older homes. Inspection first: see <a href="/buying/home-inspection-checklist">home inspections</a>.${LENDER}</p>` },
    ],
    faq: [
      { q: 'How much can I borrow for repairs with a 203(k)?', a: 'Up to $75,000 with the Limited 203(k), per HUD; larger projects use the Standard 203(k).' },
      { q: 'Can I do the work myself with a renovation loan?', a: 'Generally lenders require licensed contractors; ask yours about any exceptions.' },
      { q: 'Is a renovation loan slower to close?', a: 'Usually somewhat, because of bids, reviews and the after-repair appraisal.' },
    ],
    sources: [{ name: 'HUD, 203(k) rehabilitation mortgage insurance', url: 'https://www.hud.gov/hud-partners/single-family-203k' }],
  },
]);
