import {
  ArrowLeft,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  ExternalLink,
  GitCompare,
  MinusCircle,
  RefreshCw,
  XCircle,
} from 'lucide-react';
import { useState } from 'react';
import { DECISIONS_BY_ID } from '../data/decisions';
import { PolicyTopic, Politician, VoteAction } from '../types/politics';
import {
  DecisionActionFilter,
  getEnrichedDecisionsForPolitician,
} from '../utils/politicsIndex';
import { PoliticianMonogram } from './PoliticianMonogram';

interface PoliticianDossierViewProps {
  politician: Politician;
  isCompared: boolean;
  onBack: () => void;
  onToggleCompare: (politicianId: string) => void;
  onOpenDecisionInExplorer: (decisionId: string) => void;
  onOpenArchive: () => void;
}

interface LiveFeedPayload {
  syncedAt: string;
  executiveOrders: Array<{
    title: string;
    publication_date: string;
    signing_date: string | null;
    executive_order_number: string | null;
    document_number: string;
    html_url: string;
  }>;
  recentSenateVotes: Array<{
    voteNumber: string;
    voteDate: string;
    issue: string;
    question: string;
    result: string;
    yeas: number | null;
    nays: number | null;
    title: string;
    detailUrl: string;
  }>;
  congressHistory: {
    bioguideId: string;
    fullName: string;
    firstYear: number;
    lastYear: number;
    terms: Array<{
      type: 'sen' | 'rep';
      start: string;
      end: string;
      state: string;
      party: string;
      district?: number;
    }>;
    bioguideUrl: string;
  } | null;
}

const TOPICS: Array<PolicyTopic | 'All'> = [
  'All',
  'Economy & Taxes',
  'Healthcare',
  'Climate & Energy',
  'Cost of Living & Housing',
  'Civil Rights & Judiciary',
  'Foreign Policy & Trade',
  'Tech & Governance',
];

const ACTION_FILTERS: Array<{ id: DecisionActionFilter; label: string }> = [
  { id: 'All', label: 'All Actions' },
  { id: 'Supportive', label: 'Yea / Signed / Sponsored' },
  { id: 'Opposed', label: 'Nay / Opposed' },
  { id: 'Other', label: 'Not in Office' },
];

function ActionIndicator({ action }: { action: VoteAction }) {
  if (
    action === 'Yea' ||
    action === 'Signed into Law' ||
    action === 'Sponsored' ||
    action === 'Executive Action'
  ) {
    return (
      <span className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-[#14532D] dark:text-[#4ADE80] border border-[#14532D]/30 dark:border-[#4ADE80]/30 bg-[#14532D]/5 dark:bg-[#4ADE80]/10 px-2.5 py-1 rounded-sm whitespace-nowrap shrink-0">
        <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
        {action}
      </span>
    );
  }
  if (action === 'Nay' || action === 'Opposed') {
    return (
      <span className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-[#9A3412] dark:text-[#FB923C] border border-[#9A3412]/30 dark:border-[#FB923C]/30 bg-[#9A3412]/5 dark:bg-[#FB923C]/10 px-2.5 py-1 rounded-sm whitespace-nowrap shrink-0">
        <XCircle className="h-3.5 w-3.5" aria-hidden="true" />
        {action}
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-[#57534E] dark:text-[#D6CEBE] border border-[#D6CEBE] dark:border-[#3A342D] bg-[#F7F4EE] dark:bg-[#26221E] px-2.5 py-1 rounded-sm whitespace-nowrap shrink-0">
      <MinusCircle className="h-3.5 w-3.5" aria-hidden="true" />
      {action}
    </span>
  );
}

export function PoliticianDossierView({
  politician,
  isCompared,
  onBack,
  onToggleCompare,
  onOpenDecisionInExplorer,
  onOpenArchive,
}: PoliticianDossierViewProps) {
  const [topicFilter, setTopicFilter] = useState<PolicyTopic | 'All'>('All');
  const [actionFilter, setActionFilter] = useState<DecisionActionFilter>('All');
  const [expandAllDecisions, setExpandAllDecisions] = useState(false);
  const [expandedDecisionIds, setExpandedDecisionIds] = useState<Record<string, boolean>>({});
  const [liveFeedOpen, setLiveFeedOpen] = useState(false);
  const [liveLoading, setLiveLoading] = useState(false);
  const [liveError, setLiveError] = useState<string | null>(null);
  const [liveData, setLiveData] = useState<LiveFeedPayload | null>(null);

  const filteredDecisions = getEnrichedDecisionsForPolitician(
    politician,
    DECISIONS_BY_ID,
    topicFilter,
    actionFilter,
  );

  const toggleDecisionDetail = (decisionId: string) => {
    setExpandedDecisionIds((prev) => ({
      ...prev,
      [decisionId]: !(prev[decisionId] ?? expandAllDecisions),
    }));
  };

  const handleToggleAllDecisions = () => {
    const next = !expandAllDecisions;
    setExpandAllDecisions(next);
    const updated: Record<string, boolean> = {};
    for (const item of filteredDecisions) {
      updated[item.decision.id] = next;
    }
    setExpandedDecisionIds(updated);
  };

  const loadLiveFeed = async () => {
    setLiveFeedOpen(true);
    setLiveLoading(true);
    setLiveError(null);
    try {
      const params = new URLSearchParams({
        id: politician.id,
        name: politician.name,
        chamber: politician.chamber,
        stateCode: politician.stateCode,
      });
      const res = await fetch(`/api/live/politician-feed?${params.toString()}`);
      if (!res.ok) {
        throw new Error(`Unable to fetch live records (${res.status})`);
      }
      const payload = (await res.json()) as LiveFeedPayload;
      setLiveData(payload);
    } catch (err) {
      setLiveError(err instanceof Error ? err.message : 'Unable to reach live government archive.');
    } finally {
      setLiveLoading(false);
    }
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Top Action Strip */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E5E0D8] dark:border-[#2E2A25] pb-4">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex min-h-[44px] md:min-h-0 items-center gap-2 text-sm font-medium text-[#44403C] dark:text-[#D6CEBE] hover:text-[#1C1917] dark:hover:text-[#F3EFE7] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A8A] dark:focus-visible:outline-[#60A5FA]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to Officials Index
        </button>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => onToggleCompare(politician.id)}
            aria-pressed={isCompared}
            className={`inline-flex min-h-[44px] md:min-h-0 items-center gap-2 rounded-md border px-3.5 py-2 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
              isCompared
                ? 'border-[#1E3A8A] dark:border-[#60A5FA] bg-[#1E3A8A] dark:bg-[#2563EB] text-white'
                : 'border-[#D6CEBE] dark:border-[#3A342D] bg-white dark:bg-[#1D1A17] text-[#1C1917] dark:text-[#F3EFE7] hover:bg-[#F3EFE7] dark:hover:bg-[#26221E]'
            }`}
          >
            <GitCompare className="h-3.5 w-3.5" aria-hidden="true" />
            {isCompared ? 'Selected for Comparison' : 'Add to Comparison'}
          </button>
        </div>
      </div>

      {/* Accession-style Profile Header */}
      <section className="border-b border-[#E5E0D8] dark:border-[#2E2A25] py-8">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-start">
          <PoliticianMonogram
            name={politician.name}
            initials={politician.initials}
            stateCode={politician.stateCode}
            party={politician.party}
            chamber={politician.chamber}
            portraitUrl={politician.portraitUrl}
            size="lg"
          />
          <div className="flex-1">
            <p className="text-xs tracking-wide text-[#78716C] dark:text-[#A8A29E]">
              Public Record Dossier · {politician.chamber} · {politician.party} ·{' '}
              <span className="font-medium text-[#1E3A8A] dark:text-[#93C5FD]">
                {politician.ideologyFaction}
              </span>
            </p>
            <h1 className="mt-1 font-serif text-3xl font-semibold text-[#1C1917] dark:text-[#F3EFE7] sm:text-4xl [text-wrap:balance]">
              {politician.name}
            </h1>
            <p className="mt-2 text-base text-[#44403C] dark:text-[#D6CEBE]">
              {politician.oneLineFocus}
            </p>
            <p className="mt-2 text-xs leading-relaxed text-[#57534E] dark:text-[#A8A29E]">
              <strong className="font-medium text-[#1C1917] dark:text-[#F3EFE7]">
                Political wing basis ({politician.ideologyFaction}):
              </strong>{' '}
              {politician.factionBasis}
            </p>
          </div>
        </div>

        {/* Clean Definition Grid */}
        <dl className="mt-8 grid grid-cols-1 gap-x-8 gap-y-4 border-t border-[#E5E0D8] dark:border-[#2E2A25] pt-6 text-sm sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <dt className="text-xs font-medium tracking-wide text-[#78716C] dark:text-[#A8A29E]">
              Current Role
            </dt>
            <dd className="mt-1 font-medium text-[#1C1917] dark:text-[#F3EFE7]">
              {politician.currentRole}
            </dd>
          </div>
          <div>
            <dt className="text-xs font-medium tracking-wide text-[#78716C] dark:text-[#A8A29E]">
              Party &amp; Ideological Wing
            </dt>
            <dd className="mt-1 font-medium text-[#1C1917] dark:text-[#F3EFE7]">
              {politician.party} · {politician.ideologyFaction}
            </dd>
          </div>
          <div>
            <dt className="text-xs font-medium tracking-wide text-[#78716C] dark:text-[#A8A29E]">
              Jurisdiction &amp; Tenure
            </dt>
            <dd className="mt-1 font-medium text-[#1C1917] dark:text-[#F3EFE7] tabular-nums">
              {politician.stateOrJurisdiction} · Since {politician.servingSince}
            </dd>
          </div>
          <div>
            <dt className="text-xs font-medium tracking-wide text-[#78716C] dark:text-[#A8A29E]">
              Official Directory
            </dt>
            <dd className="mt-1">
              <a
                href={politician.officialBioUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-medium text-[#1E3A8A] dark:text-[#60A5FA] hover:underline"
              >
                {politician.officialBioSource}
                <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              </a>
            </dd>
          </div>
        </dl>
      </section>

      {/* What Voting For Them Means (Plain-English Impact Breakdown) */}
      <section
        aria-labelledby="what-voting-means-heading"
        className="border-b border-[#E5E0D8] dark:border-[#2E2A25] py-10"
      >
        <p className="text-xs font-medium tracking-wide text-[#78716C] dark:text-[#A8A29E]">
          Plain-English Voter Impact Guide
        </p>
        <h2
          id="what-voting-means-heading"
          className="mt-2 font-serif text-2xl font-semibold text-[#1C1917] dark:text-[#F3EFE7] sm:text-3xl"
        >
          What voting for {politician.name} means in practice
        </h2>
        <p className="mt-3 max-w-3xl text-base leading-relaxed text-[#292524] dark:text-[#E7E2D8]">
          {politician.voterMeaning.governingPhilosophy}
        </p>
        <p className="mt-1.5 text-xs text-[#78716C] dark:text-[#A8A29E]">
          Attributed to: {politician.voterMeaning.philosophySource}
        </p>

        {/* 4 Household Implication Blocks */}
        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
          {politician.voterMeaning.householdImplications.map((item) => (
            <div
              key={item.area}
              className="rounded-2xl md:rounded-sm border border-[#E5E0D8] dark:border-[#2E2A25] bg-white dark:bg-[#1D1A17] p-5 sm:p-6"
            >
              <h3 className="font-serif text-lg font-semibold text-[#1C1917] dark:text-[#F3EFE7]">
                {item.area}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#292524] dark:text-[#D6CEBE]">
                {item.summary}
              </p>
              <p className="mt-3 border-t border-[#F1EDE6] dark:border-[#2E2A25] pt-2 text-xs text-[#78716C] dark:text-[#A8A29E]">
                Basis: {item.sourceNote}
              </p>
            </div>
          ))}
        </div>

        {/* Balanced Attributed Perspectives */}
        <div className="mt-8 grid grid-cols-1 gap-8 border-t border-[#E5E0D8] dark:border-[#2E2A25] pt-8 md:grid-cols-2">
          <div>
            <h3 className="font-serif text-lg font-semibold text-[#1C1917] dark:text-[#F3EFE7]">
              Arguments supporters make
            </h3>
            <ul className="mt-4 space-y-4">
              {politician.voterMeaning.supporterArguments.map((arg, index) => (
                <li
                  key={index}
                  className="border-b border-[#F1EDE6] dark:border-[#2E2A25] pb-4 last:border-b-0 last:pb-0"
                >
                  <p className="text-sm leading-relaxed text-[#292524] dark:text-[#E7E2D8]">
                    {arg.point}
                  </p>
                  <p className="mt-1.5 text-xs text-[#78716C] dark:text-[#A8A29E]">
                    Attributed to: {arg.attribution}
                  </p>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-serif text-lg font-semibold text-[#1C1917] dark:text-[#F3EFE7]">
              Concerns critics and opponents raise
            </h3>
            <ul className="mt-4 space-y-4">
              {politician.voterMeaning.criticArguments.map((arg, index) => (
                <li
                  key={index}
                  className="border-b border-[#F1EDE6] dark:border-[#2E2A25] pb-4 last:border-b-0 last:pb-0"
                >
                  <p className="text-sm leading-relaxed text-[#292524] dark:text-[#E7E2D8]">
                    {arg.point}
                  </p>
                  <p className="mt-1.5 text-xs text-[#78716C] dark:text-[#A8A29E]">
                    Attributed to: {arg.attribution}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Verified Decisions & Voting Record */}
      <section aria-labelledby="decisions-ledger-heading" className="border-b border-[#E5E0D8] dark:border-[#2E2A25] py-10">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-medium tracking-wide text-[#78716C] dark:text-[#A8A29E]">
              Chronological Public Ledger
            </p>
            <h2
              id="decisions-ledger-heading"
              className="mt-1 font-serif text-2xl font-semibold text-[#1C1917] dark:text-[#F3EFE7]"
            >
              Recorded Decisions &amp; Roll Call Votes
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={handleToggleAllDecisions}
              className="inline-flex min-h-[44px] md:min-h-0 items-center gap-1.5 rounded-md border border-[#D6CEBE] dark:border-[#3A342D] bg-[#F7F4EE] dark:bg-[#24201C] px-3 py-2 text-xs font-medium text-[#1C1917] dark:text-[#F3EFE7] hover:bg-[#EBE6DF] dark:hover:bg-[#2E2A25] whitespace-nowrap shrink-0 cursor-pointer"
            >
              {expandAllDecisions ? (
                <>
                  <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
                  Collapse extra data
                </>
              ) : (
                <>
                  <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
                  Expand all data
                </>
              )}
            </button>

            <div>
              <label htmlFor="dossier-topic-filter" className="sr-only">
                Filter decisions by topic
              </label>
              <select
                id="dossier-topic-filter"
                value={topicFilter}
                onChange={(e) => setTopicFilter(e.target.value as PolicyTopic | 'All')}
                className="min-h-[44px] md:min-h-0 rounded-md border border-[#D6CEBE] dark:border-[#3A342D] bg-white dark:bg-[#1D1A17] px-3 py-2 text-base sm:text-xs text-[#1C1917] dark:text-[#F3EFE7] focus:border-[#1E3A8A] dark:focus:border-[#60A5FA] focus:outline-none"
              >
                {TOPICS.map((topic) => (
                  <option key={topic} value={topic}>
                    {topic === 'All' ? 'All Topics' : topic}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="dossier-action-filter" className="sr-only">
                Filter decisions by position
              </label>
              <select
                id="dossier-action-filter"
                value={actionFilter}
                onChange={(e) => setActionFilter(e.target.value as DecisionActionFilter)}
                className="min-h-[44px] md:min-h-0 rounded-md border border-[#D6CEBE] dark:border-[#3A342D] bg-white dark:bg-[#1D1A17] px-3 py-2 text-base sm:text-xs text-[#1C1917] dark:text-[#F3EFE7] focus:border-[#1E3A8A] dark:focus:border-[#60A5FA] focus:outline-none"
              >
                {ACTION_FILTERS.map((f) => (
                  <option key={f.id} value={f.id}>
                    {f.label}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {filteredDecisions.length === 0 ? (
          <div className="mt-6 rounded-2xl md:rounded-sm border border-[#E5E0D8] dark:border-[#2E2A25] bg-white dark:bg-[#1D1A17] p-8 text-center text-sm text-[#57534E] dark:text-[#A8A29E]">
            No recorded decisions match that topic or action filter.{' '}
            <button
              type="button"
              onClick={() => {
                setTopicFilter('All');
                setActionFilter('All');
              }}
              className="font-medium text-[#1E3A8A] dark:text-[#60A5FA] hover:underline cursor-pointer"
            >
              Show all recorded decisions
            </button>
          </div>
        ) : (
          <div className="mt-6 space-y-4">
            {filteredDecisions.map(({ decision, record }) => {
              const showExtra = expandedDecisionIds[decision.id] ?? expandAllDecisions;

              return (
                <article
                  key={decision.id}
                  className="rounded-2xl md:rounded-sm border border-[#E5E0D8] dark:border-[#2E2A25] bg-white dark:bg-[#1D1A17] p-5 sm:p-6"
                >
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <div className="flex flex-wrap items-center gap-2 text-xs text-[#78716C] dark:text-[#A8A29E]">
                        <span className="font-mono tabular-nums">{decision.identifier}</span>
                        <span aria-hidden="true">·</span>
                        <span>{decision.date}</span>
                        <span aria-hidden="true">·</span>
                        <span>{decision.topic}</span>
                      </div>
                      <h3 className="mt-1.5 font-serif text-xl font-semibold text-[#1C1917] dark:text-[#F3EFE7]">
                        {decision.title}
                      </h3>
                    </div>

                    <ActionIndicator action={record.action} />
                  </div>

                  <p className="mt-3 text-sm font-medium text-[#1C1917] dark:text-[#F3EFE7]">
                    {record.contextNote}
                  </p>

                  <div className="mt-4 grid grid-cols-1 gap-4 border-t border-[#F1EDE6] dark:border-[#2E2A25] pt-4 text-sm text-[#44403C] dark:text-[#D6CEBE] md:grid-cols-2">
                    <div>
                      <span className="block text-xs font-medium tracking-wide text-[#78716C] dark:text-[#A8A29E]">
                        What the law did
                      </span>
                      <p className="mt-1 leading-relaxed">{decision.plainEnglishSummary}</p>
                    </div>
                    <div>
                      <span className="block text-xs font-medium tracking-wide text-[#78716C] dark:text-[#A8A29E]">
                        Everyday impact
                      </span>
                      <p className="mt-1 leading-relaxed">{decision.everydayImpact}</p>
                    </div>
                  </div>

                  {showExtra && (
                    <div className="mt-4 grid grid-cols-1 gap-4 border-t border-[#E5E0D8] dark:border-[#2E2A25] bg-[#F7F4EE] dark:bg-[#24201C] p-4 rounded-sm text-xs sm:grid-cols-3">
                      <div>
                        <span className="block font-medium text-[#78716C] dark:text-[#A8A29E]">
                          Jurisdiction &amp; Outcome
                        </span>
                        <span className="mt-1 block font-medium text-[#1C1917] dark:text-[#F3EFE7]">
                          {decision.level} · {decision.outcome}
                        </span>
                      </div>
                      <div>
                        <span className="block font-medium text-[#78716C] dark:text-[#A8A29E]">
                          Chamber Roll Call Tally
                        </span>
                        <span className="mt-1 block font-mono text-[#1C1917] dark:text-[#F3EFE7] tabular-nums">
                          {decision.rollCallTally ?? 'Executive / Governor Action'}
                        </span>
                      </div>
                      <div>
                        <span className="block font-medium text-[#78716C] dark:text-[#A8A29E]">
                          Primary Archive Source
                        </span>
                        <span className="mt-1 block text-[#44403C] dark:text-[#D6CEBE]">
                          {decision.sourceLabel}
                        </span>
                      </div>
                    </div>
                  )}

                  <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[#F1EDE6] dark:border-[#2E2A25] pt-3 text-xs text-[#78716C] dark:text-[#A8A29E]">
                    <div className="flex flex-wrap items-center gap-2">
                      <span>Citation: {record.sourceCitation}</span>
                      {decision.rollCallTally && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="font-mono tabular-nums">{decision.rollCallTally}</span>
                        </>
                      )}
                    </div>
                    <div className="flex flex-wrap items-center gap-4">
                      <button
                        type="button"
                        onClick={() => toggleDecisionDetail(decision.id)}
                        className="inline-flex min-h-[44px] md:min-h-0 items-center font-medium text-[#44403C] dark:text-[#D6CEBE] hover:underline cursor-pointer"
                      >
                        {showExtra ? 'Hide extra data' : 'Expand data'}
                      </button>
                      <button
                        type="button"
                        onClick={() => onOpenDecisionInExplorer(decision.id)}
                        className="inline-flex min-h-[44px] md:min-h-0 items-center font-medium text-[#1E3A8A] dark:text-[#60A5FA] hover:underline cursor-pointer"
                      >
                        See how others voted
                      </button>
                      <a
                        href={decision.sourceUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[44px] md:min-h-0 items-center gap-1 font-medium text-[#44403C] dark:text-[#D6CEBE] hover:text-[#1C1917] dark:hover:text-[#F3EFE7] hover:underline"
                      >
                        Official text
                        <ExternalLink className="h-3 w-3" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>

      {/* Expandable Live & Historical Official Feed */}
      <section aria-labelledby="live-archive-dossier-heading" className="pt-8 pb-4">
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl md:rounded-sm border border-[#E5E0D8] dark:border-[#2E2A25] bg-[#F7F4EE] dark:bg-[#1D1A17] p-5 sm:p-6">
          <div>
            <h2
              id="live-archive-dossier-heading"
              className="font-serif text-xl font-semibold text-[#1C1917] dark:text-[#F3EFE7]"
            >
              Past Term History &amp; Live Government Feed
            </h2>
            <p className="mt-1 text-xs text-[#57534E] dark:text-[#A8A29E]">
              Pulls live career term records from the U.S. Congress Legislators archive, recent 119th
              Congress Senate roll calls, and Federal Register executive orders.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={loadLiveFeed}
              disabled={liveLoading}
              className="inline-flex min-h-[44px] md:min-h-0 items-center gap-2 rounded-md bg-[#1E3A8A] dark:bg-[#2563EB] px-4 py-2 text-xs font-medium text-white hover:bg-[#172D6B] dark:hover:bg-[#1D4ED8] disabled:opacity-60 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <RefreshCw className={`h-3.5 w-3.5 ${liveLoading ? 'animate-spin' : ''}`} aria-hidden="true" />
              {liveFeedOpen ? 'Refresh Live & Past Data' : 'Expand Live & Past Data'}
            </button>
            <button
              type="button"
              onClick={onOpenArchive}
              className="inline-flex min-h-[44px] md:min-h-0 items-center rounded-md border border-[#D6CEBE] dark:border-[#3A342D] bg-white dark:bg-[#24201C] px-3.5 py-2 text-xs font-medium text-[#1C1917] dark:text-[#F3EFE7] hover:bg-[#F3EFE7] dark:hover:bg-[#2E2A25] whitespace-nowrap shrink-0 cursor-pointer"
            >
              Open Full Archive
            </button>
          </div>
        </div>

        {liveFeedOpen && (
          <div className="mt-4 rounded-sm border border-[#E5E0D8] dark:border-[#2E2A25] bg-white dark:bg-[#1D1A17] p-6 text-sm">
            {liveLoading && (
              <p className="text-xs text-[#57534E] dark:text-[#A8A29E]">
                Fetching official term history and live federal feeds...
              </p>
            )}
            {liveError && (
              <p className="text-xs text-[#9A3412] dark:text-[#FB923C]">{liveError}</p>
            )}
            {!liveLoading && liveData && (
              <div className="space-y-6">
                {liveData.congressHistory && (
                  <div>
                    <h3 className="font-serif text-base font-semibold text-[#1C1917] dark:text-[#F3EFE7]">
                      Complete Congressional Service Timeline ({liveData.congressHistory.firstYear}–
                      {liveData.congressHistory.lastYear})
                    </h3>
                    <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3 text-xs">
                      {liveData.congressHistory.terms.map((term, i) => (
                        <div
                          key={`${term.start}-${i}`}
                          className="rounded-sm border border-[#E5E0D8] dark:border-[#2E2A25] bg-[#FBF9F5] dark:bg-[#24201C] px-3 py-2 tabular-nums"
                        >
                          <div className="font-medium text-[#1C1917] dark:text-[#F3EFE7]">
                            {term.type === 'sen' ? 'U.S. Senator' : `U.S. Representative${term.district ? ` (Dist. ${term.district})` : ''}`} · {term.state}
                          </div>
                          <div className="mt-0.5 text-[#78716C] dark:text-[#A8A29E]">
                            {term.start} to {term.end} · {term.party}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {liveData.executiveOrders.length > 0 && (
                  <div>
                    <h3 className="font-serif text-base font-semibold text-[#1C1917] dark:text-[#F3EFE7]">
                      Recent Federal Register Executive Orders
                    </h3>
                    <ul className="mt-2 divide-y divide-[#F1EDE6] dark:divide-[#2E2A25] text-xs">
                      {liveData.executiveOrders.map((eo) => (
                        <li key={eo.document_number} className="py-2.5 flex flex-wrap items-center justify-between gap-2">
                          <div>
                            <span className="font-mono text-[#78716C] dark:text-[#A8A29E] tabular-nums">
                              {eo.executive_order_number ? `EO ${eo.executive_order_number}` : eo.document_number} · {eo.publication_date}
                            </span>
                            <div className="font-medium text-[#1C1917] dark:text-[#F3EFE7]">{eo.title}</div>
                          </div>
                          <a
                            href={eo.html_url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 font-medium text-[#1E3A8A] dark:text-[#60A5FA] hover:underline whitespace-nowrap shrink-0"
                          >
                            Federal Register
                            <ExternalLink className="h-3 w-3" aria-hidden="true" />
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {liveData.recentSenateVotes.length > 0 && (
                  <div>
                    <h3 className="font-serif text-base font-semibold text-[#1C1917] dark:text-[#F3EFE7]">
                      Live 119th Congress Senate Floor Votes (Senate.gov)
                    </h3>
                    <ul className="mt-2 divide-y divide-[#F1EDE6] dark:divide-[#2E2A25] text-xs">
                      {liveData.recentSenateVotes.map((v) => (
                        <li key={v.voteNumber} className="py-2.5 flex flex-wrap items-center justify-between gap-2">
                          <div className="max-w-2xl">
                            <span className="font-mono text-[#78716C] dark:text-[#A8A29E] tabular-nums">
                              Vote #{v.voteNumber} · {v.voteDate} · {v.issue} · {v.result} ({v.yeas}–{v.nays})
                            </span>
                            <div className="text-[#1C1917] dark:text-[#F3EFE7]">{v.title}</div>
                          </div>
                          <a
                            href={v.detailUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 font-medium text-[#1E3A8A] dark:text-[#60A5FA] hover:underline whitespace-nowrap shrink-0"
                          >
                            Senate Roll Call
                            <ExternalLink className="h-3 w-3" aria-hidden="true" />
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {!liveData.congressHistory &&
                  liveData.executiveOrders.length === 0 &&
                  liveData.recentSenateVotes.length === 0 && (
                    <p className="text-xs text-[#57534E] dark:text-[#A8A29E]">
                      State governor records are maintained in the curated state legislative ledger above.
                      Use the Full Federal Archive to inspect federal roll calls and executive orders.
                    </p>
                  )}
              </div>
            )}
          </div>
        )}
      </section>
    </div>
  );
}
