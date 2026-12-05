import { ChevronDown, ChevronUp, ExternalLink, Search } from 'lucide-react';
import { useState } from 'react';
import { DECISIONS } from '../data/decisions';
import { POLITICIANS } from '../data/politicians';
import { PolicyTopic } from '../types/politics';
import {
  filterDecisionsCatalog,
  getParticipantsForDecision,
  normalizeActionPolarity,
} from '../utils/politicsIndex';

interface DecisionsExplorerViewProps {
  focusedDecisionId: string | null;
  onSelectPolitician: (politicianId: string) => void;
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

export function DecisionsExplorerView({
  focusedDecisionId,
  onSelectPolitician,
}: DecisionsExplorerViewProps) {
  const [query, setQuery] = useState('');
  const [topic, setTopic] = useState<PolicyTopic | 'All'>('All');
  const [level, setLevel] = useState<'All' | 'Federal' | 'State'>('All');
  const [archiveImgError, setArchiveImgError] = useState(false);
  const [expandedDecisionIds, setExpandedDecisionIds] = useState<Record<string, boolean>>({});

  const filtered = filterDecisionsCatalog(DECISIONS, query, topic, level);

  const toggleExpanded = (id: string) => {
    setExpandedDecisionIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
      <header className="border-b border-[#E5E0D8] dark:border-[#2E2A25] pb-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch">
          <div className="lg:col-span-7 flex flex-col justify-between">
            <div>
              <p className="text-xs font-medium tracking-wide text-[#78716C] dark:text-[#A8A29E]">
                Legislative &amp; Executive Archive
              </p>
              <h1 className="mt-2 font-serif text-3xl font-semibold text-[#1C1917] dark:text-[#F3EFE7] sm:text-4xl [text-wrap:balance]">
                Key Laws &amp; Decisions Explorer
              </h1>
              <p className="mt-3 max-w-2xl text-base leading-relaxed text-[#44403C] dark:text-[#D6CEBE]">
                Browse major federal and state laws, read what each bill actually changed in everyday
                life, and expand detailed roll-call citations for indexed officials.
              </p>
            </div>
          </div>

          <figure className="lg:col-span-5 flex flex-col">
            <div className="flex-1 overflow-hidden rounded-sm border border-[#D6CEBE] dark:border-[#3A342D] bg-[#EBE6DF] dark:bg-[#26221E] min-h-[170px]">
              {!archiveImgError ? (
                <img
                  src="/src/assets/images/decisions_capitol_archive_1796480860930.jpg"
                  alt="Editorial ink illustration of the U.S. Capitol dome, bound statute volumes, and brass balance scales"
                  referrerPolicy="no-referrer"
                  onError={() => setArchiveImgError(true)}
                  className="h-full w-full object-cover lg:h-full dark:brightness-95"
                />
              ) : (
                <div className="flex h-full min-h-[170px] items-center justify-center p-6 text-center font-serif text-[#1C1917] dark:text-[#F3EFE7]">
                  Legislative Statute &amp; Roll-Call Archive
                </div>
              )}
            </div>
            <figcaption className="mt-2 font-serif text-xs italic text-[#78716C] dark:text-[#A8A29E]">
              Fig. 3 — Federal and state statutory decisions indexed with roll-call citations.
            </figcaption>
          </figure>
        </div>

        {/* Controls */}
        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-12">
          <div className="sm:col-span-5">
            <label
              htmlFor="decisions-search"
              className="block text-xs font-medium text-[#57534E] dark:text-[#D6CEBE] mb-1.5"
            >
              Search bills or topics
            </label>
            <div className="relative">
              <Search
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#78716C] dark:text-[#A8A29E]"
                aria-hidden="true"
              />
              <input
                id="decisions-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search bill number, insulin, chips, tax..."
                className="w-full min-h-[44px] md:min-h-0 rounded-md border border-[#D6CEBE] dark:border-[#3A342D] bg-white dark:bg-[#1D1A17] py-2.5 pl-10 pr-4 text-base sm:text-sm text-[#1C1917] dark:text-[#F3EFE7] placeholder:text-[#A8A29E] dark:placeholder:text-[#78716C] focus:border-[#1E3A8A] dark:focus:border-[#60A5FA] focus:outline-none"
              />
            </div>
          </div>

          <div className="sm:col-span-4">
            <label
              htmlFor="decisions-topic"
              className="block text-xs font-medium text-[#57534E] dark:text-[#D6CEBE] mb-1.5"
            >
              Policy Topic
            </label>
            <select
              id="decisions-topic"
              value={topic}
              onChange={(e) => setTopic(e.target.value as PolicyTopic | 'All')}
              className="w-full min-h-[44px] md:min-h-0 rounded-md border border-[#D6CEBE] dark:border-[#3A342D] bg-white dark:bg-[#1D1A17] px-3 py-2.5 text-base sm:text-sm text-[#1C1917] dark:text-[#F3EFE7] focus:border-[#1E3A8A] dark:focus:border-[#60A5FA] focus:outline-none"
            >
              {TOPICS.map((t) => (
                <option key={t} value={t}>
                  {t === 'All' ? 'All Topics' : t}
                </option>
              ))}
            </select>
          </div>

          <div className="sm:col-span-3">
            <span className="block text-xs font-medium text-[#57534E] dark:text-[#D6CEBE] mb-1.5">
              Jurisdiction
            </span>
            <div
              role="group"
              aria-label="Filter by jurisdiction level"
              className="flex items-center gap-1 rounded-md border border-[#E5E0D8] dark:border-[#2E2A25] bg-[#F3EFE7] dark:bg-[#1D1A17] p-1"
            >
              {(['All', 'Federal', 'State'] as const).map((lvl) => (
                <button
                  key={lvl}
                  type="button"
                  onClick={() => setLevel(lvl)}
                  aria-pressed={level === lvl}
                  className={`flex-1 min-h-[40px] md:min-h-0 rounded-sm py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                    level === lvl
                      ? 'bg-white dark:bg-[#2B2621] text-[#1C1917] dark:text-[#F3EFE7] shadow-xs'
                      : 'text-[#57534E] dark:text-[#A8A29E]'
                  }`}
                >
                  {lvl}
                </button>
              ))}
            </div>
          </div>
        </div>
      </header>

      <div className="mt-6 text-xs text-[#57534E] dark:text-[#A8A29E] tabular-nums">
        Showing{' '}
        <strong className="font-semibold text-[#1C1917] dark:text-[#F3EFE7]">{filtered.length}</strong>{' '}
        recorded decisions
      </div>

      {filtered.length === 0 ? (
        <div className="mt-6 rounded-sm border border-[#E5E0D8] dark:border-[#2E2A25] bg-white dark:bg-[#1D1A17] p-10 text-center text-sm text-[#57534E] dark:text-[#A8A29E]">
          No legislative decisions match those filters.{' '}
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setTopic('All');
              setLevel('All');
            }}
            className="font-medium text-[#1E3A8A] dark:text-[#60A5FA] hover:underline cursor-pointer"
          >
            Reset filters
          </button>
        </div>
      ) : (
        <div className="mt-6 space-y-6">
          {filtered.map((decision) => {
            const participants = getParticipantsForDecision(decision.id, POLITICIANS);
            const supportive = participants.filter(
              (p) => normalizeActionPolarity(p.record.action) === 'support',
            );
            const opposed = participants.filter(
              (p) => normalizeActionPolarity(p.record.action) === 'oppose',
            );
            const isHighlighted = focusedDecisionId === decision.id;
            const isExpanded = Boolean(expandedDecisionIds[decision.id]);

            return (
              <article
                key={decision.id}
                id={`decision-${decision.id}`}
                className={`rounded-2xl md:rounded-sm border bg-white dark:bg-[#1D1A17] p-5 sm:p-6 ${
                  isHighlighted
                    ? 'border-[#1E3A8A] dark:border-[#60A5FA]'
                    : 'border-[#E5E0D8] dark:border-[#2E2A25]'
                }`}
              >
                <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#F1EDE6] dark:border-[#2E2A25] pb-4">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[#78716C] dark:text-[#A8A29E]">
                      <span className="font-mono tabular-nums text-[#1C1917] dark:text-[#F3EFE7] font-medium">
                        {decision.identifier}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{decision.date}</span>
                      <span aria-hidden="true">·</span>
                      <span>{decision.level}</span>
                      <span aria-hidden="true">·</span>
                      <span>{decision.topic}</span>
                    </div>
                    <h2 className="mt-1.5 font-serif text-2xl font-semibold text-[#1C1917] dark:text-[#F3EFE7]">
                      {decision.title}
                    </h2>
                  </div>

                  <div className="text-right text-xs">
                    <div className="font-medium text-[#1C1917] dark:text-[#F3EFE7]">
                      {decision.outcome}
                    </div>
                    {decision.rollCallTally && (
                      <div className="mt-1 font-mono text-[#78716C] dark:text-[#A8A29E] tabular-nums">
                        {decision.rollCallTally}
                      </div>
                    )}
                  </div>
                </div>

                <div className="mt-4 grid grid-cols-1 gap-6 md:grid-cols-2">
                  <div>
                    <h3 className="text-xs font-medium tracking-wide text-[#78716C] dark:text-[#A8A29E]">
                      Plain-English Summary
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#292524] dark:text-[#E7E2D8]">
                      {decision.plainEnglishSummary}
                    </p>
                  </div>
                  <div>
                    <h3 className="text-xs font-medium tracking-wide text-[#78716C] dark:text-[#A8A29E]">
                      What It Meant for Households
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#292524] dark:text-[#E7E2D8]">
                      {decision.everydayImpact}
                    </p>
                  </div>
                </div>

                {/* Indexed Officials Breakdown */}
                {participants.length > 0 && (
                  <div className="mt-6 grid grid-cols-1 gap-4 border-t border-[#E5E0D8] dark:border-[#2E2A25] pt-4 md:grid-cols-2">
                    <div>
                      <h4 className="text-xs font-medium tracking-wide text-[#14532D] dark:text-[#4ADE80]">
                        Yea / Signed / Sponsored ({supportive.length})
                      </h4>
                      <div className="mt-2 flex flex-wrap gap-x-3 gap-y-1.5 text-sm">
                        {supportive.length === 0 ? (
                          <span className="text-xs text-[#78716C] dark:text-[#A8A29E]">
                            None in current index
                          </span>
                        ) : (
                          supportive.map(({ politician, record }) => (
                            <button
                              key={politician.id}
                              type="button"
                              onClick={() => onSelectPolitician(politician.id)}
                              className="text-left text-xs font-medium text-[#1C1917] dark:text-[#F3EFE7] underline decoration-[#D6CEBE] dark:decoration-[#44403C] underline-offset-4 hover:decoration-[#1E3A8A] dark:hover:decoration-[#60A5FA] hover:text-[#1E3A8A] dark:hover:text-[#93C5FD] cursor-pointer"
                            >
                              {politician.name} ({politician.party.charAt(0)}-{politician.stateCode}) ·{' '}
                              <span className="font-mono text-[#14532D] dark:text-[#4ADE80]">
                                {record.action}
                              </span>
                            </button>
                          ))
                        )}
                      </div>
                    </div>

                    <div>
                      <h4 className="text-xs font-medium tracking-wide text-[#9A3412] dark:text-[#FB923C]">
                        Nay / Opposed ({opposed.length})
                      </h4>
                      <div className="mt-2 flex flex-wrap gap-x-3 gap-y-1.5 text-sm">
                        {opposed.length === 0 ? (
                          <span className="text-xs text-[#78716C] dark:text-[#A8A29E]">
                            None in current index
                          </span>
                        ) : (
                          opposed.map(({ politician, record }) => (
                            <button
                              key={politician.id}
                              type="button"
                              onClick={() => onSelectPolitician(politician.id)}
                              className="text-left text-xs font-medium text-[#1C1917] dark:text-[#F3EFE7] underline decoration-[#D6CEBE] dark:decoration-[#44403C] underline-offset-4 hover:decoration-[#1E3A8A] dark:hover:decoration-[#60A5FA] hover:text-[#1E3A8A] dark:hover:text-[#93C5FD] cursor-pointer"
                            >
                              {politician.name} ({politician.party.charAt(0)}-{politician.stateCode}) ·{' '}
                              <span className="font-mono text-[#9A3412] dark:text-[#FB923C]">
                                {record.action}
                              </span>
                            </button>
                          ))
                        )}
                      </div>
                    </div>
                  </div>
                )}

                {isExpanded && participants.length > 0 && (
                  <div className="mt-4 rounded-sm border border-[#E5E0D8] dark:border-[#2E2A25] bg-[#F7F4EE] dark:bg-[#24201C] p-4">
                    <h4 className="text-xs font-medium text-[#1C1917] dark:text-[#F3EFE7]">
                      Individual Positions, Political Wings &amp; Roll-Call Citations
                    </h4>
                    <div className="mt-3 divide-y divide-[#E5E0D8] dark:divide-[#2E2A25] text-xs">
                      {participants.map(({ politician, record }) => (
                        <div
                          key={politician.id}
                          className="py-2 flex flex-wrap items-baseline justify-between gap-2"
                        >
                          <div className="max-w-2xl">
                            <span className="font-medium text-[#1C1917] dark:text-[#F3EFE7]">
                              {politician.name}
                            </span>{' '}
                            <span className="text-[#78716C] dark:text-[#A8A29E]">
                              ({politician.party} · {politician.ideologyFaction})
                            </span>
                            <span className="text-[#44403C] dark:text-[#D6CEBE]">
                              {' '}
                              — {record.contextNote}
                            </span>
                          </div>
                          <span className="font-mono text-[11px] text-[#78716C] dark:text-[#A8A29E] tabular-nums">
                            {record.action} · {record.sourceCitation}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[#F1EDE6] dark:border-[#2E2A25] pt-3 text-xs text-[#78716C] dark:text-[#A8A29E]">
                  <span>Source: {decision.sourceLabel}</span>
                  <div className="flex flex-wrap items-center gap-4">
                    {participants.length > 0 && (
                      <button
                        type="button"
                        onClick={() => toggleExpanded(decision.id)}
                        aria-expanded={isExpanded}
                        className="inline-flex min-h-[44px] md:min-h-0 items-center gap-1 font-medium text-[#44403C] dark:text-[#D6CEBE] hover:text-[#1C1917] dark:hover:text-[#F3EFE7] hover:underline cursor-pointer"
                      >
                        {isExpanded ? (
                          <>
                            <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
                            Hide bill data
                          </>
                        ) : (
                          <>
                            <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
                            Expand full roll call ({participants.length})
                          </>
                        )}
                      </button>
                    )}
                    <a
                      href={decision.sourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] md:min-h-0 items-center gap-1 font-medium text-[#1E3A8A] dark:text-[#60A5FA] hover:underline"
                    >
                      Official legislative record
                      <ExternalLink className="h-3 w-3" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
