import test from 'node:test';
import assert from 'node:assert/strict';
import { DECISIONS, DECISIONS_BY_ID } from '../data/decisions';
import { IDEOLOGY_FACTIONS } from '../data/factions';
import { POLITICIANS } from '../data/politicians';
import {
  comparePoliticians,
  countActiveFilters,
  filterDecisionsCatalog,
  filterPoliticians,
  getAvailableFactions,
  getAvailableStateCodes,
  getEnrichedDecisionsForPolitician,
  getParticipantsForDecision,
} from './politicsIndex';

test('dataset integrity: every politician has faction metadata, balanced arguments, and valid decision IDs', () => {
  assert.ok(POLITICIANS.length >= 37, `Expected at least 37 indexed politicians, got ${POLITICIANS.length}`);
  assert.ok(DECISIONS.length >= 17, `Expected at least 17 indexed decisions, got ${DECISIONS.length}`);

  const withPortraits = POLITICIANS.filter((p) => Boolean(p.portraitUrl));
  assert.equal(withPortraits.length, 5, 'Expected 5 generated editorial portraits');

  for (const politician of POLITICIANS) {
    assert.ok(
      IDEOLOGY_FACTIONS.includes(politician.ideologyFaction),
      `${politician.name} has invalid ideologyFaction: ${politician.ideologyFaction}`,
    );
    assert.ok(
      politician.factionBasis.length > 20,
      `${politician.name} must include a factual factionBasis`,
    );
    assert.ok(politician.decisions.length >= 1, `${politician.name} must have at least 1 decision`);
    assert.ok(
      politician.voterMeaning.supporterArguments.length >= 2,
      `${politician.name} must have at least 2 supporter perspectives`,
    );
    assert.ok(
      politician.voterMeaning.criticArguments.length >= 2,
      `${politician.name} must have at least 2 critic perspectives`,
    );
    assert.equal(
      politician.voterMeaning.householdImplications.length,
      4,
      `${politician.name} must include all 4 everyday household areas`,
    );
    for (const rec of politician.decisions) {
      assert.ok(
        DECISIONS_BY_ID[rec.decisionId],
        `Missing decision "${rec.decisionId}" referenced by ${politician.name}`,
      );
      assert.ok(rec.sourceCitation.length > 3, `Missing source citation on ${politician.name}`);
    }
  }
});

test('filterPoliticians matches by name, state, bill title, chamber, party, wing/faction, stateCode, and topic', () => {
  const onlyIndependent = filterPoliticians(POLITICIANS, DECISIONS_BY_ID, {
    query: '',
    chamber: 'All',
    party: 'Independent',
    topic: 'All',
  });
  assert.equal(onlyIndependent.length, 1);
  assert.equal(onlyIndependent[0].id, 'bernie-sanders');

  const demSocialists = filterPoliticians(POLITICIANS, DECISIONS_BY_ID, {
    query: '',
    chamber: 'All',
    party: 'All',
    faction: 'Democratic Socialist',
    topic: 'All',
  });
  assert.deepEqual(
    demSocialists.map((p) => p.id),
    ['bernie-sanders', 'alexandria-ocasio-cortez', 'ilhan-omar'],
  );

  const libertarians = filterPoliticians(POLITICIANS, DECISIONS_BY_ID, {
    query: '',
    chamber: 'All',
    party: 'All',
    faction: 'Libertarian / Fiscal Hawk',
    topic: 'All',
  });
  assert.deepEqual(
    libertarians.map((p) => p.id),
    ['rand-paul', 'thomas-massie'],
  );

  const availableFactions = getAvailableFactions(POLITICIANS);
  assert.equal(availableFactions.length, 8);

  const kentuckyResults = filterPoliticians(POLITICIANS, DECISIONS_BY_ID, {
    query: '',
    chamber: 'All',
    party: 'All',
    topic: 'All',
    stateCode: 'KY',
  });
  assert.equal(kentuckyResults.length, 3); // McConnell, Rand Paul, Thomas Massie
  assert.ok(getAvailableStateCodes(POLITICIANS).includes('KY'));

  const floridaResults = filterPoliticians(POLITICIANS, DECISIONS_BY_ID, {
    query: 'Florida',
    chamber: 'Governor',
    party: 'Republican',
    topic: 'All',
  });
  assert.equal(floridaResults.length, 1);
  assert.equal(floridaResults[0].id, 'ron-desantis');

  const chipsSearch = filterPoliticians(POLITICIANS, DECISIONS_BY_ID, {
    query: 'CHIPS',
    chamber: 'Senate',
    party: 'All',
    topic: 'All',
  });
  assert.ok(chipsSearch.some((p) => p.id === 'chuck-schumer'));
  assert.ok(chipsSearch.some((p) => p.id === 'bernie-sanders'));
  assert.ok(chipsSearch.some((p) => p.id === 'mitch-mcconnell'));
});

test('getEnrichedDecisionsForPolitician filters by topic and action polarity', () => {
  const sanders = POLITICIANS.find((p) => p.id === 'bernie-sanders')!;
  const supportiveOnly = getEnrichedDecisionsForPolitician(sanders, DECISIONS_BY_ID, 'All', 'Supportive');
  assert.ok(supportiveOnly.length > 0);
  assert.ok(supportiveOnly.every((item) => item.record.action === 'Yea'));

  const opposedOnly = getEnrichedDecisionsForPolitician(sanders, DECISIONS_BY_ID, 'All', 'Opposed');
  assert.ok(opposedOnly.some((item) => item.decision.id === 'chips-2022'));
  assert.ok(opposedOnly.some((item) => item.decision.id === 'fra-2023'));
});

test('comparePoliticians identifies shared agreements and differences accurately', () => {
  const schumer = POLITICIANS.find((p) => p.id === 'chuck-schumer')!;
  const murkowski = POLITICIANS.find((p) => p.id === 'lisa-murkowski')!;
  const comparison = comparePoliticians(schumer, murkowski, DECISIONS_BY_ID);

  assert.ok(comparison.sharedDecisions.length >= 4);
  const marriageAct = comparison.sharedDecisions.find((d) => d.decision.id === 'rma-2022');
  const iraAct = comparison.sharedDecisions.find((d) => d.decision.id === 'ira-2022');

  assert.equal(marriageAct?.alignment, 'Aligned');
  assert.equal(iraAct?.alignment, 'Differed');
  assert.ok(comparison.alignedCount >= 3);
  assert.ok(comparison.differedCount >= 2);
});

test('filterDecisionsCatalog and getParticipantsForDecision return expected records', () => {
  const stateDecisions = filterDecisionsCatalog(DECISIONS, '', 'All', 'State');
  assert.equal(stateDecisions.length, 7);

  const fraParticipants = getParticipantsForDecision('fra-2023', POLITICIANS);
  assert.ok(fraParticipants.length >= 18);
});

test('countActiveFilters accurately tracks active filter fields for mobile filter sheet badge', () => {
  assert.equal(
    countActiveFilters({
      query: '  ',
      chamber: 'All',
      party: 'All',
      faction: 'All',
      stateCode: 'All',
      topic: 'All',
    }),
    0,
  );
  assert.equal(
    countActiveFilters({
      query: 'Sanders',
      chamber: 'Senate',
      party: 'Independent',
      faction: 'Democratic Socialist',
      stateCode: 'VT',
      topic: 'Healthcare',
    }),
    6,
  );
});
