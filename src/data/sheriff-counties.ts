// County-by-county sheriff's foreclosure sales (/foreclosure/sheriff-sales/<county>-county, Dec 2, 2026). Every fact is
// from the county sheriff's own website, read Dec 2, 2026 (Scott and Carver counties' sites turned away the check, so
// they're left out). Open SEO, Dec 2, 2026: "hennepin county foreclosure" 210 searches a month, "hennepin county
// foreclosure sales" 210, "hennepin county sheriff sale" 140, "anoka county foreclosures" 110, "anoka county sheriff
// sale" 90, "dakota county foreclosures" 90, "dakota county sheriff sale" 70, "ramsey county sheriff sale" 30; all KD 0-1.
export interface SheriffCounty {
  slug: string; name: string; fips: string; url: string; seat: string;
  when: string; pay: string; list: string; extra: string[]; phone?: string;
}

export const SHERIFF_COUNTIES: SheriffCounty[] = [
  {
    slug: 'hennepin', name: 'Hennepin', fips: '053', seat: 'Minneapolis', url: 'https://www.hennepinsheriff.org/services/foreclosure-sales',
    when: 'Weekdays at the time in the published notice, at the Sheriff’s Office Civil Unit, 350 South 5th Street, Room 190, Minneapolis (Minneapolis City Hall).',
    pay: 'The winning outside bidder pays with a cashier’s check payable to Hennepin County Sheriff, or cash, plus a $200 fee, then picks up the sheriff’s certificate of sale and files it with the county recorder.',
    list: 'The sheriff’s office says it does not have a list or calendar of scheduled sales; sales are announced in published notices of sale. The county keeps a database of sales from the last 12 months.',
    extra: [
      'Redemption periods are usually six months; others are five weeks, two months and 12 months.',
      'Redeeming through the sheriff costs a $250 fee, paid only by cashier’s check, cash or wire; a creditor redemption adds a $100 filing fee, and filing a postponement affidavit costs $50.',
    ],
  },
  {
    slug: 'ramsey', name: 'Ramsey', fips: '123', seat: 'Saint Paul', url: 'https://www.ramseycountymn.gov/your-government/leadership/sheriffs-office/sheriffs-office-divisions/court-security-services/mortgage-foreclosures',
    when: 'Usually weekdays at 10 a.m. and 11 a.m. at the Sheriff’s Civil Process Unit in Saint Paul.',
    pay: 'A successful bidder must have cash or certified funds payable to the Ramsey County Sheriff’s Office at the time of the sale, plus a separate third-party bidder fee from the sheriff’s fee schedule.',
    list: 'The sheriff’s office does not provide a list of upcoming sales. Information after a sale is at the Recorder’s Office (651-266-2050).',
    extra: [
      'The certificate of sale is prepared by the attorney representing the bank.',
      'To redeem through the sheriff, request it at least seven days before the redemption date; a non-refundable service fee applies.',
      'A postponement affidavit must be recorded and delivered at least 15 days before the original sale date, with the service fee.',
    ],
  },
  {
    slug: 'dakota', name: 'Dakota', fips: '037', seat: 'Hastings', url: 'https://dakotacountymn.gov/residents/home-property/foreclosed/sales',
    when: 'Tuesday, Wednesday and Thursday at 10 a.m. (except holidays) at the Dakota County Civil Unit, 1580 Highway 55, Hastings.',
    pay: 'The winning bidder must have cash or a certified check, due immediately after the sale, “No exceptions.” Each bid must be at least $1 over the previous bid.',
    list: 'The sheriff’s office does not have a list of pending or upcoming sales. The county has a foreclosure search and a map of completed sales.',
    extra: [
      'Most redemption periods are six months but can range from five weeks to one year.',
    ],
  },
  {
    slug: 'anoka', name: 'Anoka', fips: '003', seat: 'Anoka', url: 'https://www.anokacountymn.gov/593/Justice-ServicesCivil-Process',
    when: 'The county asks foreclosing law firms to schedule sales for 10 a.m. on Tuesdays or Thursdays only.',
    pay: 'Ask the sheriff’s Civil Process unit for payment rules and fees before the sale.',
    list: 'The county links a foreclosure sales list from its Civil Process page.',
    extra: [],
  },
  {
    slug: 'washington', name: 'Washington', fips: '163', seat: 'Stillwater', url: 'https://www.washingtoncountymn.gov/3203/Civil-Unit',
    when: 'Monday through Friday at 10 a.m. (except holidays) at the Law Enforcement Center, 15015 62nd Street North, Stillwater.',
    pay: 'A successful bidder must have cash or a cashier’s check for the full amount at the time of bidding, payable to the Washington County Sheriff’s Office (“We cannot wait for funds”), and outside bidders fill out an information sheet with a tax ID or Social Security number and an IRS Form W-9.',
    list: 'The Civil Unit page posts sheriff’s notices of sale as PDFs, though the county says it doesn’t track details about upcoming or pending sales.',
    extra: [
      'The county notes: “In many cases, the mortgagor(s) still have redemption rights in place for six months or more.” Redemption forms are posted on the same page.',
    ],
  },
  {
    slug: 'wright', name: 'Wright', fips: '171', seat: 'Buffalo', url: 'https://www.wrightcountymn.gov/601/Mortgage-Foreclosures',
    when: 'Weekdays at 10 a.m. at the Wright County Law Enforcement Center, 3800 Braddock Ave. NE, Buffalo.',
    pay: 'A successful bidder must have cash or certified funds payable to the Wright County Sheriff at the time of the sale.',
    list: 'The sheriff’s office does not provide a list of sales; sales are advertised in legal newspapers. Completed sales are listed on the county’s website.',
    extra: [
      'Redemption is usually six or 12 months; the length is in the sale notice. The winning bidder receives a sheriff’s certificate of sale prepared by the foreclosing attorney.',
    ],
  },
  {
    slug: 'sherburne', name: 'Sherburne', fips: '141', seat: 'Elk River', url: 'https://www.co.sherburne.mn.us/605/Mortgage-Foreclosure-Sales',
    when: 'At the date, time and place in the published notice of sale.',
    pay: 'Ask the sheriff’s Civil Division (763-765-3571) for payment rules and fees before the sale.',
    list: 'The sheriff’s office does not provide a list of upcoming sales. Notices are published by the foreclosing attorney in local legal newspapers; completed sales are listed on the county’s website.',
    extra: [],
  },
];

export const sheriffHref = (c: SheriffCounty) => `/foreclosure/sheriff-sales/${c.slug}-county`;
