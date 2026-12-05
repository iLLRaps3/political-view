import { ArrowLeftRight, CheckCircle2, XCircle } from 'lucide-react';
import { DECISIONS_BY_ID } from '../data/decisions';
import { POLITICIANS } from '../data/politicians';
import { comparePoliticians } from '../utils/politicsIndex';
import { PoliticianMonogram } from './PoliticianMonogram';

interface CompareOfficialsViewProps {
  leftId: string;
  rightId: string;
  onChangeLeft: (id: string) => void;
  onChangeRight: (id: string) => void;
  onSelectPolitician: (id: string) => void;
}

export function CompareOfficialsView({
  leftId,
  rightId,
  onChangeLeft,
  onChangeRight,
  onSelectPolitician,
}: CompareOfficialsViewProps) {
  const left = POLITICIANS.find((p) => p.id === leftId) ?? POLITICIANS[0];
  const right = POLITICIANS.find((p) => p.id === rightId) ?? POLITICIANS[5];

  const comparison = comparePoliticians(left, right, DECISIONS_BY_ID);

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
      <header className="border-b border-[#E5E0D8] dark:border-[#2E2A25] pb-8">
        <p className="text-xs font-medium tracking-wide text-[#78716C] dark:text-[#A8A29E]">
          Side-by-Side Public Record Comparison
        </p>
        <h1 className="mt-2 font-serif text-3xl font-semibold text-[#1C1917] dark:text-[#F3EFE7] sm:text-4xl [text-wrap:balance]">
          Compare two officials’ votes and everyday policy impacts
        </h1>
        <p className="mt-3 max-w-2xl text-base leading-relaxed text-[#44403C] dark:text-[#D6CEBE]">
          Select any two politicians below to see how their political wings, recorded votes, and
          household priorities compare.
        </p>

        {/* Official Selectors */}
        <div className="mt-6 grid grid-cols-1 items-end gap-4 md:grid-cols-11">
          <div className="md:col-span-5">
            <label
              htmlFor="compare-left"
              className="block text-xs font-medium text-[#57534E] dark:text-[#D6CEBE] mb-1.5"
            >
              First Official
            </label>
            <select
              id="compare-left"
              value={left.id}
              onChange={(e) => onChangeLeft(e.target.value)}
              className="w-full min-h-[44px] rounded-md border border-[#D6CEBE] dark:border-[#3A342D] bg-white dark:bg-[#1D1A17] px-3 py-2.5 text-base sm:text-sm font-medium text-[#1C1917] dark:text-[#F3EFE7] focus:border-[#1E3A8A] dark:focus:border-[#60A5FA] focus:outline-none"
            >
              {POLITICIANS.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name} ({p.party} · {p.ideologyFaction} · {p.stateCode})
                </option>
              ))}
            </select>
          </div>

          <div className="flex justify-center md:col-span-1">
            <button
              type="button"
              onClick={() => {
                onChangeLeft(right.id);
                onChangeRight(left.id);
              }}
              aria-label="Swap compared officials"
              className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-[#D6CEBE] dark:border-[#3A342D] bg-white dark:bg-[#1D1A17] text-[#44403C] dark:text-[#D6CEBE] hover:bg-[#F3EFE7] dark:hover:bg-[#26221E] cursor-pointer"
            >
              <ArrowLeftRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div className="md:col-span-5">
            <label
              htmlFor="compare-right"
              className="block text-xs font-medium text-[#57534E] dark:text-[#D6CEBE] mb-1.5"
            >
              Second Official
            </label>
            <select
              id="compare-right"
              value={right.id}
              onChange={(e) => onChangeRight(e.target.value)}
              className="w-full min-h-[44px] rounded-md border border-[#D6CEBE] dark:border-[#3A342D] bg-white dark:bg-[#1D1A17] px-3 py-2.5 text-base sm:text-sm font-medium text-[#1C1917] dark:text-[#F3EFE7] focus:border-[#1E3A8A] dark:focus:border-[#60A5FA] focus:outline-none"
            >
              {POLITICIANS.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name} ({p.party} · {p.ideologyFaction} · {p.stateCode})
                </option>
              ))}
            </select>
          </div>
        </div>
      </header>

      {/* Summary Cards */}
      <section aria-label="Selected officials summary" className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
        {[left, right].map((official) => (
          <div
            key={official.id}
            className="rounded-2xl md:rounded-sm border border-[#E5E0D8] dark:border-[#2E2A25] bg-white dark:bg-[#1D1A17] p-5 sm:p-6"
          >
            <div className="flex items-start gap-4">
              <PoliticianMonogram
                name={official.name}
                initials={official.initials}
                stateCode={official.stateCode}
                party={official.party}
                chamber={official.chamber}
                portraitUrl={official.portraitUrl}
              />
              <div>
                <h2 className="font-serif text-xl font-semibold text-[#1C1917] dark:text-[#F3EFE7]">
                  {official.name}
                </h2>
                <p className="mt-1 text-xs text-[#57534E] dark:text-[#A8A29E]">
                  {official.currentRole} · {official.stateOrJurisdiction}
                </p>
                <p className="mt-1 text-xs font-medium text-[#1E3A8A] dark:text-[#93C5FD]">
                  {official.party} · {official.ideologyFaction}
                </p>
              </div>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-[#292524] dark:text-[#E7E2D8]">
              {official.voterMeaning.governingPhilosophy}
            </p>
            <button
              type="button"
              onClick={() => onSelectPolitician(official.id)}
              className="mt-4 text-xs font-medium text-[#1E3A8A] dark:text-[#60A5FA] hover:underline cursor-pointer"
            >
              Open full dossier for {official.name}
            </button>
          </div>
        ))}
      </section>

      {/* Shared Votes Matrix */}
      <section
        aria-labelledby="shared-votes-heading"
        className="mt-10 border-t border-[#E5E0D8] dark:border-[#2E2A25] pt-8"
      >
        <div className="flex flex-wrap items-baseline justify-between gap-4">
          <div>
            <h2
              id="shared-votes-heading"
              className="font-serif text-2xl font-semibold text-[#1C1917] dark:text-[#F3EFE7]"
            >
              Shared Bills &amp; Decisions
            </h2>
            <p className="mt-1 text-sm text-[#57534E] dark:text-[#A8A29E] tabular-nums">
              {comparison.sharedDecisions.length} overlapping records ·{' '}
              <strong className="text-[#1C1917] dark:text-[#F3EFE7]">
                {comparison.alignedCount}
              </strong>{' '}
              aligned ·{' '}
              <strong className="text-[#1C1917] dark:text-[#F3EFE7]">
                {comparison.differedCount}
              </strong>{' '}
              differed
            </p>
          </div>
        </div>

        {comparison.sharedDecisions.length === 0 ? (
          <div className="mt-6 rounded-2xl md:rounded-sm border border-[#E5E0D8] dark:border-[#2E2A25] bg-white dark:bg-[#1D1A17] p-8 text-sm text-[#57534E] dark:text-[#A8A29E]">
            These two officials served in different jurisdictions or terms without overlapping indexed
            votes. Compare their household policy priorities below.
          </div>
        ) : (
          <>
            {/* Mobile Stacked Comparison Cards */}
            <div className="mt-6 space-y-4 md:hidden">
              {comparison.sharedDecisions.map((row) => (
                <article
                  key={row.decision.id}
                  className="rounded-2xl border border-[#E5E0D8] dark:border-[#2E2A25] bg-white dark:bg-[#1D1A17] p-5"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="font-mono text-xs text-[#78716C] dark:text-[#A8A29E] tabular-nums">
                      {row.decision.identifier} · {row.decision.year}
                    </div>
                    {row.alignment === 'Aligned' ? (
                      <span className="inline-flex items-center gap-1 text-xs font-medium text-[#14532D] dark:text-[#4ADE80]">
                        <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                        Aligned
                      </span>
                    ) : row.alignment === 'Differed' ? (
                      <span className="inline-flex items-center gap-1 text-xs font-medium text-[#9A3412] dark:text-[#FB923C]">
                        <XCircle className="h-3.5 w-3.5" aria-hidden="true" />
                        Differed
                      </span>
                    ) : (
                      <span className="text-xs text-[#78716C] dark:text-[#A8A29E]">
                        Different terms
                      </span>
                    )}
                  </div>
                  <h3 className="mt-1 font-serif text-lg font-semibold text-[#1C1917] dark:text-[#F3EFE7]">
                    {row.decision.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#57534E] dark:text-[#D6CEBE]">
                    {row.decision.plainEnglishSummary}
                  </p>
                  <div className="mt-4 grid grid-cols-1 gap-3 border-t border-[#F1EDE6] dark:border-[#2E2A25] pt-3">
                    <div className="rounded-lg bg-[#F7F4EE] dark:bg-[#24201C] p-3">
                      <div className="text-xs font-medium text-[#78716C] dark:text-[#A8A29E]">
                        {left.name}
                      </div>
                      <div className="mt-0.5 font-mono text-xs font-semibold text-[#1C1917] dark:text-[#F3EFE7]">
                        {row.leftRecord.action}
                      </div>
                      <p className="mt-1 text-xs text-[#57534E] dark:text-[#D6CEBE]">
                        {row.leftRecord.contextNote}
                      </p>
                    </div>
                    <div className="rounded-lg bg-[#F7F4EE] dark:bg-[#24201C] p-3">
                      <div className="text-xs font-medium text-[#78716C] dark:text-[#A8A29E]">
                        {right.name}
                      </div>
                      <div className="mt-0.5 font-mono text-xs font-semibold text-[#1C1917] dark:text-[#F3EFE7]">
                        {row.rightRecord.action}
                      </div>
                      <p className="mt-1 text-xs text-[#57534E] dark:text-[#D6CEBE]">
                        {row.rightRecord.contextNote}
                      </p>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            {/* Desktop Comparison Table */}
            <div className="mt-6 hidden md:block overflow-x-auto rounded-sm border border-[#E5E0D8] dark:border-[#2E2A25] bg-white dark:bg-[#1D1A17]">
              <table className="w-full text-left text-sm border-collapse">
                <thead>
                  <tr className="border-b border-[#E5E0D8] dark:border-[#2E2A25] bg-[#F7F4EE] dark:bg-[#24201C] text-xs tracking-wide text-[#57534E] dark:text-[#D6CEBE]">
                    <th className="py-3.5 px-4 font-medium">Decision</th>
                    <th className="py-3.5 px-4 font-medium">{left.name}</th>
                    <th className="py-3.5 px-4 font-medium">{right.name}</th>
                    <th className="py-3.5 px-4 font-medium">Comparison</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#F1EDE6] dark:divide-[#2E2A25]">
                  {comparison.sharedDecisions.map((row) => (
                    <tr key={row.decision.id} className="align-top">
                      <td className="py-4 px-4 max-w-sm">
                        <div className="font-mono text-xs text-[#78716C] dark:text-[#A8A29E] tabular-nums">
                          {row.decision.identifier} · {row.decision.year}
                        </div>
                        <div className="mt-0.5 font-serif text-base font-semibold text-[#1C1917] dark:text-[#F3EFE7]">
                          {row.decision.title}
                        </div>
                        <p className="mt-1 text-xs leading-relaxed text-[#57534E] dark:text-[#D6CEBE]">
                          {row.decision.plainEnglishSummary}
                        </p>
                      </td>
                      <td className="py-4 px-4">
                        <span className="font-mono text-xs font-semibold text-[#1C1917] dark:text-[#F3EFE7]">
                          {row.leftRecord.action}
                        </span>
                        <p className="mt-1 text-xs text-[#57534E] dark:text-[#D6CEBE] max-w-xs">
                          {row.leftRecord.contextNote}
                        </p>
                      </td>
                      <td className="py-4 px-4">
                        <span className="font-mono text-xs font-semibold text-[#1C1917] dark:text-[#F3EFE7]">
                          {row.rightRecord.action}
                        </span>
                        <p className="mt-1 text-xs text-[#57534E] dark:text-[#D6CEBE] max-w-xs">
                          {row.rightRecord.contextNote}
                        </p>
                      </td>
                      <td className="py-4 px-4 whitespace-nowrap">
                        {row.alignment === 'Aligned' ? (
                          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#14532D] dark:text-[#4ADE80]">
                            <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                            Aligned
                          </span>
                        ) : row.alignment === 'Differed' ? (
                          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#9A3412] dark:text-[#FB923C]">
                            <XCircle className="h-3.5 w-3.5" aria-hidden="true" />
                            Differed
                          </span>
                        ) : (
                          <span className="text-xs text-[#78716C] dark:text-[#A8A29E]">
                            Different terms
                          </span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}
      </section>

      {/* Household Implications Side-by-Side */}
      <section
        aria-labelledby="household-compare-heading"
        className="mt-10 border-t border-[#E5E0D8] dark:border-[#2E2A25] pt-8"
      >
        <h2
          id="household-compare-heading"
          className="font-serif text-2xl font-semibold text-[#1C1917] dark:text-[#F3EFE7]"
        >
          What Voting For Each Means for Everyday Life
        </h2>

        <div className="mt-6 space-y-4">
          {left.voterMeaning.householdImplications.map((leftArea, idx) => {
            const rightArea = right.voterMeaning.householdImplications[idx];
            return (
              <div
                key={leftArea.area}
                className="rounded-sm border border-[#E5E0D8] dark:border-[#2E2A25] bg-white dark:bg-[#1D1A17] p-6"
              >
                <h3 className="font-serif text-lg font-semibold text-[#1C1917] dark:text-[#F3EFE7] border-b border-[#F1EDE6] dark:border-[#2E2A25] pb-3">
                  {leftArea.area}
                </h3>
                <div className="mt-4 grid grid-cols-1 gap-6 md:grid-cols-2">
                  <div>
                    <div className="text-xs font-medium tracking-wide text-[#78716C] dark:text-[#A8A29E]">
                      {left.name} ({left.party} · {left.ideologyFaction})
                    </div>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#292524] dark:text-[#E7E2D8]">
                      {leftArea.summary}
                    </p>
                    <p className="mt-2 text-xs text-[#78716C] dark:text-[#A8A29E]">
                      Basis: {leftArea.sourceNote}
                    </p>
                  </div>
                  <div>
                    <div className="text-xs font-medium tracking-wide text-[#78716C] dark:text-[#A8A29E]">
                      {right.name} ({right.party} · {right.ideologyFaction})
                    </div>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#292524] dark:text-[#E7E2D8]">
                      {rightArea?.summary}
                    </p>
                    <p className="mt-2 text-xs text-[#78716C] dark:text-[#A8A29E]">
                      Basis: {rightArea?.sourceNote}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
