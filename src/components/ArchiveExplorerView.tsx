import {
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  ExternalLink,
  RefreshCw,
  Search,
} from 'lucide-react';
import { useCallback, useEffect, useState } from 'react';
import type {
  ArchiveLegislator,
  SenateVoteDetail,
  SenateVoteMenuItem,
} from '../utils/govArchiveParsers';

type ArchiveTab = 'senate' | 'executive' | 'legislators';

interface ExecutiveOrderItem {
  title: string;
  publication_date: string;
  signing_date: string | null;
  document_number: string;
  executive_order_number: string | null;
  abstract: string | null;
  html_url: string;
  pdf_url: string;
  president?: { identifier?: string; name?: string };
}

interface ArchiveExplorerViewProps {
  onRefreshOverview: () => void;
}

const CONGRESS_OPTIONS = [
  { value: 119, label: '119th Congress (2025–2026 · Current)' },
  { value: 118, label: '118th Congress (2023–2024)' },
  { value: 117, label: '117th Congress (2021–2022)' },
  { value: 116, label: '116th Congress (2019–2020)' },
  { value: 115, label: '115th Congress (2017–2018)' },
  { value: 114, label: '114th Congress (2015–2016)' },
  { value: 113, label: '113th Congress (2013–2014)' },
  { value: 112, label: '112th Congress (2011–2012)' },
  { value: 111, label: '111th Congress (2009–2010)' },
  { value: 110, label: '110th Congress (2007–2008)' },
  { value: 108, label: '108th Congress (2003–2004)' },
  { value: 105, label: '105th Congress (1997–1998)' },
  { value: 101, label: '101st Congress (1989–1990)' },
];

const PRESIDENT_OPTIONS = [
  { value: 'all', label: 'All Presidents (1994–Current)' },
  { value: 'donald-trump', label: 'Donald J. Trump (2017–2021, 2025–Current)' },
  { value: 'joe-biden', label: 'Joe Biden (2021–2025)' },
  { value: 'barack-obama', label: 'Barack Obama (2009–2017)' },
  { value: 'george-w-bush', label: 'George W. Bush (2001–2009)' },
  { value: 'bill-clinton', label: 'Bill Clinton (1993–2001)' },
];

export function ArchiveExplorerView({ onRefreshOverview }: ArchiveExplorerViewProps) {
  const [tab, setTab] = useState<ArchiveTab>('senate');

  // Senate state
  const [congress, setCongress] = useState<number>(119);
  const [session, setSession] = useState<1 | 2>(2);
  const [senateQuery, setSenateQuery] = useState('');
  const [senatePage, setSenatePage] = useState(1);
  const [senateVotes, setSenateVotes] = useState<SenateVoteMenuItem[]>([]);
  const [senateTotal, setSenateTotal] = useState(0);
  const [senateTotalPages, setSenateTotalPages] = useState(1);
  const [senateLoading, setSenateLoading] = useState(false);
  const [senateError, setSenateError] = useState<string | null>(null);
  const [expandedVoteDetails, setExpandedVoteDetails] = useState<Record<string, SenateVoteDetail>>({});
  const [loadingVoteKey, setLoadingVoteKey] = useState<string | null>(null);
  const [openVoteKeys, setOpenVoteKeys] = useState<Record<string, boolean>>({});

  // Executive orders state
  const [president, setPresident] = useState('all');
  const [eoQuery, setEoQuery] = useState('');
  const [eoPage, setEoPage] = useState(1);
  const [orders, setOrders] = useState<ExecutiveOrderItem[]>([]);
  const [eoCount, setEoCount] = useState(0);
  const [eoTotalPages, setEoTotalPages] = useState(1);
  const [eoLoading, setEoLoading] = useState(false);
  const [eoError, setEoError] = useState<string | null>(null);
  const [expandedEoIds, setExpandedEoIds] = useState<Record<string, boolean>>({});

  // Legislators state
  const [legScope, setLegScope] = useState<'current' | 'historical' | 'all'>('all');
  const [legParty, setLegParty] = useState('all');
  const [legChamber, setLegChamber] = useState('all');
  const [legQuery, setLegQuery] = useState('');
  const [legPage, setLegPage] = useState(1);
  const [legislators, setLegislators] = useState<ArchiveLegislator[]>([]);
  const [legTotal, setLegTotal] = useState(0);
  const [legTotalPages, setLegTotalPages] = useState(1);
  const [legLoading, setLegLoading] = useState(false);
  const [legError, setLegError] = useState<string | null>(null);
  const [expandedLegIds, setExpandedLegIds] = useState<Record<string, boolean>>({});

  const fetchSenateVotes = useCallback(
    async (refresh = false) => {
      setSenateLoading(true);
      setSenateError(null);
      try {
        const params = new URLSearchParams({
          congress: String(congress),
          session: String(session),
          q: senateQuery,
          page: String(senatePage),
        });
        if (refresh) params.set('refresh', '1');
        const res = await fetch(`/api/live/senate-votes?${params.toString()}`);
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || 'Failed to load Senate roll calls');
        setSenateVotes(data.votes ?? []);
        setSenateTotal(data.total ?? 0);
        setSenateTotalPages(data.totalPages ?? 1);
      } catch (err) {
        setSenateError(err instanceof Error ? err.message : 'Unable to load Senate.gov archive.');
      } finally {
        setSenateLoading(false);
      }
    },
    [congress, session, senateQuery, senatePage],
  );

  const fetchExecutiveOrders = useCallback(
    async (refresh = false) => {
      setEoLoading(true);
      setEoError(null);
      try {
        const params = new URLSearchParams({
          president,
          q: eoQuery,
          page: String(eoPage),
        });
        if (refresh) params.set('refresh', '1');
        const res = await fetch(`/api/live/executive-orders?${params.toString()}`);
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || 'Failed to load Executive Orders');
        setOrders(data.orders ?? []);
        setEoCount(data.count ?? 0);
        setEoTotalPages(data.totalPages ?? 1);
      } catch (err) {
        setEoError(
          err instanceof Error ? err.message : 'Unable to load FederalRegister.gov archive.',
        );
      } finally {
        setEoLoading(false);
      }
    },
    [president, eoQuery, eoPage],
  );

  const fetchLegislators = useCallback(
    async (refresh = false) => {
      setLegLoading(true);
      setLegError(null);
      try {
        const params = new URLSearchParams({
          scope: legScope,
          party: legParty,
          chamber: legChamber,
          q: legQuery,
          page: String(legPage),
        });
        if (refresh) params.set('refresh', '1');
        const res = await fetch(`/api/live/legislators?${params.toString()}`);
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || 'Failed to load Congress legislators');
        setLegislators(data.legislators ?? []);
        setLegTotal(data.total ?? 0);
        setLegTotalPages(data.totalPages ?? 1);
      } catch (err) {
        setLegError(
          err instanceof Error ? err.message : 'Unable to load historical Congress directory.',
        );
      } finally {
        setLegLoading(false);
      }
    },
    [legScope, legParty, legChamber, legQuery, legPage],
  );

  useEffect(() => {
    if (tab === 'senate') fetchSenateVotes(false);
  }, [tab, fetchSenateVotes]);

  useEffect(() => {
    if (tab === 'executive') fetchExecutiveOrders(false);
  }, [tab, fetchExecutiveOrders]);

  useEffect(() => {
    if (tab === 'legislators') fetchLegislators(false);
  }, [tab, fetchLegislators]);

  const handleExpandSenateVote = async (voteNumber: string) => {
    const key = `${congress}-${session}-${voteNumber}`;
    const nextOpen = !openVoteKeys[key];
    setOpenVoteKeys((prev) => ({ ...prev, [key]: nextOpen }));

    if (!nextOpen || expandedVoteDetails[key]) {
      return;
    }

    setLoadingVoteKey(key);
    try {
      const params = new URLSearchParams({
        congress: String(congress),
        session: String(session),
        voteNumber,
      });
      const res = await fetch(`/api/live/senate-vote-detail?${params.toString()}`);
      const detail = await res.json();
      if (res.ok) {
        setExpandedVoteDetails((prev) => ({ ...prev, [key]: detail }));
      }
    } finally {
      setLoadingVoteKey(null);
    }
  };

  const handleRefreshCurrentTab = () => {
    onRefreshOverview();
    if (tab === 'senate') fetchSenateVotes(true);
    if (tab === 'executive') fetchExecutiveOrders(true);
    if (tab === 'legislators') fetchLegislators(true);
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
      <header className="border-b border-[#E5E0D8] dark:border-[#2E2A25] pb-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-3xl">
            <p className="text-xs font-medium tracking-wide text-[#78716C] dark:text-[#A8A29E]">
              Live &amp; Historical Federal Archive (1789–Current)
            </p>
            <h1 className="mt-2 font-serif text-3xl font-semibold text-[#1C1917] dark:text-[#F3EFE7] sm:text-4xl [text-wrap:balance]">
              All Past Records &amp; Live Government Feeds
            </h1>
            <p className="mt-3 text-base leading-relaxed text-[#44403C] dark:text-[#D6CEBE]">
              Query live U.S. Senate roll-call votes back to the 101st Congress (1989), presidential
              executive orders back to 1994, and every current or historical member of the U.S.
              Congress since 1789—updated directly from official federal feeds.
            </p>
          </div>

          <button
            type="button"
            onClick={handleRefreshCurrentTab}
            className="inline-flex min-h-[44px] md:min-h-0 items-center gap-2 rounded-md bg-[#1E3A8A] dark:bg-[#2563EB] px-4 py-2.5 text-xs font-medium text-white hover:bg-[#172D6B] dark:hover:bg-[#1D4ED8] whitespace-nowrap shrink-0 cursor-pointer"
          >
            <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
            Refresh Live Feed
          </button>
        </div>

        {/* Sub-navigation Tabs */}
        <div
          role="tablist"
          aria-label="Archive datasets"
          className="mt-6 flex flex-wrap md:inline-flex items-center gap-1 rounded-md border border-[#E5E0D8] dark:border-[#2E2A25] bg-[#F3EFE7] dark:bg-[#1D1A17] p-1"
        >
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'senate'}
            onClick={() => setTab('senate')}
            className={`min-h-[44px] md:min-h-0 px-3.5 sm:px-4 py-2 text-xs font-medium rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              tab === 'senate'
                ? 'bg-white dark:bg-[#2B2621] text-[#1C1917] dark:text-[#F3EFE7] shadow-xs'
                : 'text-[#57534E] dark:text-[#A8A29E] hover:text-[#1C1917] dark:hover:text-[#F3EFE7]'
            }`}
          >
            Senate Roll Calls (1989–Current)
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'executive'}
            onClick={() => setTab('executive')}
            className={`min-h-[44px] md:min-h-0 px-3.5 sm:px-4 py-2 text-xs font-medium rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              tab === 'executive'
                ? 'bg-white dark:bg-[#2B2621] text-[#1C1917] dark:text-[#F3EFE7] shadow-xs'
                : 'text-[#57534E] dark:text-[#A8A29E] hover:text-[#1C1917] dark:hover:text-[#F3EFE7]'
            }`}
          >
            Executive Orders (1994–Current)
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'legislators'}
            onClick={() => setTab('legislators')}
            className={`min-h-[44px] md:min-h-0 px-3.5 sm:px-4 py-2 text-xs font-medium rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              tab === 'legislators'
                ? 'bg-white dark:bg-[#2B2621] text-[#1C1917] dark:text-[#F3EFE7] shadow-xs'
                : 'text-[#57534E] dark:text-[#A8A29E] hover:text-[#1C1917] dark:hover:text-[#F3EFE7]'
            }`}
          >
            All U.S. Legislators (1789–Current)
          </button>
        </div>
      </header>

      {/* TAB 1: SENATE ROLL CALLS */}
      {tab === 'senate' && (
        <section aria-label="Senate Roll Calls Archive" className="pt-6">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-12">
            <div className="md:col-span-4">
              <label
                htmlFor="archive-congress"
                className="block text-xs font-medium text-[#57534E] dark:text-[#D6CEBE] mb-1.5"
              >
                Congress Term
              </label>
              <select
                id="archive-congress"
                value={congress}
                onChange={(e) => {
                  setCongress(Number(e.target.value));
                  setSenatePage(1);
                }}
                className="w-full min-h-[44px] md:min-h-0 rounded-md border border-[#D6CEBE] dark:border-[#3A342D] bg-white dark:bg-[#1D1A17] px-3 py-2.5 text-base sm:text-sm text-[#1C1917] dark:text-[#F3EFE7] focus:outline-none"
              >
                {CONGRESS_OPTIONS.map((c) => (
                  <option key={c.value} value={c.value}>
                    {c.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="md:col-span-3">
              <label
                htmlFor="archive-session"
                className="block text-xs font-medium text-[#57534E] dark:text-[#D6CEBE] mb-1.5"
              >
                Session
              </label>
              <select
                id="archive-session"
                value={session}
                onChange={(e) => {
                  setSession(Number(e.target.value) as 1 | 2);
                  setSenatePage(1);
                }}
                className="w-full min-h-[44px] md:min-h-0 rounded-md border border-[#D6CEBE] dark:border-[#3A342D] bg-white dark:bg-[#1D1A17] px-3 py-2.5 text-base sm:text-sm text-[#1C1917] dark:text-[#F3EFE7] focus:outline-none"
              >
                <option value={2}>Session 2 (Even Year)</option>
                <option value={1}>Session 1 (Odd Year)</option>
              </select>
            </div>

            <div className="md:col-span-5">
              <label
                htmlFor="archive-senate-search"
                className="block text-xs font-medium text-[#57534E] dark:text-[#D6CEBE] mb-1.5"
              >
                Filter roll calls by bill or keyword
              </label>
              <div className="relative">
                <Search
                  className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#78716C] dark:text-[#A8A29E]"
                  aria-hidden="true"
                />
                <input
                  id="archive-senate-search"
                  type="search"
                  value={senateQuery}
                  onChange={(e) => {
                    setSenateQuery(e.target.value);
                    setSenatePage(1);
                  }}
                  placeholder="Search S.Res, nomination, cloture, tax..."
                  className="w-full min-h-[44px] md:min-h-0 rounded-md border border-[#D6CEBE] dark:border-[#3A342D] bg-white dark:bg-[#1D1A17] py-2.5 pl-10 pr-4 text-base sm:text-sm text-[#1C1917] dark:text-[#F3EFE7] placeholder:text-[#A8A29E] dark:placeholder:text-[#78716C] focus:outline-none"
                />
              </div>
            </div>
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-2 text-xs text-[#57534E] dark:text-[#A8A29E] tabular-nums">
            <span>
              Source: U.S. Senate Legislative Information System ·{' '}
              <strong className="text-[#1C1917] dark:text-[#F3EFE7]">{senateTotal}</strong> roll calls found
            </span>
            <span>
              Page {senatePage} of {senateTotalPages}
            </span>
          </div>

          {senateLoading ? (
            <div className="mt-6 rounded-sm border border-[#E5E0D8] dark:border-[#2E2A25] bg-white dark:bg-[#1D1A17] p-8 text-sm text-[#57534E] dark:text-[#A8A29E]">
              Loading roll-call votes from Senate.gov...
            </div>
          ) : senateError ? (
            <div className="mt-6 rounded-sm border border-[#E5E0D8] dark:border-[#2E2A25] bg-white dark:bg-[#1D1A17] p-8 text-sm text-[#9A3412] dark:text-[#FB923C]">
              {senateError}
            </div>
          ) : (
            <div className="mt-4 space-y-4">
              {senateVotes.map((vote) => {
                const key = `${congress}-${session}-${vote.voteNumber}`;
                const isOpen = Boolean(openVoteKeys[key]);
                const detail = expandedVoteDetails[key];

                return (
                  <article
                    key={key}
                    className="rounded-sm border border-[#E5E0D8] dark:border-[#2E2A25] bg-white dark:bg-[#1D1A17] p-5"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-4">
                      <div className="max-w-3xl">
                        <div className="flex flex-wrap items-center gap-2 text-xs text-[#78716C] dark:text-[#A8A29E] tabular-nums">
                          <span className="font-mono font-medium text-[#1C1917] dark:text-[#F3EFE7]">
                            Vote #{vote.voteNumber}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span>{vote.voteDate}</span>
                          {vote.issue && (
                            <>
                              <span aria-hidden="true">·</span>
                              <span className="font-mono">{vote.issue}</span>
                            </>
                          )}
                          <span aria-hidden="true">·</span>
                          <span>{vote.question}</span>
                        </div>
                        <h2 className="mt-1.5 font-serif text-lg font-semibold text-[#1C1917] dark:text-[#F3EFE7]">
                          {vote.title}
                        </h2>
                      </div>

                      <div className="text-right text-xs tabular-nums">
                        <div className="font-medium text-[#1C1917] dark:text-[#F3EFE7]">
                          {vote.result}
                        </div>
                        {vote.yeas !== null && vote.nays !== null && (
                          <div className="mt-1 font-mono text-[#78716C] dark:text-[#A8A29E]">
                            {vote.yeas} Yea – {vote.nays} Nay
                          </div>
                        )}
                      </div>
                    </div>

                    {isOpen && (
                      <div className="mt-4 rounded-sm border border-[#E5E0D8] dark:border-[#2E2A25] bg-[#F7F4EE] dark:bg-[#24201C] p-4 text-xs">
                        {loadingVoteKey === key ? (
                          <p className="text-[#57534E] dark:text-[#A8A29E]">
                            Loading individual senator votes from Senate.gov...
                          </p>
                        ) : detail ? (
                          <div>
                            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E5E0D8] dark:border-[#2E2A25] pb-2">
                              <span className="font-medium text-[#1C1917] dark:text-[#F3EFE7]">
                                {detail.resultText}
                              </span>
                              <span className="font-mono text-[#78716C] dark:text-[#A8A29E] tabular-nums">
                                Yea {detail.counts.yeas} · Nay {detail.counts.nays} · Absent{' '}
                                {detail.counts.absent}
                              </span>
                            </div>
                            <div className="mt-3 grid grid-cols-1 gap-x-6 gap-y-1 sm:grid-cols-2 lg:grid-cols-4 max-h-72 overflow-y-auto pr-2">
                              {detail.members.map((m, idx) => (
                                <div
                                  key={`${m.memberFull}-${idx}`}
                                  className="flex items-center justify-between gap-2 py-0.5"
                                >
                                  <span className="truncate text-[#1C1917] dark:text-[#F3EFE7]">
                                    {m.memberFull}
                                  </span>
                                  <span
                                    className={`font-mono shrink-0 ${
                                      m.voteCast === 'Yea'
                                        ? 'text-[#14532D] dark:text-[#4ADE80]'
                                        : m.voteCast === 'Nay'
                                          ? 'text-[#9A3412] dark:text-[#FB923C]'
                                          : 'text-[#78716C] dark:text-[#A8A29E]'
                                    }`}
                                  >
                                    {m.voteCast}
                                  </span>
                                </div>
                              ))}
                            </div>
                          </div>
                        ) : (
                          <p className="text-[#9A3412] dark:text-[#FB923C]">
                            Individual senator breakdown unavailable for this vote.
                          </p>
                        )}
                      </div>
                    )}

                    <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[#F1EDE6] dark:border-[#2E2A25] pt-3 text-xs">
                      <button
                        type="button"
                        onClick={() => handleExpandSenateVote(vote.voteNumber)}
                        aria-expanded={isOpen}
                        className="inline-flex min-h-[44px] md:min-h-0 items-center gap-1 font-medium text-[#1E3A8A] dark:text-[#60A5FA] hover:underline cursor-pointer"
                      >
                        {isOpen ? (
                          <>
                            <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
                            Hide senator-by-senator votes
                          </>
                        ) : (
                          <>
                            <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
                            Expand full roll call (all 100 Senators)
                          </>
                        )}
                      </button>

                      <a
                        href={vote.detailUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[44px] md:min-h-0 items-center gap-1 text-[#57534E] dark:text-[#A8A29E] hover:text-[#1C1917] dark:hover:text-[#F3EFE7] hover:underline"
                      >
                        Senate.gov record
                        <ExternalLink className="h-3 w-3" aria-hidden="true" />
                      </a>
                    </div>
                  </article>
                );
              })}
            </div>
          )}

          {senateTotalPages > 1 && (
            <div className="mt-6 flex items-center justify-between border-t border-[#E5E0D8] dark:border-[#2E2A25] pt-4">
              <button
                type="button"
                disabled={senatePage <= 1}
                onClick={() => setSenatePage((p) => Math.max(1, p - 1))}
                className="inline-flex min-h-[44px] md:min-h-0 items-center gap-1 rounded-md border border-[#D6CEBE] dark:border-[#3A342D] bg-white dark:bg-[#1D1A17] px-3.5 py-2 text-xs font-medium text-[#1C1917] dark:text-[#F3EFE7] disabled:opacity-40 cursor-pointer"
              >
                <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
                Previous
              </button>
              <button
                type="button"
                disabled={senatePage >= senateTotalPages}
                onClick={() => setSenatePage((p) => Math.min(senateTotalPages, p + 1))}
                className="inline-flex min-h-[44px] md:min-h-0 items-center gap-1 rounded-md border border-[#D6CEBE] dark:border-[#3A342D] bg-white dark:bg-[#1D1A17] px-3.5 py-2 text-xs font-medium text-[#1C1917] dark:text-[#F3EFE7] disabled:opacity-40 cursor-pointer"
              >
                Next
                <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          )}
        </section>
      )}

      {/* TAB 2: EXECUTIVE ORDERS */}
      {tab === 'executive' && (
        <section aria-label="Presidential Executive Orders Archive" className="pt-6">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-12">
            <div className="md:col-span-5">
              <label
                htmlFor="archive-president"
                className="block text-xs font-medium text-[#57534E] dark:text-[#D6CEBE] mb-1.5"
              >
                President
              </label>
              <select
                id="archive-president"
                value={president}
                onChange={(e) => {
                  setPresident(e.target.value);
                  setEoPage(1);
                }}
                className="w-full min-h-[44px] md:min-h-0 rounded-md border border-[#D6CEBE] dark:border-[#3A342D] bg-white dark:bg-[#1D1A17] px-3 py-2.5 text-base sm:text-sm text-[#1C1917] dark:text-[#F3EFE7] focus:outline-none"
              >
                {PRESIDENT_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="md:col-span-7">
              <label
                htmlFor="archive-eo-search"
                className="block text-xs font-medium text-[#57534E] dark:text-[#D6CEBE] mb-1.5"
              >
                Search Executive Orders by subject
              </label>
              <div className="relative">
                <Search
                  className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#78716C] dark:text-[#A8A29E]"
                  aria-hidden="true"
                />
                <input
                  id="archive-eo-search"
                  type="search"
                  value={eoQuery}
                  onChange={(e) => {
                    setEoQuery(e.target.value);
                    setEoPage(1);
                  }}
                  placeholder="Try “housing”, “tariff”, “healthcare”, or “energy”..."
                  className="w-full min-h-[44px] md:min-h-0 rounded-md border border-[#D6CEBE] dark:border-[#3A342D] bg-white dark:bg-[#1D1A17] py-2.5 pl-10 pr-4 text-base sm:text-sm text-[#1C1917] dark:text-[#F3EFE7] placeholder:text-[#A8A29E] dark:placeholder:text-[#78716C] focus:outline-none"
                />
              </div>
            </div>
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-2 text-xs text-[#57534E] dark:text-[#A8A29E] tabular-nums">
            <span>
              Source: National Archives Federal Register ·{' '}
              <strong className="text-[#1C1917] dark:text-[#F3EFE7]">{eoCount}</strong> executive
              orders indexed
            </span>
            <span>
              Page {eoPage} of {eoTotalPages}
            </span>
          </div>

          {eoLoading ? (
            <div className="mt-6 rounded-sm border border-[#E5E0D8] dark:border-[#2E2A25] bg-white dark:bg-[#1D1A17] p-8 text-sm text-[#57534E] dark:text-[#A8A29E]">
              Loading presidential actions from FederalRegister.gov...
            </div>
          ) : eoError ? (
            <div className="mt-6 rounded-sm border border-[#E5E0D8] dark:border-[#2E2A25] bg-white dark:bg-[#1D1A17] p-8 text-sm text-[#9A3412] dark:text-[#FB923C]">
              {eoError}
            </div>
          ) : (
            <div className="mt-4 space-y-4">
              {orders.map((eo) => {
                const isOpen = Boolean(expandedEoIds[eo.document_number]);
                return (
                  <article
                    key={eo.document_number}
                    className="rounded-sm border border-[#E5E0D8] dark:border-[#2E2A25] bg-white dark:bg-[#1D1A17] p-5"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-4">
                      <div>
                        <div className="flex flex-wrap items-center gap-2 text-xs text-[#78716C] dark:text-[#A8A29E] tabular-nums">
                          <span className="font-mono font-medium text-[#1C1917] dark:text-[#F3EFE7]">
                            {eo.executive_order_number
                              ? `Executive Order ${eo.executive_order_number}`
                              : `Doc ${eo.document_number}`}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span>Published {eo.publication_date}</span>
                          {eo.president?.name && (
                            <>
                              <span aria-hidden="true">·</span>
                              <span>{eo.president.name}</span>
                            </>
                          )}
                        </div>
                        <h2 className="mt-1.5 font-serif text-lg font-semibold text-[#1C1917] dark:text-[#F3EFE7]">
                          {eo.title}
                        </h2>
                      </div>
                    </div>

                    {isOpen && (
                      <div className="mt-3 rounded-sm border border-[#E5E0D8] dark:border-[#2E2A25] bg-[#F7F4EE] dark:bg-[#24201C] p-4 text-xs space-y-2 text-[#44403C] dark:text-[#D6CEBE]">
                        <div className="grid grid-cols-1 gap-2 sm:grid-cols-3 tabular-nums">
                          <div>
                            <span className="text-[#78716C] dark:text-[#A8A29E]">Signing Date: </span>
                            <strong className="text-[#1C1917] dark:text-[#F3EFE7]">
                              {eo.signing_date ?? eo.publication_date}
                            </strong>
                          </div>
                          <div>
                            <span className="text-[#78716C] dark:text-[#A8A29E]">Document No.: </span>
                            <strong className="font-mono text-[#1C1917] dark:text-[#F3EFE7]">
                              {eo.document_number}
                            </strong>
                          </div>
                          <div>
                            <span className="text-[#78716C] dark:text-[#A8A29E]">Archive Link: </span>
                            <a
                              href={eo.pdf_url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="font-medium text-[#1E3A8A] dark:text-[#60A5FA] hover:underline"
                            >
                              Official PDF
                            </a>
                          </div>
                        </div>
                        {eo.abstract && <p className="leading-relaxed">{eo.abstract}</p>}
                      </div>
                    )}

                    <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[#F1EDE6] dark:border-[#2E2A25] pt-3 text-xs">
                      <button
                        type="button"
                        onClick={() =>
                          setExpandedEoIds((prev) => ({
                            ...prev,
                            [eo.document_number]: !prev[eo.document_number],
                          }))
                        }
                        className="inline-flex min-h-[44px] md:min-h-0 items-center gap-1 font-medium text-[#1E3A8A] dark:text-[#60A5FA] hover:underline cursor-pointer"
                      >
                        {isOpen ? (
                          <>
                            <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
                            Hide citation data
                          </>
                        ) : (
                          <>
                            <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
                            Expand citation &amp; PDF data
                          </>
                        )}
                      </button>

                      <a
                        href={eo.html_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[44px] md:min-h-0 items-center gap-1 text-[#57534E] dark:text-[#A8A29E] hover:text-[#1C1917] dark:hover:text-[#F3EFE7] hover:underline"
                      >
                        Full Order on FederalRegister.gov
                        <ExternalLink className="h-3 w-3" aria-hidden="true" />
                      </a>
                    </div>
                  </article>
                );
              })}
            </div>
          )}

          {eoTotalPages > 1 && (
            <div className="mt-6 flex items-center justify-between border-t border-[#E5E0D8] dark:border-[#2E2A25] pt-4">
              <button
                type="button"
                disabled={eoPage <= 1}
                onClick={() => setEoPage((p) => Math.max(1, p - 1))}
                className="inline-flex min-h-[44px] md:min-h-0 items-center gap-1 rounded-md border border-[#D6CEBE] dark:border-[#3A342D] bg-white dark:bg-[#1D1A17] px-3.5 py-2 text-xs font-medium text-[#1C1917] dark:text-[#F3EFE7] disabled:opacity-40 cursor-pointer"
              >
                <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
                Previous
              </button>
              <button
                type="button"
                disabled={eoPage >= eoTotalPages}
                onClick={() => setEoPage((p) => Math.min(eoTotalPages, p + 1))}
                className="inline-flex min-h-[44px] md:min-h-0 items-center gap-1 rounded-md border border-[#D6CEBE] dark:border-[#3A342D] bg-white dark:bg-[#1D1A17] px-3.5 py-2 text-xs font-medium text-[#1C1917] dark:text-[#F3EFE7] disabled:opacity-40 cursor-pointer"
              >
                Next
                <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          )}
        </section>
      )}

      {/* TAB 3: ALL U.S. LEGISLATORS (1789-CURRENT) */}
      {tab === 'legislators' && (
        <section aria-label="Historical and Current Congress Legislators" className="pt-6">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-12">
            <div className="md:col-span-3">
              <label
                htmlFor="leg-scope"
                className="block text-xs font-medium text-[#57534E] dark:text-[#D6CEBE] mb-1.5"
              >
                Era / Scope
              </label>
              <select
                id="leg-scope"
                value={legScope}
                onChange={(e) => {
                  setLegScope(e.target.value as 'current' | 'historical' | 'all');
                  setLegPage(1);
                }}
                className="w-full min-h-[44px] md:min-h-0 rounded-md border border-[#D6CEBE] dark:border-[#3A342D] bg-white dark:bg-[#1D1A17] px-3 py-2.5 text-base sm:text-sm text-[#1C1917] dark:text-[#F3EFE7] focus:outline-none"
              >
                <option value="all">All (1789–Current)</option>
                <option value="current">Current Congress</option>
                <option value="historical">Past Members (1789–2025)</option>
              </select>
            </div>

            <div className="md:col-span-2">
              <label
                htmlFor="leg-chamber"
                className="block text-xs font-medium text-[#57534E] dark:text-[#D6CEBE] mb-1.5"
              >
                Chamber
              </label>
              <select
                id="leg-chamber"
                value={legChamber}
                onChange={(e) => {
                  setLegChamber(e.target.value);
                  setLegPage(1);
                }}
                className="w-full min-h-[44px] md:min-h-0 rounded-md border border-[#D6CEBE] dark:border-[#3A342D] bg-white dark:bg-[#1D1A17] px-3 py-2.5 text-base sm:text-sm text-[#1C1917] dark:text-[#F3EFE7] focus:outline-none"
              >
                <option value="all">Both</option>
                <option value="senate">Senate</option>
                <option value="house">House</option>
              </select>
            </div>

            <div className="md:col-span-2">
              <label
                htmlFor="leg-party"
                className="block text-xs font-medium text-[#57534E] dark:text-[#D6CEBE] mb-1.5"
              >
                Party
              </label>
              <select
                id="leg-party"
                value={legParty}
                onChange={(e) => {
                  setLegParty(e.target.value);
                  setLegPage(1);
                }}
                className="w-full min-h-[44px] md:min-h-0 rounded-md border border-[#D6CEBE] dark:border-[#3A342D] bg-white dark:bg-[#1D1A17] px-3 py-2.5 text-base sm:text-sm text-[#1C1917] dark:text-[#F3EFE7] focus:outline-none"
              >
                <option value="all">All Parties</option>
                <option value="democratic">Democratic</option>
                <option value="republican">Republican</option>
                <option value="independent">Independent / Other</option>
              </select>
            </div>

            <div className="md:col-span-5">
              <label
                htmlFor="leg-search"
                className="block text-xs font-medium text-[#57534E] dark:text-[#D6CEBE] mb-1.5"
              >
                Search any past or current lawmaker
              </label>
              <div className="relative">
                <Search
                  className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#78716C] dark:text-[#A8A29E]"
                  aria-hidden="true"
                />
                <input
                  id="leg-search"
                  type="search"
                  value={legQuery}
                  onChange={(e) => {
                    setLegQuery(e.target.value);
                    setLegPage(1);
                  }}
                  placeholder="Try “Obama”, “McCain”, “Lincoln”, “Manchin”..."
                  className="w-full min-h-[44px] md:min-h-0 rounded-md border border-[#D6CEBE] dark:border-[#3A342D] bg-white dark:bg-[#1D1A17] py-2.5 pl-10 pr-4 text-base sm:text-sm text-[#1C1917] dark:text-[#F3EFE7] placeholder:text-[#A8A29E] dark:placeholder:text-[#78716C] focus:outline-none"
                />
              </div>
            </div>
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-2 text-xs text-[#57534E] dark:text-[#A8A29E] tabular-nums">
            <span>
              Source: U.S. Congress Biographical &amp; Legislators Archive ·{' '}
              <strong className="text-[#1C1917] dark:text-[#F3EFE7]">
                {legTotal.toLocaleString()}
              </strong>{' '}
              members matched
            </span>
            <span>
              Page {legPage} of {legTotalPages}
            </span>
          </div>

          {legLoading ? (
            <div className="mt-6 rounded-sm border border-[#E5E0D8] dark:border-[#2E2A25] bg-white dark:bg-[#1D1A17] p-8 text-sm text-[#57534E] dark:text-[#A8A29E]">
              Loading Congressional directory (1789–present)...
            </div>
          ) : legError ? (
            <div className="mt-6 rounded-sm border border-[#E5E0D8] dark:border-[#2E2A25] bg-white dark:bg-[#1D1A17] p-8 text-sm text-[#9A3412] dark:text-[#FB923C]">
              {legError}
            </div>
          ) : (
            <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
              {legislators.map((leg) => {
                const isOpen = Boolean(expandedLegIds[leg.bioguideId]);
                return (
                  <article
                    key={leg.bioguideId}
                    className="rounded-sm border border-[#E5E0D8] dark:border-[#2E2A25] bg-white dark:bg-[#1D1A17] p-5 flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <h2 className="font-serif text-lg font-semibold text-[#1C1917] dark:text-[#F3EFE7]">
                            {leg.fullName}
                          </h2>
                          <p className="mt-0.5 text-xs text-[#57534E] dark:text-[#A8A29E]">
                            {leg.chamber} · {leg.state} · {leg.party}
                          </p>
                        </div>
                        <span className="font-mono text-xs text-[#78716C] dark:text-[#A8A29E] tabular-nums shrink-0">
                          {leg.firstYear}–{leg.isCurrent ? 'Present' : leg.lastYear}
                        </span>
                      </div>

                      {isOpen && (
                        <div className="mt-3 rounded-sm border border-[#E5E0D8] dark:border-[#2E2A25] bg-[#F7F4EE] dark:bg-[#24201C] p-3 text-xs space-y-1.5">
                          <div className="font-medium text-[#1C1917] dark:text-[#F3EFE7]">
                            Served Terms ({leg.terms.length})
                          </div>
                          <ul className="space-y-1 text-[#44403C] dark:text-[#D6CEBE] max-h-40 overflow-y-auto tabular-nums">
                            {leg.terms.map((t, i) => (
                              <li key={`${t.start}-${i}`}>
                                {t.type === 'sen' ? 'Senate' : `House${t.district ? ` (${t.state}-${t.district})` : ''}`} ·{' '}
                                {t.start} to {t.end} · {t.party}
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>

                    <div className="mt-4 flex items-center justify-between border-t border-[#F1EDE6] dark:border-[#2E2A25] pt-3 text-xs">
                      <button
                        type="button"
                        onClick={() =>
                          setExpandedLegIds((prev) => ({
                            ...prev,
                            [leg.bioguideId]: !prev[leg.bioguideId],
                          }))
                        }
                        className="inline-flex min-h-[44px] md:min-h-0 items-center gap-1 font-medium text-[#1E3A8A] dark:text-[#60A5FA] hover:underline cursor-pointer"
                      >
                        {isOpen ? (
                          <>
                            <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
                            Hide term history
                          </>
                        ) : (
                          <>
                            <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
                            Expand term history ({leg.terms.length})
                          </>
                        )}
                      </button>

                      <a
                        href={leg.bioguideUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[44px] md:min-h-0 items-center gap-1 text-[#57534E] dark:text-[#A8A29E] hover:text-[#1C1917] dark:hover:text-[#F3EFE7] hover:underline"
                      >
                        Congress Bioguide
                        <ExternalLink className="h-3 w-3" aria-hidden="true" />
                      </a>
                    </div>
                  </article>
                );
              })}
            </div>
          )}

          {legTotalPages > 1 && (
            <div className="mt-6 flex items-center justify-between border-t border-[#E5E0D8] dark:border-[#2E2A25] pt-4">
              <button
                type="button"
                disabled={legPage <= 1}
                onClick={() => setLegPage((p) => Math.max(1, p - 1))}
                className="inline-flex min-h-[44px] md:min-h-0 items-center gap-1 rounded-md border border-[#D6CEBE] dark:border-[#3A342D] bg-white dark:bg-[#1D1A17] px-3.5 py-2 text-xs font-medium text-[#1C1917] dark:text-[#F3EFE7] disabled:opacity-40 cursor-pointer"
              >
                <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
                Previous
              </button>
              <button
                type="button"
                disabled={legPage >= legTotalPages}
                onClick={() => setLegPage((p) => Math.min(legTotalPages, p + 1))}
                className="inline-flex min-h-[44px] md:min-h-0 items-center gap-1 rounded-md border border-[#D6CEBE] dark:border-[#3A342D] bg-white dark:bg-[#1D1A17] px-3.5 py-2 text-xs font-medium text-[#1C1917] dark:text-[#F3EFE7] disabled:opacity-40 cursor-pointer"
              >
                Next
                <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          )}
        </section>
      )}
    </div>
  );
}
