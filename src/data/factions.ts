import { IdeologyFaction } from '../types/politics';

export interface FactionClassification {
  ideologyFaction: IdeologyFaction;
  factionBasis: string;
}

export const IDEOLOGY_FACTIONS: IdeologyFaction[] = [
  'Democratic Socialist',
  'Progressive Democrat',
  'Mainstream Democrat',
  'Moderate Democrat',
  'National Populist (MAGA)',
  'Libertarian / Fiscal Hawk',
  'Traditional Conservative',
  'Moderate Republican',
];

export const POLITICIAN_FACTIONS: Record<string, FactionClassification> = {
  'donald-trump': {
    ideologyFaction: 'National Populist (MAGA)',
    factionBasis:
      'Founder of the Make America Great Again movement combining conservative judicial appointments with broad import tariffs, immigration limits, and deregulation.',
  },
  'jd-vance': {
    ideologyFaction: 'National Populist (MAGA)',
    factionBasis:
      'Aligns with economic-nationalist and populist conservatism on trade tariffs, industrial reshoring, and reduced U.S. overseas military spending.',
  },
  'joe-biden': {
    ideologyFaction: 'Mainstream Democrat',
    factionBasis:
      'Governed as an institutional coalition Democrat pairing bipartisan infrastructure and chip manufacturing laws with targeted ACA healthcare and clean-energy subsidies.',
  },
  'kamala-harris': {
    ideologyFaction: 'Mainstream Democrat',
    factionBasis:
      'Aligns with the mainstream Democratic Party coalition supporting ACA subsidies, Medicare drug price negotiation, Child Tax Credits, and federal abortion protections.',
  },
  'mike-johnson': {
    ideologyFaction: 'Traditional Conservative',
    factionBasis:
      'Social and fiscal conservative who leads the House Republican Conference and previously chaired the conservative Republican Study Committee.',
  },
  'bernie-sanders': {
    ideologyFaction: 'Democratic Socialist',
    factionBasis:
      'Self-described Democratic Socialist who caucuses with Senate Democrats while championing Medicare for All, tuition-free public college, and wealth taxes.',
  },
  'john-thune': {
    ideologyFaction: 'Traditional Conservative',
    factionBasis:
      'Senate Republican Leader favoring lower corporate tax rates, farm-state trade, energy permitting reform, and traditional GOP fiscal priorities.',
  },
  'chuck-schumer': {
    ideologyFaction: 'Mainstream Democrat',
    factionBasis:
      'Senate Democratic Leader balancing progressive and centrist caucus wings to pass bipartisan infrastructure, CHIPS, and reconciliation packages.',
  },
  'elizabeth-warren': {
    ideologyFaction: 'Progressive Democrat',
    factionBasis:
      'Leading progressive voice focused on Wall Street regulation, consumer protection (CFPB), corporate antitrust enforcement, and wealth taxation.',
  },
  'ted-cruz': {
    ideologyFaction: 'Traditional Conservative',
    factionBasis:
      'Tea Party–era constitutional conservative emphasizing sharp federal spending cuts, fossil-fuel deregulation, and originalist federal judges.',
  },
  'lisa-murkowski': {
    ideologyFaction: 'Moderate Republican',
    factionBasis:
      'Centrist, bipartisan-leaning Republican who frequently casts decisive swing votes on infrastructure, marriage protections, and federal judges.',
  },
  'amy-klobuchar': {
    ideologyFaction: 'Moderate Democrat',
    factionBasis:
      'Pragmatic Midwest Democrat emphasizing antitrust enforcement, farm-bill compromises, lower prescription prices, and bipartisan Senate coalitions.',
  },
  'hakeem-jeffries': {
    ideologyFaction: 'Mainstream Democrat',
    factionBasis:
      'House Democratic Leader aligned with the New Democrat and CBC coalitions on ACA protection, voting rights, and bipartisan budget negotiations.',
  },
  'alexandria-ocasio-cortez': {
    ideologyFaction: 'Democratic Socialist',
    factionBasis:
      'Member of Democratic Socialists of America and House Progressive Caucus championing the Green New Deal, Medicare for All, and public housing investment.',
  },
  'jim-jordan': {
    ideologyFaction: 'National Populist (MAGA)',
    factionBasis:
      'Co-founder of the House Freedom Caucus who opposes bipartisan spending compromises and leads conservative oversight investigations.',
  },
  'ron-desantis': {
    ideologyFaction: 'Traditional Conservative',
    factionBasis:
      'Conservative state executive emphasizing state tax cuts, universal school vouchers, abortion restrictions, and anti-ESG regulatory measures.',
  },
  'gavin-newsom': {
    ideologyFaction: 'Mainstream Democrat',
    factionBasis:
      'Liberal-mainstream Democratic governor pairing California climate and social-safety mandates with business-oriented housing and tech compromises.',
  },
  'gretchen-whitmer': {
    ideologyFaction: 'Mainstream Democrat',
    factionBasis:
      'Midwest Democratic governor combining reproductive-rights and labor protections with state infrastructure and business-attraction incentives.',
  },
  'raphael-warnock': {
    ideologyFaction: 'Mainstream Democrat',
    factionBasis:
      'Southern Democratic senator emphasizing Medicaid expansion, voting rights, insulin price caps, and farm-state bipartisan bills.',
  },
  'susan-collins': {
    ideologyFaction: 'Moderate Republican',
    factionBasis:
      'Senior centrist Republican who regularly negotiates bipartisan Senate packages on infrastructure, gun safety, and electoral reform.',
  },
  'josh-hawley': {
    ideologyFaction: 'National Populist (MAGA)',
    factionBasis:
      'Populist conservative senator combining anti-Big Tech regulation and select labor/antitrust proposals with hardline social conservatism.',
  },
  'marco-rubio': {
    ideologyFaction: 'Traditional Conservative',
    factionBasis:
      'National-security conservative favoring assertive China competition, conservative judicial appointments, and pro-family Child Tax Credit expansion.',
  },
  'mitch-mcconnell': {
    ideologyFaction: 'Traditional Conservative',
    factionBasis:
      'Institutional conservative strategist who prioritized judicial confirmations and the 2017 tax overhaul alongside bipartisan NATO and infrastructure deals.',
  },
  'rand-paul': {
    ideologyFaction: 'Libertarian / Fiscal Hawk',
    factionBasis:
      'Libertarian-leaning Republican opposing federal debt increases, foreign military interventions, omnibus budgets, and federal surveillance powers.',
  },
  'cory-booker': {
    ideologyFaction: 'Progressive Democrat',
    factionBasis:
      'Progressive urban-policy senator championing criminal-justice sentencing reform, baby bonds, climate justice, and Gateway rail investment.',
  },
  'tim-scott': {
    ideologyFaction: 'Traditional Conservative',
    factionBasis:
      'Market-oriented conservative focusing on Opportunity Zone tax incentives, school choice vouchers, and banking deregulation.',
  },
  'john-fetterman': {
    ideologyFaction: 'Moderate Democrat',
    factionBasis:
      'Working-class populist Democrat backing unions and domestic manufacturing while breaking left on energy/fracking and foreign policy.',
  },
  'mitt-romney': {
    ideologyFaction: 'Moderate Republican',
    factionBasis:
      'Center-right institutional Republican who backed bipartisan infrastructure, marriage equality, and child-allowance proposals while opposing deficit expansion.',
  },
  'nancy-pelosi': {
    ideologyFaction: 'Mainstream Democrat',
    factionBasis:
      'Longtime House Speaker Emerita who consolidated progressive and moderate Democrats to enact the ACA, climate credits, and CHIPS.',
  },
  'steve-scalise': {
    ideologyFaction: 'Traditional Conservative',
    factionBasis:
      'House Majority Leader advocating Gulf Coast oil and gas expansion, permanent 2017 tax cuts, and conservative floor management.',
  },
  'marjorie-taylor-greene': {
    ideologyFaction: 'National Populist (MAGA)',
    factionBasis:
      'America First populist House member consistently opposing bipartisan debt compromises, Ukraine aid, and federal climate spending.',
  },
  'ilhan-omar': {
    ideologyFaction: 'Democratic Socialist',
    factionBasis:
      'Deputy Chair of the Congressional Progressive Caucus aligned with Democratic Socialist policies on universal school meals, Medicare for All, and debt relief.',
  },
  'thomas-massie': {
    ideologyFaction: 'Libertarian / Fiscal Hawk',
    factionBasis:
      'Constitutional libertarian Republican who votes against nearly all deficit-increasing spending bills, surveillance renewals, and federal mandates.',
  },
  'greg-abbott': {
    ideologyFaction: 'National Populist (MAGA)',
    factionBasis:
      'Hardline conservative governor pairing state property-tax cuts and deregulation with state-led Operation Lone Star border enforcement.',
  },
  'jb-pritzker': {
    ideologyFaction: 'Mainstream Democrat',
    factionBasis:
      'Democratic governor pairing statewide paid leave, abortion protections, and gun-safety bans with balanced state budgets and credit upgrades.',
  },
  'josh-shapiro': {
    ideologyFaction: 'Moderate Democrat',
    factionBasis:
      'Pragmatic swing-state Democratic governor emphasizing business permitting timelines, corporate tax rate cuts, and divided-government compromise.',
  },
  'brian-kemp': {
    ideologyFaction: 'Traditional Conservative',
    factionBasis:
      'Business-focused conservative governor lowering Georgia flat income taxes and enacting private school vouchers while keeping balanced-budget reserves.',
  },
};
