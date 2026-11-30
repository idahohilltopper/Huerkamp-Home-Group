"""Batch 5 of the free guides (Nov 30, 2026): the luxury guides, part of the luxury section (/luxury; Jason: "attract
more luxury clients"). Same rules as guides_content.py. Market figures are the NorthstarMLS $1M+ sales snapshot the
site's luxury market report uses (src/lib/luxury-sales.mjs; 12 months through October 2026, counted Nov 30, 2026);
loan limits from the Federal Housing Finance Agency's 2027 release and county list; the team record as Jason confirmed it.
Photos: the seller guide's cover is GoodLifeConstruction (Unsplash, also inside the pricing guide); the buyer guide's
cover is the downtown Minneapolis skyline photo Jason holds the rights to.
"""
from guides_content import a

GUIDES5 = [
    {
        'slug': 'selling-a-luxury-home',
        'photo_credit': 'Photos: GoodLifeConstruction (cover), Spacejoy and Quilia on Unsplash.',
        'title': 'Selling a Luxury Home in the Twin Cities',
        'sub': 'How to price, prepare and market a $1 million-plus home, and what it costs to sell one in Minnesota.',
        'eyebrow': 'Free guide for owners of $1M+ homes',
        'intro': [
            'A $1 million home sells differently. There are fewer true comparisons, fewer buyers at each price, and more '
            'riding on every decision: the price, the photos, who walks through and when. Huerkamp Home Group has sold '
            '40+ homes over $1 million since 2020; this guide is what we tell owners before they list.',
            f'For the latest numbers, see our {a("/luxury/market-report", "Twin Cities luxury market report")}. Questions? '
            f'Call or text us at (612) 502-7653, or {a("/luxury#valuation", "ask for a private valuation")}.',
        ],
        'parts': [
            ('Pricing a $1M+ home', [
                ('Price from $1M+ sales near you, not a citywide average',
                 '1,992 homes sold for $1 million or more in the Twin Cities area in the 12 months through October 2026, '
                 'at a median of $1,375,000 (NorthstarMLS, by our count). That is enough to price from, but only if you '
                 'use the sales that match your home: the same town or lake, a similar lot, size, age and finish.'),
                ('Know how deep your price range is',
                 'Most luxury sales are at the lower end: 1,160 of those 1,992 sales were between $1 million and $1.5 '
                 'million, and 392 were $2 million or more. The higher the price, the fewer buyers there are in any month, '
                 'so plan for a longer sale and price with that in mind.'),
                ('Time the market, if you can',
                 'In the 12 months through October 2026, June had the most $1M+ closings (269) and January the fewest (85). '
                 'A sale closes weeks after the offer, so homes closing in June usually went under contract in April or May.'),
                ('Treat online estimates as a starting point',
                 'Automated estimates work best on similar homes that sell often. A one-of-a-kind home, lakeshore or acreage '
                 'is where they miss the most. A pricing study from recent sales and current competition is more reliable.'),
                ('Consider a pre-listing inspection',
                 'An inspection before you list shows what a buyer\'s inspector will find, so you can fix it, price for it '
                 'or disclose it on your terms rather than in the middle of a negotiation.'),
            ]),
            ('Preparing the home', [
                ('Finish the small things',
                 'Buyers at this price expect a home that feels finished. Touch-up paint, working lights, a serviced '
                 'furnace and a clean, well-kept exterior cost little and protect the price.'),
                ('Stage for light and space',
                 'Clear surfaces, open window coverings and fewer, larger pieces of furniture help rooms read larger in '
                 'person and in photos. See our free staging guide for room-by-room ideas.'),
                ('Plan the photos, video and floor plan',
                 'Most buyers see your home online first. Schedule photos for good light, show the outdoor spaces and the '
                 'setting, and consider video and a floor plan so buyers understand the layout before they visit.'),
                ('Gather the paperwork buyers will ask for',
                 'Permits for past projects, warranties, utility costs, association documents, and for lake homes any dock, '
                 'lift or shoreline permits. Having them ready answers questions before they slow the sale.'),
                ('On the water? Know the shoreline rules',
                 'Docks, boat lifts and shoreline work on Minnesota lakes are governed by Minnesota DNR rules and local '
                 'shoreland ordinances. Buyers will ask what is allowed and what is permitted; check with the DNR and your '
                 'city or county if you are unsure.'),
            ]),
            ('Disclosures and inspections', [
                ('Disclose what you know',
                 'Minnesota law requires sellers to disclose material facts they know of that could significantly affect '
                 'the use or enjoyment of the home, along with wells, septic systems and radon. Being thorough protects you.'),
                ('Check for a time-of-sale inspection',
                 f'Some cities, including Minneapolis, Saint Paul and Bloomington, require an evaluation before a home is '
                 f'sold or listed. See {a("/selling-in-minnesota", "what is required to sell in each city")}.'),
            ]),
            ('Marketing and showings', [
                ('Show by appointment, to buyers who are ready',
                 'Ask for a pre-approval from a lender, or proof of funds for a cash purchase, before private showings. It '
                 'keeps your home\'s schedule for buyers who can actually buy it.'),
                ('Protect your privacy and your things',
                 'Put away valuables, documents and medications before showings and open houses, and avoid saying online '
                 'when the home is empty or you are away.'),
                ('Remember how buyers will pay',
                 'For 2027, the conforming loan limit in every Minnesota county is $855,400 (FHFA). Most buyers of a $1 '
                 f'million-plus home will need a jumbo loan or a large down payment; see our {a("/jumbo-loans-minnesota", "jumbo loan guide")}. '
                 'Lenders sometimes ask for a second appraisal on larger loans, so price where the sales support it.'),
            ]),
            ('The numbers', [
                ('Budget for Minnesota\'s deed tax',
                 'Sellers usually pay the state deed tax: 0.33% of the price, plus 0.01% in Hennepin and Ramsey counties. '
                 'On a $1,500,000 sale, that is $4,950, or $5,100 in Hennepin or Ramsey County.'),
                ('Plan for taxes on your gain',
                 'The IRS lets many owners exclude up to $250,000 of gain on a main home ($500,000 for married couples '
                 'filing jointly) if they owned and lived in it two of the last five years. Gains on long-held luxury homes '
                 'can be larger than that; talk to a tax professional before you list.'),
                ('Buying your next home too?',
                 f'Line up the sale and the purchase together. See {a("/downsizing/buy-before-you-sell", "buying before you sell: your options")}.'),
                ('Choose an agent with $1M+ experience',
                 'Ask how many $1 million-plus homes they have sold, how they would price yours, and exactly how they will '
                 'market it and handle showings. Huerkamp Home Group has sold 40+ homes over $1 million since 2020.'),
            ]),
        ],
        'figures': {
            7: ('sell-1.jpg', 'Fewer, larger pieces and open windows help rooms read larger in photos.'),
            8: ('stage-1.jpg', 'Plan the photos for good light, inside and out.'),
        },
        'close_h': 'Thinking about selling a $1M+ home?',
        'sources': [
            'Tips 1 to 3: NorthstarMLS sales of $1,000,000 or more in the Twin Cities area, November 2025 to October 2026, counted by Huerkamp Home Group (the luxury market report on huerkamphomes.com); homes whose sellers chose not to advertise are left out',
            'Tip 10: Minnesota Department of Natural Resources, docks, lifts and shoreland rules, dnr.state.mn.us',
            'Tip 11: Minnesota Statutes 513.52 to 513.60 (seller disclosure), 103I.235 (wells), 115.55 (septic systems), 144.496 (radon), revisor.mn.gov',
            'Tip 12: City of Minneapolis (Truth in Sale of Housing), City of Saint Paul (Truth-in-Sale of Housing) and City of Bloomington (Time-of-Sale program) official websites',
            'Tip 15: Federal Housing Finance Agency, "FHFA Announces Conforming Loan Limit for 2027" (November 24, 2026) and its 2027 county loan limit list, fhfa.gov',
            'Tip 16: Minnesota Statutes 287.21 (deed tax rate) and Minnesota Department of Revenue, "Deed Tax," revenue.state.mn.us',
            'Tip 17: Internal Revenue Service, Publication 523, "Selling Your Home," irs.gov',
        ],
    },
    {
        'slug': 'buying-a-luxury-home',
        'photo_credit': 'Photos: Huerkamp Home Group (cover); inside, Maksym Tymchyk and Christopher Jolly on Unsplash.',
        'title': 'Buying a $1M+ Home in the Twin Cities',
        'sub': 'Jumbo loans, lakefront and acreage, due diligence and closing costs, for buyers of luxury homes.',
        'eyebrow': 'Free guide for luxury home buyers',
        'intro': [
            'Buying at $1 million and up means bigger decisions and fewer homes to choose from at any moment. The '
            'financing is different, the inspections go further, and the best homes on a lake or a few acres can be '
            'gone quickly. This guide walks through it in the order you will need it.',
            f'See every {a("/luxury-homes-for-sale-mn", "$1M+ home for sale")} and our {a("/luxury", "luxury town guides")}. '
            'Questions? Call or text us at (612) 502-7653.',
        ],
        'parts': [
            ('Money first', [
                ('Get pre-approved by a lender who does jumbo loans',
                 'For 2027, the conforming loan limit in every Minnesota county is $855,400 for a one-unit home (FHFA). '
                 'A larger loan is a jumbo loan. On a $1,000,000 home, putting down less than $144,600 means a jumbo loan.'),
                ('Expect lenders to look harder',
                 'Jumbo lenders often ask for a larger down payment, typically have stricter credit standards, and many '
                 'want months of payments in reserve after closing. Every lender is different; ask before you shop.'),
                ('Paying cash? Have proof of funds ready',
                 'Sellers of $1 million-plus homes usually want a recent statement or letter showing the funds are '
                 'available before they accept an offer or allow private showings.'),
                ('Look at property taxes before you fall in love',
                 f'Taxes on similar homes can differ a lot from one city to the next. See {a("/property-taxes", "property taxes by county")}, '
                 f'and once you buy, {a("/property-taxes/minnesota-homestead", "apply for homestead")} by December 31 to lower next year\'s taxes.'),
                ('Get insurance quotes early',
                 'Larger, custom and lakefront homes can cost more to insure, and some need a policy built for higher '
                 'values. Get a quote during your inspection period, not the week of closing.'),
            ]),
            ('Finding the home', [
                ('Know where luxury homes sell',
                 'In the 12 months through October 2026, 1,992 Twin Cities homes sold for $1 million or more, at a median '
                 'of $1,375,000. Edina (237), Minneapolis (228) and Wayzata (95) had the most (NorthstarMLS, by our count, '
                 f'by mailing address). See the {a("/luxury/market-report", "luxury market report")}.'),
                ('Lakefront, lake access and lake view are different things',
                 'Lakefront means your lot meets the water. Lake access may mean a shared or association access; lake view '
                 'means you can see it. Prices differ a lot, so be sure which one a listing means.'),
                ('Check the lake itself',
                 'The Minnesota DNR\'s LakeFinder has depth maps, water clarity, fish surveys and public accesses. Ask about '
                 'aquatic invasive species, any lake association, and local rules for docks, wakes and boats.'),
                ('Acreage brings its own questions',
                 'On land, check the zoning, what can be built, any outbuilding and animal rules, and whether the home uses '
                 'a private well and septic system, which need their own inspections.'),
                ('Building or buying new?',
                 f'Builders\' contracts favor the builder. See our {a("/new-construction", "new construction pages")} and the '
                 'free new construction guide before you sign.'),
                ('Test the drive',
                 f'Drive to work at rush hour before you commit. See {a("/commute", "commute times by town")}.'),
            ]),
            ('Due diligence', [
                ('Inspect more than the house',
                 'Beyond a full home inspection, consider specialists for the roof, heating and cooling, a sewer scope, '
                 'and any pool, well, septic system, dock or retaining walls. A larger home has more systems to check.'),
                ('Test for radon',
                 'The Minnesota Department of Health recommends that all homes be tested for radon. A test during your '
                 'inspection period is inexpensive.'),
                ('Read the association and lake documents',
                 'Review any HOA or lake association documents, rules, budgets and special assessments before your '
                 'contingencies end.'),
                ('Plan for the appraisal',
                 'One-of-a-kind homes have fewer comparable sales, and some lenders ask for a second appraisal on larger '
                 'loans. Know what you would do if the appraisal comes in under the price.'),
                ('Get a survey for land and shoreline',
                 'On acreage or lakeshore, a boundary survey shows exactly what you are buying, including any '
                 'encroachments or easements.'),
            ]),
            ('Closing', [
                ('Budget for closing costs',
                 'Buyers in Minnesota pay the mortgage registry tax of 0.23% of the loan amount, plus lender, title and '
                 'recording fees. Your lender\'s Loan Estimate lists them all.'),
                ('Work with an agent who knows the $1M+ market',
                 'Huerkamp Home Group has sold 40+ homes over $1 million since 2020. Tell us what you are looking for and we '
                 'will watch for it, including homes as soon as they come up, and set up private showings on your schedule.'),
            ]),
        ],
        'figures': {
            8: ('lake-1.jpg', 'Walk the shoreline: on the water, the lot matters as much as the house.'),
            12: ('stage-2.jpg', 'Walk every room with your inspector: a larger home has more to check.'),
        },
        'close_h': 'Looking for a $1M+ home?',
        'sources': [
            'Tips 1 and 2: Federal Housing Finance Agency, "FHFA Announces Conforming Loan Limit for 2027" (November 24, 2026) and its 2027 county loan limit list, fhfa.gov',
            'Tip 4: Minnesota Department of Revenue, homestead classification, revenue.state.mn.us, and county assessors',
            'Tip 6: NorthstarMLS sales of $1,000,000 or more in the Twin Cities area, November 2025 to October 2026, counted by Huerkamp Home Group (the luxury market report on huerkamphomes.com)',
            'Tip 8: Minnesota Department of Natural Resources, LakeFinder, dnr.state.mn.us',
            'Tip 13: Minnesota Department of Health, "Radon in Homes," health.state.mn.us',
            'Tip 17: Minnesota Statutes 287.035 (mortgage registry tax) and Minnesota Department of Revenue, "Mortgage Registry Tax," revenue.state.mn.us',
            'Tip 17: Consumer Financial Protection Bureau, Loan Estimate explainer, consumerfinance.gov',
        ],
    },
]
