import {
  Decision,
  IdeologyFaction,
  OfficeChamber,
  PartyAffiliation,
  PolicyTopic,
  Politician,
  PoliticianDecisionRecord,
  VoteAction,
} from '../types/politics';

export interface PoliticianFilterCriteria {
  query: string;
  chamber: OfficeChamber | 'All';
  party: PartyAffiliation | 'All';
  faction?: IdeologyFaction | 'All';
  topic: PolicyTopic | 'All';
  stateCode?: string;
}

export type DecisionActionFilter = 'All' | 'Supportive' | 'Opposed' | 'Other';

export interface EnrichedPoliticianDecision {
  record: PoliticianDecisionRecord;
  decision: Decision;
}

export interface SharedDecisionComparison {
  decision: Decision;
  leftRecord: PoliticianDecisionRecord;
  rightRecord: PoliticianDecisionRecord;
  alignment: 'Aligned' | 'Differed' | 'Incomparable';
}

export interface PoliticianComparisonResult {
  left: Politician;
  right: Politician;
  sharedDecisions: SharedDecisionComparison[];
  alignedCount: number;
  differedCount: number;
}

export function normalizeActionPolarity(action: VoteAction): 'support' | 'oppose' | 'neutral' {
  if (action === 'Yea' || action === 'Signed into Law' || action === 'Sponsored' || action === 'Executive Action') {
    return 'support';
  }
  if (action === 'Nay' || action === 'Opposed') {
    return 'oppose';
  }
  return 'neutral';
}

export function getAvailableStateCodes(politicians: Politician[]): string[] {
  const codes = new Set<string>();
  for (const p of politicians) {
    if (p.stateCode) {
      codes.add(p.stateCode);
    }
  }
  return Array.from(codes).sort();
}

export function getAvailableFactions(politicians: Politician[]): IdeologyFaction[] {
  const order: IdeologyFaction[] = [
    'Democratic Socialist',
    'Progressive Democrat',
    'Mainstream Democrat',
    'Moderate Democrat',
    'National Populist (MAGA)',
    'Libertarian / Fiscal Hawk',
    'Traditional Conservative',
    'Moderate Republican',
  ];
  const present = new Set(politicians.map((p) => p.ideologyFaction));
  return order.filter((f) => present.has(f));
}

export function countActiveFilters(criteria: PoliticianFilterCriteria): number {
  let count = 0;
  if (criteria.chamber !== 'All') count += 1;
  if (criteria.party !== 'All') count += 1;
  if (criteria.faction && criteria.faction !== 'All') count += 1;
  if (criteria.stateCode && criteria.stateCode !== 'All') count += 1;
  if (criteria.topic !== 'All') count += 1;
  if (criteria.query.trim().length > 0) count += 1;
  return count;
}

export function filterPoliticians(
  politicians: Politician[],
  decisionsById: Record<string, Decision>,
  criteria: PoliticianFilterCriteria,
): Politician[] {
  const normalizedQuery = criteria.query.trim().toLowerCase();

  return politicians.filter((politician) => {
    if (criteria.chamber !== 'All' && politician.chamber !== criteria.chamber) {
      return false;
    }
    if (criteria.party !== 'All' && politician.party !== criteria.party) {
      return false;
    }
    if (criteria.faction && criteria.faction !== 'All' && politician.ideologyFaction !== criteria.faction) {
      return false;
    }
    if (criteria.stateCode && criteria.stateCode !== 'All' && politician.stateCode !== criteria.stateCode) {
      return false;
    }
    if (criteria.topic !== 'All') {
      const hasPrimaryTopic = politician.primaryTopics.includes(criteria.topic);
      const hasDecisionTopic = politician.decisions.some((rec) => {
        const dec = decisionsById[rec.decisionId];
        return dec ? dec.topic === criteria.topic : false;
      });
      if (!hasPrimaryTopic && !hasDecisionTopic) {
        return false;
      }
    }
    if (normalizedQuery.length > 0) {
      const decisionTitles = politician.decisions
        .map((rec) => {
          const dec = decisionsById[rec.decisionId];
          return dec ? `${dec.title} ${dec.identifier} ${dec.plainEnglishSummary}` : '';
        })
        .join(' ');

      const haystack = [
        politician.name,
        politician.currentRole,
        politician.stateOrJurisdiction,
        politician.stateCode,
        politician.party,
        politician.ideologyFaction,
        politician.factionBasis,
        politician.oneLineFocus,
        politician.voterMeaning.governingPhilosophy,
        decisionTitles,
      ]
        .join(' ')
        .toLowerCase();

      if (!haystack.includes(normalizedQuery)) {
        return false;
      }
    }

    return true;
  });
}

export function getEnrichedDecisionsForPolitician(
  politician: Politician,
  decisionsById: Record<string, Decision>,
  topicFilter: PolicyTopic | 'All' = 'All',
  actionFilter: DecisionActionFilter = 'All',
): EnrichedPoliticianDecision[] {
  return politician.decisions
    .map((record) => {
      const decision = decisionsById[record.decisionId];
      if (!decision) {
        return null;
      }
      return { record, decision };
    })
    .filter((item): item is EnrichedPoliticianDecision => {
      if (!item) return false;
      if (topicFilter !== 'All' && item.decision.topic !== topicFilter) {
        return false;
      }
      if (actionFilter !== 'All') {
        const polarity = normalizeActionPolarity(item.record.action);
        if (actionFilter === 'Supportive' && polarity !== 'support') return false;
        if (actionFilter === 'Opposed' && polarity !== 'oppose') return false;
        if (actionFilter === 'Other' && polarity !== 'neutral') return false;
      }
      return true;
    })
    .sort((a, b) => b.decision.year - a.decision.year);
}

export function filterDecisionsCatalog(
  decisions: Decision[],
  query: string,
  topic: PolicyTopic | 'All',
  level: 'All' | 'Federal' | 'State',
): Decision[] {
  const q = query.trim().toLowerCase();
  return decisions
    .filter((decision) => {
      if (topic !== 'All' && decision.topic !== topic) return false;
      if (level !== 'All' && decision.level !== level) return false;
      if (q.length > 0) {
        const text = `${decision.title} ${decision.identifier} ${decision.plainEnglishSummary} ${decision.everydayImpact}`.toLowerCase();
        if (!text.includes(q)) return false;
      }
      return true;
    })
    .sort((a, b) => b.year - a.year);
}

export function getParticipantsForDecision(
  decisionId: string,
  politicians: Politician[],
): Array<{ politician: Politician; record: PoliticianDecisionRecord }> {
  const result: Array<{ politician: Politician; record: PoliticianDecisionRecord }> = [];
  for (const politician of politicians) {
    const match = politician.decisions.find((rec) => rec.decisionId === decisionId);
    if (match) {
      result.push({ politician, record: match });
    }
  }
  return result;
}

export function comparePoliticians(
  left: Politician,
  right: Politician,
  decisionsById: Record<string, Decision>,
): PoliticianComparisonResult {
  const rightMap = new Map<string, PoliticianDecisionRecord>(
    right.decisions.map((rec) => [rec.decisionId, rec]),
  );

  const sharedDecisions: SharedDecisionComparison[] = [];
  let alignedCount = 0;
  let differedCount = 0;

  for (const leftRecord of left.decisions) {
    const rightRecord = rightMap.get(leftRecord.decisionId);
    const decision = decisionsById[leftRecord.decisionId];
    if (!rightRecord || !decision) continue;

    const leftPolarity = normalizeActionPolarity(leftRecord.action);
    const rightPolarity = normalizeActionPolarity(rightRecord.action);

    let alignment: SharedDecisionComparison['alignment'] = 'Incomparable';
    if (leftPolarity !== 'neutral' && rightPolarity !== 'neutral') {
      if (leftPolarity === rightPolarity) {
        alignment = 'Aligned';
        alignedCount += 1;
      } else {
        alignment = 'Differed';
        differedCount += 1;
      }
    }

    sharedDecisions.push({
      decision,
      leftRecord,
      rightRecord,
      alignment,
    });
  }

  sharedDecisions.sort((a, b) => b.decision.year - a.decision.year);

  return {
    left,
    right,
    sharedDecisions,
    alignedCount,
    differedCount,
  };
}
