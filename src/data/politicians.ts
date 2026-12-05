import { Politician, PoliticianBase } from '../types/politics';
import { POLITICIAN_FACTIONS } from './factions';
import { KAMALA_HARRIS, MORE_POLITICIANS } from './morePoliticians';

const CORE_POLITICIANS: PoliticianBase[] = [
  {
    id: 'donald-trump',
    name: 'Donald J. Trump',
    initials: 'DT',
    portraitUrl: '/src/assets/images/portrait_donald_trump_1796480858040.jpg',
    currentRole: '47th President of the United States',
    chamber: 'Executive',
    stateOrJurisdiction: 'United States',
    stateCode: 'US',
    party: 'Republican',
    servingSince: '2025 (also served 2017–2021)',
    priorPublicOffice: '45th President of the United States',
    oneLineFocus: 'Lower corporate and individual taxes, broad import tariffs, deregulation, and strict border enforcement.',
    primaryTopics: ['Economy & Taxes', 'Foreign Policy & Trade', 'Civil Rights & Judiciary'],
    officialBioSource: 'WhiteHouse.gov / National Archives Presidential Library',
    officialBioUrl: 'https://www.whitehouse.gov/',
    voterMeaning: {
      governingPhilosophy:
        'Emphasizes an "America First" platform built around broad tariff protection for domestic manufacturing, extending the 2017 tax cuts, expanding domestic fossil-fuel production, and tightening immigration enforcement.',
      philosophySource: 'Official 2024 Republican Platform & White House Executive Actions',
      householdImplications: [
        {
          area: 'Taxes & Paychecks',
          summary:
            'Supports extending expiring 2017 individual income tax cuts and reducing corporate rates further, paired with broad tariffs on foreign imports.',
          sourceNote: 'Tax Cuts and Jobs Act record & Tax Foundation / CBO tariff projections',
        },
        {
          area: 'Healthcare & Prescriptions',
          summary:
            'Favors market-based health plan alternatives and price transparency rules over expanding ACA subsidies or federal drug price negotiations.',
          sourceNote: 'First-term HHS executive orders & GOP platform statements',
        },
        {
          area: 'Housing & Cost of Living',
          summary:
            'Proposes lowering consumer energy costs by lifting oil and gas leasing limits and reducing federal regulations on homebuilders.',
          sourceNote: 'White House Energy & Regulatory Policy Statements',
        },
        {
          area: 'Energy, Tech & Rights',
          summary:
            'Withdrew from the Paris Climate Agreement, appointed conservative federal judges (including three Supreme Court justices), and expanded executive border controls.',
          sourceNote: 'Federal Register Executive Orders & Supreme Court confirmation records',
        },
      ],
      supporterArguments: [
        {
          point: 'Supporters point to the 2017 tax overhaul, pre-pandemic wage growth, and judicial appointments as delivering business investment and conservative legal priorities.',
          attribution: 'Republican National Committee & conservative economic groups',
        },
        {
          point: 'Backers argue tariffs and deregulation protect U.S. manufacturing jobs and reduce energy compliance costs.',
          attribution: 'America First Policy Institute & campaign economic briefings',
        },
      ],
      criticArguments: [
        {
          point: 'Economists and non-partisan budget analysts warn that broad tariffs raise consumer prices for households while tax cut extensions substantially add to the national debt.',
          attribution: 'Congressional Budget Office (CBO) & Peterson Institute analyses',
        },
        {
          point: 'Critics contend that aggressive executive actions, tariff powers, and judicial shifts weaken regulatory safeguards and reproductive rights.',
          attribution: 'Congressional Democratic leadership & civil liberties organizations',
        },
      ],
    },
    decisions: [
      {
        decisionId: 'cares-2020',
        action: 'Signed into Law',
        contextNote: 'Signed the $2.2T bipartisan pandemic relief package establishing stimulus checks and PPP small-business loans.',
        sourceCitation: 'Public Law 116-136 (March 27, 2020)',
      },
      {
        decisionId: 'first-step-2018',
        action: 'Signed into Law',
        contextNote: 'Signed bipartisan federal sentencing and prison rehabilitation reform into law.',
        sourceCitation: 'Public Law 115-391 (Dec 21, 2018)',
      },
      {
        decisionId: 'tcja-2017',
        action: 'Signed into Law',
        contextNote: 'Signed his signature first-term tax package lowering corporate rates to 21% and doubling the standard deduction.',
        sourceCitation: 'Public Law 115-97 (Dec 22, 2017)',
      },
    ],
  },
  {
    id: 'jd-vance',
    name: 'JD Vance',
    initials: 'JV',
    currentRole: 'Vice President of the United States',
    chamber: 'Executive',
    stateOrJurisdiction: 'United States (formerly Ohio)',
    stateCode: 'OH',
    party: 'Republican',
    servingSince: '2025',
    priorPublicOffice: 'U.S. Senator from Ohio (2023–2025)',
    oneLineFocus: 'Economic populism, protective trade tariffs, industrial reshoring, and reduced U.S. foreign military aid.',
    primaryTopics: ['Economy & Taxes', 'Foreign Policy & Trade', 'Cost of Living & Housing'],
    officialBioSource: 'Biographical Directory of the U.S. Congress',
    officialBioUrl: 'https://bioguide.congress.gov/',
    voterMeaning: {
      governingPhilosophy:
        'Blends socially conservative cultural positions with economic nationalism, favoring tariffs to protect Midwest manufacturing, higher scrutiny of large corporations, and restraint on overseas military funding.',
      philosophySource: '118th Congress Senate Floor Record & Official Vice Presidential Statements',
      householdImplications: [
        {
          area: 'Taxes & Paychecks',
          summary:
            'Backs keeping lower individual tax brackets, expanding support for working families, and using import tariffs to incentivize U.S. factory wages.',
          sourceNote: 'Senate floor speeches & campaign policy interviews',
        },
        {
          area: 'Healthcare & Prescriptions',
          summary:
            'Supports shifting federal healthcare toward state flexibility and price transparency while opposing federal abortion protections.',
          sourceNote: 'Senate voting record & legislative co-sponsorships',
        },
        {
          area: 'Housing & Cost of Living',
          summary:
            'Links housing affordability to lower immigration levels, expanded domestic energy supply, and reduced federal deficit spending.',
          sourceNote: 'Senate Banking Committee remarks & 2024 platform speeches',
        },
        {
          area: 'Energy, Tech & Rights',
          summary:
            'Co-sponsored rail safety regulation after the East Palestine derailment and urged stricter antitrust scrutiny of major tech platforms.',
          sourceNote: 'Congress.gov Railway Safety Act co-sponsorship & FTC remarks',
        },
      ],
      supporterArguments: [
        {
          point: 'Supporters praise his willingness to break with corporate orthodoxy on rail safety and trade to defend Rust Belt manufacturing workers.',
          attribution: 'Populist conservative commentators & Ohio industrial advocates',
        },
        {
          point: 'Backers highlight his consistent opposition to open-ended foreign aid packages in favor of domestic border and infrastructure priorities.',
          attribution: 'Senate conservative allies & America First policy groups',
        },
      ],
      criticArguments: [
        {
          point: 'Critics note he voted against the bipartisan Fiscal Responsibility Act and opposed Ukraine aid, arguing his foreign policy stance weakens U.S. alliances.',
          attribution: 'Bipartisan national security analysts & Democratic senators',
        },
        {
          point: 'Opponents argue his support for sweeping tariffs and strict federal spending cuts would raise household goods prices.',
          attribution: 'Mainstream trade economists & Democratic policy committees',
        },
      ],
    },
    decisions: [
      {
        decisionId: 'fra-2023',
        action: 'Nay',
        contextNote: 'Voted against the debt-limit compromise, arguing spending caps did not go far enough.',
        sourceCitation: 'U.S. Senate Roll Call Vote 146, 118th Congress',
      },
      {
        decisionId: 'rma-2022',
        action: 'Opposed',
        contextNote: 'Took office in Jan 2023 after the vote, but publicly opposed the bill during his 2022 campaign over religious-exemption concerns.',
        sourceCitation: '2022 Ohio Senate Campaign Statements',
      },
      {
        decisionId: 'chips-2022',
        action: 'Not in Office',
        contextNote: 'Took Senate office in Jan 2023 after passage; critiqued large corporate subsidy designs while backing domestic chip security.',
        sourceCitation: 'U.S. Senate Biographical Directory / 2022 Campaign Record',
      },
    ],
  },
  {
    id: 'joe-biden',
    name: 'Joe Biden',
    initials: 'JB',
    portraitUrl: '/src/assets/images/portrait_joe_biden_1796480860241.jpg',
    currentRole: '46th President of the United States (2021–2025)',
    chamber: 'Executive',
    stateOrJurisdiction: 'United States (formerly Delaware)',
    stateCode: 'DE',
    party: 'Democratic',
    servingSince: 'Served 2021–2025',
    priorPublicOffice: 'Vice President (2009–2017); U.S. Senator (1973–2009)',
    oneLineFocus: 'Large-scale infrastructure and clean-energy investments, Medicare drug negotiation, and alliance-based diplomacy.',
    primaryTopics: ['Climate & Energy', 'Cost of Living & Housing', 'Healthcare'],
    officialBioSource: 'White House Archives / Biographical Directory of the U.S. Congress',
    officialBioUrl: 'https://www.congress.gov/',
    voterMeaning: {
      governingPhilosophy:
        'Pursued "bottom-up, middle-out" federal investment combining bipartisan physical infrastructure bills with partisan climate, healthcare, and industrial-policy legislation.',
      philosophySource: 'Biden-Harris Administration Legislative Record (2021–2025)',
      householdImplications: [
        {
          area: 'Taxes & Paychecks',
          summary:
            'Proposed raising taxes on corporations and households earning over $400,000 while supporting union labor standards and student loan debt relief.',
          sourceNote: 'FY2024–2025 White House Budget Proposals & Public Law 117-169',
        },
        {
          area: 'Healthcare & Prescriptions',
          summary:
            'Signed Medicare prescription drug price negotiation and the $35/month insulin cap for Medicare enrollees into federal law.',
          sourceNote: 'Inflation Reduction Act (Public Law 117-169)',
        },
        {
          area: 'Housing & Cost of Living',
          summary:
            'Signed $1.2T for roads, bridges, lead pipes, and rural broadband, while critics linked early pandemic stimulus to heightened inflation.',
          sourceNote: 'Infrastructure Act (Public Law 117-58) & Federal Reserve / CBO commentary',
        },
        {
          area: 'Energy, Tech & Rights',
          summary:
            'Enacted the largest U.S. clean-energy tax credit package, domestic chip manufacturing subsidies, and federal marriage-equality protections.',
          sourceNote: 'Public Laws 117-167, 117-169, and 117-228',
        },
      ],
      supporterArguments: [
        {
          point: 'Supporters highlight rare bipartisan legislative achievements—including the Infrastructure Act, CHIPS Act, and PACT Act for veterans—alongside low unemployment.',
          attribution: 'Democratic congressional leadership & AFL-CIO policy statements',
        },
        {
          point: 'Clean-energy and healthcare advocates credit his administration with cutting Medicare drug costs and accelerating U.S. manufacturing.',
          attribution: 'AARP & League of Conservation Voters',
        },
      ],
      criticArguments: [
        {
          point: 'Fiscal conservatives argue large federal spending packages fueled 2021–2022 inflation and increased long-term national debt.',
          attribution: 'House Republican Budget Committee & conservative economists',
        },
        {
          point: 'Critics on both the right and left faulted his border-management timeline and foreign-policy decisions in Afghanistan and the Middle East.',
          attribution: 'Congressional oversight committees & independent policy watchdogs',
        },
      ],
    },
    decisions: [
      {
        decisionId: 'fra-2023',
        action: 'Signed into Law',
        contextNote: 'Negotiated and signed the bipartisan debt-ceiling suspension and spending cap agreement.',
        sourceCitation: 'Public Law 118-5 (June 3, 2023)',
      },
      {
        decisionId: 'rma-2022',
        action: 'Signed into Law',
        contextNote: 'Signed federal statutory protections for same-sex and interracial marriages.',
        sourceCitation: 'Public Law 117-228 (Dec 13, 2022)',
      },
      {
        decisionId: 'ira-2022',
        action: 'Signed into Law',
        contextNote: 'Signed the climate, healthcare, and corporate minimum-tax reconciliation package.',
        sourceCitation: 'Public Law 117-169 (Aug 16, 2022)',
      },
      {
        decisionId: 'pact-2022',
        action: 'Signed into Law',
        contextNote: 'Signed major expansion of VA healthcare for veterans exposed to burn pits.',
        sourceCitation: 'Public Law 117-168 (Aug 10, 2022)',
      },
      {
        decisionId: 'chips-2022',
        action: 'Signed into Law',
        contextNote: 'Signed $52.7B domestic semiconductor manufacturing and science R&D package.',
        sourceCitation: 'Public Law 117-167 (Aug 9, 2022)',
      },
      {
        decisionId: 'iija-2021',
        action: 'Signed into Law',
        contextNote: 'Signed the $1.2T bipartisan infrastructure package.',
        sourceCitation: 'Public Law 117-58 (Nov 15, 2021)',
      },
    ],
  },
  {
    id: 'john-thune',
    name: 'John Thune',
    initials: 'JT',
    currentRole: 'U.S. Senate Majority Leader',
    chamber: 'Senate',
    stateOrJurisdiction: 'South Dakota',
    stateCode: 'SD',
    party: 'Republican',
    servingSince: '2005',
    priorPublicOffice: 'U.S. Representative from South Dakota (1997–2003)',
    oneLineFocus: 'Extending the 2017 tax cuts, agricultural trade, energy permitting reform, and traditional GOP fiscal policy.',
    primaryTopics: ['Economy & Taxes', 'Climate & Energy', 'Tech & Governance'],
    officialBioSource: 'Biographical Directory of the U.S. Congress',
    officialBioUrl: 'https://www.thune.senate.gov/',
    voterMeaning: {
      governingPhilosophy:
        'An institutional Republican focused on preserving the 2017 Tax Cuts and Jobs Act, cutting federal regulatory mandates, expanding farm-bill safety nets, and advancing conservative judicial confirmations.',
      philosophySource: 'Senate Leadership Statements & U.S. Senate Roll Call Record',
      householdImplications: [
        {
          area: 'Taxes & Paychecks',
          summary:
            'Championed the 2017 tax cuts and leads Senate GOP efforts to make lower individual tax rates and small-business deductions permanent.',
          sourceNote: 'Senate Finance Committee record & H.R. 1 vote',
        },
        {
          area: 'Healthcare & Prescriptions',
          summary:
            'Opposed the Inflation Reduction Act’s Medicare drug pricing provisions, arguing government price caps reduce future pharmaceutical innovation.',
          sourceNote: 'Senate Roll Call Vote 325 (117th Congress)',
        },
        {
          area: 'Housing & Cost of Living',
          summary:
            'Voted for the 2023 debt-limit spending caps and 2022 veterans PACT Act, while opposing major partisan spending packages he views as inflationary.',
          sourceNote: 'Senate Roll Call Votes (117th–118th Congress)',
        },
        {
          area: 'Energy, Tech & Rights',
          summary:
            'Supports both traditional energy and Midwest biofuels, opposes federal gun-control expansions like the 2022 Safer Communities Act, and backs broadband expansion.',
          sourceNote: 'Senate Commerce Committee & S. 2938 Roll Call',
        },
      ],
      supporterArguments: [
        {
          point: 'Supporters view him as a steady legislative strategist who protects agricultural interests, small-business tax relief, and Senate rules like the filibuster.',
          attribution: 'South Dakota Farm Bureau & Senate Republican Conference',
        },
        {
          point: 'Backers cite his votes for the CARES Act, PACT Act, and Fiscal Responsibility Act as evidence of pragmatic governance when averting crises.',
          attribution: 'Bipartisan fiscal policy observers',
        },
      ],
      criticArguments: [
        {
          point: 'Progressive and gun-safety groups criticize his Nay votes on the Bipartisan Safer Communities Act, Respect for Marriage Act, and Inflation Reduction Act.',
          attribution: 'Everytown for Gun Safety & Democratic Senate leaders',
        },
        {
          point: 'Fiscal watchdogs note his support for the 2017 tax cuts contributed significantly to federal deficits alongside bipartisan spending.',
          attribution: 'Committee for a Responsible Federal Budget',
        },
      ],
    },
    decisions: [
      {
        decisionId: 'fra-2023',
        action: 'Yea',
        contextNote: 'Voted to pass the bipartisan debt-limit suspension and two-year federal spending caps.',
        sourceCitation: 'U.S. Senate Roll Call Vote 146, 118th Congress',
      },
      {
        decisionId: 'rma-2022',
        action: 'Nay',
        contextNote: 'Voted against the Respect for Marriage Act.',
        sourceCitation: 'U.S. Senate Roll Call Vote 362, 117th Congress',
      },
      {
        decisionId: 'ira-2022',
        action: 'Nay',
        contextNote: 'Voted against the climate, healthcare, and corporate tax reconciliation bill.',
        sourceCitation: 'U.S. Senate Roll Call Vote 325, 117th Congress',
      },
      {
        decisionId: 'pact-2022',
        action: 'Yea',
        contextNote: 'Voted Yea on final passage expanding VA healthcare for toxic-exposed veterans.',
        sourceCitation: 'U.S. Senate Roll Call Vote 280, 117th Congress',
      },
      {
        decisionId: 'bsca-2022',
        action: 'Nay',
        contextNote: 'Voted against the bipartisan gun safety and mental health funding package.',
        sourceCitation: 'U.S. Senate Roll Call Vote 242, 117th Congress',
      },
      {
        decisionId: 'tcja-2017',
        action: 'Yea',
        contextNote: 'Voted for the 2017 Tax Cuts and Jobs Act as a senior Finance Committee member.',
        sourceCitation: 'U.S. Senate Roll Call Vote 323, 115th Congress',
      },
    ],
  },
  {
    id: 'chuck-schumer',
    name: 'Chuck Schumer',
    initials: 'CS',
    currentRole: 'U.S. Senate Minority Leader',
    chamber: 'Senate',
    stateOrJurisdiction: 'New York',
    stateCode: 'NY',
    party: 'Democratic',
    servingSince: '1999',
    priorPublicOffice: 'U.S. Representative from New York (1981–1999)',
    oneLineFocus: 'Semiconductor and climate industrial policy, healthcare subsidies, judicial confirmations, and bipartisan compromise bills.',
    primaryTopics: ['Economy & Taxes', 'Tech & Governance', 'Healthcare'],
    officialBioSource: 'Biographical Directory of the U.S. Congress',
    officialBioUrl: 'https://www.schumer.senate.gov/',
    voterMeaning: {
      governingPhilosophy:
        'A seasoned legislative dealmaker who steered narrow Senate majorities (2021–2024) to pass both partisan climate/healthcare reconciliation bills and bipartisan packages on chips, infrastructure, and marriage equality.',
      philosophySource: 'Senate Democratic Leadership Record & Congress.gov',
      householdImplications: [
        {
          area: 'Taxes & Paychecks',
          summary:
            'Favors raising taxes on corporations and top earners while seeking to lift the $10,000 SALT tax deduction cap for middle- and upper-middle-income homeowners.',
          sourceNote: 'Senate floor record & New York delegation tax proposals',
        },
        {
          area: 'Healthcare & Prescriptions',
          summary:
            'Led Senate passage of the $35 Medicare insulin cap, prescription drug negotiation, and expanded ACA marketplace subsidies.',
          sourceNote: 'Inflation Reduction Act (Public Law 117-169)',
        },
        {
          area: 'Housing & Cost of Living',
          summary:
            'Steered federal transit, bridge, and broadband funds to states via the Infrastructure Act and backed the debt-limit deal to avert default.',
          sourceNote: 'Public Laws 117-58 and 118-5',
        },
        {
          area: 'Energy, Tech & Rights',
          summary:
            'Co-authored the CHIPS and Science Act to bring chip manufacturing to New York and other states, and led bipartisan AI policy forums.',
          sourceNote: 'Congress.gov (H.R. 4346) & Senate AI Insight Forums',
        },
      ],
      supporterArguments: [
        {
          point: 'Supporters credit his floor management for passing landmark climate, chip-manufacturing, gun-safety, and infrastructure laws despite razor-thin margins.',
          attribution: 'Senate Democratic Caucus & U.S. manufacturing coalitions',
        },
        {
          point: 'Consumer groups highlight his role in lowering Medicare prescription costs and preventing a federal debt default in 2023.',
          attribution: 'Families USA & bipartisan governance observers',
        },
      ],
      criticArguments: [
        {
          point: 'Conservative critics argue his partisan spending bills worsened inflation and expanded the IRS and federal bureaucracy.',
          attribution: 'Senate Republican Policy Committee',
        },
        {
          point: 'Some progressive advocates faulted compromises in the 2023 debt-limit deal and urged stronger action on energy permitting and foreign-policy conditions.',
          attribution: 'Progressive Caucus members & environmental justice groups',
        },
      ],
    },
    decisions: [
      {
        decisionId: 'fra-2023',
        action: 'Yea',
        contextNote: 'Shepherded the bipartisan debt-ceiling suspension and spending cap bill to passage.',
        sourceCitation: 'U.S. Senate Roll Call Vote 146, 118th Congress',
      },
      {
        decisionId: 'rma-2022',
        action: 'Yea',
        contextNote: 'Brought the Respect for Marriage Act to the Senate floor and voted Yea.',
        sourceCitation: 'U.S. Senate Roll Call Vote 362, 117th Congress',
      },
      {
        decisionId: 'ira-2022',
        action: 'Yea',
        contextNote: 'Negotiated the final compromise passing clean-energy credits and Medicare drug negotiation.',
        sourceCitation: 'U.S. Senate Roll Call Vote 325, 117th Congress',
      },
      {
        decisionId: 'chips-2022',
        action: 'Sponsored',
        contextNote: 'Primary architect and Yea vote on domestic semiconductor manufacturing grants.',
        sourceCitation: 'U.S. Senate Roll Call Vote 271, 117th Congress',
      },
      {
        decisionId: 'iija-2021',
        action: 'Yea',
        contextNote: 'Voted Yea on the $1.2T Infrastructure Investment and Jobs Act.',
        sourceCitation: 'U.S. Senate Roll Call Vote 314, 117th Congress',
      },
      {
        decisionId: 'tcja-2017',
        action: 'Nay',
        contextNote: 'Voted Nay, opposing corporate rate cuts and the $10,000 cap on SALT deductions.',
        sourceCitation: 'U.S. Senate Roll Call Vote 323, 115th Congress',
      },
    ],
  },
  {
    id: 'bernie-sanders',
    name: 'Bernie Sanders',
    initials: 'BS',
    portraitUrl: '/src/assets/images/portrait_bernie_sanders_1796480860190.jpg',
    currentRole: 'U.S. Senator from Vermont',
    chamber: 'Senate',
    stateOrJurisdiction: 'Vermont',
    stateCode: 'VT',
    party: 'Independent',
    servingSince: '2007',
    priorPublicOffice: 'U.S. Representative (1991–2007); Mayor of Burlington (1981–1989)',
    oneLineFocus: 'Universal healthcare, higher taxes on billionaires and corporations, union expansion, and aggressive climate action.',
    primaryTopics: ['Healthcare', 'Economy & Taxes', 'Climate & Energy'],
    officialBioSource: 'Biographical Directory of the U.S. Congress',
    officialBioUrl: 'https://www.sanders.senate.gov/',
    voterMeaning: {
      governingPhilosophy:
        'A democratic socialist independent who caucuses with Democrats and advocates Medicare for All, tuition-free public college, stronger labor unions, and opposing corporate subsidies without strict worker protections.',
      philosophySource: 'Senate HELP Committee Record & Official Legislative Platform',
      householdImplications: [
        {
          area: 'Taxes & Paychecks',
          summary:
            'Proposes raising income, wealth, and corporate taxes on top earners to fund universal social programs, a higher federal minimum wage, and paid leave.',
          sourceNote: 'Senate Budget & HELP Committee legislative filings',
        },
        {
          area: 'Healthcare & Prescriptions',
          summary:
            'Pushes for a single-payer Medicare for All system eliminating private insurance premiums, while backing interim drug-price caps and community health clinics.',
          sourceNote: 'Senate Medicare for All Act & HELP Committee hearings',
        },
        {
          area: 'Housing & Cost of Living',
          summary:
            'Supports major federal funding for public and affordable housing, canceling student loan debt, and expanding Social Security benefits.',
          sourceNote: 'Sanders Senate Policy Briefings',
        },
        {
          area: 'Energy, Tech & Rights',
          summary:
            'Voted against the CHIPS Act over lack of corporate-buyback bans and voted against the 2023 debt deal over SNAP work requirements and fossil-fuel permitting.',
          sourceNote: 'U.S. Senate Roll Call Votes (117th–118th Congress)',
        },
      ],
      supporterArguments: [
        {
          point: 'Supporters praise his decades-long consistency on lowering prescription drug prices, strengthening union rights, and refusing corporate PAC donations.',
          attribution: 'National Nurses United & progressive grassroots coalitions',
        },
        {
          point: 'Backers note his bipartisan work with Republicans on veterans’ care and questioning pharmaceutical executives on drug pricing.',
          attribution: 'Senate HELP Committee bipartisan hearing summaries',
        },
      ],
      criticArguments: [
        {
          point: 'Economists and moderate lawmakers warn that Medicare for All and his broader tax-and-spend agenda would require steep middle-class taxes and disrupt employer coverage.',
          attribution: 'Urban-Brookings Tax Policy Center & moderate Democratic critics',
        },
        {
          point: 'Critics note his Nay votes on bipartisan compromise bills like the CHIPS Act and Fiscal Responsibility Act risk blocking achievable progress.',
          attribution: 'Senate leadership allies & business associations',
        },
      ],
    },
    decisions: [
      {
        decisionId: 'fra-2023',
        action: 'Nay',
        contextNote: 'Voted Nay over expanded food-aid work requirements, spending caps, and pipeline permitting provisions.',
        sourceCitation: 'U.S. Senate Roll Call Vote 146, 118th Congress',
      },
      {
        decisionId: 'ira-2022',
        action: 'Yea',
        contextNote: 'Voted Yea to pass climate investments and Medicare drug pricing, while urging stronger healthcare expansions.',
        sourceCitation: 'U.S. Senate Roll Call Vote 325, 117th Congress',
      },
      {
        decisionId: 'chips-2022',
        action: 'Nay',
        contextNote: 'Voted Nay, calling the $52.7B chipmaker grants a "blank check" without banning stock buybacks or requiring profit-sharing.',
        sourceCitation: 'U.S. Senate Roll Call Vote 271, 117th Congress',
      },
      {
        decisionId: 'iija-2021',
        action: 'Yea',
        contextNote: 'Voted Yea on the $1.2T Infrastructure Investment and Jobs Act.',
        sourceCitation: 'U.S. Senate Roll Call Vote 314, 117th Congress',
      },
      {
        decisionId: 'tcja-2017',
        action: 'Nay',
        contextNote: 'Voted Nay, arguing the 2017 tax cuts disproportionately favored large corporations and wealthy estates.',
        sourceCitation: 'U.S. Senate Roll Call Vote 323, 115th Congress',
      },
    ],
  },
  {
    id: 'elizabeth-warren',
    name: 'Elizabeth Warren',
    initials: 'EW',
    currentRole: 'U.S. Senator from Massachusetts',
    chamber: 'Senate',
    stateOrJurisdiction: 'Massachusetts',
    stateCode: 'MA',
    party: 'Democratic',
    servingSince: '2013',
    priorPublicOffice: 'Chair, Congressional Oversight Panel; Architect of the CFPB',
    oneLineFocus: 'Consumer financial protection, corporate antitrust enforcement, wealth taxes, and childcare/student-debt relief.',
    primaryTopics: ['Economy & Taxes', 'Cost of Living & Housing', 'Tech & Governance'],
    officialBioSource: 'Biographical Directory of the U.S. Congress',
    officialBioUrl: 'https://www.warren.senate.gov/',
    voterMeaning: {
      governingPhilosophy:
        'Focuses on strict financial regulation, breaking up concentrated corporate monopolies, taxing ultra-high net worth households, and protecting consumers from junk fees and predatory lending.',
      philosophySource: 'Senate Banking Committee Record & CFPB Founding Mandate',
      householdImplications: [
        {
          area: 'Taxes & Paychecks',
          summary:
            'Backs an Ultra-Millionaire Wealth Tax and minimum corporate book taxes while defending consumer agencies against bank overdraft and credit-card late fees.',
          sourceNote: 'Senate Banking Committee filings & IRS Direct File advocacy',
        },
        {
          area: 'Healthcare & Prescriptions',
          summary:
            'Supports Medicare drug price negotiation, insulin price caps, and cracking down on private equity buyouts of hospitals.',
          sourceNote: 'Inflation Reduction Act vote & Corporate Crimes Against Health Care bills',
        },
        {
          area: 'Housing & Cost of Living',
          summary:
            'Proposes federal grants to build millions of housing units, student loan cancellation, and universal childcare investments; opposed the 2023 debt deal over spending caps.',
          sourceNote: 'American Housing and Economic Mobility Act & H.R. 3746 vote',
        },
        {
          area: 'Energy, Tech & Rights',
          summary:
            'Voted Yea on the CHIPS Act, Respect for Marriage Act, and Inflation Reduction Act, while urging stricter AI and crypto anti-money-laundering rules.',
          sourceNote: '117th–118th Congress Senate Roll Calls',
        },
      ],
      supporterArguments: [
        {
          point: 'Consumer advocates highlight her creation of the Consumer Financial Protection Bureau (CFPB), which has returned billions to defrauded borrowers.',
          attribution: 'Consumer Reports & Americans for Financial Reform',
        },
        {
          point: 'Supporters commend her detailed policy proposals on housing supply, childcare, and corporate accountability.',
          attribution: 'Massachusetts labor and housing coalitions',
        },
      ],
      criticArguments: [
        {
          point: 'Business groups and conservatives argue her wealth-tax and regulatory proposals would deter capital investment and face constitutional hurdles.',
          attribution: 'U.S. Chamber of Commerce & Tax Foundation',
        },
        {
          point: 'Moderate lawmakers point to her Nay vote on the 2023 debt-ceiling compromise as rejecting pragmatic deficit restraint.',
          attribution: 'Bipartisan fiscal policy commentators',
        },
      ],
    },
    decisions: [
      {
        decisionId: 'fra-2023',
        action: 'Nay',
        contextNote: 'Voted Nay, opposing the two-year non-defense spending caps and SNAP work-requirement changes.',
        sourceCitation: 'U.S. Senate Roll Call Vote 146, 118th Congress',
      },
      {
        decisionId: 'rma-2022',
        action: 'Yea',
        contextNote: 'Voted Yea to codify federal recognition of same-sex and interracial marriages.',
        sourceCitation: 'U.S. Senate Roll Call Vote 362, 117th Congress',
      },
      {
        decisionId: 'ira-2022',
        action: 'Yea',
        contextNote: 'Championed the 15% corporate minimum tax included in the final reconciliation law.',
        sourceCitation: 'U.S. Senate Roll Call Vote 325, 117th Congress',
      },
      {
        decisionId: 'chips-2022',
        action: 'Yea',
        contextNote: 'Voted Yea on domestic semiconductor manufacturing and research investments.',
        sourceCitation: 'U.S. Senate Roll Call Vote 271, 117th Congress',
      },
      {
        decisionId: 'tcja-2017',
        action: 'Nay',
        contextNote: 'Voted Nay on the 2017 Tax Cuts and Jobs Act.',
        sourceCitation: 'U.S. Senate Roll Call Vote 323, 115th Congress',
      },
    ],
  },
  {
    id: 'ted-cruz',
    name: 'Ted Cruz',
    initials: 'TC',
    currentRole: 'U.S. Senator from Texas',
    chamber: 'Senate',
    stateOrJurisdiction: 'Texas',
    stateCode: 'TX',
    party: 'Republican',
    servingSince: '2013',
    priorPublicOffice: 'Solicitor General of Texas (2003–2008)',
    oneLineFocus: 'Deep federal spending cuts, fossil-fuel deregulation, conservative originalist judges, and strict border enforcement.',
    primaryTopics: ['Economy & Taxes', 'Climate & Energy', 'Civil Rights & Judiciary'],
    officialBioSource: 'Biographical Directory of the U.S. Congress',
    officialBioUrl: 'https://www.cruz.senate.gov/',
    voterMeaning: {
      governingPhilosophy:
        'A constitutional conservative who frequently opposes bipartisan leadership compromises if they increase federal spending or regulation, prioritizing tax cuts, Texas oil and gas production, and conservative judicial appointments.',
      philosophySource: 'U.S. Senate Voting Record & Commerce Committee Leadership',
      householdImplications: [
        {
          area: 'Taxes & Paychecks',
          summary:
            'Strongly backs permanent 2017 tax rate reductions and opposes IRS funding expansions and new corporate minimum taxes.',
          sourceNote: 'H.R. 1 Yea vote & H.R. 5376 Nay vote',
        },
        {
          area: 'Healthcare & Prescriptions',
          summary:
            'Consistently advocates repealing the Affordable Care Act in favor of deregulated private plans and Health Savings Accounts.',
          sourceNote: 'Senate healthcare floor record',
        },
        {
          area: 'Housing & Cost of Living',
          summary:
            'Voted against the 2021 Infrastructure Act, 2022 CHIPS Act, and 2023 debt-ceiling compromise, arguing federal borrowing drives inflation.',
          sourceNote: '117th–118th Congress Senate Roll Calls',
        },
        {
          area: 'Energy, Tech & Rights',
          summary:
            'Opposes federal EV and green-energy subsidies to protect oil and gas markets, voted Nay on the Respect for Marriage Act, and chairs Senate tech/telecom oversight.',
          sourceNote: 'Senate Commerce Committee & Roll Call records',
        },
      ],
      supporterArguments: [
        {
          point: 'Conservatives praise his refusal to compromise on spending caps and his defense of Texas energy producers and constitutional originalism.',
          attribution: 'Heritage Action & Texas conservative organizations',
        },
        {
          point: 'Supporters point to his eventual Yea vote on the 2022 PACT Act and bipartisan aviation/space bills in the Commerce Committee.',
          attribution: 'Senate Commerce Committee legislative summaries',
        },
      ],
      criticArguments: [
        {
          point: 'Critics argue his opposition to the Infrastructure Act, CHIPS Act, and Fiscal Responsibility Act jeopardizes federal investments and fiscal stability.',
          attribution: 'Democratic leaders & Texas municipal infrastructure advocates',
        },
        {
          point: 'Civil rights organizations criticize his opposition to the Respect for Marriage Act and Bipartisan Safer Communities Act.',
          attribution: 'Human Rights Campaign & gun-safety advocates',
        },
      ],
    },
    decisions: [
      {
        decisionId: 'fra-2023',
        action: 'Nay',
        contextNote: 'Voted Nay on the debt-limit deal, arguing spending reductions were insufficient.',
        sourceCitation: 'U.S. Senate Roll Call Vote 146, 118th Congress',
      },
      {
        decisionId: 'rma-2022',
        action: 'Nay',
        contextNote: 'Voted against the Respect for Marriage Act.',
        sourceCitation: 'U.S. Senate Roll Call Vote 362, 117th Congress',
      },
      {
        decisionId: 'pact-2022',
        action: 'Yea',
        contextNote: 'Voted Yea on final passage of the veterans toxic-exposure law after opposing earlier procedural budget language.',
        sourceCitation: 'U.S. Senate Roll Call Vote 280, 117th Congress',
      },
      {
        decisionId: 'chips-2022',
        action: 'Nay',
        contextNote: 'Voted Nay, criticizing direct federal subsidies to semiconductor firms.',
        sourceCitation: 'U.S. Senate Roll Call Vote 271, 117th Congress',
      },
      {
        decisionId: 'iija-2021',
        action: 'Nay',
        contextNote: 'Voted Nay on the $1.2T Infrastructure Investment and Jobs Act.',
        sourceCitation: 'U.S. Senate Roll Call Vote 314, 117th Congress',
      },
      {
        decisionId: 'tcja-2017',
        action: 'Yea',
        contextNote: 'Voted Yea on the 2017 Tax Cuts and Jobs Act.',
        sourceCitation: 'U.S. Senate Roll Call Vote 323, 115th Congress',
      },
    ],
  },
  {
    id: 'lisa-murkowski',
    name: 'Lisa Murkowski',
    initials: 'LM',
    currentRole: 'U.S. Senator from Alaska',
    chamber: 'Senate',
    stateOrJurisdiction: 'Alaska',
    stateCode: 'AK',
    party: 'Republican',
    servingSince: '2002',
    priorPublicOffice: 'Alaska State Representative (1999–2002)',
    oneLineFocus: 'Bipartisan infrastructure and social-policy compromises paired with strong support for Alaska resource development.',
    primaryTopics: ['Climate & Energy', 'Cost of Living & Housing', 'Civil Rights & Judiciary'],
    officialBioSource: 'Biographical Directory of the U.S. Congress',
    officialBioUrl: 'https://www.murkowski.senate.gov/',
    voterMeaning: {
      governingPhilosophy:
        'One of the Senate’s most frequent Republican swing votes, pairing support for bipartisan infrastructure, marriage equality, and gun safety bills with advocacy for Alaskan oil, gas, and mining projects.',
      philosophySource: 'U.S. Senate Roll Call Record & Energy Committee Statements',
      householdImplications: [
        {
          area: 'Taxes & Paychecks',
          summary:
            'Voted for the 2017 tax overhaul while protecting rural Alaska tribal and small-business funding streams.',
          sourceNote: 'H.R. 1 vote & Senate Appropriations record',
        },
        {
          area: 'Healthcare & Prescriptions',
          summary:
            'Protected ACA coverage in 2017 (opposing repeal without replacement) and supports rural clinic and Indian Health Service funding.',
          sourceNote: '2017 ACA repeal roll call & Senate Indian Affairs record',
        },
        {
          area: 'Housing & Cost of Living',
          summary:
            'Co-negotiated the 2021 Infrastructure Act to secure rural broadband, port, ferry, and clean-water grants for remote communities.',
          sourceNote: 'Public Law 117-58 negotiations',
        },
        {
          area: 'Energy, Tech & Rights',
          summary:
            'Backed the Respect for Marriage Act and Bipartisan Safer Communities Act while opposing the Inflation Reduction Act over oil-and-gas leasing taxes.',
          sourceNote: '117th Congress Roll Call Votes',
        },
      ],
      supporterArguments: [
        {
          point: 'Supporters value her independent, bipartisan approach that delivers rural infrastructure, supports reproductive choice, and brokers Senate compromises.',
          attribution: 'Alaska business & tribal coalitions and independent voters',
        },
        {
          point: 'Energy advocates appreciate her steady defense of responsible Alaskan resource projects alongside clean-energy grid upgrades.',
          attribution: 'Alaska Resource Development Council',
        },
      ],
      criticArguments: [
        {
          point: 'Conservative critics argue her votes with Democrats on social issues, judges, and spending packages undermine party unity.',
          attribution: 'Conservative primary challengers & national GOP commentators',
        },
        {
          point: 'Environmental groups oppose her strong backing for Arctic drilling projects like Willow.',
          attribution: 'Sierra Club & Earthjustice',
        },
      ],
    },
    decisions: [
      {
        decisionId: 'fra-2023',
        action: 'Yea',
        contextNote: 'Voted Yea to pass the bipartisan debt-limit suspension and spending framework.',
        sourceCitation: 'U.S. Senate Roll Call Vote 146, 118th Congress',
      },
      {
        decisionId: 'rma-2022',
        action: 'Yea',
        contextNote: 'One of 12 Senate Republicans voting Yea to codify federal marriage protections.',
        sourceCitation: 'U.S. Senate Roll Call Vote 362, 117th Congress',
      },
      {
        decisionId: 'ira-2022',
        action: 'Nay',
        contextNote: 'Voted Nay, objecting to methane fees and partisan reconciliation rules.',
        sourceCitation: 'U.S. Senate Roll Call Vote 325, 117th Congress',
      },
      {
        decisionId: 'bsca-2022',
        action: 'Yea',
        contextNote: 'Voted Yea on the bipartisan mental health and firearm safety law.',
        sourceCitation: 'U.S. Senate Roll Call Vote 242, 117th Congress',
      },
      {
        decisionId: 'iija-2021',
        action: 'Yea',
        contextNote: 'Core bipartisan negotiator who voted Yea on the $1.2T infrastructure bill.',
        sourceCitation: 'U.S. Senate Roll Call Vote 314, 117th Congress',
      },
      {
        decisionId: 'tcja-2017',
        action: 'Yea',
        contextNote: 'Voted Yea on the 2017 tax law, which also included an ANWR leasing provision.',
        sourceCitation: 'U.S. Senate Roll Call Vote 323, 115th Congress',
      },
    ],
  },
  {
    id: 'amy-klobuchar',
    name: 'Amy Klobuchar',
    initials: 'AK',
    currentRole: 'U.S. Senator from Minnesota',
    chamber: 'Senate',
    stateOrJurisdiction: 'Minnesota',
    stateCode: 'MN',
    party: 'Democratic',
    servingSince: '2007',
    priorPublicOffice: 'Hennepin County Attorney (1999–2007)',
    oneLineFocus: 'Antitrust enforcement on Big Tech, farm-bill consensus, lower drug prices, and election administration.',
    primaryTopics: ['Tech & Governance', 'Healthcare', 'Economy & Taxes'],
    officialBioSource: 'Biographical Directory of the U.S. Congress',
    officialBioUrl: 'https://www.klobuchar.senate.gov/',
    voterMeaning: {
      governingPhilosophy:
        'A pragmatic Midwestern Democrat focused on passing bipartisan bills through Senate committees, targeting tech monopolies and prescription drug costs while backing rural agriculture and domestic infrastructure.',
      philosophySource: 'Senate Judiciary & Agriculture Committee Records',
      householdImplications: [
        {
          area: 'Taxes & Paychecks',
          summary:
            'Supports targeted middle-class tax credits, agricultural crop-insurance stability, and closing corporate tax loopholes.',
          sourceNote: 'Senate Agriculture & Finance floor votes',
        },
        {
          area: 'Healthcare & Prescriptions',
          summary:
            'Championed Medicare drug price negotiation and caps on insulin out-of-pocket costs included in the Inflation Reduction Act.',
          sourceNote: 'Public Law 117-169 & Empowering Medicare Seniors bills',
        },
        {
          area: 'Housing & Cost of Living',
          summary:
            'Voted for the 2021 Infrastructure Act, 2022 CHIPS Act, and 2023 debt-ceiling agreement to maintain steady federal investment.',
          sourceNote: '117th–118th Congress Senate Roll Calls',
        },
        {
          area: 'Energy, Tech & Rights',
          summary:
            'Leads bipartisan bills to curb anti-competitive app-store and ad-tech practices and supports biofuel/renewable energy standards and voting-access legislation.',
          sourceNote: 'Senate Judiciary Antitrust Subcommittee filings',
        },
      ],
      supporterArguments: [
        {
          point: 'Supporters cite her high rate of passing bipartisan legislation—including rural broadband, antitrust oversight, and veterans’ care.',
          attribution: 'Minnesota Farmers Union & bipartisan Judiciary colleagues',
        },
        {
          point: 'Consumer advocates highlight her persistent work to let Medicare negotiate lower drug costs.',
          attribution: 'AARP & Patients for Affordable Drugs',
        },
      ],
      criticArguments: [
        {
          point: 'Critics on the right contend her tech-antitrust proposals overregulate successful U.S. digital platforms and favor partisan spending bills.',
          attribution: 'Computer & Communications Industry Association & GOP critics',
        },
        {
          point: 'Some progressives view her approach on healthcare and fiscal compromises like the 2023 debt deal as overly incremental.',
          attribution: 'Progressive policy commentators',
        },
      ],
    },
    decisions: [
      {
        decisionId: 'fra-2023',
        action: 'Yea',
        contextNote: 'Voted Yea on the bipartisan debt-ceiling suspension and spending cap agreement.',
        sourceCitation: 'U.S. Senate Roll Call Vote 146, 118th Congress',
      },
      {
        decisionId: 'rma-2022',
        action: 'Yea',
        contextNote: 'Voted Yea on the Respect for Marriage Act.',
        sourceCitation: 'U.S. Senate Roll Call Vote 362, 117th Congress',
      },
      {
        decisionId: 'ira-2022',
        action: 'Yea',
        contextNote: 'Voted Yea, highlighting Medicare drug price negotiation provisions she championed.',
        sourceCitation: 'U.S. Senate Roll Call Vote 325, 117th Congress',
      },
      {
        decisionId: 'bsca-2022',
        action: 'Yea',
        contextNote: 'Co-author of the dating-violence firearm loophole closure in the Bipartisan Safer Communities Act.',
        sourceCitation: 'U.S. Senate Roll Call Vote 242, 117th Congress',
      },
      {
        decisionId: 'chips-2022',
        action: 'Yea',
        contextNote: 'Voted Yea to expand domestic semiconductor manufacturing.',
        sourceCitation: 'U.S. Senate Roll Call Vote 271, 117th Congress',
      },
    ],
  },
  {
    id: 'mike-johnson',
    name: 'Mike Johnson',
    initials: 'MJ',
    portraitUrl: '/src/assets/images/portrait_mike_johnson_1796480860552.jpg',
    currentRole: 'Speaker of the U.S. House of Representatives',
    chamber: 'House',
    stateOrJurisdiction: 'Louisiana (4th District)',
    stateCode: 'LA',
    party: 'Republican',
    servingSince: '2017',
    priorPublicOffice: 'Louisiana State Representative (2015–2017)',
    oneLineFocus: 'Spending restraint, conservative social policy, extending 2017 tax cuts, and steering GOP House majorities.',
    primaryTopics: ['Economy & Taxes', 'Civil Rights & Judiciary', 'Foreign Policy & Trade'],
    officialBioSource: 'Biographical Directory of the U.S. Congress',
    officialBioUrl: 'https://mikejohnson.house.gov/',
    voterMeaning: {
      governingPhilosophy:
        'A social and constitutional conservative who stepped into the Speakership in late 2023, balancing hardline conservative demands for spending cuts with pragmatic votes needed to avoid government shutdowns and defaults.',
      philosophySource: 'Office of the Speaker & House Clerk Roll Call Archive',
      householdImplications: [
        {
          area: 'Taxes & Paychecks',
          summary:
            'Voted for the 2017 Tax Cuts and Jobs Act and prioritizes extending individual and business tax cuts alongside reducing non-defense federal spending.',
          sourceNote: 'House Roll Call Votes (115th–119th Congress)',
        },
        {
          area: 'Healthcare & Prescriptions',
          summary:
            'Opposed the Inflation Reduction Act’s Medicare drug framework and supports conservative limits on abortion and federal healthcare mandates.',
          sourceNote: 'House Clerk Roll Call & Judiciary Committee record',
        },
        {
          area: 'Housing & Cost of Living',
          summary:
            'Voted against the 2021 Infrastructure Act and 2022 CHIPS Act, but voted Yea on the 2023 Fiscal Responsibility Act to cap discretionary spending.',
          sourceNote: 'House Clerk Roll Call Records',
        },
        {
          area: 'Energy, Tech & Rights',
          summary:
            'Supports expanding Gulf Coast LNG exports and fossil-fuel leasing while opposing the Respect for Marriage Act and Bipartisan Safer Communities Act.',
          sourceNote: 'House Floor Votes & Speaker Energy Statements',
        },
      ],
      supporterArguments: [
        {
          point: 'Supporters credit him with stabilizing a fractured House GOP conference while advancing conservative tax, border, and energy legislation.',
          attribution: 'House Republican Conference members',
        },
        {
          point: 'Fiscal and national security observers point to his 2023 debt-limit vote and 2024 bipartisan foreign-aid floor action as preventing crises.',
          attribution: 'Bipartisan congressional governance analysts',
        },
      ],
      criticArguments: [
        {
          point: 'Civil rights and Democratic critics point to his opposition to the Respect for Marriage Act, Infrastructure Act, and his 2020 election-certification objections.',
          attribution: 'House Democratic Leadership & civil rights organizations',
        },
        {
          point: 'Some hardline conservatives fault his reliance on bipartisan votes to pass temporary government funding bills.',
          attribution: 'House Freedom Caucus critics',
        },
      ],
    },
    decisions: [
      {
        decisionId: 'fra-2023',
        action: 'Yea',
        contextNote: 'Voted Yea on the bipartisan debt-limit suspension and spending caps.',
        sourceCitation: 'U.S. House Roll Call Vote 243, 118th Congress',
      },
      {
        decisionId: 'rma-2022',
        action: 'Nay',
        contextNote: 'Voted against the Respect for Marriage Act on religious-liberty grounds.',
        sourceCitation: 'U.S. House Roll Call Vote 513, 117th Congress',
      },
      {
        decisionId: 'chips-2022',
        action: 'Nay',
        contextNote: 'Voted against the CHIPS and Science Act.',
        sourceCitation: 'U.S. House Roll Call Vote 404, 117th Congress',
      },
      {
        decisionId: 'iija-2021',
        action: 'Nay',
        contextNote: 'Voted against the $1.2T Infrastructure Investment and Jobs Act.',
        sourceCitation: 'U.S. House Roll Call Vote 369, 117th Congress',
      },
      {
        decisionId: 'tcja-2017',
        action: 'Yea',
        contextNote: 'Voted Yea on the 2017 Tax Cuts and Jobs Act.',
        sourceCitation: 'U.S. House Roll Call Vote 699, 115th Congress',
      },
    ],
  },
  {
    id: 'hakeem-jeffries',
    name: 'Hakeem Jeffries',
    initials: 'HJ',
    currentRole: 'U.S. House Minority Leader',
    chamber: 'House',
    stateOrJurisdiction: 'New York (8th District)',
    stateCode: 'NY',
    party: 'Democratic',
    servingSince: '2013',
    priorPublicOffice: 'New York State Assemblymember (2007–2012)',
    oneLineFocus: 'Defending ACA healthcare subsidies, voting-rights legislation, infrastructure investment, and unified House Democratic strategy.',
    primaryTopics: ['Healthcare', 'Civil Rights & Judiciary', 'Cost of Living & Housing'],
    officialBioSource: 'Biographical Directory of the U.S. Congress',
    officialBioUrl: 'https://jeffries.house.gov/',
    voterMeaning: {
      governingPhilosophy:
        'An institutional House Democratic leader who maintains tight caucus unity, backing infrastructure, clean energy, and social-safety-net investments while providing crucial bipartisan votes to avert shutdowns and debt defaults.',
      philosophySource: 'House Democratic Leader Office & Clerk of the House Records',
      householdImplications: [
        {
          area: 'Taxes & Paychecks',
          summary:
            'Opposed the 2017 tax law and supports expanding the Child Tax Credit while restoring full state and local tax (SALT) deductibility.',
          sourceNote: 'H.R. 1 Nay vote & House Democratic economic agenda',
        },
        {
          area: 'Healthcare & Prescriptions',
          summary:
            'Backed Medicare drug price negotiation, $35 insulin caps, and permanent extension of enhanced ACA insurance subsidies.',
          sourceNote: 'Inflation Reduction Act Yea vote',
        },
        {
          area: 'Housing & Cost of Living',
          summary:
            'Supported the $1.2T Infrastructure Act and led House Democrats to pass the 2023 debt-limit compromise protecting Social Security and Medicare.',
          sourceNote: 'Public Laws 117-58 and 118-5',
        },
        {
          area: 'Energy, Tech & Rights',
          summary:
            'Co-authored criminal-justice reform (First Step Act), backed the Respect for Marriage Act, and supported domestic chip manufacturing.',
          sourceNote: 'House Clerk Roll Call Records (115th–118th Congress)',
        },
      ],
      supporterArguments: [
        {
          point: 'Supporters praise his disciplined caucus leadership and decisive Democratic votes that prevented a 2023 debt default and repeated shutdowns.',
          attribution: 'House Democratic Caucus & bipartisan governance analysts',
        },
        {
          point: 'Advocates highlight his earlier bipartisan work passing the First Step Act criminal-justice overhaul.',
          attribution: 'Brennan Center for Justice & NAACP Legal Defense Fund',
        },
      ],
      criticArguments: [
        {
          point: 'Republican critics argue his party’s spending agenda increases federal deficits and stalls conservative border and energy bills.',
          attribution: 'House Republican Leadership statements',
        },
        {
          point: 'Left-wing activists occasionally press him to adopt more aggressive progressive positions on spending caps and foreign policy.',
          attribution: 'Progressive grassroots commentators',
        },
      ],
    },
    decisions: [
      {
        decisionId: 'fra-2023',
        action: 'Yea',
        contextNote: 'Delivered the majority of House votes to pass the bipartisan debt-limit deal.',
        sourceCitation: 'U.S. House Roll Call Vote 243, 118th Congress',
      },
      {
        decisionId: 'rma-2022',
        action: 'Yea',
        contextNote: 'Voted Yea to pass federal marriage-equality protections.',
        sourceCitation: 'U.S. House Roll Call Vote 513, 117th Congress',
      },
      {
        decisionId: 'chips-2022',
        action: 'Yea',
        contextNote: 'Voted Yea on the CHIPS and Science Act.',
        sourceCitation: 'U.S. House Roll Call Vote 404, 117th Congress',
      },
      {
        decisionId: 'iija-2021',
        action: 'Yea',
        contextNote: 'Voted Yea on the $1.2T Infrastructure Investment and Jobs Act.',
        sourceCitation: 'U.S. House Roll Call Vote 369, 117th Congress',
      },
      {
        decisionId: 'first-step-2018',
        action: 'Sponsored',
        contextNote: 'Key bipartisan House sponsor of federal sentencing and prison reform.',
        sourceCitation: 'Public Law 115-391 / U.S. House Roll Call Vote 448, 115th Congress',
      },
    ],
  },
  {
    id: 'alexandria-ocasio-cortez',
    name: 'Alexandria Ocasio-Cortez',
    initials: 'AO',
    currentRole: 'U.S. Representative (New York 14th)',
    chamber: 'House',
    stateOrJurisdiction: 'New York (14th District)',
    stateCode: 'NY',
    party: 'Democratic',
    servingSince: '2019',
    oneLineFocus: 'Green New Deal climate transition, Medicare for All, housing affordability, and opposing corporate-friendly compromises.',
    primaryTopics: ['Climate & Energy', 'Cost of Living & Housing', 'Healthcare'],
    officialBioSource: 'Biographical Directory of the U.S. Congress',
    officialBioUrl: 'https://ocasio-cortez.house.gov/',
    voterMeaning: {
      governingPhilosophy:
        'A leading progressive lawmaker who leverages committee oversight and floor votes to push Democrats toward universal healthcare, decarbonization, and tenant protections, willing to vote Nay on party leadership compromises she sees as insufficient.',
      philosophySource: 'House Oversight Committee Record & Congressional Progressive Caucus',
      householdImplications: [
        {
          area: 'Taxes & Paychecks',
          summary:
            'Favors higher marginal tax rates on top incomes and corporations, higher minimum wages, and expanded child and earned-income tax credits.',
          sourceNote: 'House Oversight remarks & Green New Deal framework',
        },
        {
          area: 'Healthcare & Prescriptions',
          summary:
            'Co-sponsors Medicare for All and voted for the Inflation Reduction Act’s $35 insulin cap and Medicare drug price negotiation.',
          sourceNote: 'Public Law 117-169 House vote & Medicare for All co-sponsorship',
        },
        {
          area: 'Housing & Cost of Living',
          summary:
            'Champions public housing repairs, federal rent protections, and student debt relief; voted Nay on the 2021 Infrastructure bill to press for paired social spending.',
          sourceNote: 'House Roll Call Vote 369 (117th Congress)',
        },
        {
          area: 'Energy, Tech & Rights',
          summary:
            'Voted Yea on the CHIPS Act and Respect for Marriage Act, while opposing the 2023 debt deal over SNAP work requirements and energy permitting rules.',
          sourceNote: 'House Clerk Roll Call Records (117th–118th Congress)',
        },
      ],
      supporterArguments: [
        {
          point: 'Supporters admire her willingness to challenge corporate lobbyists, ask sharp oversight questions, and champion bold climate and housing goals.',
          attribution: 'Sunrise Movement & Justice Democrats',
        },
        {
          point: 'Constituents highlight her local pandemic mutual-aid work and advocacy for public-housing funding in Queens and the Bronx.',
          attribution: 'New York community housing advocates',
        },
      ],
      criticArguments: [
        {
          point: 'Conservatives argue her Green New Deal and tax proposals would dramatically expand federal debt and raise energy costs.',
          attribution: 'American Action Forum & House Republican leaders',
        },
        {
          point: 'Moderate Democrats occasionally criticize her Nay votes on bipartisan bills like the 2021 Infrastructure Act and 2023 debt deal.',
          attribution: 'Center-left House colleagues & labor unions backing IIJA',
        },
      ],
    },
    decisions: [
      {
        decisionId: 'fra-2023',
        action: 'Nay',
        contextNote: 'Voted Nay, objecting to new SNAP work requirements, spending caps, and Mountain Valley Pipeline provisions.',
        sourceCitation: 'U.S. House Roll Call Vote 243, 118th Congress',
      },
      {
        decisionId: 'rma-2022',
        action: 'Yea',
        contextNote: 'Voted Yea on federal marriage-equality protections.',
        sourceCitation: 'U.S. House Roll Call Vote 513, 117th Congress',
      },
      {
        decisionId: 'ira-2022',
        action: 'Yea',
        contextNote: 'Voted Yea on the climate, clean-energy, and Medicare drug negotiation law.',
        sourceCitation: 'U.S. House Roll Call Vote 420, 117th Congress',
      },
      {
        decisionId: 'chips-2022',
        action: 'Yea',
        contextNote: 'Voted Yea on the CHIPS and Science Act.',
        sourceCitation: 'U.S. House Roll Call Vote 404, 117th Congress',
      },
      {
        decisionId: 'iija-2021',
        action: 'Nay',
        contextNote: 'One of 6 House Democrats voting Nay, arguing decoupling infrastructure weakened leverage for child/climate investments.',
        sourceCitation: 'U.S. House Roll Call Vote 369, 117th Congress',
      },
    ],
  },
  {
    id: 'jim-jordan',
    name: 'Jim Jordan',
    initials: 'JJ',
    currentRole: 'U.S. Representative (Ohio 4th)',
    chamber: 'House',
    stateOrJurisdiction: 'Ohio (4th District)',
    stateCode: 'OH',
    party: 'Republican',
    servingSince: '2007',
    priorPublicOffice: 'Ohio State Senator (2001–2006)',
    oneLineFocus: 'Hardline federal spending cuts, aggressive House Judiciary oversight, and opposing bipartisan compromise bills.',
    primaryTopics: ['Civil Rights & Judiciary', 'Economy & Taxes', 'Tech & Governance'],
    officialBioSource: 'Biographical Directory of the U.S. Congress',
    officialBioUrl: 'https://jordan.house.gov/',
    voterMeaning: {
      governingPhilosophy:
        'A founding member of the House Freedom Caucus and House Judiciary Chair who consistently votes against bipartisan spending and social legislation while leading investigations into federal agencies and tech content moderation.',
      philosophySource: 'House Judiciary Committee Record & Roll Call Archive',
      householdImplications: [
        {
          area: 'Taxes & Paychecks',
          summary:
            'Voted for the 2017 tax cuts and opposes nearly all federal spending increases, advocating deep budget reductions to curb inflation.',
          sourceNote: 'House Roll Call Votes (115th–118th Congress)',
        },
        {
          area: 'Healthcare & Prescriptions',
          summary:
            'Opposes federal healthcare expansions, Medicare price controls, and vaccine/public-health mandates.',
          sourceNote: 'Inflation Reduction Act Nay vote & House floor record',
        },
        {
          area: 'Housing & Cost of Living',
          summary:
            'Voted Nay on the 2021 Infrastructure Act, 2022 CHIPS Act, and 2023 Fiscal Responsibility Act, arguing compromise bills fail to cut spending deeply enough.',
          sourceNote: 'House Clerk Roll Call Votes',
        },
        {
          area: 'Energy, Tech & Rights',
          summary:
            'Investigates government communication with social-media platforms on free-speech grounds while opposing gun restrictions and the Respect for Marriage Act.',
          sourceNote: 'House Judiciary Select Subcommittee reports & H.R. 8404 Nay vote',
        },
      ],
      supporterArguments: [
        {
          point: 'Conservative supporters praise his unwavering consistency against bipartisan debt increases and his aggressive oversight of federal law enforcement and tech censorship.',
          attribution: 'House Freedom Caucus & Heritage Action scorecards',
        },
        {
          point: 'Supporters in his district value his opposition to federal regulations on agriculture and manufacturing.',
          attribution: 'Ohio conservative grassroots organizations',
        },
      ],
      criticArguments: [
        {
          point: 'Critics note he rarely authors enacted legislation and voted against major Ohio-benefiting infrastructure and semiconductor investments.',
          attribution: 'Congress.gov bill sponsorship records & Ohio Democratic leaders',
        },
        {
          point: 'Opponents argue his Judiciary investigations are partisan and that his Nay vote on the 2023 debt deal risked economic default.',
          attribution: 'House Judiciary Democrats & bipartisan fiscal observers',
        },
      ],
    },
    decisions: [
      {
        decisionId: 'fra-2023',
        action: 'Nay',
        contextNote: 'Voted Nay on the bipartisan debt-ceiling deal, demanding deeper spending cuts.',
        sourceCitation: 'U.S. House Roll Call Vote 243, 118th Congress',
      },
      {
        decisionId: 'rma-2022',
        action: 'Nay',
        contextNote: 'Voted Nay on the Respect for Marriage Act.',
        sourceCitation: 'U.S. House Roll Call Vote 513, 117th Congress',
      },
      {
        decisionId: 'chips-2022',
        action: 'Nay',
        contextNote: 'Voted Nay on the CHIPS and Science Act despite major chip-plant investments in Ohio.',
        sourceCitation: 'U.S. House Roll Call Vote 404, 117th Congress',
      },
      {
        decisionId: 'iija-2021',
        action: 'Nay',
        contextNote: 'Voted Nay on the $1.2T Infrastructure Investment and Jobs Act.',
        sourceCitation: 'U.S. House Roll Call Vote 369, 117th Congress',
      },
      {
        decisionId: 'tcja-2017',
        action: 'Yea',
        contextNote: 'Voted Yea on the 2017 Tax Cuts and Jobs Act.',
        sourceCitation: 'U.S. House Roll Call Vote 699, 115th Congress',
      },
    ],
  },
  {
    id: 'ron-desantis',
    name: 'Ron DeSantis',
    initials: 'RD',
    currentRole: 'Governor of Florida',
    chamber: 'Governor',
    stateOrJurisdiction: 'Florida',
    stateCode: 'FL',
    party: 'Republican',
    servingSince: '2019',
    priorPublicOffice: 'U.S. Representative from Florida (2013–2018)',
    oneLineFocus: 'Low state taxes, school vouchers, conservative cultural and education laws, and strict limits on abortion.',
    primaryTopics: ['Civil Rights & Judiciary', 'Healthcare', 'Economy & Taxes'],
    officialBioSource: 'Executive Office of the Governor of Florida',
    officialBioUrl: 'https://www.flgov.com/',
    voterMeaning: {
      governingPhilosophy:
        'An executive-focused conservative governor who paired Florida’s GOP supermajority to enact universal school choice, six-week abortion restrictions, conservative education rules, and targeted business/ESG restrictions.',
      philosophySource: 'Florida Executive Orders & Signed State Bills (2019–2026)',
      householdImplications: [
        {
          area: 'Taxes & Paychecks',
          summary:
            'Maintained Florida’s zero state personal income tax, approved sales-tax holidays, and expanded state-funded private school voucher scholarships.',
          sourceNote: 'Florida Annual State Budgets & HB 1 (2023)',
        },
        {
          area: 'Healthcare & Prescriptions',
          summary:
            'Signed Florida’s six-week abortion ban (SB 300) and opposed COVID-19 vaccine and mask mandates while pursuing Canadian prescription drug import approval.',
          sourceNote: 'Florida SB 300 (2023) & State Surgeon General guidance',
        },
        {
          area: 'Housing & Cost of Living',
          summary:
            'Signed state legislation addressing property-insurance litigation and condominium safety, though Florida homeowners continue facing steep property-insurance premiums.',
          sourceNote: 'Florida Office of Insurance Regulation & 2022–2024 Special Sessions',
        },
        {
          area: 'Energy, Tech & Rights',
          summary:
            'Restricted state climate-target mandates and offshore wind, enacted strict immigration E-Verify rules, and limited diversity and gender-identity instruction in schools.',
          sourceNote: 'Florida Legislature Enrolled Bills Archive',
        },
      ],
      supporterArguments: [
        {
          point: 'Supporters point to Florida’s population and job growth, zero state income tax, rapid post-hurricane infrastructure repairs, and expanded parental school choice.',
          attribution: 'Florida Chamber of Commerce & conservative education groups',
        },
        {
          point: 'Social conservatives credit him with enacting major anti-abortion and public-safety priorities swiftly.',
          attribution: 'Susan B. Anthony Pro-Life America',
        },
      ],
      criticArguments: [
        {
          point: 'Critics argue his six-week abortion ban severely restricts women’s healthcare and that culture-war battles distracted from Florida’s property-insurance and housing affordability crisis.',
          attribution: 'Florida Democratic lawmakers & reproductive-rights coalitions',
        },
        {
          point: 'Educators and free-speech groups contend state classroom and book restrictions undermine public schools and academic freedom.',
          attribution: 'Florida Education Association & PEN America',
        },
      ],
    },
    decisions: [
      {
        decisionId: 'fl-sb300-2023',
        action: 'Signed into Law',
        contextNote: 'Signed Florida’s Heartbeat Protection Act banning most abortions after six weeks of pregnancy.',
        sourceCitation: 'Florida Senate Official Archive (SB 300, April 13, 2023)',
      },
      {
        decisionId: 'tcja-2017',
        action: 'Yea',
        contextNote: 'As a U.S. Representative in 2017, voted Yea on the Tax Cuts and Jobs Act.',
        sourceCitation: 'U.S. House Roll Call Vote 699, 115th Congress',
      },
    ],
  },
  {
    id: 'gavin-newsom',
    name: 'Gavin Newsom',
    initials: 'GN',
    currentRole: 'Governor of California',
    chamber: 'Governor',
    stateOrJurisdiction: 'California',
    stateCode: 'CA',
    party: 'Democratic',
    servingSince: '2019',
    priorPublicOffice: 'Lieutenant Governor of California (2011–2019); Mayor of San Francisco',
    oneLineFocus: 'Climate mandates, state-level AI and youth social-media guardrails, housing streamlining, and reproductive-rights protections.',
    primaryTopics: ['Tech & Governance', 'Climate & Energy', 'Cost of Living & Housing'],
    officialBioSource: 'Office of the Governor of California',
    officialBioUrl: 'https://www.gov.ca.gov/',
    voterMeaning: {
      governingPhilosophy:
        'Uses California’s massive state economy to set national benchmarks on zero-emission vehicle rules, youth social-media safety, housing zoning overrides, and state-backed healthcare access.',
      philosophySource: 'Office of the Governor of California Signed Legislation Archive',
      householdImplications: [
        {
          area: 'Taxes & Paychecks',
          summary:
            'Signed sector minimum-wage increases ($20/hr for large fast-food chains and higher healthcare wages) while operating within California’s progressive high-earner tax structure.',
          sourceNote: 'CA AB 1228 & SB 525 Legislative Summaries',
        },
        {
          area: 'Healthcare & Prescriptions',
          summary:
            'Launched the CalRx state-contracted generic insulin initiative, expanded Medi-Cal eligibility, and codified reproductive-care shield laws.',
          sourceNote: 'California Department of Health Care Access & Gov.ca.gov',
        },
        {
          area: 'Housing & Cost of Living',
          summary:
            'Signed dozens of housing streamlining bills overriding local zoning delays, though California housing, gas, and utility costs remain among the nation’s highest.',
          sourceNote: 'CA Department of Housing and Community Development',
        },
        {
          area: 'Energy, Tech & Rights',
          summary:
            'Signed SB 976 restricting addictive youth social-media feeds and advanced aggressive 2035 clean-car mandates while vetoing certain sweeping AI liability bills.',
          sourceNote: 'CA LegInfo (SB 976) & Governor Veto Messages',
        },
      ],
      supporterArguments: [
        {
          point: 'Supporters highlight California’s leadership on clean-energy transitions, youth online safety, reproductive access, and forcing cities to permit new housing.',
          attribution: 'California Environmental Voters & YIMBY housing advocates',
        },
        {
          point: 'Labor groups praise minimum-wage boosts and expanded healthcare access for low-income workers.',
          attribution: 'SEIU California',
        },
      ],
      criticArguments: [
        {
          point: 'Business and conservative critics blame high state taxes, fast-food wage mandates, and strict energy rules for driving up consumer prices and business exits.',
          attribution: 'California Chamber of Commerce & GOP legislative leaders',
        },
        {
          point: 'Watchdogs point to persistent homelessness rates and multi-billion-dollar state budget deficits following pandemic surpluses.',
          attribution: 'California Legislative Analyst’s Office (LAO) budget reports',
        },
      ],
    },
    decisions: [
      {
        decisionId: 'ca-sb976-2024',
        action: 'Signed into Law',
        contextNote: 'Signed landmark restrictions on algorithmic "addictive feeds" and overnight notifications for minors.',
        sourceCitation: 'California LegInfo (SB 976, Sept 20, 2024)',
      },
    ],
  },
  {
    id: 'gretchen-whitmer',
    name: 'Gretchen Whitmer',
    initials: 'GW',
    currentRole: 'Governor of Michigan',
    chamber: 'Governor',
    stateOrJurisdiction: 'Michigan',
    stateCode: 'MI',
    party: 'Democratic',
    servingSince: '2019',
    priorPublicOffice: 'Michigan Senate Minority Leader (2011–2015)',
    oneLineFocus: 'Universal pre-K and school meals, retirement tax repeal, civil-rights protections, and road infrastructure.',
    primaryTopics: ['Civil Rights & Judiciary', 'Cost of Living & Housing', 'Economy & Taxes'],
    officialBioSource: 'Executive Office of the Governor of Michigan',
    officialBioUrl: 'https://www.michigan.gov/whitmer',
    voterMeaning: {
      governingPhilosophy:
        'Combines kitchen-table infrastructure ("fix the damn roads") and targeted tax relief for seniors/working families with Democratic priorities on reproductive rights, gun safety, and civil-rights expansions.',
      philosophySource: 'Michigan.gov Executive Releases & Enrolled Public Acts',
      householdImplications: [
        {
          area: 'Taxes & Paychecks',
          summary:
            'Signed legislation phasing out Michigan’s tax on public and private pensions and expanding the Working Families Tax Credit (state EITC) to 30%.',
          sourceNote: 'Michigan Public Act 4 of 2023',
        },
        {
          area: 'Healthcare & Prescriptions',
          summary:
            'Signed the repeal of Michigan’s dormant 1931 criminal abortion ban and expanded postpartum Medicaid coverage.',
          sourceNote: 'Michigan Public Act 11 of 2023',
        },
        {
          area: 'Housing & Cost of Living',
          summary:
            'Secured permanent state budget funding for free breakfast and lunch for all public K–12 students and universal pre-K expansion.',
          sourceNote: 'Michigan School Aid Budgets (FY2024–FY2025)',
        },
        {
          area: 'Energy, Tech & Rights',
          summary:
            'Expanded the Elliott-Larsen Civil Rights Act (SB 4) to cover LGBTQ+ residents, enacted gun background-check/safe-storage laws, and used state incentives for EV/battery plants.',
          sourceNote: 'Michigan Legislature (PA 6 of 2023 & Gun Safety Acts)',
        },
      ],
      supporterArguments: [
        {
          point: 'Supporters praise tangible household savings from free school meals, pension tax repeal, and expanded civil-rights and voting protections.',
          attribution: 'Michigan League for Public Policy & AFL-CIO Michigan',
        },
        {
          point: 'Clean-energy and business supporters point to state manufacturing incentives attracting battery and semiconductor suppliers.',
          attribution: 'Michigan Economic Development Corp. announcements',
        },
      ],
      criticArguments: [
        {
          point: 'Critics argue large state subsidies for EV and battery manufacturers pick corporate winners while 100% clean-energy mandates risk higher utility bills.',
          attribution: 'Mackinac Center for Public Policy & Michigan GOP',
        },
        {
          point: 'Gun-rights organizations oppose the state’s universal background check and red-flag firearm laws.',
          attribution: 'Michigan Coalition for Responsible Gun Owners',
        },
      ],
    },
    decisions: [
      {
        decisionId: 'mi-sb4-2023',
        action: 'Signed into Law',
        contextNote: 'Signed Michigan’s Elliott-Larsen Civil Rights Act expansion protecting sexual orientation and gender identity.',
        sourceCitation: 'Michigan Public Act 6 of 2023 (March 16, 2023)',
      },
    ],
  },
  {
    id: 'raphael-warnock',
    name: 'Raphael Warnock',
    initials: 'RW',
    currentRole: 'U.S. Senator from Georgia',
    chamber: 'Senate',
    stateOrJurisdiction: 'Georgia',
    stateCode: 'GA',
    party: 'Democratic',
    servingSince: '2021',
    priorPublicOffice: 'Senior Pastor, Ebenezer Baptist Church',
    oneLineFocus: 'Capping insulin costs, voting-rights legislation, Medicaid expansion, and Georgia agriculture and manufacturing.',
    primaryTopics: ['Healthcare', 'Civil Rights & Judiciary', 'Cost of Living & Housing'],
    officialBioSource: 'Biographical Directory of the U.S. Congress',
    officialBioUrl: 'https://www.warnock.senate.gov/',
    voterMeaning: {
      governingPhilosophy:
        'A battleground-state Democrat focused on healthcare affordability—authoring the $35 Medicare insulin cap—alongside federal voting protections and securing infrastructure and clean-manufacturing investments for Georgia.',
      philosophySource: 'U.S. Senate Legislative Record & Roll Call Archive',
      householdImplications: [
        {
          area: 'Taxes & Paychecks',
          summary:
            'Supported the expanded Child Tax Credit and student-debt relief while pressing for targeted middle-class tax relief and farm-bill support.',
          sourceNote: 'Senate Agriculture & Banking Committee filings',
        },
        {
          area: 'Healthcare & Prescriptions',
          summary:
            'Authored the $35/month Medicare insulin cap enacted in the Inflation Reduction Act and advocates closing Georgia’s Medicaid coverage gap.',
          sourceNote: 'Public Law 117-169 & Affordable Insulin Now Act',
        },
        {
          area: 'Housing & Cost of Living',
          summary:
            'Backed the 2021 Infrastructure Act, 2022 PACT Act, and 2023 debt-ceiling compromise to keep Georgia transit, port, and broadband funds flowing.',
          sourceNote: '117th–118th Congress Senate Roll Calls',
        },
        {
          area: 'Energy, Tech & Rights',
          summary:
            'Supported clean-energy tax incentives tied to Georgia solar and EV battery plants, as well as the Bipartisan Safer Communities Act and Respect for Marriage Act.',
          sourceNote: 'U.S. Senate Roll Call Records',
        },
      ],
      supporterArguments: [
        {
          point: 'Supporters point to concrete cost reductions like the $35 Medicare insulin cap and billions in Georgia port, highway, and clean-manufacturing jobs.',
          attribution: 'Georgia AFL-CIO & American Diabetes Association advocates',
        },
        {
          point: 'Voting-rights organizations praise his leadership on federal ballot-access protections.',
          attribution: 'Fair Fight Action & NAACP',
        },
      ],
      criticArguments: [
        {
          point: 'Conservative critics argue his votes for major Democratic spending bills contributed to inflation and federal deficits.',
          attribution: 'National Republican Senatorial Committee',
        },
        {
          point: 'Opponents contend his federal election-law proposals override state-level voter-ID and ballot rules.',
          attribution: 'Georgia GOP & Heritage Foundation',
        },
      ],
    },
    decisions: [
      {
        decisionId: 'fra-2023',
        action: 'Yea',
        contextNote: 'Voted Yea on the bipartisan Fiscal Responsibility Act.',
        sourceCitation: 'U.S. Senate Roll Call Vote 146, 118th Congress',
      },
      {
        decisionId: 'rma-2022',
        action: 'Yea',
        contextNote: 'Voted Yea on the Respect for Marriage Act.',
        sourceCitation: 'U.S. Senate Roll Call Vote 362, 117th Congress',
      },
      {
        decisionId: 'ira-2022',
        action: 'Yea',
        contextNote: 'Authored the $35/month Medicare insulin cap provision included in the final law.',
        sourceCitation: 'U.S. Senate Roll Call Vote 325, 117th Congress',
      },
      {
        decisionId: 'bsca-2022',
        action: 'Yea',
        contextNote: 'Voted Yea on the Bipartisan Safer Communities Act.',
        sourceCitation: 'U.S. Senate Roll Call Vote 242, 117th Congress',
      },
    ],
  },
  {
    id: 'susan-collins',
    name: 'Susan Collins',
    initials: 'SC',
    currentRole: 'U.S. Senator from Maine',
    chamber: 'Senate',
    stateOrJurisdiction: 'Maine',
    stateCode: 'ME',
    party: 'Republican',
    servingSince: '1997',
    priorPublicOffice: 'Director, Maine Dept. of Professional & Financial Regulation',
    oneLineFocus: 'Bipartisan Senate dealmaking across infrastructure, marriage equality, gun safety, and senior healthcare.',
    primaryTopics: ['Cost of Living & Housing', 'Healthcare', 'Civil Rights & Judiciary'],
    officialBioSource: 'Biographical Directory of the U.S. Congress',
    officialBioUrl: 'https://www.collins.senate.gov/',
    voterMeaning: {
      governingPhilosophy:
        'A moderate Republican appropriator who regularly negotiates bipartisan compromises on infrastructure, gun safety, and social protections while backing traditional GOP tax and judicial priorities.',
      philosophySource: 'Senate Appropriations Committee & Roll Call Records',
      householdImplications: [
        {
          area: 'Taxes & Paychecks',
          summary:
            'Voted for the 2017 Tax Cuts and Jobs Act and co-authored the CARES Act’s Paycheck Protection Program (PPP) for small-business payrolls.',
          sourceNote: 'Public Law 116-136 & H.R. 1 vote',
        },
        {
          area: 'Healthcare & Prescriptions',
          summary:
            'Opposed repealing the ACA in 2017, leads bipartisan diabetes and insulin-cost efforts, and voted against the partisan 2022 reconciliation bill.',
          sourceNote: 'Senate Roll Call Records (115th–117th Congress)',
        },
        {
          area: 'Housing & Cost of Living',
          summary:
            'Co-wrote the 2021 Infrastructure Act bringing broadband, bridge, and heating-assistance grants to rural Maine.',
          sourceNote: 'Public Law 117-58 negotiations',
        },
        {
          area: 'Energy, Tech & Rights',
          summary:
            'Co-authored the Respect for Marriage Act, supported the Bipartisan Safer Communities Act, and backed Electoral Count Act updates.',
          sourceNote: '117th Congress Senate Roll Calls',
        },
      ],
      supporterArguments: [
        {
          point: 'Supporters highlight her record as one of the Senate’s most effective bipartisan negotiators, securing PPP small-business loans and infrastructure investments.',
          attribution: 'Maine State Chamber of Commerce & bipartisan colleagues',
        },
        {
          point: 'Moderate voters appreciate her willingness to cross party lines on marriage equality, ACA protections, and firearm safety.',
          attribution: 'Independent voter coalitions in Maine',
        },
      ],
      criticArguments: [
        {
          point: 'Progressive critics point to her votes to confirm conservative Supreme Court justices who later overturned Roe v. Wade, and her Nay vote on the Inflation Reduction Act.',
          attribution: 'Planned Parenthood Action Fund & Maine Democrats',
        },
        {
          point: 'Conservative critics object to her support for gun-control compromises and federal spending bills.',
          attribution: 'Conservative advocacy groups',
        },
      ],
    },
    decisions: [
      {
        decisionId: 'fra-2023',
        action: 'Yea',
        contextNote: 'Voted Yea on the Fiscal Responsibility Act.',
        sourceCitation: 'U.S. Senate Roll Call Vote 146, 118th Congress',
      },
      {
        decisionId: 'rma-2022',
        action: 'Sponsored',
        contextNote: 'Lead Republican negotiator and Yea vote on the Respect for Marriage Act.',
        sourceCitation: 'U.S. Senate Roll Call Vote 362, 117th Congress',
      },
      {
        decisionId: 'bsca-2022',
        action: 'Yea',
        contextNote: 'Voted Yea on the Bipartisan Safer Communities Act.',
        sourceCitation: 'U.S. Senate Roll Call Vote 242, 117th Congress',
      },
      {
        decisionId: 'iija-2021',
        action: 'Sponsored',
        contextNote: 'Core Group of 10 bipartisan negotiator on the $1.2T Infrastructure Act.',
        sourceCitation: 'U.S. Senate Roll Call Vote 314, 117th Congress',
      },
      {
        decisionId: 'cares-2020',
        action: 'Sponsored',
        contextNote: 'Co-authored the Paycheck Protection Program small-business relief title in the CARES Act.',
        sourceCitation: 'Public Law 116-136',
      },
    ],
  },
  {
    id: 'josh-hawley',
    name: 'Josh Hawley',
    initials: 'JH',
    currentRole: 'U.S. Senator from Missouri',
    chamber: 'Senate',
    stateOrJurisdiction: 'Missouri',
    stateCode: 'MO',
    party: 'Republican',
    servingSince: '2019',
    priorPublicOffice: 'Attorney General of Missouri (2017–2019)',
    oneLineFocus: 'Social-media and Big Tech regulation, economic nationalism, populist labor/antitrust proposals, and social conservatism.',
    primaryTopics: ['Tech & Governance', 'Economy & Taxes', 'Civil Rights & Judiciary'],
    officialBioSource: 'Biographical Directory of the U.S. Congress',
    officialBioUrl: 'https://www.hawley.senate.gov/',
    voterMeaning: {
      governingPhilosophy:
        'A populist conservative who pairs strict social conservatism and opposition to bipartisan leadership deals with sharp attacks on Big Tech, Wall Street, and corporate offshoring.',
      philosophySource: 'U.S. Senate Roll Call Record & Judiciary Statements',
      householdImplications: [
        {
          area: 'Taxes & Paychecks',
          summary:
            'Proposes raising tariffs on Chinese imports, capping credit card interest rates, and expanding child-related tax relief while opposing large federal spending packages.',
          sourceNote: 'Senate floor speeches & legislative proposals',
        },
        {
          area: 'Healthcare & Prescriptions',
          summary:
            'Supported expanding radiation-exposure compensation and voted Yea on the PACT Act for veterans, while opposing the Inflation Reduction Act.',
          sourceNote: 'Senate Roll Call Vote 280 & RECA expansion bills',
        },
        {
          area: 'Housing & Cost of Living',
          summary:
            'Voted Nay on the 2021 Infrastructure Act, 2022 CHIPS Act, and 2023 debt-ceiling agreement, arguing leadership deals protect corporate interests.',
          sourceNote: '117th–118th Congress Senate Roll Calls',
        },
        {
          area: 'Energy, Tech & Rights',
          summary:
            'Co-sponsors bipartisan kids’ online safety and social-media age-limit bills while opposing the Respect for Marriage Act and Bipartisan Safer Communities Act.',
          sourceNote: 'Senate Judiciary & Roll Call archives',
        },
      ],
      supporterArguments: [
        {
          point: 'Supporters praise his tough questioning of tech CEOs, support for child online-safety bills, and advocacy for radiation-exposed Missouri residents.',
          attribution: 'Missouri conservative & consumer safety advocates',
        },
        {
          point: 'Backers value his populist willingness to challenge both corporate lobbyists and GOP leadership compromises.',
          attribution: 'National conservative populist commentators',
        },
      ],
      criticArguments: [
        {
          point: 'Critics highlight his January 6 electoral-vote objections and opposition to bipartisan infrastructure and semiconductor bills.',
          attribution: 'Bipartisan Senate critics & Missouri business chambers',
        },
        {
          point: 'Civil rights and fiscal observers criticize his Nay votes on marriage equality, gun safety, and the 2023 debt-limit compromise.',
          attribution: 'Human Rights Campaign & fiscal policy analysts',
        },
      ],
    },
    decisions: [
      {
        decisionId: 'fra-2023',
        action: 'Nay',
        contextNote: 'Voted Nay on the Fiscal Responsibility Act debt-ceiling compromise.',
        sourceCitation: 'U.S. Senate Roll Call Vote 146, 118th Congress',
      },
      {
        decisionId: 'rma-2022',
        action: 'Nay',
        contextNote: 'Voted Nay on the Respect for Marriage Act.',
        sourceCitation: 'U.S. Senate Roll Call Vote 362, 117th Congress',
      },
      {
        decisionId: 'pact-2022',
        action: 'Yea',
        contextNote: 'Voted Yea on final passage of the PACT Act for veterans.',
        sourceCitation: 'U.S. Senate Roll Call Vote 280, 117th Congress',
      },
      {
        decisionId: 'bsca-2022',
        action: 'Nay',
        contextNote: 'Voted Nay on the Bipartisan Safer Communities Act.',
        sourceCitation: 'U.S. Senate Roll Call Vote 242, 117th Congress',
      },
      {
        decisionId: 'iija-2021',
        action: 'Nay',
        contextNote: 'Voted Nay on the $1.2T Infrastructure Investment and Jobs Act.',
        sourceCitation: 'U.S. Senate Roll Call Vote 314, 117th Congress',
      },
    ],
  },
];

// Place executive & national leaders with editorial portraits near the top of the directory,
// followed by Senate, House, and State Governors.
const mikeJohnson = CORE_POLITICIANS.find((p) => p.id === 'mike-johnson')!;
const bernieSanders = CORE_POLITICIANS.find((p) => p.id === 'bernie-sanders')!;
const remainingCore = CORE_POLITICIANS.filter(
  (p) => p.id !== 'mike-johnson' && p.id !== 'bernie-sanders',
);

const RAW_POLITICIANS: PoliticianBase[] = [
  remainingCore[0], // Donald J. Trump
  remainingCore[1], // JD Vance
  remainingCore[2], // Joe Biden
  KAMALA_HARRIS,    // Kamala Harris
  mikeJohnson,      // Mike Johnson
  bernieSanders,    // Bernie Sanders
  ...remainingCore.slice(3),
  ...MORE_POLITICIANS,
];

export const POLITICIANS: Politician[] = RAW_POLITICIANS.map((official) => {
  const faction = POLITICIAN_FACTIONS[official.id];
  if (!faction) {
    throw new Error(`Missing ideological faction classification for ${official.id}`);
  }
  return {
    ...official,
    ideologyFaction: faction.ideologyFaction,
    factionBasis: faction.factionBasis,
  };
});
