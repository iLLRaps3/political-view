import {
  ArrowRight,
  Check,
  ChevronDown,
  ChevronUp,
  Plus,
  RotateCcw,
  Search,
  SlidersHorizontal,
  X,
} from 'lucide-react';
import { useState } from 'react';
import { DECISIONS_BY_ID } from '../data/decisions';
import { POLITICIANS } from '../data/politicians';
import {
  IdeologyFaction,
  OfficeChamber,
  PartyAffiliation,
  PolicyTopic,
  Politician,
} from '../types/politics';
import {
  countActiveFilters,
  getAvailableFactions,
  getAvailableStateCodes,
  PoliticianFilterCriteria,
} from '../utils/politicsIndex';
import { PoliticianMonogram } from './PoliticianMonogram';

interface PoliticianIndexViewProps {
  politicians: Politician[];
  totalCount: number;
  totalDecisionsCount: number;
  criteria: PoliticianFilterCriteria;
  compareIds: string[];
  onCriteriaChange: (next: PoliticianFilterCriteria) => void;
  onResetFilters: () => void;
  onSelectPolitician: (politicianId: string) => void;
  onToggleCompare: (politicianId: string) => void;
  onClearCompare: () => void;
  onOpenCompare: () => void;
  onExploreDecisions: () => void;
  onOpenArchive: () => void;
}

const CHAMBERS: Array<OfficeChamber | 'All'> = [
  'All',
  'Executive',
  'Senate',
  'House',
  'Governor',
];

const PARTIES: Array<PartyAffiliation | 'All'> = [
  'All',
  'Democratic',
  'Republican',
  'Independent',
];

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

export function PoliticianIndexView({
  politicians,
  totalCount,
  totalDecisionsCount,
  criteria,
  compareIds,
  onCriteriaChange,
  onResetFilters,
  onSelectPolitician,
  onToggleCompare,
  onClearCompare,
  onOpenCompare,
  onExploreDecisions,
  onOpenArchive,
}: PoliticianIndexViewProps) {
  const [heroImageError, setHeroImageError] = useState(false);
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({});
  const [filterSheetOpen, setFilterSheetOpen] = useState(false);
  const availableStates = getAvailableStateCodes(POLITICIANS);
  const availableFactions = getAvailableFactions(POLITICIANS);

  const toggleExpandCard = (id: string) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const activeFilterCount = countActiveFilters(criteria);
  const nonQueryFilterCount = activeFilterCount - (criteria.query.trim().length > 0 ? 1 : 0);
  const hasActiveFilters = activeFilterCount > 0;

  return (
    <div className="mx-auto max-w-6xl px-4 py-6 sm:py-8 sm:px-6 lg:px-8">
      {/* Editorial Hero Split */}
      <section className="grid grid-cols-1 gap-8 border-b border-[#E5E0D8] dark:border-[#2E2A25] pb-10 lg:grid-cols-12 lg:items-stretch">
        <div className="flex flex-col justify-between lg:col-span-7">
          <div>
            <p className="text-xs font-medium tracking-wide text-[#78716C] dark:text-[#A8A29E]">
              Non-Partisan Civic Directory · Plain-English Public Record
            </p>
            <h1 className="mt-3 font-serif text-3xl font-semibold leading-tight text-[#1C1917] dark:text-[#F3EFE7] sm:text-5xl [text-wrap:balance]">
              Every official’s decisions, translated into what your vote means.
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#44403C] dark:text-[#D6CEBE]">
              Look up elected leaders across federal and state offices, check whether they align with
              Democratic Socialist, Progressive, Moderate, Libertarian, or Populist Conservative wings,
              and see how their record affects everyday life—without scores or spin.
            </p>
          </div>

          <div className="mt-6 sm:mt-7 flex flex-wrap items-center gap-3">
            <a
              href="#directory-controls"
              className="inline-flex min-h-[44px] md:min-h-0 items-center gap-2 rounded-md bg-[#1E3A8A] dark:bg-[#2563EB] px-5 py-2.5 text-sm font-medium text-white transition-colors duration-150 hover:bg-[#172D6B] dark:hover:bg-[#1D4ED8] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A8A] dark:focus-visible:outline-[#60A5FA]"
            >
              Browse Officials Index
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <button
              type="button"
              onClick={onExploreDecisions}
              className="inline-flex min-h-[44px] md:min-h-0 items-center gap-2 rounded-md border border-[#D6CEBE] dark:border-[#3A342D] bg-white dark:bg-[#1D1A17] px-4 py-2.5 text-sm font-medium text-[#1C1917] dark:text-[#F3EFE7] transition-colors duration-150 hover:bg-[#F3EFE7] dark:hover:bg-[#26221E] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A8A] dark:focus-visible:outline-[#60A5FA]"
            >
              Explore Key Laws &amp; Votes
            </button>
            <button
              type="button"
              onClick={onOpenArchive}
              className="inline-flex min-h-[44px] md:min-h-0 items-center gap-2 rounded-md border border-[#D6CEBE] dark:border-[#3A342D] bg-transparent px-4 py-2.5 text-sm font-medium text-[#44403C] dark:text-[#D6CEBE] transition-colors duration-150 hover:bg-[#F3EFE7] dark:hover:bg-[#26221E] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A8A] dark:focus-visible:outline-[#60A5FA]"
            >
              Past &amp; Live Federal Archive
            </button>
          </div>
        </div>

        <figure className="lg:col-span-5 flex flex-col">
          <div className="relative flex-1 overflow-hidden rounded-sm border border-[#D6CEBE] dark:border-[#3A342D] bg-[#EBE6DF] dark:bg-[#26221E] min-h-[220px]">
            {!heroImageError ? (
              <img
                src="/src/assets/images/civic_hall_editorial_1796480390134.jpg"
                alt="Editorial architectural illustration of a classical legislative chamber and public archive gallery"
                referrerPolicy="no-referrer"
                onError={() => setHeroImageError(true)}
                className="h-full w-full object-cover lg:h-full dark:brightness-95"
              />
            ) : (
              <div className="flex h-full min-h-[220px] flex-col items-center justify-center p-8 text-center">
                <span className="font-serif text-lg text-[#1C1917] dark:text-[#F3EFE7]">
                  Public Record Archive
                </span>
                <span className="mt-1 text-xs text-[#78716C] dark:text-[#A8A29E]">
                  Congressional &amp; State Legislative Records
                </span>
              </div>
            )}
          </div>
          <figcaption className="mt-2 font-serif text-xs italic text-[#78716C] dark:text-[#A8A29E]">
            Fig. 1 — CivicLedger public archive covering executive, congressional, and gubernatorial records.
          </figcaption>
        </figure>
      </section>

      {/* Operational Index Facts Ribbon */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E5E0D8] dark:border-[#2E2A25] py-4 text-xs text-[#57534E] dark:text-[#A8A29E]">
        <div className="flex flex-wrap items-center gap-3 tabular-nums">
          <span>
            <strong className="font-semibold text-[#1C1917] dark:text-[#F3EFE7]">{totalCount}</strong>{' '}
            Featured Dossiers
          </span>
          <span aria-hidden="true">·</span>
          <span>
            <strong className="font-semibold text-[#1C1917] dark:text-[#F3EFE7]">
              {totalDecisionsCount}
            </strong>{' '}
            Landmark Laws
          </span>
          <span aria-hidden="true">·</span>
          <span>Live &amp; Historical Records (1789–Current): Congress, Senate.gov &amp; Federal Register</span>
        </div>
        <span className="text-[#78716C] dark:text-[#A8A29E]">No scores or candidate rankings</span>
      </div>

      {/* Search & Filter Toolbar */}
      <section id="directory-controls" aria-label="Search and filter politicians" className="pt-6 sm:pt-8 pb-6">
        {/* Mobile Touch Search & Filter Sheet Trigger */}
        <div className="md:hidden space-y-3">
          <div>
            <label
              htmlFor="mobile-politician-search"
              className="block text-xs font-medium text-[#57534E] dark:text-[#D6CEBE] mb-1.5"
            >
              Search by politician, wing, state, or bill
            </label>
            <div className="relative">
              <Search
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#78716C] dark:text-[#A8A29E]"
                aria-hidden="true"
              />
              <input
                id="mobile-politician-search"
                type="search"
                value={criteria.query}
                onChange={(e) => onCriteriaChange({ ...criteria, query: e.target.value })}
                placeholder="Try “Democratic Socialist”, “KY”, or “CHIPS”..."
                className="w-full min-h-[44px] rounded-lg border border-[#D6CEBE] dark:border-[#3A342D] bg-white dark:bg-[#1D1A17] py-2.5 pl-10 pr-4 text-base text-[#1C1917] dark:text-[#F3EFE7] placeholder:text-[#A8A29E] dark:placeholder:text-[#78716C] focus:border-[#1E3A8A] dark:focus:border-[#60A5FA] focus:outline-none"
              />
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              data-testid="mobile-filter-sheet-trigger"
              onClick={() => setFilterSheetOpen(true)}
              className={`inline-flex min-h-[44px] items-center gap-2 rounded-lg border px-4 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                nonQueryFilterCount > 0
                  ? 'border-[#1E3A8A] dark:border-[#60A5FA] bg-[#1E3A8A]/10 dark:bg-[#60A5FA]/15 text-[#1E3A8A] dark:text-[#93C5FD]'
                  : 'border-[#D6CEBE] dark:border-[#3A342D] bg-white dark:bg-[#1D1A17] text-[#1C1917] dark:text-[#F3EFE7]'
              }`}
            >
              <SlidersHorizontal className="h-4 w-4" aria-hidden="true" />
              <span>
                Filters{nonQueryFilterCount > 0 ? ` (${nonQueryFilterCount})` : ''}
              </span>
            </button>

            <div className="flex flex-1 items-center gap-1.5 overflow-x-auto py-0.5">
              {CHAMBERS.map((chamber) => {
                const active = criteria.chamber === chamber;
                return (
                  <button
                    key={chamber}
                    type="button"
                    onClick={() => onCriteriaChange({ ...criteria, chamber })}
                    aria-pressed={active}
                    className={`min-h-[44px] px-3 py-2 text-xs font-medium rounded-lg border whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'border-[#1E3A8A] dark:border-[#60A5FA] bg-[#1E3A8A] dark:bg-[#2563EB] text-white'
                        : 'border-[#E5E0D8] dark:border-[#2E2A25] bg-[#F3EFE7] dark:bg-[#1D1A17] text-[#57534E] dark:text-[#D6CEBE]'
                    }`}
                  >
                    {chamber === 'All' ? 'All Offices' : chamber}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex items-center justify-between text-xs text-[#57534E] dark:text-[#A8A29E] pt-1">
            <span className="tabular-nums">
              Showing{' '}
              <strong className="font-semibold text-[#1C1917] dark:text-[#F3EFE7]">
                {politicians.length}
              </strong>{' '}
              of {totalCount} officials
            </span>
            {hasActiveFilters && (
              <button
                type="button"
                onClick={onResetFilters}
                className="inline-flex min-h-[44px] items-center gap-1.5 px-2 font-medium text-[#1E3A8A] dark:text-[#60A5FA] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                Reset
              </button>
            )}
          </div>
        </div>

        {/* Desktop 5-Column Inline Toolbar */}
        <div className="hidden md:block">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <label
                htmlFor="politician-search"
                className="block text-xs font-medium text-[#57534E] dark:text-[#D6CEBE] mb-1.5"
              >
                Search by politician, wing, state, or bill
              </label>
              <div className="relative">
                <Search
                  className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#78716C] dark:text-[#A8A29E]"
                  aria-hidden="true"
                />
                <input
                  id="politician-search"
                  type="search"
                  value={criteria.query}
                  onChange={(e) => onCriteriaChange({ ...criteria, query: e.target.value })}
                  placeholder="Try “Democratic Socialist”, “KY”, or “CHIPS”..."
                  className="w-full rounded-md border border-[#D6CEBE] dark:border-[#3A342D] bg-white dark:bg-[#1D1A17] py-2.5 pl-10 pr-4 text-sm text-[#1C1917] dark:text-[#F3EFE7] placeholder:text-[#A8A29E] dark:placeholder:text-[#78716C] focus:border-[#1E3A8A] dark:focus:border-[#60A5FA] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1E3A8A]/20"
                />
              </div>
            </div>

            <div className="lg:col-span-2">
              <label
                htmlFor="party-select"
                className="block text-xs font-medium text-[#57534E] dark:text-[#D6CEBE] mb-1.5"
              >
                Party
              </label>
              <select
                id="party-select"
                value={criteria.party}
                onChange={(e) =>
                  onCriteriaChange({
                    ...criteria,
                    party: e.target.value as PartyAffiliation | 'All',
                  })
                }
                className="w-full rounded-md border border-[#D6CEBE] dark:border-[#3A342D] bg-white dark:bg-[#1D1A17] px-3 py-2.5 text-sm text-[#1C1917] dark:text-[#F3EFE7] focus:border-[#1E3A8A] dark:focus:border-[#60A5FA] focus:outline-none"
              >
                {PARTIES.map((party) => (
                  <option key={party} value={party}>
                    {party === 'All' ? 'All Parties' : party}
                  </option>
                ))}
              </select>
            </div>

            <div className="lg:col-span-2">
              <label
                htmlFor="faction-select"
                className="block text-xs font-medium text-[#57534E] dark:text-[#D6CEBE] mb-1.5"
              >
                Political Wing
              </label>
              <select
                id="faction-select"
                value={criteria.faction ?? 'All'}
                onChange={(e) =>
                  onCriteriaChange({
                    ...criteria,
                    faction: e.target.value as IdeologyFaction | 'All',
                  })
                }
                className="w-full rounded-md border border-[#D6CEBE] dark:border-[#3A342D] bg-white dark:bg-[#1D1A17] px-3 py-2.5 text-sm text-[#1C1917] dark:text-[#F3EFE7] focus:border-[#1E3A8A] dark:focus:border-[#60A5FA] focus:outline-none"
              >
                <option value="All">All Wings</option>
                {availableFactions.map((faction) => (
                  <option key={faction} value={faction}>
                    {faction}
                  </option>
                ))}
              </select>
            </div>

            <div className="lg:col-span-2">
              <label
                htmlFor="state-select"
                className="block text-xs font-medium text-[#57534E] dark:text-[#D6CEBE] mb-1.5"
              >
                State / Scope
              </label>
              <select
                id="state-select"
                value={criteria.stateCode ?? 'All'}
                onChange={(e) =>
                  onCriteriaChange({
                    ...criteria,
                    stateCode: e.target.value,
                  })
                }
                className="w-full rounded-md border border-[#D6CEBE] dark:border-[#3A342D] bg-white dark:bg-[#1D1A17] px-3 py-2.5 text-sm text-[#1C1917] dark:text-[#F3EFE7] focus:border-[#1E3A8A] dark:focus:border-[#60A5FA] focus:outline-none"
              >
                <option value="All">All States</option>
                {availableStates.map((code) => (
                  <option key={code} value={code}>
                    {code === 'US' ? 'National (US)' : code}
                  </option>
                ))}
              </select>
            </div>

            <div className="lg:col-span-2">
              <label
                htmlFor="topic-select"
                className="block text-xs font-medium text-[#57534E] dark:text-[#D6CEBE] mb-1.5"
              >
                Policy Focus
              </label>
              <select
                id="topic-select"
                value={criteria.topic}
                onChange={(e) =>
                  onCriteriaChange({
                    ...criteria,
                    topic: e.target.value as PolicyTopic | 'All',
                  })
                }
                className="w-full rounded-md border border-[#D6CEBE] dark:border-[#3A342D] bg-white dark:bg-[#1D1A17] px-3 py-2.5 text-sm text-[#1C1917] dark:text-[#F3EFE7] focus:border-[#1E3A8A] dark:focus:border-[#60A5FA] focus:outline-none"
              >
                {TOPICS.map((topic) => (
                  <option key={topic} value={topic}>
                    {topic === 'All' ? 'All Topics' : topic}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Office Chamber Segmented Filter + Count */}
          <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
            <div
              role="group"
              aria-label="Filter by office chamber"
              className="inline-flex flex-wrap items-center gap-1 rounded-md border border-[#E5E0D8] dark:border-[#2E2A25] bg-[#F3EFE7] dark:bg-[#1D1A17] p-1"
            >
              {CHAMBERS.map((chamber) => {
                const active = criteria.chamber === chamber;
                return (
                  <button
                    key={chamber}
                    type="button"
                    onClick={() => onCriteriaChange({ ...criteria, chamber })}
                    aria-pressed={active}
                    className={`px-3 py-1.5 text-xs font-medium rounded-sm transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A8A] dark:focus-visible:outline-[#60A5FA] ${
                      active
                        ? 'bg-white dark:bg-[#2B2621] text-[#1C1917] dark:text-[#F3EFE7] shadow-xs'
                        : 'text-[#57534E] dark:text-[#A8A29E] hover:text-[#1C1917] dark:hover:text-[#F3EFE7]'
                    }`}
                  >
                    {chamber === 'All' ? 'All Offices' : chamber}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-4 text-xs text-[#57534E] dark:text-[#A8A29E]">
              <span data-testid="results-count" className="tabular-nums">
                Showing{' '}
                <strong className="font-semibold text-[#1C1917] dark:text-[#F3EFE7]">
                  {politicians.length}
                </strong>{' '}
                of {totalCount} officials
              </span>
              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={onResetFilters}
                  className="inline-flex items-center gap-1.5 font-medium text-[#1E3A8A] dark:text-[#60A5FA] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  Reset filters
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Comparison Selection Strip */}
        {compareIds.length > 0 && (
          <div className="mt-5 flex flex-wrap items-center justify-between gap-4 rounded-md border border-[#D6CEBE] dark:border-[#3A342D] bg-[#F3EFE7] dark:bg-[#1D1A17] px-4 py-3">
            <div className="text-sm text-[#1C1917] dark:text-[#F3EFE7]">
              <span className="font-medium">Selected to compare ({compareIds.length}/2): </span>
              <span className="text-[#44403C] dark:text-[#D6CEBE]">
                {compareIds
                  .map((id) => POLITICIANS.find((p) => p.id === id)?.name)
                  .filter(Boolean)
                  .join(' vs. ') || `${compareIds.length} official(s) selected`}
              </span>
            </div>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={onClearCompare}
                className="text-xs font-medium text-[#57534E] dark:text-[#A8A29E] hover:text-[#1C1917] dark:hover:text-[#F3EFE7] hover:underline cursor-pointer"
              >
                Clear
              </button>
              <button
                type="button"
                onClick={onOpenCompare}
                className="rounded-md bg-[#1E3A8A] dark:bg-[#2563EB] px-4 py-2 text-xs font-medium text-white hover:bg-[#172D6B] dark:hover:bg-[#1D4ED8] whitespace-nowrap shrink-0 cursor-pointer"
              >
                {compareIds.length === 2 ? 'View Side-by-Side Comparison' : 'Pick Second Official'}
              </button>
            </div>
          </div>
        )}
      </section>

      {/* Directory Grid */}
      {politicians.length === 0 ? (
        <div className="my-8 rounded-md border border-[#E5E0D8] dark:border-[#2E2A25] bg-white dark:bg-[#1D1A17] p-12 text-center">
          <h2 className="font-serif text-xl font-medium text-[#1C1917] dark:text-[#F3EFE7]">
            No officials match your current filters
          </h2>
          <p className="mt-2 text-sm text-[#57534E] dark:text-[#A8A29E]">
            Try broadening your search term or clearing the party, wing, state, or topic filters. Or
            search 12,000+ current and historical lawmakers in the{' '}
            <button
              type="button"
              onClick={onOpenArchive}
              className="font-medium text-[#1E3A8A] dark:text-[#60A5FA] hover:underline cursor-pointer"
            >
              Past &amp; Live Federal Archive
            </button>
            .
          </p>
          <button
            type="button"
            onClick={onResetFilters}
            className="mt-5 inline-flex items-center gap-2 rounded-md bg-[#1E3A8A] dark:bg-[#2563EB] px-4 py-2 text-xs font-medium text-white hover:bg-[#172D6B] dark:hover:bg-[#1D4ED8] cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            Reset all filters
          </button>
        </div>
      ) : (
        <section
          aria-label="Politicians directory"
          data-testid="politician-grid"
          className="grid grid-cols-1 gap-5 md:grid-cols-2"
        >
          {politicians.map((politician) => {
            const isCompared = compareIds.includes(politician.id);
            const isExpanded = Boolean(expandedIds[politician.id]);
            const recentDecision = politician.decisions[0]
              ? DECISIONS_BY_ID[politician.decisions[0].decisionId]
              : undefined;

            return (
              <article
                key={politician.id}
                className="flex flex-col justify-between rounded-2xl md:rounded-sm border border-[#E5E0D8] dark:border-[#2E2A25] bg-white dark:bg-[#1D1A17] p-5 sm:p-6 transition-colors duration-150 hover:border-[#C7BFA9] dark:hover:border-[#4B443B]"
              >
                <div>
                  <div className="flex items-start gap-4">
                    <PoliticianMonogram
                      name={politician.name}
                      initials={politician.initials}
                      stateCode={politician.stateCode}
                      party={politician.party}
                      chamber={politician.chamber}
                      portraitUrl={politician.portraitUrl}
                    />
                    <div className="min-w-0 flex-1">
                      <h2 className="font-serif text-xl font-semibold text-[#1C1917] dark:text-[#F3EFE7] leading-snug">
                        {politician.name}
                      </h2>
                      <p className="mt-1 text-xs text-[#57534E] dark:text-[#A8A29E]">
                        <span>{politician.currentRole}</span>
                        <span aria-hidden="true"> · </span>
                        <span>{politician.stateOrJurisdiction}</span>
                      </p>
                      <p className="mt-1 text-xs font-medium text-[#1E3A8A] dark:text-[#93C5FD]">
                        <span>{politician.party}</span>
                        <span aria-hidden="true" className="text-[#A8A29E] dark:text-[#78716C]">
                          {' '}
                          ·{' '}
                        </span>
                        <span>{politician.ideologyFaction}</span>
                      </p>
                    </div>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-[#292524] dark:text-[#E7E2D8]">
                    {politician.oneLineFocus}
                  </p>

                  <div className="mt-4 border-t border-[#F1EDE6] dark:border-[#2E2A25] pt-3 text-xs text-[#57534E] dark:text-[#A8A29E]">
                    <div>
                      <span className="font-medium text-[#44403C] dark:text-[#D6CEBE]">
                        Key issues:{' '}
                      </span>
                      <span>{politician.primaryTopics.join(' · ')}</span>
                    </div>
                    {recentDecision && (
                      <div className="mt-1.5">
                        <span className="font-medium text-[#44403C] dark:text-[#D6CEBE]">
                          Latest indexed action:{' '}
                        </span>
                        <span className="font-mono text-[11px] tabular-nums text-[#78716C] dark:text-[#A8A29E]">
                          {recentDecision.identifier}
                        </span>{' '}
                        <span>
                          ({politician.decisions[0].action} on {recentDecision.title})
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Expandable Data Drawer */}
                  {isExpanded && (
                    <div
                      data-testid={`expanded-card-${politician.id}`}
                      className="mt-4 space-y-3 border-t border-[#E5E0D8] dark:border-[#2E2A25] bg-[#F7F4EE] dark:bg-[#24201C] p-4 rounded-sm text-xs"
                    >
                      <div>
                        <span className="block font-medium text-[#1C1917] dark:text-[#F3EFE7]">
                          Wing classification basis ({politician.ideologyFaction})
                        </span>
                        <p className="mt-1 leading-relaxed text-[#44403C] dark:text-[#D6CEBE]">
                          {politician.factionBasis}
                        </p>
                      </div>

                      <div>
                        <span className="block font-medium text-[#1C1917] dark:text-[#F3EFE7]">
                          Governing approach &amp; history
                        </span>
                        <p className="mt-1 leading-relaxed text-[#44403C] dark:text-[#D6CEBE]">
                          {politician.voterMeaning.governingPhilosophy}
                        </p>
                        <p className="mt-1 text-[#78716C] dark:text-[#A8A29E] tabular-nums">
                          Tenure: Since {politician.servingSince}
                          {politician.priorPublicOffice ? ` · Prior: ${politician.priorPublicOffice}` : ''}
                        </p>
                      </div>

                      <div>
                        <span className="block font-medium text-[#1C1917] dark:text-[#F3EFE7]">
                          What voting for them affects
                        </span>
                        <ul className="mt-1.5 space-y-1.5 text-[#44403C] dark:text-[#D6CEBE]">
                          {politician.voterMeaning.householdImplications.map((imp) => (
                            <li key={imp.area}>
                              <strong className="font-medium text-[#1C1917] dark:text-[#F3EFE7]">
                                {imp.area}:
                              </strong>{' '}
                              {imp.summary}
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div>
                        <span className="block font-medium text-[#1C1917] dark:text-[#F3EFE7]">
                          All indexed decisions ({politician.decisions.length})
                        </span>
                        <ul className="mt-1.5 space-y-1 text-[#44403C] dark:text-[#D6CEBE]">
                          {politician.decisions.map((rec) => {
                            const dec = DECISIONS_BY_ID[rec.decisionId];
                            if (!dec) return null;
                            return (
                              <li key={rec.decisionId} className="tabular-nums">
                                <span className="font-mono text-[11px] text-[#78716C] dark:text-[#A8A29E]">
                                  {dec.year} · {dec.identifier}
                                </span>{' '}
                                — <strong className="font-medium">{rec.action}</strong> on {dec.title}
                              </li>
                            );
                          })}
                        </ul>
                      </div>
                    </div>
                  )}
                </div>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-[#E5E0D8] dark:border-[#2E2A25] pt-4">
                  <button
                    type="button"
                    onClick={() => toggleExpandCard(politician.id)}
                    aria-expanded={isExpanded}
                    className="inline-flex min-h-[44px] md:min-h-0 items-center gap-1 rounded-md border border-[#D6CEBE] dark:border-[#3A342D] bg-[#F7F4EE] dark:bg-[#24201C] px-3 py-1.5 text-xs font-medium text-[#44403C] dark:text-[#D6CEBE] hover:bg-[#EBE6DF] dark:hover:bg-[#2F2A24] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A8A] dark:focus-visible:outline-[#60A5FA]"
                  >
                    {isExpanded ? (
                      <>
                        <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
                        Hide data
                      </>
                    ) : (
                      <>
                        <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
                        Expand data ({politician.decisions.length})
                      </>
                    )}
                  </button>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => onToggleCompare(politician.id)}
                      aria-pressed={isCompared}
                      aria-label={
                        isCompared
                          ? `Remove ${politician.name} from comparison`
                          : `Select ${politician.name} to compare`
                      }
                      className={`inline-flex min-h-[44px] md:min-h-0 items-center gap-1.5 rounded-md border px-3 py-1.5 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A8A] dark:focus-visible:outline-[#60A5FA] ${
                        isCompared
                          ? 'border-[#1E3A8A] dark:border-[#60A5FA] bg-[#1E3A8A]/10 dark:bg-[#60A5FA]/15 text-[#1E3A8A] dark:text-[#93C5FD]'
                          : 'border-[#D6CEBE] dark:border-[#3A342D] bg-white dark:bg-[#1D1A17] text-[#44403C] dark:text-[#D6CEBE] hover:bg-[#F7F4EE] dark:hover:bg-[#26221E]'
                      }`}
                    >
                      {isCompared ? (
                        <>
                          <Check className="h-3.5 w-3.5" aria-hidden="true" />
                          Selected
                        </>
                      ) : (
                        <>
                          <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                          Compare
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() => onSelectPolitician(politician.id)}
                      className="inline-flex min-h-[44px] md:min-h-0 items-center gap-1.5 rounded-md bg-[#1C1917] dark:bg-[#F3EFE7] px-3.5 py-1.5 text-xs font-medium text-white dark:text-[#141210] transition-colors duration-150 hover:bg-[#292524] dark:hover:bg-[#E5E0D8] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A8A] dark:focus-visible:outline-[#60A5FA]"
                    >
                      Read Record &amp; Impact
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </section>
      )}

      {/* Mobile Touch Filter Bottom Sheet */}
      {filterSheetOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="mobile-filter-sheet-title"
          data-testid="mobile-filter-sheet"
          className="fixed inset-0 z-50 md:hidden flex items-end bg-black/50 backdrop-blur-xs"
          onClick={() => setFilterSheetOpen(false)}
        >
          <div
            className="w-full max-h-[85vh] flex flex-col rounded-t-3xl border-t border-[#D6CEBE] dark:border-[#3A342D] bg-[#FBF9F5] dark:bg-[#191613] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Drag handle affordance */}
            <div className="pt-3 pb-1 flex justify-center">
              <div className="h-1 w-10 rounded-full bg-[#D6CEBE] dark:bg-[#3A342D]" />
            </div>

            <div className="flex items-center justify-between border-b border-[#E5E0D8] dark:border-[#2E2A25] px-5 py-3">
              <div>
                <h2
                  id="mobile-filter-sheet-title"
                  className="font-serif text-lg font-semibold text-[#1C1917] dark:text-[#F3EFE7]"
                >
                  Filter Officials
                </h2>
                <p className="text-xs text-[#78716C] dark:text-[#A8A29E] tabular-nums">
                  {politicians.length} of {totalCount} officials matched
                </p>
              </div>
              <button
                type="button"
                onClick={() => setFilterSheetOpen(false)}
                aria-label="Close filters"
                className="flex h-11 w-11 items-center justify-center rounded-lg text-[#57534E] dark:text-[#A8A29E] hover:bg-[#EBE6DF] dark:hover:bg-[#2E2A25] cursor-pointer"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-5 py-5 space-y-6">
              {/* Party */}
              <div>
                <span className="block text-xs font-medium text-[#57534E] dark:text-[#D6CEBE] mb-2">
                  Party Affiliation
                </span>
                <div className="grid grid-cols-2 gap-2">
                  {PARTIES.map((party) => {
                    const active = criteria.party === party;
                    return (
                      <button
                        key={party}
                        type="button"
                        onClick={() => onCriteriaChange({ ...criteria, party })}
                        aria-pressed={active}
                        className={`min-h-[44px] rounded-lg border px-3 py-2 text-xs font-medium text-left cursor-pointer ${
                          active
                            ? 'border-[#1E3A8A] dark:border-[#60A5FA] bg-[#1E3A8A] dark:bg-[#2563EB] text-white'
                            : 'border-[#D6CEBE] dark:border-[#3A342D] bg-white dark:bg-[#24201C] text-[#1C1917] dark:text-[#F3EFE7]'
                        }`}
                      >
                        {party === 'All' ? 'All Parties' : party}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Political Wing */}
              <div>
                <span className="block text-xs font-medium text-[#57534E] dark:text-[#D6CEBE] mb-2">
                  Political Wing / Faction
                </span>
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => onCriteriaChange({ ...criteria, faction: 'All' })}
                    aria-pressed={(criteria.faction ?? 'All') === 'All'}
                    className={`min-h-[44px] rounded-lg border px-3 py-2 text-xs font-medium cursor-pointer ${
                      (criteria.faction ?? 'All') === 'All'
                        ? 'border-[#1E3A8A] dark:border-[#60A5FA] bg-[#1E3A8A] dark:bg-[#2563EB] text-white'
                        : 'border-[#D6CEBE] dark:border-[#3A342D] bg-white dark:bg-[#24201C] text-[#1C1917] dark:text-[#F3EFE7]'
                    }`}
                  >
                    All Wings
                  </button>
                  {availableFactions.map((faction) => {
                    const active = criteria.faction === faction;
                    return (
                      <button
                        key={faction}
                        type="button"
                        onClick={() => onCriteriaChange({ ...criteria, faction })}
                        aria-pressed={active}
                        className={`min-h-[44px] rounded-lg border px-3 py-2 text-xs font-medium cursor-pointer ${
                          active
                            ? 'border-[#1E3A8A] dark:border-[#60A5FA] bg-[#1E3A8A] dark:bg-[#2563EB] text-white'
                            : 'border-[#D6CEBE] dark:border-[#3A342D] bg-white dark:bg-[#24201C] text-[#1C1917] dark:text-[#F3EFE7]'
                        }`}
                      >
                        {faction}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* State / Jurisdiction */}
              <div>
                <label
                  htmlFor="mobile-state-select"
                  className="block text-xs font-medium text-[#57534E] dark:text-[#D6CEBE] mb-2"
                >
                  State / Scope
                </label>
                <select
                  id="mobile-state-select"
                  value={criteria.stateCode ?? 'All'}
                  onChange={(e) => onCriteriaChange({ ...criteria, stateCode: e.target.value })}
                  className="w-full min-h-[44px] rounded-lg border border-[#D6CEBE] dark:border-[#3A342D] bg-white dark:bg-[#24201C] px-3 py-2.5 text-base text-[#1C1917] dark:text-[#F3EFE7] focus:outline-none"
                >
                  <option value="All">All States</option>
                  {availableStates.map((code) => (
                    <option key={code} value={code}>
                      {code === 'US' ? 'National (US)' : code}
                    </option>
                  ))}
                </select>
              </div>

              {/* Policy Focus */}
              <div>
                <span className="block text-xs font-medium text-[#57534E] dark:text-[#D6CEBE] mb-2">
                  Policy Focus
                </span>
                <div className="flex flex-wrap gap-2">
                  {TOPICS.map((topic) => {
                    const active = criteria.topic === topic;
                    return (
                      <button
                        key={topic}
                        type="button"
                        onClick={() => onCriteriaChange({ ...criteria, topic })}
                        aria-pressed={active}
                        className={`min-h-[44px] rounded-lg border px-3 py-2 text-xs font-medium cursor-pointer ${
                          active
                            ? 'border-[#1E3A8A] dark:border-[#60A5FA] bg-[#1E3A8A] dark:bg-[#2563EB] text-white'
                            : 'border-[#D6CEBE] dark:border-[#3A342D] bg-white dark:bg-[#24201C] text-[#1C1917] dark:text-[#F3EFE7]'
                        }`}
                      >
                        {topic === 'All' ? 'All Topics' : topic}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="flex items-center gap-3 border-t border-[#E5E0D8] dark:border-[#2E2A25] bg-[#F7F4EE] dark:bg-[#141210] px-5 py-4 pb-safe">
              <button
                type="button"
                onClick={onResetFilters}
                className="min-h-[48px] rounded-lg border border-[#D6CEBE] dark:border-[#3A342D] bg-white dark:bg-[#24201C] px-4 py-2.5 text-xs font-medium text-[#1C1917] dark:text-[#F3EFE7] cursor-pointer"
              >
                Reset
              </button>
              <button
                type="button"
                data-testid="mobile-filter-apply-btn"
                onClick={() => setFilterSheetOpen(false)}
                className="flex-1 min-h-[48px] rounded-lg bg-[#1E3A8A] dark:bg-[#2563EB] px-4 py-2.5 text-sm font-medium text-white cursor-pointer"
              >
                Show {politicians.length} Official{politicians.length === 1 ? '' : 's'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
