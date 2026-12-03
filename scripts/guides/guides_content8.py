"""Batch 8 of the free guides (Dec 2, 2026; Jason: "an extensive guide on foreclosures and an extensive guide on short
sales"). Same rules as guides_content.py. Every legal or program point names its source (revisor.mn.gov 2026 Minnesota
Statutes; HUD Handbook 4000.1 last revised 8/12/2026; Fannie Mae Selling Guide B3-5.3-07 and Servicing Guide
D2-3.3-01/-02; 12 CFR 1024.39-.41; IRS Publication 4681 and Topic 431; county sheriff pages), all read Dec 2, 2026.
No promise to stop a foreclosure; not legal or tax advice. Photos reuse the earlier guides' Unsplash photos.
"""
from guides_content import a

GUIDES8 = [
    {
        'slug': 'minnesota-foreclosure-guide',
        'photo_credit': 'Photos: Jessica Anderson (cover and inside) and GoodLifeConstruction on Unsplash.',
        'title': 'Facing Foreclosure in Minnesota: Your Options and Deadlines',
        'sub': 'Every notice, deadline and choice, from the first missed payment to the end of redemption, in plain English.',
        'eyebrow': 'Free guide for Minnesota homeowners',
        'intro': [
            'If you are behind on your mortgage, you have more time and more choices than most people think. Minnesota '
            'law and federal rules build in deadlines, notices and a redemption period after the sheriff\'s sale, and '
            'each one is a chance to keep the home or leave it on your terms.',
            'This guide walks through each step in order, with the law behind it, so you know what comes next and what '
            'you can do about it. It is general information, not legal advice. For free one-on-one help, call the '
            'Minnesota Homeownership Center at 866-462-6466. To talk about selling, call or text us at (612) 502-7653.',
        ],
        'parts': [
            ('The first 120 days', [
                ('Open every letter and call your servicer',
                 'Your servicer must try to reach you by phone by the 36th day you are behind, and send a written notice '
                 'about your options by the 45th day. Ask what help your loan has (repayment plan, forbearance, '
                 'modification), and write down who you talked to and when.'),
                ('Get free help now',
                 'Minnesota Homeownership Center foreclosure prevention advisors are free and nonprofit: 866-462-6466. '
                 'Before a Minnesota foreclosure starts, your lender must tell you counseling is available and send your '
                 'contact information to an approved agency.'),
                ('Use the 120-day window',
                 'A servicer generally cannot make the first foreclosure filing until you are more than 120 days behind. '
                 'That is the best time to apply for help, or to get a home value and see whether selling makes sense.'),
                ('Send a complete application',
                 'If your servicer receives a complete application for help more than 37 days before a sale, it has 30 '
                 'days to answer in writing and cannot hold the sale while it reviews. It must tell you within 5 business '
                 'days whether the application is complete. Send every page, keep copies and proof of delivery.'),
            ]),
            ('When the foreclosure starts', [
                ('Know what the notice of sale means',
                 'Most Minnesota home foreclosures are "by advertisement," without a court case. The notice of sale runs '
                 'in a legal newspaper for six weeks and must be served on you at least four weeks before the sheriff\'s '
                 'sale.'),
                ('Read the colored "Help for Homeowners" notice',
                 'It comes with the notice of sale and lists the lender\'s loss-mitigation phone number, the amount to '
                 'catch up as of a date, the sale date, time and place, and your redemption period.'),
                ('Minnesota\'s dual-tracking rule',
                 'On an owner-occupied home of up to four units, a servicer that receives your complete application '
                 'before midnight of the seventh business day before the sale must halt and evaluate it. A homeowner who '
                 'sues and wins over a violation is entitled to attorney fees.'),
                ('Reinstate before the sale',
                 'Paying everything past due plus allowed costs before the sheriff\'s sale ends the foreclosure. The '
                 'lender must give you the amount within three days of asking.'),
                ('Postponing: know the trade-off',
                 'On a one-to-four-unit homestead you can postpone the sale once by about five months with an affidavit '
                 'recorded at least 15 days before the sale. Your redemption period after the postponed sale drops to '
                 'five weeks.'),
            ]),
            ('The sheriff\'s sale and redemption', [
                ('What happens at the sale',
                 f'The county sheriff auctions the home; the lender usually bids what it is owed. The winner gets a '
                 f'sheriff\'s certificate, not the keys. See {a("/foreclosure/sheriff-sales", "sheriff\'s sales county by county")}.'),
                ('You usually have six months',
                 'After the sale, most homeowners have six months to redeem (12 months in some cases, five weeks after a '
                 'postponement or if the home is found abandoned), and can live in the home meanwhile.'),
                ('Selling during redemption can save your equity',
                 f'You still own the home. Selling pays off the sheriff\'s certificate at closing and the rest is yours, '
                 f'but it must close before the period ends. See {a("/foreclosure/redemption-period-minnesota", "the redemption period, explained")}.'),
                ('Claim any surplus',
                 'If the sale brought in more than was owed, a surplus of $100 or more is held by the sheriff and you are '
                 'mailed a notice. Junior lienholders who claim it are paid first; the owner gets the rest.'),
                ('If you don\'t redeem or sell',
                 'You must be out by 11:59 p.m. on the date in your notice. Renters in the home get at least 90 days\' '
                 'written notice after redemption ends.'),
            ]),
            ('Leaving on your terms', [
                ('A regular sale',
                 f'If you have equity, selling usually leaves you the most money and does less harm to your credit. '
                 f'Start with a {a("/sell#value", "free home value")} and a net sheet.'),
                ('A short sale',
                 f'If you owe more than the home is worth, your lender can approve a sale for less. Read our free short '
                 f'sale guide or {a("/foreclosure/short-sale", "how a short sale works")}.'),
                ('A deed in lieu',
                 'You sign the home over to the lender and it releases you from the mortgage. FHA offers owner-occupants '
                 'up to $3,000 to relocate; Fannie Mae pays $7,500 and offers a short rent-free transition or a lease.'),
                ('Will you owe the rest?',
                 'After a Minnesota foreclosure by advertisement with a six-month or five-week redemption, the lender '
                 'cannot get a deficiency judgment. Other cases can differ; ask an attorney.'),
            ]),
            ('Taxes, credit and scams', [
                ('Forgiven debt can be taxable',
                 'The federal exclusion for forgiven debt on a main home covers only debt forgiven before January 1, 2026, '
                 'or under a written arrangement made before then. Insolvency can still exclude it. Talk to a CPA.'),
                ('Buying again',
                 f'Fannie Mae generally waits seven years after a foreclosure (three with extenuating circumstances) and '
                 f'four after a short sale or deed in lieu; FHA generally three. See '
                 f'{a("/foreclosure/buying-a-home-after-foreclosure-or-short-sale", "buying again")}.'),
                ('Never pay to "save" your home',
                 'Minnesota bars foreclosure consultants from collecting any fee before the work is done, and gives you '
                 'at least five business days to cancel any "buy and rent back" deal. Never sign over your deed to a '
                 'stranger.'),
                ('Call for help',
                 'Minnesota Homeownership Center: 866-462-6466. Minnesota Attorney General (scams): 651-296-3353 or '
                 '800-657-3787. Huerkamp Home Group: (612) 502-7653.'),
            ]),
        ],
        'figures': {
            5: ('sell-2.jpg', 'Every notice has a date on it. Write each one down.'),
            14: ('price-2.jpg', 'You can live in the home, and sell it, during redemption.'),
        },
        'close_h': 'Want to talk it through privately?',
        'sources': [
            'Tip 1: 12 CFR 1024.39 (early intervention). Tip 2: Minnesota Statutes 580.021 and 580.022; Minnesota Homeownership Center, hocmn.org',
            'Tip 3: 12 CFR 1024.41(f). Tip 4: 12 CFR 1024.41(b), (c) and (g)',
            'Tip 5: Minnesota Statutes 580.03. Tip 6: Minnesota Statutes 580.041. Tip 7: Minnesota Statutes 582.043',
            'Tip 8: Minnesota Statutes 580.30. Tip 9: Minnesota Statutes 580.07, subd. 2',
            'Tips 10-14: Minnesota Statutes 580.12, 580.23, 580.10, 580.04 and 504B.285; county sheriff websites',
            'Tip 17: HUD Handbook 4000.1, III.A.2 (last revised 8/12/2026); Fannie Mae Servicing Guide D2-3.3-02. Tip 18: Minnesota Statutes 582.30',
            'Tip 19: IRS Publication 4681. Tip 20: Fannie Mae Selling Guide B3-5.3-07; HUD Handbook 4000.1, II.A',
            'Tip 21: Minnesota Statutes 325N.04, 325N.13; Minnesota Attorney General, Mortgage Assistance Scams',
        ],
    },
    {
        'slug': 'minnesota-short-sale-guide',
        'photo_credit': 'Photos: charlesdeluvio (cover), Collov Home Design and Spacejoy on Unsplash.',
        'title': 'Short Sales in Minnesota: The Complete Guide',
        'sub': 'How to sell for less than you owe: lender approval, paperwork, FHA and Fannie Mae rules, taxes, credit, and buying one.',
        'eyebrow': 'Free guide for Minnesota homeowners and buyers',
        'intro': [
            'A short sale lets you sell your home for less than you owe, with your lender\'s approval. Done well, it ends '
            'the mortgage, can leave you with money to move, and shortens the wait to buy again compared with a '
            'foreclosure.',
            'Huerkamp Home Group has handled hundreds of short sales, and we work with Markve, Zweifel & Heinrich, PLLC, '
            'a Minnesota law firm whose short sale team has closed more than 4,000 since 2009 (the firm\'s own published '
            'count). This guide explains how it works. It is general information, not legal or tax advice. Call or text '
            'us at (612) 502-7653.',
        ],
        'parts': [
            ('Is a short sale right for you?', [
                ('You owe more than it will sell for',
                 f'Compare your payoff with what the home would sell for after costs. Our '
                 f'{a("/calculators/seller-net-proceeds", "net proceeds calculator")} shows which side of the line you are on. '
                 'If you have equity, a regular sale is better.'),
                ('You have a hardship',
                 'Job loss, illness, divorce, a move or a payment you can no longer afford. Lenders want it explained in '
                 'a hardship letter.'),
                ('Keeping the home won\'t work',
                 'If a modification or repayment plan would let you stay, ask for one first. FHA requires you to have used '
                 'up or not qualify for those options before a short sale.'),
            ]),
            ('Know your loan\'s rules', [
                ('FHA: the pre-foreclosure sale',
                 'At least 61 days behind when approved; an FHA appraiser sets the as-is value and you list at no less; '
                 'at least 15 days in the MLS before offers are reviewed; four months to get a contract.'),
                ('FHA: what the lender can accept',
                 'Offers must net at least 88% of the as-is value in days 1-30 of marketing, 86% in days 31-60 and 84% in '
                 'days 61-120. The deficiency is forgiven, and owner-occupants can get up to $3,000.'),
                ('Fannie Mae: the standard short sale',
                 'Current or behind borrowers can be evaluated with a complete application (Form 710). The home must be in '
                 'the MLS at least five days, including a weekend, before it is submitted; commission is capped at 6%.'),
                ('Fannie Mae: timelines and money',
                 'The servicer answers within 30 days of a complete package and offer, and the sale closes within 60 days '
                 'of approval. The deficiency is released, second liens are paid no more than $6,000 total, and '
                 'owner-occupants can get $7,500 to relocate.'),
                ('VA and others',
                 'VA accepts the sale proceeds as full payment, but warns it can reduce your future VA loan benefit. '
                 'Freddie Mac, USDA and bank-held loans have their own programs.'),
            ]),
            ('How the sale works', [
                ('Gather the package',
                 'Hardship letter, pay stubs or proof of income, bank statements, tax returns, the listing agreement, and '
                 'permission for us to talk with your servicer. Every lien holder (second mortgage, home equity line) '
                 'must agree too.'),
                ('List and market like any home',
                 'Buyers see that the sale is subject to the lender\'s approval. In NorthstarMLS an accepted offer waiting '
                 'on that approval shows as "Third Party Approval," and showings continue.'),
                ('The lender reviews the offer',
                 'It orders its own valuation, then approves, counters or declines. Keep your foreclosure dates in '
                 'writing: in Minnesota, a servicer cannot proceed with a sale once a short sale is approved and the '
                 'buyer has shown proof of funds.'),
                ('Read the approval letter',
                 'It states the price, the closing deadline, what each lien holder gets, and whether the deficiency is '
                 'forgiven. Have an attorney review it before you close.'),
            ]),
            ('After the sale', [
                ('Taxes on forgiven debt',
                 'Forgiven debt is generally taxable. The main-home exclusion covers only debt forgiven before January 1, '
                 '2026, or under a written arrangement made before then; insolvency can still exclude it. You may get a '
                 'Form 1099-C. Talk to a CPA.'),
                ('Buying again',
                 'Fannie Mae: four years after a short sale (two with extenuating circumstances), versus seven after a '
                 'foreclosure. FHA: three years, or no wait if you made every mortgage and installment payment on time '
                 'for the 12 months before the short sale.'),
                ('Short sale vs. foreclosure vs. deed in lieu',
                 f'See the side-by-side comparison at {a("/foreclosure/short-sale-vs-foreclosure", "huerkamphomes.com")}.'),
            ]),
            ('Buying a short sale', [
                ('Expect to wait',
                 'Lender approval takes weeks. Keep your loan approval and rate lock current, and keep looking if your '
                 'contract allows it.'),
                ('Offer near market value',
                 'Lenders set the floor from their own valuation. Clean, well-supported offers get approved; lowball '
                 'offers rarely do.'),
                ('Inspect carefully',
                 'Maintenance may have slipped. Inspect, budget for repairs, and expect the lender not to pay for them.'),
                ('Investors: watch the resale limits',
                 'A Fannie Mae short sale deed bars reselling for 30 days, and for more than 120% of the price until 90 '
                 f'days after closing. See every {a("/short-sales-for-sale-mn", "short sale for sale in Minnesota")}.'),
            ]),
        ],
        'figures': {
            3: ('price-1.jpg', 'Start with what the home would sell for, not what you owe.'),
            12: ('sell-1.jpg', 'A short sale is listed and shown like any other home.'),
        },
        'close_h': 'Thinking about a short sale?',
        'sources': [
            'Short sale experience: Jason Huerkamp; Markve, Zweifel & Heinrich, PLLC, mzlawshortsales.com (firm\'s published count)',
            'Tips 3-5: HUD Handbook 4000.1, III.A.2, Pre-Foreclosure Sales (last revised 8/12/2026)',
            'Tips 6-7: Fannie Mae Servicing Guide D2-3.3-01 (08/13/2025). Tip 8: VA.gov, trouble making payments',
            'Tip 10: NorthstarMLS Rules and Regulations, Section 10. Tip 11: Minnesota Statutes 582.043, subd. 6',
            'Tip 13: IRS Publication 4681; IRS Topic 431. Tip 14: Fannie Mae Selling Guide B3-5.3-07; HUD Handbook 4000.1, II.A',
            'Tip 19: Fannie Mae Servicing Guide D2-3.3-01 (deed restriction)',
        ],
    },
]
