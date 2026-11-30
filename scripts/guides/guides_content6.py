"""Batch 6 of the free guides (Nov 30, 2026; Jason: "Let's make more guides"). Same rules as guides_content.py.
Figures come from pages on the site that name their sources: the lake sales snapshot (src/lib/lake-sales.mjs,
NorthstarMLS), "Sell now or wait for spring?" (Minneapolis Area REALTORS® monthly reports), and the property tax and
homestead pages (Minnesota Department of Revenue, county assessors, Census ACS). Photos are reused from the earlier
guides (Unsplash, credited in each guide), because Unsplash and Openverse searches were blocked on Nov 30.
"""
from guides_content import a

GUIDES6 = [
    {
        'slug': 'selling-a-lake-home',
        'photo_credit': 'Photos: Maksym Tymchyk (cover) and Prydumano Design on Unsplash.',
        'title': 'Selling a Lake Home in Minnesota',
        'sub': 'Pricing lakeshore, showing the water at its best, and the shoreline, septic and dock questions buyers will ask.',
        'eyebrow': 'Free guide for lake home owners',
        'intro': [
            'Lakeshore is priced and sold differently from any other home. Buyers pay for the water as much as the house: '
            'the frontage, the bottom, the view and the sunset side of the lake. And they arrive with questions no city '
            'buyer asks, about docks, septic systems, wells and what they could build.',
            f'Every Twin Cities lake of 10 acres or more has its own page on our site with lakefront homes for sale and '
            f'recent lakefront sales: see {a("/lake-homes", "Minnesota lake homes")}. Questions? Call or text us at (612) 502-7653.',
        ],
        'parts': [
            ('Pricing lakeshore', [
                ('Price from lakefront sales on your lake',
                 'Lake to lake, prices differ a lot. On Lake Minnetonka, for example, 147 lakefront homes sold from November '
                 '2025 through October 2026 at a median of $1,850,000, against 164 at $1,697,500 the year before '
                 '(NorthstarMLS, by our count). Start from your own lake\'s sales, not the town\'s.'),
                ('Know what buyers pay extra for',
                 'Frontage, a sandy or firm bottom, water depth at the dock, a level walk to the water, the direction the '
                 'shore faces and the view all move the price. Two homes the same size on the same lake can sell far apart.'),
                ('Lakefront, lake access or lake view: say which',
                 'Lakefront means the lot meets the water. Be exact in the listing about frontage and what comes with the '
                 'home, so the right buyers come and the wrong ones don\'t.'),
                ('Time it for the water',
                 'Buyers want to see the lake open and the shoreline green. If you can, list in spring so the home is on '
                 'the market for summer. If you sell in winter, have good summer photos of the shore and the view ready.'),
            ]),
            ('Showing the water', [
                ('Photograph the lake side first',
                 'Show the view from the main rooms, the shoreline, the dock and the home seen from the water. A drone '
                 'photo can show the frontage and the lot lines better than any description.'),
                ('Make the walk to the water easy',
                 'Clear the path, trim what blocks the view, put the dock and lift in if the season allows, and stage the '
                 'patio or deck that faces the lake.'),
            ]),
            ('The questions lake buyers ask', [
                ('Septic and well',
                 'Many lake homes have a private septic system and well. Minnesota law requires sellers to disclose them, '
                 'and some counties require a septic compliance inspection when a property sells. Check with your county '
                 'early, because a failing system can take time to replace.'),
                ('What can be built or changed',
                 'Shoreland ordinances set how close to the water you can build, how much of the lot can be covered and '
                 'what shoreline work needs a permit. Buyers planning to expand will ask; know your city or county\'s rules.'),
                ('Docks, lifts and permits',
                 'Have the paperwork for any dock, boat lift or shoreline permits. Minnesota DNR rules cover docks and '
                 'shoreline work, and anyone hired to install or remove docks and lifts must be a DNR-permitted lake '
                 'service provider.'),
                ('Moving equipment between lakes',
                 'If the dock, lift or boat goes with the sale and will move to another lake, Minnesota\'s aquatic invasive '
                 'species rules apply. Point buyers to the DNR\'s rules.'),
                ('The lake itself',
                 'Buyers will look up your lake on the DNR\'s LakeFinder: depth, water clarity, fish surveys and invasive '
                 'species notes. Know what it says, and share lake association information if there is one.'),
            ]),
            ('Selling well', [
                ('Disclose everything you know',
                 'Minnesota\'s seller disclosure law covers material facts you know of, along with wells, septic systems '
                 'and radon. On a lake home that includes high-water history, shoreline erosion and any flooding.'),
                ('Gather the costs of owning',
                 'Lake association dues, dock service, septic pumping and utility costs help buyers plan. Have a year of '
                 'bills ready.'),
                ('Work with an agent who sells lakeshore',
                 'Ask how they would price your frontage, who the likely buyers are and how they will market the water. '
                 f'See our {a("/lake-homes", "lake home pages")} and the {a("/luxury/market-report", "luxury market report")}.'),
            ]),
        ],
        'figures': {
            5: ('move-1.jpg', 'Lead with the view: the rooms that look at the water sell the home.'),
        },
        'close_h': 'Thinking about selling a lake home?',
        'sources': [
            'Tip 1: NorthstarMLS lakefront sales on Lake Minnetonka within the lake\'s shoreline zone, November 2024 to October 2026, counted by Huerkamp Home Group (the lake page on huerkamphomes.com)',
            'Tips 7 and 12: Minnesota Statutes 513.52 to 513.60 (seller disclosure), 103I.235 (wells), 115.55 (septic systems), 144.496 (radon), revisor.mn.gov; Minnesota Pollution Control Agency, subsurface sewage treatment systems, pca.state.mn.us',
            'Tip 8: Minnesota Rules chapter 6120 (shoreland management) and local shoreland ordinances',
            'Tips 9 and 10: Minnesota Department of Natural Resources, docks and lifts, lake service provider permits and aquatic invasive species rules (Minnesota Statutes chapter 84D), dnr.state.mn.us',
            'Tip 11: Minnesota Department of Natural Resources, LakeFinder, dnr.state.mn.us',
        ],
    },
    {
        'slug': 'selling-your-home-in-winter',
        'photo_credit': 'Photos: Jessica Anderson (cover), Erik Mclean and Aleksi Partanen on Unsplash.',
        'title': 'Selling Your Home in a Minnesota Winter',
        'sub': 'What the numbers say about winter sales, and how to show, price and inspect a home in the cold.',
        'eyebrow': 'Free guide for winter sellers',
        'intro': [
            'Homes sell all winter in the Twin Cities. Fewer homes compete for buyers, and the buyers who are out in '
            'January usually need to move. It takes a little more planning: light, warmth, clear walks and a price that '
            'fits the season.',
            f'See the month-by-month numbers on {a("/when-to-sell", "Sell now or wait for spring?")}. Questions? Call or '
            'text us at (612) 502-7653.',
        ],
        'parts': [
            ('What the numbers say', [
                ('Winter has less competition',
                 'Over the 24 months through October 2026, about 3,775 new listings a month came on in December through '
                 'February in the Twin Cities region, against 7,129 in April through June (Minneapolis Area REALTORS®). '
                 'Fewer homes for buyers to choose from can work in your favor.'),
                ('Expect a slower sale and plan the price',
                 'Homes that closed in winter took about 64 days on market and got 97.1% of the list price, against 46 days '
                 'and 99.7% in spring. Winter closings had a median of about $376,000, against about $400,000 in spring. '
                 'Price for the season you are selling in.'),
                ('Remember your next home costs less in winter too',
                 'If you are buying as well, the same seasonal pattern applies to the home you buy, so waiting for spring '
                 'can raise both prices.'),
            ]),
            ('Showing a home in the cold', [
                ('Keep every walk, step and driveway clear',
                 'Shovel and salt before every showing, including the path to the door buyers will use. A safe, clear '
                 'entry is the first impression.'),
                ('Make it warm and bright',
                 'Keep the heat comfortable, turn on every light, open window coverings for the short daylight and replace '
                 'dim bulbs. Showings after dark are common in winter.'),
                ('Give buyers a place for wet boots',
                 'A mat, a bench and a spot for boots at the entry keep floors clean and tell buyers to take their time.'),
                ('Show off what works in winter',
                 'A fireplace, a heated garage, a newer furnace, good windows and insulation matter more to buyers in '
                 'January. Have the furnace serviced and leave the service record out.'),
                ('Use summer photos of the yard',
                 'If you have good photos of the yard, garden or lake from summer, add them to the listing so buyers see '
                 'the whole year.'),
            ]),
            ('Winter inspections', [
                ('Watch for ice dams and attic frost',
                 'Ice dams on the roof edge, icicles and frost in the attic are signs of heat loss that buyers and '
                 'inspectors look for. Deal with them before you list.'),
                ('Expect a few limits on the inspection',
                 'Snow can cover the roof and the ground, and inspectors may not be able to test central air in cold '
                 'weather. Buyers may ask for a holdback or a later check; keep records of recent roof and AC work.'),
                ('Check the safety basics',
                 'Minnesota law requires carbon monoxide alarms within 10 feet of each room used for sleeping. Test smoke '
                 'and CO alarms before you list.'),
                ('Time-of-sale inspections still apply',
                 f'Cities like Minneapolis, Saint Paul and Bloomington require an evaluation before you sell, winter or not. '
                 f'See {a("/selling-in-minnesota", "what is required to sell in each city")}.'),
            ]),
            ('Closing in winter', [
                ('Plan the move around the weather',
                 'Book movers early, keep a backup day, and protect floors on moving day. Leave the heat on and the home '
                 'winterized if it will sit empty before closing.'),
                ('Know your property tax timing',
                 'Minnesota property taxes are due May 15 and October 15, and they are split by date at closing, so a winter '
                 f'sale usually means a small credit or charge either way. See {a("/property-taxes", "property taxes by county")}.'),
            ]),
        ],
        'figures': {
            4: ('first-year-homeowner-checklist.jpg', 'Clear, salted walks before every showing.'),
            9: ('fy-2.jpg', 'Gutters and the roof edge are where ice dams start.'),
        },
        'close_h': 'Thinking about selling this winter?',
        'sources': [
            'Tips 1 to 3: Minneapolis Area REALTORS® Local Market Update, 16-County Twin Cities Region, November 2024 to October 2026 (averages of monthly figures; data from NorthstarMLS), as shown on huerkamphomes.com/when-to-sell',
            'Tip 11: Minnesota Statutes 299F.51 (carbon monoxide alarms), revisor.mn.gov',
            'Tip 12: City of Minneapolis (Truth in Sale of Housing), City of Saint Paul (Truth-in-Sale of Housing) and City of Bloomington (Time-of-Sale program) official websites',
            'Tip 14: Minnesota Department of Revenue, property tax due dates, revenue.state.mn.us',
        ],
    },
    {
        'slug': 'minnesota-property-taxes-and-homestead',
        'photo_credit': 'Photos: Kelly Sikkema (cover) and Masjid MABA on Unsplash.',
        'title': 'Minnesota Property Taxes and Homestead, Explained',
        'sub': 'How your tax is set, when it is due, how homestead lowers it, and the refunds most homeowners miss.',
        'eyebrow': 'Free guide for Minnesota homeowners',
        'intro': [
            'Property tax is often the second-biggest cost of owning a Minnesota home, and it differs a lot from city to '
            'city. A few dates and one form, the homestead application, make a real difference.',
            f'See {a("/property-taxes", "property taxes by county")} and {a("/property-taxes/minnesota-homestead", "how to homestead")}. '
            'Questions? Call or text us at (612) 502-7653.',
        ],
        'parts': [
            ('How the tax is set', [
                ('It starts with your assessed value',
                 'The county assessor sets each home\'s estimated market value as of January 2. State class rates turn that '
                 'value into tax capacity, and the county, city, school district and other local districts each apply their '
                 'own rate.'),
                ('Know the typical bill',
                 'Minnesota homeowners pay a median of $3,357 a year, about 1.02% of the median home value; in the Twin '
                 'Cities counties it runs from 0.94% (Anoka) to 1.21% (Ramsey) of value (U.S. Census Bureau, American '
                 'Community Survey 2020 to 2024).'),
                ('Compare cities before you buy',
                 'Two similar homes a few miles apart can have very different bills because local rates differ. Check the '
                 f'city\'s rate on our {a("/calculators/mortgage", "mortgage calculator")} before you make an offer.'),
                ('Read your valuation notice',
                 'Each spring the county mails a valuation notice. If the value looks wrong, the notice explains how to ask '
                 'the assessor to review it and the deadlines to appeal.'),
            ]),
            ('Homestead', [
                ('Apply by December 31',
                 'To homestead, you must own the home, live in it as your main home and be a Minnesota resident, then apply '
                 'to your county assessor by December 31. That gets the homestead rate on the next year\'s taxes.'),
                ('Have the numbers ready',
                 'You will need the Social Security or ITIN number of every owner who lives in the home and each owner\'s '
                 'spouse. You apply once; it carries over until you move or sell. Tell the assessor within 30 days if you do.'),
                ('What it saves',
                 'Homestead brings the Homestead Market Value Exclusion: part of the value isn\'t taxed. It is 40% of the '
                 'value for a home worth $95,000 or less, shrinks by 9% of the value over $95,000, and ends at $517,200. '
                 'On a $395,000 home, $11,000 of value isn\'t taxed.'),
                ('Relatives can qualify',
                 'A home lived in by a qualifying relative of the owner, such as a parent, child or sibling, may qualify for '
                 'relative homestead. It does not qualify for the property tax refund.'),
            ]),
            ('Paying and getting money back', [
                ('Know the due dates',
                 'Property taxes are due in two halves, May 15 and October 15. Many homeowners pay through their mortgage '
                 'escrow; check your statement either way.'),
                ('Claim the Homestead Credit Refund',
                 'The regular refund (Form M1PR) depends on household income and property tax; for the 2025 refund, '
                 'household income had to be under $142,490. It is due in mid-August.'),
                ('Check the special refund',
                 'If your home\'s property tax rose more than 12% and at least $100 in a year, you may get a special refund '
                 'of up to $1,000 with no income limit.'),
                ('Ask about other programs',
                 'Homestead also opens the door to programs for veterans with a disability, owners who are blind or have a '
                 'disability, and seniors who want to defer taxes. Ask your county.'),
            ]),
            ('Buying and selling', [
                ('Taxes are split at closing',
                 'At closing, the year\'s taxes are usually divided by date: the seller pays up to closing and the buyer '
                 'after. Your closing statement shows the credit or charge.'),
                ('Expect a change after you buy',
                 'Your tax can change once the home is reassessed or homesteaded in your name. Budget from the city\'s rate, '
                 'not only the seller\'s last bill.'),
            ]),
        ],
        'figures': {
            5: ('real-estate-terms-explained.jpg', 'One application by December 31 lowers next year\'s tax.'),
        },
        'close_h': 'Questions about taxes on a home?',
        'sources': [
            'Tips 1 and 4: Minnesota Department of Revenue, property tax system and assessment, revenue.state.mn.us; county assessors',
            'Tip 2: U.S. Census Bureau, American Community Survey 2020 to 2024 (5-year), owner-occupied homes, as shown on huerkamphomes.com/property-taxes',
            'Tips 5 to 8: Minnesota Department of Revenue, Homestead Classification and Homestead Market Value Exclusion (updated November 24, 2025); county homestead pages (Hennepin, Ramsey, Washington, Dakota, Anoka, Scott, Carver, Wright), checked November 10, 2026',
            'Tip 9: Minnesota Department of Revenue, property tax due dates, revenue.state.mn.us',
            'Tips 10 to 12: Minnesota Department of Revenue, 2025 Form M1PR instructions and Homeowner\'s Homestead Credit Refund (updated June 23, 2026)',
        ],
    },
    {
        'slug': 'building-a-custom-home',
        'photo_credit': 'Photos: Josh Olalde (cover), GN Group and Ernie Journeys on Unsplash.',
        'title': 'Building a Custom Home in the Twin Cities',
        'sub': 'Finding the lot, choosing the builder, the contract, the money and the warranty, in the order you will need them.',
        'eyebrow': 'Free guide for custom home builders',
        'intro': [
            'A custom home lets you choose the land, the plan and every finish. It also asks more of you: a lot that can '
            'take the home you want, a builder you trust for a year or more, and a budget that holds when the choices add up.',
            f'Buying a builder\'s spec or model home instead? See our free new construction guide and {a("/new-construction", "new construction by development")}. '
            'Questions? Call or text us at (612) 502-7653.',
        ],
        'parts': [
            ('The lot', [
                ('Check what you can build before you buy the land',
                 'Zoning, setbacks, height limits and any association or architectural rules decide the size and style of '
                 'home a lot can take. Get them in writing from the city or county and the association first.'),
                ('Test the ground',
                 'Soil tests show whether the ground can carry the house and what the foundation will cost. On a lot without '
                 'city sewer and water, a septic site evaluation and a well are part of the price.'),
                ('Get a survey',
                 'A boundary survey shows the lot lines, easements and any encroachments, and it is the base for your site plan.'),
                ('Count the hookup and permit fees',
                 'Utility connections, city permit fees and, in the metro, the Metropolitan Council\'s sewer availability '
                 'charge can add up. Ask the city for a list before you set the budget.'),
                ('On the water? Read the shoreland rules',
                 'Shoreland ordinances limit how close to the water you can build and how much of the lot you can cover. '
                 'Check them before you fall for a lakeside lot.'),
            ]),
            ('The builder', [
                ('Check the license',
                 'Residential builders in Minnesota must be licensed by the Department of Labor and Industry. Look up the '
                 'license and any complaints before you sign.'),
                ('Visit homes they built years ago',
                 'Ask for addresses of homes finished three to five years ago and talk to the owners. How a home holds up, '
                 'and how the builder handled problems, tells you more than a model.'),
                ('Compare bids line by line',
                 'Make sure each bid covers the same plan, finishes and site work. A low bid with small allowances can cost '
                 'more in the end.'),
            ]),
            ('The contract and the money', [
                ('Read the allowances',
                 'Allowances for cabinets, flooring, lighting and other finishes are budgets, not prices. Choosing above them '
                 'adds cost. Ask how realistic each allowance is.'),
                ('Put every change in writing',
                 'Change orders should list the price and any added time before the work is done.'),
                ('Plan the financing',
                 'Custom builds are often paid with a construction loan that pays the builder in stages and later becomes a '
                 'mortgage. Talk to a lender early about how draws, inspections and rate locks work.'),
                ('Protect yourself from liens',
                 'Under Minnesota law, unpaid subcontractors and suppliers can file a mechanic\'s lien on your home. Ask for '
                 'lien waivers with each payment.'),
            ]),
            ('Building and after', [
                ('Get your own inspections',
                 'City inspections check the code, not quality. Hire your own inspector before drywall and before closing.'),
                ('Walk through with a punch list',
                 'Before closing, walk the home with the builder and list everything to finish or fix, with dates.'),
                ('Know your warranty',
                 'Minnesota law gives new homes a warranty: one year for faulty workmanship and materials, two years for '
                 'plumbing, electrical, heating and cooling, and ten years for major construction defects. Report problems '
                 'in writing, as the law requires.'),
                ('Apply for homestead',
                 f'Once you live in the home, apply to your county by December 31. See {a("/property-taxes/minnesota-homestead", "how to homestead")}.'),
            ]),
        ],
        'figures': {
            1: ('insp-1.jpg', 'Know what the lot allows before you buy it.'),
            13: ('buying-new-construction.jpg', 'Have your own inspector look before the walls close.'),
        },
        'close_h': 'Thinking about building?',
        'sources': [
            'Tips 1 and 5: city and county zoning and shoreland ordinances; Minnesota Rules chapter 6120 (shoreland management)',
            'Tip 2: Minnesota Pollution Control Agency, subsurface sewage treatment systems, pca.state.mn.us; Minnesota Department of Health, wells, health.state.mn.us',
            'Tip 4: Metropolitan Council, Sewer Availability Charge (SAC), metrocouncil.org',
            'Tip 6: Minnesota Department of Labor and Industry, residential building contractor license lookup, dli.mn.gov',
            'Tip 12: Minnesota Statutes chapter 514 (mechanic\'s liens), revisor.mn.gov',
            'Tip 15: Minnesota Statutes 327A.01 to 327A.08 (statutory new home warranties), revisor.mn.gov',
            'Tip 16: Minnesota Department of Revenue, Homestead Classification, revenue.state.mn.us',
        ],
    },
]
