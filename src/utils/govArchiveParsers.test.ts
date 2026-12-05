import test from 'node:test';
import assert from 'node:assert/strict';
import {
  normalizeLegislatorEntry,
  parseSenateRollCallDetailXml,
  parseSenateVoteMenuXml,
} from './govArchiveParsers';

test('parseSenateVoteMenuXml parses congress metadata and roll call items', () => {
  const sampleXml = `<?xml version="1.0" encoding="UTF-8"?>
  <vote_summary>
    <congress>119</congress>
    <session>2</session>
    <congress_year>2026</congress_year>
    <votes>
      <vote>
        <vote_number>00293</vote_number>
        <vote_date>03-Dec</vote_date>
        <issue>S.Res. 979</issue>
        <question>On the Cloture Motion   </question>
        <result>Agreed to</result>
        <vote_tally><yeas>51</yeas><nays>36</nays></vote_tally>
        <title>Motion to Invoke Cloture &amp; Proceed</title>
      </vote>
    </votes>
  </vote_summary>`;

  const parsed = parseSenateVoteMenuXml(sampleXml, 119, 2);
  assert.equal(parsed.congress, 119);
  assert.equal(parsed.session, 2);
  assert.equal(parsed.congressYear, '2026');
  assert.equal(parsed.votes.length, 1);
  assert.equal(parsed.votes[0].voteNumber, '00293');
  assert.equal(parsed.votes[0].yeas, 51);
  assert.equal(parsed.votes[0].nays, 36);
  assert.equal(parsed.votes[0].title, 'Motion to Invoke Cloture & Proceed');
  assert.match(parsed.votes[0].detailUrl, /vote_119_2_00293\.htm$/);
});

test('parseSenateRollCallDetailXml parses vote counts and senator breakdown', () => {
  const detailXml = `<?xml version="1.0" encoding="UTF-8"?>
  <roll_call_vote>
    <congress>119</congress>
    <session>2</session>
    <vote_number>293</vote_number>
    <vote_date>December 3, 2026, 06:55 PM</vote_date>
    <vote_question_text>On the Cloture Motion</vote_question_text>
    <vote_document_text>A joint resolution</vote_document_text>
    <vote_result_text>Motion Agreed to (51-36)</vote_result_text>
    <count><yeas>51</yeas><nays>36</nays><present>0</present><absent>13</absent></count>
    <members>
      <member>
        <member_full>Sanders (I-VT)</member_full>
        <last_name>Sanders</last_name>
        <first_name>Bernie</first_name>
        <party>I</party>
        <state>VT</state>
        <vote_cast>Nay</vote_cast>
      </member>
    </members>
  </roll_call_vote>`;

  const detail = parseSenateRollCallDetailXml(detailXml, 119, 2, '293');
  assert.equal(detail.counts.yeas, 51);
  assert.equal(detail.counts.nays, 36);
  assert.equal(detail.members.length, 1);
  assert.equal(detail.members[0].lastName, 'Sanders');
  assert.equal(detail.members[0].voteCast, 'Nay');
});

test('normalizeLegislatorEntry builds historical and current legislator summaries', () => {
  const entry = normalizeLegislatorEntry(
    {
      id: { bioguide: 'S000033' },
      name: { first: 'Bernard', nickname: 'Bernie', last: 'Sanders', official_full: 'Bernard Sanders' },
      terms: [
        { type: 'rep', start: '1991-01-03', end: '2007-01-03', state: 'VT', party: 'Independent' },
        { type: 'sen', start: '2007-01-04', end: '2031-01-03', state: 'VT', party: 'Independent' },
      ],
    },
    true,
  );

  assert.ok(entry);
  assert.equal(entry.bioguideId, 'S000033');
  assert.equal(entry.nickname, 'Bernie');
  assert.equal(entry.chamber, 'Senate');
  assert.equal(entry.firstYear, 1991);
  assert.equal(entry.lastYear, 2031);
  assert.equal(entry.isCurrent, true);
});
