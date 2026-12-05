export interface SenateVoteMenuItem {
  voteNumber: string;
  voteDate: string;
  issue: string;
  question: string;
  result: string;
  yeas: number | null;
  nays: number | null;
  title: string;
  detailUrl: string;
}

export interface SenateVoteMenuResponse {
  congress: number;
  session: number;
  congressYear: string;
  votes: SenateVoteMenuItem[];
}

export interface SenateMemberVote {
  memberFull: string;
  firstName: string;
  lastName: string;
  party: string;
  state: string;
  voteCast: string;
}

export interface SenateVoteDetail {
  congress: number;
  session: number;
  voteNumber: string;
  voteDate: string;
  questionText: string;
  documentText: string;
  resultText: string;
  counts: {
    yeas: number;
    nays: number;
    present: number;
    absent: number;
  };
  members: SenateMemberVote[];
}

export interface ArchiveLegislatorTerm {
  type: 'sen' | 'rep';
  start: string;
  end: string;
  state: string;
  party: string;
  district?: number;
}

export interface ArchiveLegislator {
  bioguideId: string;
  fullName: string;
  firstName: string;
  nickname?: string;
  lastName: string;
  party: string;
  state: string;
  chamber: 'Senate' | 'House';
  firstYear: number;
  lastYear: number;
  isCurrent: boolean;
  terms: ArchiveLegislatorTerm[];
  bioguideUrl: string;
}

function decodeXmlEntities(input: string): string {
  return input
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/\s+/g, ' ')
    .trim();
}

function extractTag(block: string, tagName: string): string {
  const regex = new RegExp(`<${tagName}>([\\s\\S]*?)<\\/${tagName}>`, 'i');
  const match = regex.exec(block);
  return match ? decodeXmlEntities(match[1]) : '';
}

function parseOptionalInt(value: string): number | null {
  const num = Number.parseInt(value, 10);
  return Number.isFinite(num) ? num : null;
}

export function parseSenateVoteMenuXml(
  xml: string,
  fallbackCongress: number,
  fallbackSession: number,
): SenateVoteMenuResponse {
  const congress = parseOptionalInt(extractTag(xml, 'congress')) ?? fallbackCongress;
  const session = parseOptionalInt(extractTag(xml, 'session')) ?? fallbackSession;
  const congressYear = extractTag(xml, 'congress_year');

  const votes: SenateVoteMenuItem[] = [];
  const voteRegex = /<vote>([\s\S]*?)<\/vote>/gi;
  let match: RegExpExecArray | null;

  while ((match = voteRegex.exec(xml)) !== null) {
    const block = match[1];
    const voteNumber = extractTag(block, 'vote_number');
    const padded = voteNumber.padStart(5, '0');
    const detailUrl = `https://www.senate.gov/legislative/LIS/roll_call_votes/vote${congress}${session}/vote_${congress}_${session}_${padded}.htm`;

    votes.push({
      voteNumber,
      voteDate: extractTag(block, 'vote_date'),
      issue: extractTag(block, 'issue'),
      question: extractTag(block, 'question'),
      result: extractTag(block, 'result'),
      yeas: parseOptionalInt(extractTag(block, 'yeas')),
      nays: parseOptionalInt(extractTag(block, 'nays')),
      title: extractTag(block, 'title'),
      detailUrl,
    });
  }

  return {
    congress,
    session,
    congressYear,
    votes,
  };
}

export function parseSenateRollCallDetailXml(
  xml: string,
  fallbackCongress: number,
  fallbackSession: number,
  fallbackVoteNumber: string,
): SenateVoteDetail {
  const congress = parseOptionalInt(extractTag(xml, 'congress')) ?? fallbackCongress;
  const session = parseOptionalInt(extractTag(xml, 'session')) ?? fallbackSession;
  const voteNumber = extractTag(xml, 'vote_number') || fallbackVoteNumber;
  const voteDate = extractTag(xml, 'vote_date');
  const questionText = extractTag(xml, 'vote_question_text') || extractTag(xml, 'question');
  const documentText = extractTag(xml, 'vote_document_text');
  const resultText = extractTag(xml, 'vote_result_text') || extractTag(xml, 'vote_result');

  const countBlock = extractTag(xml, 'count');
  const yeas = parseOptionalInt(extractTag(countBlock || xml, 'yeas')) ?? 0;
  const nays = parseOptionalInt(extractTag(countBlock || xml, 'nays')) ?? 0;
  const present = parseOptionalInt(extractTag(countBlock || xml, 'present')) ?? 0;
  const absent = parseOptionalInt(extractTag(countBlock || xml, 'absent')) ?? 0;

  const members: SenateMemberVote[] = [];
  const memberRegex = /<member>([\s\S]*?)<\/member>/gi;
  let match: RegExpExecArray | null;

  while ((match = memberRegex.exec(xml)) !== null) {
    const block = match[1];
    members.push({
      memberFull: extractTag(block, 'member_full'),
      firstName: extractTag(block, 'first_name'),
      lastName: extractTag(block, 'last_name'),
      party: extractTag(block, 'party'),
      state: extractTag(block, 'state'),
      voteCast: extractTag(block, 'vote_cast'),
    });
  }

  return {
    congress,
    session,
    voteNumber,
    voteDate,
    questionText,
    documentText,
    resultText,
    counts: { yeas, nays, present, absent },
    members,
  };
}

export interface RawLegislatorEntry {
  id?: {
    bioguide?: string;
  };
  name?: {
    first?: string;
    last?: string;
    nickname?: string;
    official_full?: string;
  };
  terms?: Array<{
    type?: 'sen' | 'rep';
    start?: string;
    end?: string;
    state?: string;
    party?: string;
    district?: number;
  }>;
}

export function normalizeLegislatorEntry(
  raw: RawLegislatorEntry,
  isCurrent: boolean,
): ArchiveLegislator | null {
  const bioguideId = raw.id?.bioguide;
  const rawTerms = raw.terms ?? [];
  if (!bioguideId || rawTerms.length === 0) {
    return null;
  }

  const terms: ArchiveLegislatorTerm[] = rawTerms
    .filter((t) => t.type === 'sen' || t.type === 'rep')
    .map((t) => ({
      type: t.type as 'sen' | 'rep',
      start: t.start ?? '',
      end: t.end ?? '',
      state: t.state ?? '',
      party: t.party ?? 'Unknown',
      district: typeof t.district === 'number' ? t.district : undefined,
    }));

  if (terms.length === 0) return null;

  const firstTerm = terms[0];
  const latestTerm = terms[terms.length - 1];
  const firstYear = Number.parseInt(firstTerm.start.slice(0, 4), 10) || 0;
  const lastYear = Number.parseInt(latestTerm.end.slice(0, 4), 10) || firstYear;

  const firstName = raw.name?.first ?? '';
  const nickname = raw.name?.nickname;
  const lastName = raw.name?.last ?? '';
  const fullName = raw.name?.official_full || `${firstName} ${lastName}`.trim();

  return {
    bioguideId,
    fullName,
    firstName,
    nickname,
    lastName,
    party: latestTerm.party,
    state: latestTerm.state,
    chamber: latestTerm.type === 'sen' ? 'Senate' : 'House',
    firstYear,
    lastYear,
    isCurrent,
    terms,
    bioguideUrl: `https://bioguide.congress.gov/search/bio/${bioguideId}`,
  };
}
