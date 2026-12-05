export type OfficeChamber = 'Executive' | 'Senate' | 'House' | 'Governor';

export type PartyAffiliation = 'Democratic' | 'Republican' | 'Independent';

export type IdeologyFaction =
  | 'Democratic Socialist'
  | 'Progressive Democrat'
  | 'Mainstream Democrat'
  | 'Moderate Democrat'
  | 'National Populist (MAGA)'
  | 'Libertarian / Fiscal Hawk'
  | 'Traditional Conservative'
  | 'Moderate Republican';

export type PolicyTopic =
  | 'Economy & Taxes'
  | 'Healthcare'
  | 'Climate & Energy'
  | 'Cost of Living & Housing'
  | 'Civil Rights & Judiciary'
  | 'Foreign Policy & Trade'
  | 'Tech & Governance';

export type VoteAction =
  | 'Yea'
  | 'Nay'
  | 'Signed into Law'
  | 'Executive Action'
  | 'Sponsored'
  | 'Opposed'
  | 'Not in Office';

export interface Decision {
  id: string;
  title: string;
  identifier: string;
  date: string;
  year: number;
  level: 'Federal' | 'State';
  topic: PolicyTopic;
  outcome: string;
  rollCallTally?: string;
  plainEnglishSummary: string;
  everydayImpact: string;
  sourceLabel: string;
  sourceUrl: string;
}

export interface PoliticianDecisionRecord {
  decisionId: string;
  action: VoteAction;
  contextNote: string;
  sourceCitation: string;
}

export interface HouseholdImplication {
  area: 'Taxes & Paychecks' | 'Healthcare & Prescriptions' | 'Housing & Cost of Living' | 'Energy, Tech & Rights';
  summary: string;
  sourceNote: string;
}

export interface AttributedPerspective {
  point: string;
  attribution: string;
}

export interface VoterMeaningBreakdown {
  governingPhilosophy: string;
  philosophySource: string;
  householdImplications: HouseholdImplication[];
  supporterArguments: AttributedPerspective[];
  criticArguments: AttributedPerspective[];
}

export interface Politician {
  id: string;
  name: string;
  initials: string;
  portraitUrl?: string;
  currentRole: string;
  chamber: OfficeChamber;
  stateOrJurisdiction: string;
  stateCode: string;
  party: PartyAffiliation;
  ideologyFaction: IdeologyFaction;
  factionBasis: string;
  servingSince: string;
  priorPublicOffice?: string;
  oneLineFocus: string;
  primaryTopics: PolicyTopic[];
  officialBioSource: string;
  officialBioUrl: string;
  voterMeaning: VoterMeaningBreakdown;
  decisions: PoliticianDecisionRecord[];
}

export type PoliticianBase = Omit<Politician, 'ideologyFaction' | 'factionBasis'>;

export type AppView = 'index' | 'dossier' | 'decisions' | 'archive' | 'compare' | 'guide';
