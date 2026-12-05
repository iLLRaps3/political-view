import { PoliticianBase } from '../types/politics';

export const KAMALA_HARRIS: PoliticianBase = {
  id: 'kamala-harris',
  name: 'Kamala Harris',
  initials: 'KH',
  portraitUrl: '/src/assets/images/portrait_kamala_harris_1796480859252.jpg',
  currentRole: '49th Vice President of the United States (2021–2025)',
  chamber: 'Executive',
  stateOrJurisdiction: 'United States (formerly California)',
  stateCode: 'CA',
  party: 'Democratic',
  servingSince: 'Served 2021–2025',
  priorPublicOffice: 'U.S. Senator from California (2017–2021); Attorney General of California',
  oneLineFocus: 'Middle-class tax credits, reproductive-rights protections, Medicare drug negotiation, and clean-energy investments.',
  primaryTopics: ['Healthcare', 'Civil Rights & Judiciary', 'Cost of Living & Housing'],
  officialBioSource: 'Biographical Directory of the U.S. Congress',
  officialBioUrl: 'https://bioguide.congress.gov/',
  voterMeaning: {
    governingPhilosophy:
      'Focuses on expanding the Child Tax Credit and ACA healthcare subsidies, lowering out-of-pocket medical costs, codifying federal abortion access, and investing in small-business startups and clean manufacturing.',
    philosophySource: 'Biden-Harris Administration Record & Senate Roll Call Archive',
    householdImplications: [
      {
        area: 'Taxes & Paychecks',
        summary:
          'Cast tie-breaking votes to enact the 15% corporate minimum tax and backs restoring expanded Child Tax Credits and higher taxes on top earners.',
        sourceNote: 'U.S. Senate Tie-Breaking Votes (117th Congress)',
      },
      {
        area: 'Healthcare & Prescriptions',
        summary:
          'Cast the tie-breaking Yea vote on the Inflation Reduction Act establishing Medicare drug price negotiation and the $35/month Medicare insulin cap.',
        sourceNote: 'Public Law 117-169 Roll Call Vote 325',
      },
      {
        area: 'Housing & Cost of Living',
        summary:
          'Advocates down-payment assistance for first-time homebuyers, federal incentives for new housing construction, and pandemic-era small-business support.',
        sourceNote: 'CARES Act Yea vote & 2024 Economic Policy Proposals',
      },
      {
        area: 'Energy, Tech & Rights',
        summary:
          'Backs clean-energy transition subsidies, federal voting-rights legislation, and restoring nationwide abortion protections.',
        sourceNote: 'Senate Judiciary Record & White House Policy Statements',
      },
    ],
    supporterArguments: [
      {
        point: 'Supporters point to her decisive Senate tie-breaking votes on the Inflation Reduction Act and American Rescue Plan as directly lowering senior drug costs and cutting child poverty during 2021.',
        attribution: 'Democratic congressional leadership & AARP',
      },
      {
        point: 'Backers highlight her consumer-protection settlements as California Attorney General and steadfast defense of reproductive freedom.',
        attribution: 'National Women’s Law Center & California consumer advocates',
      },
    ],
    criticArguments: [
      {
        point: 'Conservative critics hold her jointly responsible for 2021–2022 inflation and southern border crossings during the Biden-Harris administration.',
        attribution: 'Republican National Committee & House oversight committees',
      },
      {
        point: 'Criminal justice reformers criticized some prosecutorial policies from her earlier career as a District Attorney and Attorney General.',
        attribution: 'Criminal justice reform advocates',
      },
    ],
  },
  decisions: [
    {
      decisionId: 'ira-2022',
      action: 'Yea',
      contextNote: 'Cast the decisive tie-breaking 51st Yea vote in the Senate to enact climate credits and Medicare drug negotiation.',
      sourceCitation: 'U.S. Senate Roll Call Vote 325, 117th Congress',
    },
    {
      decisionId: 'cares-2020',
      action: 'Yea',
      contextNote: 'As U.S. Senator from California, voted Yea on the $2.2T CARES Act pandemic relief package.',
      sourceCitation: 'U.S. Senate Roll Call Vote 80, 116th Congress',
    },
    {
      decisionId: 'first-step-2018',
      action: 'Yea',
      contextNote: 'Voted Yea on the bipartisan First Step Act federal sentencing reform.',
      sourceCitation: 'U.S. Senate Roll Call Vote 271, 115th Congress',
    },
    {
      decisionId: 'tcja-2017',
      action: 'Nay',
      contextNote: 'Voted Nay on the 2017 Tax Cuts and Jobs Act.',
      sourceCitation: 'U.S. Senate Roll Call Vote 323, 115th Congress',
    },
  ],
};

export const MORE_POLITICIANS: PoliticianBase[] = [
  {
    id: 'marco-rubio',
    name: 'Marco Rubio',
    initials: 'MR',
    currentRole: 'U.S. Secretary of State (formerly U.S. Senator from Florida)',
    chamber: 'Executive',
    stateOrJurisdiction: 'United States (formerly Florida)',
    stateCode: 'FL',
    party: 'Republican',
    servingSince: '2025 (U.S. Senator 2011–2025)',
    priorPublicOffice: 'Speaker of the Florida House of Representatives (2006–2008)',
    oneLineFocus: 'Strategic competition with China, small-business PPP lending, pro-family tax credits, and conservative foreign policy.',
    primaryTopics: ['Foreign Policy & Trade', 'Economy & Taxes', 'Tech & Governance'],
    officialBioSource: 'Biographical Directory of the U.S. Congress',
    officialBioUrl: 'https://bioguide.congress.gov/',
    voterMeaning: {
      governingPhilosophy:
        'Combines hawkish foreign policy toward China, Iran, and authoritarian regimes in Latin America with pro-business tax cuts and expanded Child Tax Credit proposals for working families.',
      philosophySource: 'U.S. Senate Record & Department of State Confirmation Hearings',
      householdImplications: [
        {
          area: 'Taxes & Paychecks',
          summary:
            'Pushed to double the Child Tax Credit inside the 2017 Tax Cuts and Jobs Act and championed the CARES Act Paycheck Protection Program.',
          sourceNote: 'Public Laws 115-97 and 116-136',
        },
        {
          area: 'Healthcare & Prescriptions',
          summary:
            'Opposed the Inflation Reduction Act’s Medicare price-setting provisions and supports state-level abortion restrictions.',
          sourceNote: 'U.S. Senate Roll Call Vote 325',
        },
        {
          area: 'Housing & Cost of Living',
          summary:
            'Voted Nay on the 2021 Infrastructure Act, 2022 CHIPS Act, and 2023 debt-limit deal, favoring tighter federal spending and industrial reshoring.',
          sourceNote: '117th–118th Congress Senate Roll Calls',
        },
        {
          area: 'Energy, Tech & Rights',
          summary:
            'Sponsored U.S. supply-chain security bills and TikTok/foreign-tech restrictions while voting Nay on the Respect for Marriage Act.',
          sourceNote: 'Senate Intelligence Committee & Roll Call Vote 362',
        },
      ],
      supporterArguments: [
        {
          point: 'Supporters praise his bipartisan creation of the Paycheck Protection Program (PPP), which kept millions on small-business payrolls in 2020.',
          attribution: 'National Federation of Independent Business & Senate Small Business Committee',
        },
        {
          point: 'Foreign-policy backers commend his focus on countering Chinese economic and technological influence.',
          attribution: 'Senate Foreign Relations colleagues',
        },
      ],
      criticArguments: [
        {
          point: 'Critics point to his Nay votes on the Infrastructure Act, CHIPS Act, and Respect for Marriage Act as rejecting bipartisan domestic compromises.',
          attribution: 'Florida Democratic leaders & civil rights groups',
        },
        {
          point: 'Some non-interventionist conservatives question his earlier support for assertive U.S. foreign engagements.',
          attribution: 'Libertarian foreign policy commentators',
        },
      ],
    },
    decisions: [
      {
        decisionId: 'fra-2023',
        action: 'Nay',
        contextNote: 'Voted Nay on the Fiscal Responsibility Act debt-ceiling agreement.',
        sourceCitation: 'U.S. Senate Roll Call Vote 146, 118th Congress',
      },
      {
        decisionId: 'rma-2022',
        action: 'Nay',
        contextNote: 'Voted Nay on the Respect for Marriage Act.',
        sourceCitation: 'U.S. Senate Roll Call Vote 362, 117th Congress',
      },
      {
        decisionId: 'chips-2022',
        action: 'Nay',
        contextNote: 'Voted Nay on final passage, citing insufficient safeguards against companies expanding in China.',
        sourceCitation: 'U.S. Senate Roll Call Vote 271, 117th Congress',
      },
      {
        decisionId: 'cares-2020',
        action: 'Sponsored',
        contextNote: 'Co-authored the Small Business Paycheck Protection Program inside the CARES Act.',
        sourceCitation: 'Public Law 116-136',
      },
      {
        decisionId: 'tcja-2017',
        action: 'Yea',
        contextNote: 'Voted Yea after negotiating an expansion of the refundable Child Tax Credit.',
        sourceCitation: 'U.S. Senate Roll Call Vote 323, 115th Congress',
      },
    ],
  },
  {
    id: 'mitch-mcconnell',
    name: 'Mitch McConnell',
    initials: 'MM',
    currentRole: 'U.S. Senator from Kentucky',
    chamber: 'Senate',
    stateOrJurisdiction: 'Kentucky',
    stateCode: 'KY',
    party: 'Republican',
    servingSince: '1985',
    priorPublicOffice: 'U.S. Senate Republican Leader (2007–2025)',
    oneLineFocus: 'Conservative federal judicial confirmations, 2017 tax cuts, NATO/Ukraine security support, and institutional Senate deals.',
    primaryTopics: ['Civil Rights & Judiciary', 'Economy & Taxes', 'Foreign Policy & Trade'],
    officialBioSource: 'Biographical Directory of the U.S. Congress',
    officialBioUrl: 'https://www.mcconnell.senate.gov/',
    voterMeaning: {
      governingPhilosophy:
        'A long-serving institutional strategist who shaped the federal judiciary and steered the 2017 tax cuts, while backing bipartisan agreements on infrastructure, CHIPS, gun safety, and U.S. security alliances.',
      philosophySource: 'U.S. Senate Roll Call & Republican Leadership Archive',
      householdImplications: [
        {
          area: 'Taxes & Paychecks',
          summary:
            'Engineered passage of the 2017 Tax Cuts and Jobs Act and supports keeping corporate and individual tax rates lower.',
          sourceNote: 'Public Law 115-97',
        },
        {
          area: 'Healthcare & Prescriptions',
          summary:
            'Opposed the Inflation Reduction Act’s drug-pricing rules and backed conservative federal courts that overturned Roe v. Wade.',
          sourceNote: 'Senate Roll Call Vote 325 & judicial confirmation records',
        },
        {
          area: 'Housing & Cost of Living',
          summary:
            'Voted Yea on the 2021 Infrastructure Act (funding Kentucky bridges like the Brent Spence Bridge) and the 2023 Fiscal Responsibility Act.',
          sourceNote: 'Public Laws 117-58 and 118-5',
        },
        {
          area: 'Energy, Tech & Rights',
          summary:
            'Backed the CHIPS Act and Bipartisan Safer Communities Act while voting Nay on the Respect for Marriage Act.',
          sourceNote: '117th Congress Senate Roll Calls',
        },
      ],
      supporterArguments: [
        {
          point: 'Conservatives credit him with reshaping the U.S. Supreme Court and federal appellate courts for a generation alongside delivering the 2017 tax overhaul.',
          attribution: 'Federalist Society & Senate Republican Conference',
        },
        {
          point: 'Bipartisan observers highlight his votes for Kentucky infrastructure, CHIPS, and sustaining U.S. backing for NATO allies.',
          attribution: 'Kentucky Chamber of Commerce & defense policy analysts',
        },
      ],
      criticArguments: [
        {
          point: 'Democrats criticize his blocking of Merrick Garland’s 2016 Supreme Court hearing and his opposition to campaign-finance and voting-rights bills.',
          attribution: 'Senate Democratic Caucus & Brennan Center',
        },
        {
          point: 'Populist conservatives fault his support for Ukraine aid, the Infrastructure Act, and the 2023 debt-ceiling compromise.',
          attribution: 'Populist conservative commentators',
        },
      ],
    },
    decisions: [
      {
        decisionId: 'fra-2023',
        action: 'Yea',
        contextNote: 'Voted Yea on the bipartisan debt-ceiling suspension and spending caps.',
        sourceCitation: 'U.S. Senate Roll Call Vote 146, 118th Congress',
      },
      {
        decisionId: 'rma-2022',
        action: 'Nay',
        contextNote: 'Voted Nay on the Respect for Marriage Act.',
        sourceCitation: 'U.S. Senate Roll Call Vote 362, 117th Congress',
      },
      {
        decisionId: 'chips-2022',
        action: 'Yea',
        contextNote: 'Voted Yea on the CHIPS and Science Act.',
        sourceCitation: 'U.S. Senate Roll Call Vote 271, 117th Congress',
      },
      {
        decisionId: 'bsca-2022',
        action: 'Yea',
        contextNote: 'Backed the bipartisan mental-health and firearm background-check compromise.',
        sourceCitation: 'U.S. Senate Roll Call Vote 242, 117th Congress',
      },
      {
        decisionId: 'iija-2021',
        action: 'Yea',
        contextNote: 'Voted Yea, securing funding for major Kentucky highway and bridge upgrades.',
        sourceCitation: 'U.S. Senate Roll Call Vote 314, 117th Congress',
      },
      {
        decisionId: 'tcja-2017',
        action: 'Yea',
        contextNote: 'Led Senate passage of the 2017 Tax Cuts and Jobs Act.',
        sourceCitation: 'U.S. Senate Roll Call Vote 323, 115th Congress',
      },
    ],
  },
  {
    id: 'rand-paul',
    name: 'Rand Paul',
    initials: 'RP',
    currentRole: 'U.S. Senator from Kentucky',
    chamber: 'Senate',
    stateOrJurisdiction: 'Kentucky',
    stateCode: 'KY',
    party: 'Republican',
    servingSince: '2011',
    priorPublicOffice: 'Ophthalmologist',
    oneLineFocus: 'Libertarian-leaning opposition to federal deficits, foreign interventions, surveillance powers, and omnibus spending.',
    primaryTopics: ['Economy & Taxes', 'Foreign Policy & Trade', 'Tech & Governance'],
    officialBioSource: 'Biographical Directory of the U.S. Congress',
    officialBioUrl: 'https://www.paul.senate.gov/',
    voterMeaning: {
      governingPhilosophy:
        'A fiscal and constitutional libertarian who routinely opposes bipartisan spending bills—even popular veterans and infrastructure packages—unless paired with offsetting budget cuts, while championing privacy and non-interventionist foreign policy.',
      philosophySource: 'U.S. Senate Floor Record & Annual "Festivus" Waste Reports',
      householdImplications: [
        {
          area: 'Taxes & Paychecks',
          summary:
            'Voted for the 2017 tax cuts and advocates steep federal spending reductions and balanced-budget rules to curb inflation and debt.',
          sourceNote: 'H.R. 1 Yea vote & Senate Budget proposals',
        },
        {
          area: 'Healthcare & Prescriptions',
          summary:
            'Opposed COVID-19 mandates and voted against the PACT Act and Inflation Reduction Act over deficit-financing rules.',
          sourceNote: 'U.S. Senate Roll Call Votes 280 & 325',
        },
        {
          area: 'Housing & Cost of Living',
          summary:
            'Voted Nay on the 2021 Infrastructure Act, 2022 CHIPS Act, and 2023 Fiscal Responsibility Act, demanding larger spending cuts.',
          sourceNote: '117th–118th Congress Senate Roll Calls',
        },
        {
          area: 'Energy, Tech & Rights',
          summary:
            'Strongly opposes warrantless government surveillance (FISA Section 702) and U.S. military aid overseas, while supporting criminal-justice reform.',
          sourceNote: 'First Step Act Yea vote & Senate Judiciary record',
        },
      ],
      supporterArguments: [
        {
          point: 'Libertarian and fiscal conservatives praise his consistency in demanding every federal spending bill be paid for with real budget cuts.',
          attribution: 'FreedomWorks & Republican Liberty Caucus',
        },
        {
          point: 'Civil libertarians across parties commend his opposition to warrantless surveillance and endless foreign wars.',
          attribution: 'Bipartisan privacy coalitions',
        },
      ],
      criticArguments: [
        {
          point: 'Critics fault his Nay votes on the PACT Act for toxic-exposed veterans, Infrastructure Act, and debt-limit compromises.',
          attribution: 'Veterans service organizations & Kentucky municipal leaders',
        },
        {
          point: 'Defense hawks argue his opposition to foreign aid weakens U.S. deterrence and allies.',
          attribution: 'Traditional GOP national security lawmakers',
        },
      ],
    },
    decisions: [
      {
        decisionId: 'fra-2023',
        action: 'Nay',
        contextNote: 'Voted Nay, proposing deeper balanced-budget spending cuts instead.',
        sourceCitation: 'U.S. Senate Roll Call Vote 146, 118th Congress',
      },
      {
        decisionId: 'pact-2022',
        action: 'Nay',
        contextNote: 'One of 11 Senators voting Nay, arguing mandatory VA spending lacked budget offsets.',
        sourceCitation: 'U.S. Senate Roll Call Vote 280, 117th Congress',
      },
      {
        decisionId: 'chips-2022',
        action: 'Nay',
        contextNote: 'Voted Nay against federal subsidies for private semiconductor firms.',
        sourceCitation: 'U.S. Senate Roll Call Vote 271, 117th Congress',
      },
      {
        decisionId: 'iija-2021',
        action: 'Nay',
        contextNote: 'Voted Nay on the $1.2T Infrastructure Investment and Jobs Act.',
        sourceCitation: 'U.S. Senate Roll Call Vote 314, 117th Congress',
      },
      {
        decisionId: 'first-step-2018',
        action: 'Yea',
        contextNote: 'Voted Yea on bipartisan federal sentencing and prison reform.',
        sourceCitation: 'U.S. Senate Roll Call Vote 271, 115th Congress',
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
    id: 'cory-booker',
    name: 'Cory Booker',
    initials: 'CB',
    currentRole: 'U.S. Senator from New Jersey',
    chamber: 'Senate',
    stateOrJurisdiction: 'New Jersey',
    stateCode: 'NJ',
    party: 'Democratic',
    servingSince: '2013',
    priorPublicOffice: 'Mayor of Newark, New Jersey (2006–2013)',
    oneLineFocus: 'Criminal-justice reform, baby bonds for wealth equity, Gateway rail infrastructure, and voting rights.',
    primaryTopics: ['Civil Rights & Judiciary', 'Cost of Living & Housing', 'Economy & Taxes'],
    officialBioSource: 'Biographical Directory of the U.S. Congress',
    officialBioUrl: 'https://www.booker.senate.gov/',
    voterMeaning: {
      governingPhilosophy:
        'A coalition-building Democrat who co-authored the bipartisan First Step Act and Opportunity Zones while championing civil-rights expansions, youth savings accounts ("baby bonds"), and Northeast rail investments.',
      philosophySource: 'U.S. Senate Judiciary & Agriculture Committee Records',
      householdImplications: [
        {
          area: 'Taxes & Paychecks',
          summary:
            'Supports expanding the Child Tax Credit, lifting the SALT cap for New Jersey taxpayers, and establishing federal "baby bond" savings accounts.',
          sourceNote: 'American Opportunity Accounts Act & TCJA Nay vote',
        },
        {
          area: 'Healthcare & Prescriptions',
          summary:
            'Voted Yea on the Inflation Reduction Act’s drug-price reforms and leads maternal-health equity legislation.',
          sourceNote: 'Public Law 117-169 & Momnibus Act filings',
        },
        {
          area: 'Housing & Cost of Living',
          summary:
            'Secured major federal transit funding for the Hudson Tunnel / Gateway project through the Infrastructure Act and backs tenant tax credits.',
          sourceNote: 'Public Law 117-58',
        },
        {
          area: 'Energy, Tech & Rights',
          summary:
            'Co-authored the First Step Act criminal-justice overhaul and voted Yea on the CHIPS Act, Safer Communities Act, and Respect for Marriage Act.',
          sourceNote: '115th–118th Congress Senate Roll Calls',
        },
      ],
      supporterArguments: [
        {
          point: 'Supporters praise his bipartisan partnership with Republicans to enact the First Step Act and secure long-delayed Northeast rail infrastructure.',
          attribution: 'New Jersey labor unions & criminal justice reform coalitions',
        },
        {
          point: 'Civil rights advocates highlight his leadership on police accountability, cannabis reform, and marriage equality.',
          attribution: 'NAACP Legal Defense Fund',
        },
      ],
      criticArguments: [
        {
          point: 'Fiscal conservatives argue his baby-bonds and social spending proposals would significantly expand federal outlays.',
          attribution: 'Tax Foundation & Senate GOP Budget analyses',
        },
        {
          point: 'Some progressive activists critiqued his earlier support for Opportunity Zones and ties to regional industries.',
          attribution: 'Progressive urban-policy researchers',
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
        action: 'Yea',
        contextNote: 'Voted Yea on the Respect for Marriage Act.',
        sourceCitation: 'U.S. Senate Roll Call Vote 362, 117th Congress',
      },
      {
        decisionId: 'chips-2022',
        action: 'Yea',
        contextNote: 'Voted Yea on the CHIPS and Science Act.',
        sourceCitation: 'U.S. Senate Roll Call Vote 271, 117th Congress',
      },
      {
        decisionId: 'bsca-2022',
        action: 'Yea',
        contextNote: 'Voted Yea on the Bipartisan Safer Communities Act.',
        sourceCitation: 'U.S. Senate Roll Call Vote 242, 117th Congress',
      },
      {
        decisionId: 'first-step-2018',
        action: 'Sponsored',
        contextNote: 'Key Senate Democratic architect of the bipartisan First Step Act.',
        sourceCitation: 'Public Law 115-391',
      },
    ],
  },
  {
    id: 'tim-scott',
    name: 'Tim Scott',
    initials: 'TS',
    currentRole: 'U.S. Senator from South Carolina',
    chamber: 'Senate',
    stateOrJurisdiction: 'South Carolina',
    stateCode: 'SC',
    party: 'Republican',
    servingSince: '2013',
    priorPublicOffice: 'U.S. Representative from South Carolina (2011–2013)',
    oneLineFocus: 'Opportunity Zone tax incentives, school choice, banking deregulation, and traditional conservative social policy.',
    primaryTopics: ['Economy & Taxes', 'Cost of Living & Housing', 'Civil Rights & Judiciary'],
    officialBioSource: 'Biographical Directory of the U.S. Congress',
    officialBioUrl: 'https://www.scott.senate.gov/',
    voterMeaning: {
      governingPhilosophy:
        'Chairs Senate Banking Republicans and emphasizes market-driven economic development—most notably Opportunity Zones in the 2017 tax overhaul—alongside school choice and conservative judicial appointments.',
      philosophySource: 'Senate Banking Committee & U.S. Senate Roll Call Records',
      householdImplications: [
        {
          area: 'Taxes & Paychecks',
          summary:
            'Helped craft the 2017 Tax Cuts and Jobs Act, creating Opportunity Zone capital-gains incentives for distressed neighborhoods and expanding the standard deduction.',
          sourceNote: 'Public Law 115-97',
        },
        {
          area: 'Healthcare & Prescriptions',
          summary:
            'Opposed the Inflation Reduction Act’s Medicare price controls and supports conservative limits on federal abortion funding.',
          sourceNote: 'Senate Roll Call Vote 325',
        },
        {
          area: 'Housing & Cost of Living',
          summary:
            'Proposes expanding housing supply by easing local zoning and federal banking regulations rather than direct federal rent subsidies.',
          sourceNote: 'Senate Banking Committee legislative agenda',
        },
        {
          area: 'Energy, Tech & Rights',
          summary:
            'Voted Yea on the First Step Act criminal-justice overhaul while opposing the Bipartisan Safer Communities Act, Respect for Marriage Act, and CHIPS Act.',
          sourceNote: '115th–117th Congress Senate Roll Calls',
        },
      ],
      supporterArguments: [
        {
          point: 'Supporters credit his Opportunity Zones policy with attracting private real-estate and business capital into low-income census tracts.',
          attribution: 'Economic Innovation Group & South Carolina business leaders',
        },
        {
          point: 'Conservatives praise his advocacy for educational choice and steady leadership on Senate Banking.',
          attribution: 'Heritage Foundation & Senate Republican Conference',
        },
      ],
      criticArguments: [
        {
          point: 'Independent policy audits found Opportunity Zone tax breaks disproportionately benefited high-return luxury developments rather than distressed residents.',
          attribution: 'Brookings Institution & Urban Institute studies',
        },
        {
          point: 'Civil rights and gun-safety groups criticize his Nay votes on the Safer Communities Act, Respect for Marriage Act, and federal voting-rights bills.',
          attribution: 'NAACP & Everytown for Gun Safety',
        },
      ],
    },
    decisions: [
      {
        decisionId: 'rma-2022',
        action: 'Nay',
        contextNote: 'Voted Nay on the Respect for Marriage Act.',
        sourceCitation: 'U.S. Senate Roll Call Vote 362, 117th Congress',
      },
      {
        decisionId: 'chips-2022',
        action: 'Nay',
        contextNote: 'Voted Nay on final passage of the CHIPS and Science Act.',
        sourceCitation: 'U.S. Senate Roll Call Vote 271, 117th Congress',
      },
      {
        decisionId: 'bsca-2022',
        action: 'Nay',
        contextNote: 'Voted Nay on the Bipartisan Safer Communities Act.',
        sourceCitation: 'U.S. Senate Roll Call Vote 242, 117th Congress',
      },
      {
        decisionId: 'first-step-2018',
        action: 'Yea',
        contextNote: 'Voted Yea on the First Step Act criminal-justice reform.',
        sourceCitation: 'U.S. Senate Roll Call Vote 271, 115th Congress',
      },
      {
        decisionId: 'tcja-2017',
        action: 'Sponsored',
        contextNote: 'Voted Yea and authored the Opportunity Zones provision in the 2017 tax overhaul.',
        sourceCitation: 'Public Law 115-97',
      },
    ],
  },
  {
    id: 'john-fetterman',
    name: 'John Fetterman',
    initials: 'JF',
    currentRole: 'U.S. Senator from Pennsylvania',
    chamber: 'Senate',
    stateOrJurisdiction: 'Pennsylvania',
    stateCode: 'PA',
    party: 'Democratic',
    servingSince: '2023',
    priorPublicOffice: 'Lieutenant Governor of Pennsylvania (2019–2023); Mayor of Braddock',
    oneLineFocus: 'Union labor protections, farm/nutrition support, domestic steel/manufacturing, and assertive support for Israel.',
    primaryTopics: ['Economy & Taxes', 'Cost of Living & Housing', 'Foreign Policy & Trade'],
    officialBioSource: 'Biographical Directory of the U.S. Congress',
    officialBioUrl: 'https://www.fetterman.senate.gov/',
    voterMeaning: {
      governingPhilosophy:
        'A Rust Belt Democrat combining strong support for labor unions, higher minimum wages, and protecting SNAP food aid with willingness to break from progressive orthodoxy on border security, energy, and Israel.',
      philosophySource: '118th–119th Congress U.S. Senate Roll Call Record',
      householdImplications: [
        {
          area: 'Taxes & Paychecks',
          summary:
            'Backs raising taxes on corporations and top earners, strengthening union bargaining power, and keeping U.S. Steel domestic.',
          sourceNote: 'Senate floor statements & PRO Act co-sponsorship',
        },
        {
          area: 'Healthcare & Prescriptions',
          summary:
            'Supports expanding ACA coverage, mental-health access, and capping insulin and prescription drug costs for all households.',
          sourceNote: 'Senate campaign & HELP Committee record',
        },
        {
          area: 'Housing & Cost of Living',
          summary:
            'Voted Nay on the 2023 Fiscal Responsibility Act specifically to oppose expanding SNAP food-assistance work requirements.',
          sourceNote: 'U.S. Senate Roll Call Vote 146 (118th Congress)',
        },
        {
          area: 'Energy, Tech & Rights',
          summary:
            'Supports Pennsylvania natural gas jobs alongside clean-energy incentives, reproductive rights, and stricter tech/social-media safeguards.',
          sourceNote: 'Pennsylvania energy & Senate committee statements',
        },
      ],
      supporterArguments: [
        {
          point: 'Supporters appreciate his blue-collar focus on Pennsylvania union manufacturing, protecting SNAP nutrition aid, and unscripted candor.',
          attribution: 'United Steelworkers & Pennsylvania labor coalitions',
        },
        {
          point: 'Bipartisan observers note his independent streak on border enforcement and U.S.-Israel policy.',
          attribution: 'Moderate congressional observers',
        },
      ],
      criticArguments: [
        {
          point: 'Progressive activists criticize his strong backing of Israeli military operations and support for Pennsylvania natural gas/fracking.',
          attribution: 'Progressive anti-war & climate groups',
        },
        {
          point: 'Conservatives criticize his Nay vote on the 2023 debt-limit compromise and support for union and spending mandates.',
          attribution: 'Pennsylvania Republican Party',
        },
      ],
    },
    decisions: [
      {
        decisionId: 'fra-2023',
        action: 'Nay',
        contextNote: 'Voted Nay, objecting to tighter SNAP food-assistance work requirements in the debt-limit deal.',
        sourceCitation: 'U.S. Senate Roll Call Vote 146, 118th Congress',
      },
    ],
  },
  {
    id: 'mitt-romney',
    name: 'Mitt Romney',
    initials: 'MR',
    currentRole: 'U.S. Senator from Utah (2019–2025)',
    chamber: 'Senate',
    stateOrJurisdiction: 'Utah',
    stateCode: 'UT',
    party: 'Republican',
    servingSince: 'Served 2019–2025',
    priorPublicOffice: 'Governor of Massachusetts (2003–2007); 2012 GOP Presidential Nominee',
    oneLineFocus: 'Bipartisan infrastructure and marriage compromises, deficit reduction, child-allowance proposals, and traditional GOP foreign policy.',
    primaryTopics: ['Cost of Living & Housing', 'Economy & Taxes', 'Foreign Policy & Trade'],
    officialBioSource: 'Biographical Directory of the U.S. Congress',
    officialBioUrl: 'https://bioguide.congress.gov/',
    voterMeaning: {
      governingPhilosophy:
        'A traditional center-right Republican who helped broker major bipartisan Senate bills (Infrastructure, CHIPS, Gun Safety, Respect for Marriage) while emphasizing long-term debt control and pro-family cash allowances.',
      philosophySource: '116th–118th Congress Senate Record',
      householdImplications: [
        {
          area: 'Taxes & Paychecks',
          summary:
            'Proposed a deficit-neutral Family Security Act providing monthly child allowances funded by consolidating existing tax credits.',
          sourceNote: 'Family Security Act legislative filings',
        },
        {
          area: 'Healthcare & Prescriptions',
          summary:
            'Opposed the Inflation Reduction Act’s partisan reconciliation process while having enacted Massachusetts’ state health-exchange model as Governor.',
          sourceNote: 'Senate Roll Call Vote 325 & MA Chapter 58',
        },
        {
          area: 'Housing & Cost of Living',
          summary:
            'Helped negotiate the $1.2T Infrastructure Act and voted Yea on the 2023 Fiscal Responsibility Act.',
          sourceNote: 'Public Laws 117-58 and 118-5',
        },
        {
          area: 'Energy, Tech & Rights',
          summary:
            'Voted Yea on the CHIPS Act, Respect for Marriage Act, and Bipartisan Safer Communities Act, while voting Nay on the PACT Act over budget rules.',
          sourceNote: '117th Congress Senate Roll Calls',
        },
      ],
      supporterArguments: [
        {
          point: 'Supporters praise his willingness to cross party lines to deliver bipartisan infrastructure, chip manufacturing, and marriage protections.',
          attribution: 'Bipartisan Problem Solvers & Utah business groups',
        },
        {
          point: 'Independent observers highlight his focus on Social Security/Medicare solvency and institutional norms.',
          attribution: 'Committee for a Responsible Federal Budget',
        },
      ],
      criticArguments: [
        {
          point: 'Populist conservatives criticize his impeachment votes against Donald Trump and frequent cooperation with Senate Democrats.',
          attribution: 'Utah GOP conservative wing',
        },
        {
          point: 'Veterans advocates criticized his Nay vote on the 2022 PACT Act.',
          attribution: 'Veterans of Foreign Wars',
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
        action: 'Yea',
        contextNote: 'Voted Yea to codify federal recognition of same-sex and interracial marriages.',
        sourceCitation: 'U.S. Senate Roll Call Vote 362, 117th Congress',
      },
      {
        decisionId: 'pact-2022',
        action: 'Nay',
        contextNote: 'Voted Nay on final passage due to concerns over mandatory spending classification.',
        sourceCitation: 'U.S. Senate Roll Call Vote 280, 117th Congress',
      },
      {
        decisionId: 'chips-2022',
        action: 'Yea',
        contextNote: 'Voted Yea on the CHIPS and Science Act.',
        sourceCitation: 'U.S. Senate Roll Call Vote 271, 117th Congress',
      },
      {
        decisionId: 'iija-2021',
        action: 'Sponsored',
        contextNote: 'Core Group of 10 bipartisan negotiator on the Infrastructure Investment and Jobs Act.',
        sourceCitation: 'U.S. Senate Roll Call Vote 314, 117th Congress',
      },
    ],
  },
  {
    id: 'nancy-pelosi',
    name: 'Nancy Pelosi',
    initials: 'NP',
    currentRole: 'Speaker Emerita & U.S. Representative (California 11th)',
    chamber: 'House',
    stateOrJurisdiction: 'California (11th District)',
    stateCode: 'CA',
    party: 'Democratic',
    servingSince: '1987',
    priorPublicOffice: 'Speaker of the U.S. House of Representatives (2007–2011; 2019–2023)',
    oneLineFocus: 'ACA healthcare architecture, climate and semiconductor legislation, and disciplined Democratic House coalitions.',
    primaryTopics: ['Healthcare', 'Climate & Energy', 'Economy & Taxes'],
    officialBioSource: 'Biographical Directory of the U.S. Congress',
    officialBioUrl: 'https://pelosi.house.gov/',
    voterMeaning: {
      governingPhilosophy:
        'A historic House Speaker who unified narrow Democratic majorities to enact the Affordable Care Act, CARES Act, Infrastructure Act, CHIPS Act, and Inflation Reduction Act.',
      philosophySource: 'Office of the House Clerk & Congress.gov',
      householdImplications: [
        {
          area: 'Taxes & Paychecks',
          summary:
            'Opposed the 2017 tax cuts while steering pandemic stimulus, expanded Child Tax Credits, and the 15% corporate minimum tax through the House.',
          sourceNote: '115th–117th Congress House Roll Calls',
        },
        {
          area: 'Healthcare & Prescriptions',
          summary:
            'Central architect of House passage of the Affordable Care Act (2010) and the 2022 Medicare drug negotiation and $35 insulin caps.',
          sourceNote: 'Public Laws 111-148 and 117-169',
        },
        {
          area: 'Housing & Cost of Living',
          summary:
            'Guided House passage of the $1.2T Infrastructure Act and voted Yea on the 2023 debt-limit compromise.',
          sourceNote: 'Public Laws 117-58 and 118-5',
        },
        {
          area: 'Energy, Tech & Rights',
          summary:
            'Passed the CHIPS and Science Act, Respect for Marriage Act, and Bipartisan Safer Communities Act in the House.',
          sourceNote: '117th Congress House Clerk Records',
        },
      ],
      supporterArguments: [
        {
          point: 'Supporters credit her unmatched vote-counting skill for passing the ACA, clean-energy subsidies, and bipartisan infrastructure with tiny majorities.',
          attribution: 'House Democratic Caucus & Congressional historians',
        },
        {
          point: 'Healthcare advocates highlight decades of work lowering Medicare prescription costs and protecting pre-existing condition coverage.',
          attribution: 'Families USA',
        },
      ],
      criticArguments: [
        {
          point: 'Republicans criticize her partisan legislative tactics and argue Democratic spending bills expanded federal debt and inflation.',
          attribution: 'House Republican Leadership',
        },
        {
          point: 'Ethics watchdogs and lawmakers across parties have scrutinized congressional stock-trading disclosures involving her household.',
          attribution: 'Campaign Legal Center & congressional ethics advocates',
        },
      ],
    },
    decisions: [
      {
        decisionId: 'fra-2023',
        action: 'Yea',
        contextNote: 'Voted Yea on the Fiscal Responsibility Act debt-ceiling compromise.',
        sourceCitation: 'U.S. House Roll Call Vote 243, 118th Congress',
      },
      {
        decisionId: 'rma-2022',
        action: 'Yea',
        contextNote: 'Presided over final House passage and voted Yea on the Respect for Marriage Act.',
        sourceCitation: 'U.S. House Roll Call Vote 513, 117th Congress',
      },
      {
        decisionId: 'ira-2022',
        action: 'Yea',
        contextNote: 'Led House passage of the Inflation Reduction Act.',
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
        action: 'Yea',
        contextNote: 'Led House passage of the $1.2T Infrastructure Investment and Jobs Act.',
        sourceCitation: 'U.S. House Roll Call Vote 369, 117th Congress',
      },
    ],
  },
  {
    id: 'steve-scalise',
    name: 'Steve Scalise',
    initials: 'SS',
    currentRole: 'U.S. House Majority Leader',
    chamber: 'House',
    stateOrJurisdiction: 'Louisiana (1st District)',
    stateCode: 'LA',
    party: 'Republican',
    servingSince: '2008',
    priorPublicOffice: 'Louisiana State Senator (2008); State Representative (1996–2008)',
    oneLineFocus: 'Domestic oil and gas production, extending 2017 tax cuts, and managing the House Republican floor schedule.',
    primaryTopics: ['Climate & Energy', 'Economy & Taxes', 'Healthcare'],
    officialBioSource: 'Biographical Directory of the U.S. Congress',
    officialBioUrl: 'https://scalise.house.gov/',
    voterMeaning: {
      governingPhilosophy:
        'A conservative House Republican leader focused on expanding Gulf Coast oil, gas, and LNG production, preserving 2017 tax cuts, and coordinating House GOP majorities.',
      philosophySource: 'Office of the House Majority Leader & Clerk Roll Calls',
      householdImplications: [
        {
          area: 'Taxes & Paychecks',
          summary:
            'Championed the 2017 Tax Cuts and Jobs Act and leads House GOP efforts to extend lower income and small-business tax rates.',
          sourceNote: 'H.R. 1 Yea vote & House GOP leadership agenda',
        },
        {
          area: 'Healthcare & Prescriptions',
          summary:
            'Opposed the ACA and Inflation Reduction Act, favoring market-based health plans and FDA drug-approval streamlining.',
          sourceNote: 'House Clerk Roll Call Votes',
        },
        {
          area: 'Housing & Cost of Living',
          summary:
            'Voted Nay on the 2021 Infrastructure Act and 2022 CHIPS Act, while voting Yea on the 2023 debt-limit spending caps.',
          sourceNote: 'House Clerk Roll Call Votes (117th–118th Congress)',
        },
        {
          area: 'Energy, Tech & Rights',
          summary:
            'Authored H.R. 1 (Lower Energy Costs Act of 2023) to speed fossil-fuel permitting and opposed gun restrictions and the Respect for Marriage Act.',
          sourceNote: '118th Congress House Energy Bills',
        },
      ],
      supporterArguments: [
        {
          point: 'Supporters praise his defense of Louisiana energy workers, small-business tax cuts, and steady floor coordination.',
          attribution: 'Louisiana Oil & Gas Association & House GOP Conference',
        },
        {
          point: 'Backers highlight his Yea vote on the 2023 Fiscal Responsibility Act to cap federal spending.',
          attribution: 'Fiscal policy observers',
        },
      ],
      criticArguments: [
        {
          point: 'Environmental groups argue his energy permitting bills prioritize fossil-fuel profits over climate targets.',
          attribution: 'League of Conservation Voters',
        },
        {
          point: 'Democratic leaders point to his opposition to the Infrastructure Act, CHIPS Act, and Respect for Marriage Act.',
          attribution: 'House Democratic Caucus',
        },
      ],
    },
    decisions: [
      {
        decisionId: 'fra-2023',
        action: 'Yea',
        contextNote: 'Voted Yea on the Fiscal Responsibility Act.',
        sourceCitation: 'U.S. House Roll Call Vote 243, 118th Congress',
      },
      {
        decisionId: 'chips-2022',
        action: 'Nay',
        contextNote: 'Voted Nay on the CHIPS and Science Act.',
        sourceCitation: 'U.S. House Roll Call Vote 404, 117th Congress',
      },
      {
        decisionId: 'iija-2021',
        action: 'Nay',
        contextNote: 'Voted Nay on the Infrastructure Investment and Jobs Act.',
        sourceCitation: 'U.S. House Roll Call Vote 369, 117th Congress',
      },
      {
        decisionId: 'tcja-2017',
        action: 'Yea',
        contextNote: 'Helped whip House passage of the 2017 Tax Cuts and Jobs Act.',
        sourceCitation: 'U.S. House Roll Call Vote 699, 115th Congress',
      },
    ],
  },
  {
    id: 'marjorie-taylor-greene',
    name: 'Marjorie Taylor Greene',
    initials: 'MG',
    currentRole: 'U.S. Representative (Georgia 14th)',
    chamber: 'House',
    stateOrJurisdiction: 'Georgia (14th District)',
    stateCode: 'GA',
    party: 'Republican',
    servingSince: '2021',
    oneLineFocus: 'Populist opposition to bipartisan spending compromises, foreign aid, and federal climate/social mandates.',
    primaryTopics: ['Economy & Taxes', 'Foreign Policy & Trade', 'Civil Rights & Judiciary'],
    officialBioSource: 'Biographical Directory of the U.S. Congress',
    officialBioUrl: 'https://greene.house.gov/',
    voterMeaning: {
      governingPhilosophy:
        'An outspoken populist conservative who opposes bipartisan spending bills, debt-limit compromises, and Ukraine aid while using House floor procedures to push hardline budget and border demands.',
      philosophySource: 'House Clerk Roll Call Records (117th–119th Congress)',
      householdImplications: [
        {
          area: 'Taxes & Paychecks',
          summary:
            'Opposes federal spending increases and foreign aid packages, arguing taxpayer dollars should stay domestic.',
          sourceNote: 'House Clerk Roll Calls & Appropriations amendments',
        },
        {
          area: 'Healthcare & Prescriptions',
          summary:
            'Opposed COVID-19 mandates and voted Nay on the Inflation Reduction Act.',
          sourceNote: '117th Congress House Roll Calls',
        },
        {
          area: 'Housing & Cost of Living',
          summary:
            'Voted Nay on the Infrastructure Act, CHIPS Act, and 2023 Fiscal Responsibility Act.',
          sourceNote: 'House Clerk Roll Call Records',
        },
        {
          area: 'Energy, Tech & Rights',
          summary:
            'Opposes federal clean-energy subsidies, firearm restrictions, and the Respect for Marriage Act.',
          sourceNote: 'House Clerk Roll Calls (H.R. 8404 & S. 2938)',
        },
      ],
      supporterArguments: [
        {
          point: 'Supporters praise her willingness to challenge leadership in both parties, oppose foreign aid, and demand zero-compromise spending cuts.',
          attribution: 'America First grassroots organizations',
        },
        {
          point: 'Constituents value her vocal opposition to pandemic mandates and federal agency overreach.',
          attribution: 'Northwest Georgia conservative groups',
        },
      ],
      criticArguments: [
        {
          point: 'Critics across both parties note her frequent Nay votes on bipartisan bills—including infrastructure and debt-ceiling deals—and history of divisive rhetoric.',
          attribution: 'House Democratic and moderate Republican lawmakers',
        },
        {
          point: 'Policy observers note few of her standalone bills advance through committee to become law.',
          attribution: 'Congress.gov legislative tracking records',
        },
      ],
    },
    decisions: [
      {
        decisionId: 'fra-2023',
        action: 'Nay',
        contextNote: 'Voted Nay on the Fiscal Responsibility Act.',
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
        contextNote: 'Voted Nay on the CHIPS and Science Act.',
        sourceCitation: 'U.S. House Roll Call Vote 404, 117th Congress',
      },
      {
        decisionId: 'iija-2021',
        action: 'Nay',
        contextNote: 'Voted Nay on the Infrastructure Investment and Jobs Act.',
        sourceCitation: 'U.S. House Roll Call Vote 369, 117th Congress',
      },
    ],
  },
  {
    id: 'ilhan-omar',
    name: 'Ilhan Omar',
    initials: 'IO',
    currentRole: 'U.S. Representative (Minnesota 5th)',
    chamber: 'House',
    stateOrJurisdiction: 'Minnesota (5th District)',
    stateCode: 'MN',
    party: 'Democratic',
    servingSince: '2019',
    priorPublicOffice: 'Minnesota State Representative (2017–2019)',
    oneLineFocus: 'Universal school meals, student-debt cancellation, Medicare for All, and human-rights conditions on foreign aid.',
    primaryTopics: ['Cost of Living & Housing', 'Foreign Policy & Trade', 'Civil Rights & Judiciary'],
    officialBioSource: 'Biographical Directory of the U.S. Congress',
    officialBioUrl: 'https://omar.house.gov/',
    voterMeaning: {
      governingPhilosophy:
        'A Congressional Progressive Caucus leader who advocates universal social programs—including free school meals and public housing—while balancing progressive policy pressure with pragmatic votes to avoid economic default.',
      philosophySource: 'House Clerk Roll Calls & Congressional Progressive Caucus',
      householdImplications: [
        {
          area: 'Taxes & Paychecks',
          summary:
            'Supports higher taxes on top earners, student loan forgiveness, and expanding the Child Tax Credit.',
          sourceNote: 'House Education & Workforce Committee record',
        },
        {
          area: 'Healthcare & Prescriptions',
          summary:
            'Co-sponsors Medicare for All and voted Yea on the Inflation Reduction Act’s $35 Medicare insulin cap.',
          sourceNote: 'House Roll Call Vote 420 (117th Congress)',
        },
        {
          area: 'Housing & Cost of Living',
          summary:
            'Authored the Homes for All Act and Universal School Meals Program Act; voted Yea on the 2023 Fiscal Responsibility Act to prevent default despite criticizing work requirements.',
          sourceNote: 'U.S. House Roll Call Vote 243 (118th Congress)',
        },
        {
          area: 'Energy, Tech & Rights',
          summary:
            'Voted Yea on the CHIPS Act and Respect for Marriage Act, while voting Nay on the 2021 Infrastructure bill alongside 5 other progressives pressing for paired social investments.',
          sourceNote: '117th Congress House Clerk Roll Calls',
        },
      ],
      supporterArguments: [
        {
          point: 'Supporters praise her advocacy for universal school meals, affordable housing, and consistent human-rights scrutiny of U.S. arms sales.',
          attribution: 'Minnesota progressive coalitions & housing advocates',
        },
        {
          point: 'Pragmatic Democrats noted her 2023 vote on the debt-ceiling deal as prioritizing household stability over ideological purity.',
          attribution: 'House Democratic observers',
        },
      ],
      criticArguments: [
        {
          point: 'Critics across both parties have sharply contested her foreign-policy rhetoric and opposition to certain U.S. security assistance packages.',
          attribution: 'House Republican leaders & pro-Israel advocacy groups',
        },
        {
          point: 'Moderates criticized her 2021 Nay vote on the bipartisan Infrastructure Act.',
          attribution: 'Building trades unions & centrist Democrats',
        },
      ],
    },
    decisions: [
      {
        decisionId: 'fra-2023',
        action: 'Yea',
        contextNote: 'Voted Yea to avert a federal default despite expressing reservations over spending caps.',
        sourceCitation: 'U.S. House Roll Call Vote 243, 118th Congress',
      },
      {
        decisionId: 'rma-2022',
        action: 'Yea',
        contextNote: 'Voted Yea on the Respect for Marriage Act.',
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
        action: 'Nay',
        contextNote: 'One of 6 House Democrats voting Nay, urging simultaneous passage of the Build Back Better package.',
        sourceCitation: 'U.S. House Roll Call Vote 369, 117th Congress',
      },
    ],
  },
  {
    id: 'thomas-massie',
    name: 'Thomas Massie',
    initials: 'TM',
    currentRole: 'U.S. Representative (Kentucky 4th)',
    chamber: 'House',
    stateOrJurisdiction: 'Kentucky (4th District)',
    stateCode: 'KY',
    party: 'Republican',
    servingSince: '2012',
    priorPublicOffice: 'Lewis County Judge-Executive',
    oneLineFocus: 'Constitutional originalism, opposition to omnibus debt bills, digital privacy, and local agriculture freedom.',
    primaryTopics: ['Economy & Taxes', 'Tech & Governance', 'Civil Rights & Judiciary'],
    officialBioSource: 'Biographical Directory of the U.S. Congress',
    officialBioUrl: 'https://massie.house.gov/',
    voterMeaning: {
      governingPhilosophy:
        'A libertarian-constitutionalist engineer in Congress who routinely opposes large bipartisan spending bills, emergency mandates, and surveillance renewals regardless of which party leads the House.',
      philosophySource: 'House Clerk Roll Call Archive',
      householdImplications: [
        {
          area: 'Taxes & Paychecks',
          summary:
            'Supported the 2017 tax cuts while opposing pandemic stimulus and debt-limit compromises he views as fueling inflation.',
          sourceNote: 'House Roll Call Records (115th–118th Congress)',
        },
        {
          area: 'Healthcare & Prescriptions',
          summary:
            'Opposed vaccine mandates and federal healthcare expansions while championing local farm-to-consumer food rules.',
          sourceNote: 'House Judiciary & agriculture filings',
        },
        {
          area: 'Housing & Cost of Living',
          summary:
            'Voted Nay on the 2021 Infrastructure Act, 2022 CHIPS Act, and 2023 Fiscal Responsibility Act.',
          sourceNote: 'House Clerk Roll Call Votes',
        },
        {
          area: 'Energy, Tech & Rights',
          summary:
            'Vocal defender of Fourth Amendment digital privacy and Second Amendment rights; opposed the Respect for Marriage Act and Bipartisan Safer Communities Act.',
          sourceNote: 'House Judiciary Subcommittee records',
        },
      ],
      supporterArguments: [
        {
          point: 'Constitutional and libertarian voters admire his refusal to bow to party whips on spending, debt, and surveillance votes.',
          attribution: 'Liberty-oriented conservative organizations',
        },
        {
          point: 'Small farmers credit his bipartisan PRIME Act efforts to ease local meat-processing rules.',
          attribution: 'Independent agricultural advocates',
        },
      ],
      criticArguments: [
        {
          point: 'Critics note his frequent solitary or small-group Nay votes—even against pandemic relief and Kentucky bridge funding—offer little path to enacted solutions.',
          attribution: 'Both Republican and Democratic leadership allies',
        },
        {
          point: 'Gun-safety and civil-rights groups oppose his consistent Nay votes on firearm background checks and marriage protections.',
          attribution: 'Everytown for Gun Safety & HRC',
        },
      ],
    },
    decisions: [
      {
        decisionId: 'fra-2023',
        action: 'Nay',
        contextNote: 'Voted Nay on the Fiscal Responsibility Act.',
        sourceCitation: 'U.S. House Roll Call Vote 243, 118th Congress',
      },
      {
        decisionId: 'chips-2022',
        action: 'Nay',
        contextNote: 'Voted Nay against federal semiconductor subsidies.',
        sourceCitation: 'U.S. House Roll Call Vote 404, 117th Congress',
      },
      {
        decisionId: 'iija-2021',
        action: 'Nay',
        contextNote: 'Voted Nay on the Infrastructure Investment and Jobs Act.',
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
    id: 'greg-abbott',
    name: 'Greg Abbott',
    initials: 'GA',
    currentRole: 'Governor of Texas',
    chamber: 'Governor',
    stateOrJurisdiction: 'Texas',
    stateCode: 'TX',
    party: 'Republican',
    servingSince: '2015',
    priorPublicOffice: 'Attorney General of Texas (2002–2015)',
    oneLineFocus: 'State property-tax cuts, Operation Lone Star border enforcement, deregulation, and private employer mandate bans.',
    primaryTopics: ['Economy & Taxes', 'Healthcare', 'Civil Rights & Judiciary'],
    officialBioSource: 'Office of the Texas Governor',
    officialBioUrl: 'https://gov.texas.gov/',
    voterMeaning: {
      governingPhilosophy:
        'A three-term conservative governor utilizing Texas’s budget surpluses and GOP legislature to cut property taxes, prohibit private vaccine mandates and DEI offices, and deploy state resources to border enforcement.',
      philosophySource: 'Office of the Governor of Texas Signed Legislation Archive',
      householdImplications: [
        {
          area: 'Taxes & Paychecks',
          summary:
            'Signed major property-tax rate compression and homestead exemption bills alongside keeping zero state personal income tax.',
          sourceNote: 'Texas 88th Legislature Property Tax Relief Acts',
        },
        {
          area: 'Healthcare & Prescriptions',
          summary:
            'Signed Texas’s private employer COVID-19 vaccine mandate ban (SB 7) and strict near-total abortion restrictions.',
          sourceNote: 'Texas SB 7 (2023) & Texas Health & Safety Code',
        },
        {
          area: 'Housing & Cost of Living',
          summary:
            'Lowered school property-tax rates for homeowners while pursuing grid-reliability loans after the 2021 winter freeze.',
          sourceNote: 'Texas Energy Fund & Comptroller reports',
        },
        {
          area: 'Energy, Tech & Rights',
          summary:
            'Expanded Operation Lone Star border barriers, barred DEI offices at public universities, and created the Texas Cyber Command.',
          sourceNote: 'Texas Legislature Enrolled Bills',
        },
      ],
      supporterArguments: [
        {
          point: 'Supporters point to Texas’s nation-leading job and business relocations, lower property-tax rates, and zero state income tax.',
          attribution: 'Texas Association of Business',
        },
        {
          point: 'Conservatives praise his assertive state-level border enforcement and bans on employer vaccine mandates.',
          attribution: 'Texas Public Policy Foundation',
        },
      ],
      criticArguments: [
        {
          point: 'Critics contend Texas’s abortion ban puts pregnant patients at medical risk and that Texas retains one of the nation’s highest uninsured rates.',
          attribution: 'Texas Democratic lawmakers & medical associations',
        },
        {
          point: 'Educators warn school voucher pushes and university restrictions weaken neighborhood public schools.',
          attribution: 'Texas American Federation of Teachers',
        },
      ],
    },
    decisions: [
      {
        decisionId: 'tx-sb7-2023',
        action: 'Signed into Law',
        contextNote: 'Signed Texas’s ban prohibiting private employers from imposing COVID-19 vaccine mandates.',
        sourceCitation: 'Texas 88th Legislature, 3rd Called Session (SB 7)',
      },
    ],
  },
  {
    id: 'jb-pritzker',
    name: 'JB Pritzker',
    initials: 'JP',
    currentRole: 'Governor of Illinois',
    chamber: 'Governor',
    stateOrJurisdiction: 'Illinois',
    stateCode: 'IL',
    party: 'Democratic',
    servingSince: '2019',
    oneLineFocus: 'Paid leave for all workers, balanced budgets and credit upgrades, gun-safety bans, and reproductive-care protections.',
    primaryTopics: ['Cost of Living & Housing', 'Civil Rights & Judiciary', 'Economy & Taxes'],
    officialBioSource: 'Office of the Governor of Illinois',
    officialBioUrl: 'https://www.illinois.gov/',
    voterMeaning: {
      governingPhilosophy:
        'A two-term Democratic governor pairing progressive labor, gun-safety, and civil-rights laws with multi-year balanced state budgets that earned nine credit-rating upgrades.',
      philosophySource: 'Illinois.gov Enrolled Public Acts & Budget Office',
      householdImplications: [
        {
          area: 'Taxes & Paychecks',
          summary:
            'Signed the Paid Leave for All Workers Act guaranteeing up to 40 hours of annual paid time off and lifted Illinois’s minimum wage toward $15/hr.',
          sourceNote: 'Illinois Public Act 102-1143 (SB 208)',
        },
        {
          area: 'Healthcare & Prescriptions',
          summary:
            'Codified state abortion and reproductive-care shield laws, eliminated copays for diagnostic breast exams, and funded insulin price caps.',
          sourceNote: 'Illinois Public Acts (2019–2025)',
        },
        {
          area: 'Housing & Cost of Living',
          summary:
            'Signed bans on hidden rental "junk fees," boosted childcare funding, and retired billions in overdue state bill backlogs.',
          sourceNote: 'Illinois HB 3564 & State Comptroller records',
        },
        {
          area: 'Energy, Tech & Rights',
          summary:
            'Enacted Illinois’s assault-weapons ban, clean-energy transition targets, and protections against public library book bans.',
          sourceNote: 'Illinois HB 5471 & HB 2789',
        },
      ],
      supporterArguments: [
        {
          point: 'Supporters highlight nine credit-rating upgrades, paid leave for 1.5M workers, and strong protections for reproductive and LGBTQ+ rights.',
          attribution: 'Illinois AFL-CIO & municipal finance observers',
        },
        {
          point: 'Gun-safety advocates praise Illinois’s assault-weapons restrictions and red-flag enforcement.',
          attribution: 'Giffords Law Center',
        },
      ],
      criticArguments: [
        {
          point: 'Business groups argue mandatory paid leave, rising minimum wages, and high state property/gas taxes raise operating costs for small employers.',
          attribution: 'Illinois Chamber of Commerce & GOP lawmakers',
        },
        {
          point: 'Second Amendment organizations challenge Illinois’s firearm ban in federal court.',
          attribution: 'Illinois State Rifle Association',
        },
      ],
    },
    decisions: [
      {
        decisionId: 'il-sb208-2023',
        action: 'Signed into Law',
        contextNote: 'Signed the Paid Leave for All Workers Act guaranteeing 40 hours of paid leave annually.',
        sourceCitation: 'Illinois Public Act 102-1143 (March 13, 2023)',
      },
    ],
  },
  {
    id: 'josh-shapiro',
    name: 'Josh Shapiro',
    initials: 'JS',
    currentRole: 'Governor of Pennsylvania',
    chamber: 'Governor',
    stateOrJurisdiction: 'Pennsylvania',
    stateCode: 'PA',
    party: 'Democratic',
    servingSince: '2023',
    priorPublicOffice: 'Attorney General of Pennsylvania (2017–2023)',
    oneLineFocus: 'Bipartisan divided-government budgets, faster business permitting, corporate tax reductions, and infrastructure delivery.',
    primaryTopics: ['Economy & Taxes', 'Cost of Living & Housing', 'Tech & Governance'],
    officialBioSource: 'Office of the Governor of Pennsylvania',
    officialBioUrl: 'https://www.pa.gov/',
    voterMeaning: {
      governingPhilosophy:
        'A battleground-state governor working with a divided legislature (Democratic House, Republican Senate) to pair business-permitting reform and corporate tax cuts with public-education and transit investments.',
      philosophySource: 'Pennsylvania Governor’s Office Legislative Summaries',
      householdImplications: [
        {
          area: 'Taxes & Paychecks',
          summary:
            'Expanded Pennsylvania’s Child and Dependent Care Tax Credit and implemented phased reductions in the state’s Corporate Net Income Tax.',
          sourceNote: 'Pennsylvania Fiscal Code Budgets (2023–2025)',
        },
        {
          area: 'Healthcare & Prescriptions',
          summary:
            'Supports protecting abortion access via veto power in Pennsylvania while expanding state mental-health and rural hospital funding.',
          sourceNote: 'Pennsylvania Budget & Executive Statements',
        },
        {
          area: 'Housing & Cost of Living',
          summary:
            'Oversaw rapid 12-day reopening of the collapsed I-95 corridor in Philadelphia and funded universal free school breakfast.',
          sourceNote: 'PennDOT & PA Dept. of Education releases',
        },
        {
          area: 'Energy, Tech & Rights',
          summary:
            'Signed money-back permitting guarantees for businesses, enacted AI deceptive-advertising disclosures, and backed balanced natural-gas/clean-energy policies.',
          sourceNote: 'PA Act 34 & Consumer Protection Statutes',
        },
      ],
      supporterArguments: [
        {
          point: 'Supporters praise his pragmatic dealmaking across a split legislature, cutting permitting wait times while boosting school and transit funding.',
          attribution: 'Pennsylvania Chamber of Business & Industry and labor unions',
        },
        {
          point: 'Voters cite rapid disaster infrastructure recovery on I-95 as effective executive management.',
          attribution: 'Bipartisan Philadelphia-region officials',
        },
      ],
      criticArguments: [
        {
          point: 'School-choice advocates criticized his veto of private-school voucher funding during 2023 budget talks.',
          attribution: 'Commonwealth Foundation & PA Senate Republicans',
        },
        {
          point: 'Environmental activists urge stricter limits on Pennsylvania natural-gas extraction and faster clean-energy mandates.',
          attribution: 'PennFuture & climate coalitions',
        },
      ],
    },
    decisions: [
      {
        decisionId: 'pa-permit-2023',
        action: 'Signed into Law',
        contextNote: 'Signed permitting-deadline guarantees, corporate tax reductions, and expanded childcare tax credits.',
        sourceCitation: 'Pennsylvania Fiscal Code / Act 34 (2023)',
      },
    ],
  },
  {
    id: 'brian-kemp',
    name: 'Brian Kemp',
    initials: 'BK',
    currentRole: 'Governor of Georgia',
    chamber: 'Governor',
    stateOrJurisdiction: 'Georgia',
    stateCode: 'GA',
    party: 'Republican',
    servingSince: '2019',
    priorPublicOffice: 'Secretary of State of Georgia (2010–2018)',
    oneLineFocus: 'Flat state income tax cuts, school vouchers, business tort reform, and state-run health exchanges.',
    primaryTopics: ['Economy & Taxes', 'Healthcare', 'Cost of Living & Housing'],
    officialBioSource: 'Office of the Governor of Georgia',
    officialBioUrl: 'https://gov.georgia.gov/',
    voterMeaning: {
      governingPhilosophy:
        'A pro-business conservative governor focused on lowering Georgia’s flat income tax, attracting manufacturing and EV/auto plants, enacting civil litigation tort reform, and launching private-school scholarship accounts.',
      philosophySource: 'Office of the Governor of Georgia Enrolled Legislation',
      householdImplications: [
        {
          area: 'Taxes & Paychecks',
          summary:
            'Accelerated cuts to Georgia’s flat personal income tax rate and issued direct state surplus tax refunds and property-tax relief grants.',
          sourceNote: 'Georgia HB 1437 & Annual Tax Relief Acts',
        },
        {
          area: 'Healthcare & Prescriptions',
          summary:
            'Transitioned Georgia to the state-run Georgia Access insurance marketplace and enacted Georgia’s six-week heartbeat abortion law.',
          sourceNote: 'GeorgiaAccess.gov & HB 481',
        },
        {
          area: 'Housing & Cost of Living',
          summary:
            'Temporarily suspended state gas taxes during inflation spikes and enacted $6,500 school voucher scholarships for eligible students.',
          sourceNote: 'Georgia Promise Scholarship Act (SB 233)',
        },
        {
          area: 'Energy, Tech & Rights',
          summary:
            'Signed major business tort-reform limits on lawsuits while defending Georgia’s 2020 certified election results against federal pressure.',
          sourceNote: 'Georgia SB 68/69 (2025) & State Certification Record',
        },
      ],
      supporterArguments: [
        {
          point: 'Supporters credit his income-tax cuts, surplus rebates, and infrastructure incentives with keeping Georgia ranked high for business expansion.',
          attribution: 'Georgia Chamber of Commerce',
        },
        {
          point: 'Institutional conservatives and moderates commend his adherence to certified state election results in 2020.',
          attribution: 'Bipartisan election governance observers',
        },
      ],
      criticArguments: [
        {
          point: 'Critics argue Georgia’s refusal to pursue full traditional Medicaid expansion leaves hundreds of thousands of low-income residents uncovered.',
          attribution: 'Georgia Budget and Policy Institute',
        },
        {
          point: 'Public-education and reproductive-rights advocates oppose Georgia’s voucher expansion and six-week abortion restrictions.',
          attribution: 'Georgia Association of Educators & Democratic lawmakers',
        },
      ],
    },
    decisions: [
      {
        decisionId: 'ga-sb233-2024',
        action: 'Signed into Law',
        contextNote: 'Signed the Georgia Promise Scholarship Act providing $6,500 annual private/homeschool accounts.',
        sourceCitation: 'Georgia General Assembly (SB 233, April 23, 2024)',
      },
    ],
  },
];
