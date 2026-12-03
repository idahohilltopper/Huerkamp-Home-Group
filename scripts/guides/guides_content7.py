"""Batch 7 of the free guides (Dec 1, 2026; Jason: "what additional stuff can you build for the luxury side, including
more guides"). Same rules as guides_content.py. Lake facts: Minnesota DNR hydrography (src/data/lake-list.json);
lakefront sales: the site's lake sales snapshot (src/lib/lake-sales.mjs, NorthstarMLS, Nov 2025 to Oct 2026);
luxury figures: the luxury market report (src/lib/luxury-sales.mjs, same months), read from the live pages Dec 1, 2026.
Photos reuse the earlier guides' Unsplash photos (searches blocked Dec 1) and Jason's skyline photo.
"""
from guides_content import a

GUIDES7 = [
    {
        'slug': 'buying-on-lake-minnetonka',
        'photo_credit': 'Photos: Josh Hild (cover) and Maksym Tymchyk on Unsplash.',
        'title': 'Buying a Home on Lake Minnetonka',
        'sub': 'Prices, the towns around the lake, docks and lake rules, and what to check before you buy lakeshore.',
        'eyebrow': 'Free guide for Lake Minnetonka buyers',
        'intro': [
            'Lake Minnetonka is the Twin Cities\' best-known lake: 14,206 acres with 133 miles of shoreline (Minnesota DNR), '
            'wrapped by 14 towns, a short drive west of Minneapolis. Its bays, points and islands make every stretch of '
            'shore different, and so is every home on it.',
            f'See every home for sale on the lake on our {a("/lake-homes/lake-minnetonka", "Lake Minnetonka page")}. Questions? '
            'Call or text us at (612) 502-7653.',
        ],
        'parts': [
            ('What it costs', [
                ('Know the lakefront market',
                 'From November 2025 through October 2026, 147 lakefront homes sold on Lake Minnetonka at a median of '
                 '$1,850,000, against 164 at $1,697,500 in the 12 months before (NorthstarMLS, by our count, homes in the '
                 'lake\'s shoreline zone marked lakefront).'),
                ('Price follows the shore, not the house',
                 'Frontage, the bottom, water depth at the dock, the direction the shore faces, how protected the bay is and '
                 'the view all move the price. Two similar houses can sell far apart.'),
                ('Lakefront, lake access and lake view',
                 'Lakefront means the lot meets the water. Many homes near the lake have association access or a view '
                 'instead, at much lower prices. Be sure which one a listing means.'),
            ]),
            ('The towns around the lake', [
                ('Fourteen towns share the shoreline',
                 'Orono, Minnetrista, Shorewood, Mound, Deephaven, Wayzata, Tonka Bay, Minnetonka Beach, Greenwood, '
                 'Woodland, Spring Park, Minnetonka, Excelsior and Victoria all touch the lake. Each has its own property '
                 'tax rate, rules and character.'),
                ('Compare the drive and the downtowns',
                 f'Wayzata and Excelsior have walkable downtowns on the water; other stretches are quieter and more wooded. '
                 f'Check the drive to work at rush hour; see {a("/commute", "commute times by town")}.'),
                ('Compare property taxes',
                 f'Rates differ from town to town. Check the city\'s rate on our {a("/calculators/mortgage", "mortgage calculator")} '
                 'before you make an offer.'),
            ]),
            ('Docks and lake rules', [
                ('The lake has its own regulator',
                 'The Lake Minnetonka Conservation District sets rules for docks, boat storage and watercraft on the lake, on '
                 'top of city and DNR rules. Ask what dock and slip rights come with a home, and whether they are licensed.'),
                ('Shoreline work needs permits',
                 'Shoreland ordinances and Minnesota DNR rules govern building near the water, retaining walls and changes '
                 'to the shore. If you plan to expand or rebuild, check what the lot allows before you buy.'),
                ('Aquatic invasive species',
                 'Lake Minnetonka is on the Minnesota DNR\'s infested waters list. Moving a boat, dock or lift between lakes '
                 'follows the DNR\'s aquatic invasive species rules.'),
            ]),
            ('Before you buy', [
                ('Inspect the shore as well as the house',
                 'Add the dock, lift, retaining walls and shoreline to the inspection, along with the roof, systems, a sewer '
                 'scope and radon. A survey shows exactly what frontage you are buying.'),
                ('See it from the water',
                 'If you can, see the home from a boat: the view of the house, the neighbors, the wind and the wakes on that '
                 'stretch of shore tell you a lot.'),
                ('Plan for a jumbo loan',
                 f'For 2027, the conforming loan limit in Minnesota is $855,400 (FHFA). Most Lake Minnetonka lakefront '
                 f'purchases are jumbo loans; see our {a("/jumbo-loans-minnesota", "jumbo loan guide")}.'),
                ('Get insurance quotes early',
                 'Lakefront, larger and older homes can cost more to insure. Get a quote during your inspection period.'),
                ('Work with an agent who knows the lake',
                 f'Lake homes sell differently, and the best ones can go quickly. See our {a("/luxury", "luxury real estate")} pages, '
                 'and tell us what you want so we can watch for it.'),
            ]),
        ],
        'figures': {
            4: ('lake-1.jpg', 'Every stretch of shore is different: walk it before you buy.'),
        },
        'close_h': 'Looking on Lake Minnetonka?',
        'sources': [
            'Intro and tip 4: Minnesota Department of Natural Resources, hydrography (lake area, shoreline miles); communities touching the lake by city boundaries',
            'Tip 1: NorthstarMLS lakefront sales within Lake Minnetonka\'s shoreline zone, November 2024 to October 2026, counted by Huerkamp Home Group (the Lake Minnetonka page on huerkamphomes.com)',
            'Tip 7: Lake Minnetonka Conservation District, lmcd.org',
            'Tip 8: Minnesota Rules chapter 6120 (shoreland management); Minnesota Department of Natural Resources, dnr.state.mn.us',
            'Tip 9: Minnesota Department of Natural Resources, infested waters list and aquatic invasive species rules (Minnesota Statutes chapter 84D)',
            'Tip 12: Federal Housing Finance Agency, 2027 conforming loan limits (November 24, 2026), fhfa.gov',
        ],
    },
]
