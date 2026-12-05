import { useState } from 'react';

const GLOSSARY_TERMS = [
  {
    term: 'Democratic Socialist vs. Mainstream Democrat',
    meaning:
      'Democratic Socialists (such as Bernie Sanders, AOC, and Ilhan Omar) advocate universal public programs like Medicare for All, tuition-free public universities, and higher wealth taxes, whereas Mainstream and Moderate Democrats generally work within existing market and ACA frameworks.',
  },
  {
    term: 'National Populist (MAGA) vs. Libertarian vs. Traditional Conservative',
    meaning:
      'Traditional Conservatives emphasize broad tax cuts and steady alliances; National Populists pair conservative courts and border enforcement with import tariffs; Libertarian / Fiscal Hawks (such as Rand Paul and Thomas Massie) vote against nearly all deficit-expanding spending and surveillance renewals.',
  },
  {
    term: 'Yea / Aye vs. Nay',
    meaning:
      'A formal recorded vote in favor ("Yea") or against ("Nay") a bill on final passage. Looking at final passage plus key amendments reveals whether an official supported the finished compromise or opposed it.',
  },
  {
    term: 'Budget Reconciliation',
    meaning:
      'A special Senate procedure that lets spending, tax, and debt-limit bills pass with a simple 51-vote majority instead of the usual 60-vote filibuster threshold. Both the 2017 Tax Cuts and Jobs Act and 2022 Inflation Reduction Act passed this way.',
  },
  {
    term: 'Executive Order vs. Legislation',
    meaning:
      'Legislation passed by Congress or a state legislature creates durable statutory law that only another law can repeal. Executive orders direct federal or state agencies within existing laws and can be reversed by the next administration.',
  },
];

const VOTER_CHECKLIST = [
  {
    step: '01. Separate speeches from roll-call votes',
    detail:
      'Campaign slogans emphasize intentions, while floor votes show actual trade-offs—especially when a politician votes Nay on a bipartisan bill because they wanted something larger or smaller.',
  },
  {
    step: '02. Follow the everyday household pocketbook',
    detail:
      'Ask how a law changes four concrete things: take-home pay and taxes, out-of-pocket medical and prescription bills, housing and utility costs, and civil or workplace rights.',
  },
  {
    step: '03. Read both supporter and critic attributions',
    detail:
      'Every major law creates winners, costs, and trade-offs. Checking what independent budget offices, trade groups, and critics say helps avoid one-sided framing.',
  },
  {
    step: '04. Distinguish party label from ideological wing',
    detail:
      'Two officials in the same party can vote completely differently. Checking their wing—such as Democratic Socialist, Moderate Democrat, Libertarian, or National Populist—explains why.',
  },
];

interface VoterGuideViewProps {
  onBackToIndex: () => void;
}

export function VoterGuideView({ onBackToIndex }: VoterGuideViewProps) {
  const [guideImgError, setGuideImgError] = useState(false);

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Editorial Header & Split */}
      <section className="grid grid-cols-1 gap-8 border-b border-[#E5E0D8] dark:border-[#2E2A25] pb-10 lg:grid-cols-12 lg:items-stretch">
        <div className="lg:col-span-7 flex flex-col justify-between">
          <div>
            <p className="text-xs font-medium tracking-wide text-[#78716C] dark:text-[#A8A29E]">
              Plain-English Civic Literacy
            </p>
            <h1 className="mt-2 font-serif text-3xl font-semibold text-[#1C1917] dark:text-[#F3EFE7] sm:text-4xl [text-wrap:balance]">
              How to read a politician’s record without the spin
            </h1>
            <p className="mt-4 text-base leading-relaxed text-[#44403C] dark:text-[#D6CEBE]">
              Legislative language and party factions can be confusing. Use this quick reference guide
              to understand ideological wings inside both parties and translate roll-call votes into
              everyday facts before casting a ballot.
            </p>
          </div>
          <div className="mt-6">
            <button
              type="button"
              onClick={onBackToIndex}
              className="min-h-[44px] md:min-h-0 rounded-md bg-[#1E3A8A] dark:bg-[#2563EB] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#172D6B] dark:hover:bg-[#1D4ED8] cursor-pointer"
            >
              Return to Officials Index
            </button>
          </div>
        </div>

        <figure className="lg:col-span-5 flex flex-col">
          <div className="flex-1 overflow-hidden rounded-sm border border-[#D6CEBE] dark:border-[#3A342D] bg-[#EBE6DF] dark:bg-[#26221E] min-h-[200px]">
            {!guideImgError ? (
              <img
                src="/src/assets/images/civic_ballot_guide_1796480389990.jpg"
                alt="Editorial still life of an open public record ledger and paper civic ballot on a limestone desk"
                referrerPolicy="no-referrer"
                onError={() => setGuideImgError(true)}
                className="h-full w-full object-cover lg:h-full dark:brightness-95"
              />
            ) : (
              <div className="flex h-full min-h-[200px] items-center justify-center p-6 text-center font-serif text-[#1C1917] dark:text-[#F3EFE7]">
                Civic Ballot &amp; Public Record Guide
              </div>
            )}
          </div>
          <figcaption className="mt-2 font-serif text-xs italic text-[#78716C] dark:text-[#A8A29E]">
            Fig. 2 — Archival public ledger and civic ballot reference.
          </figcaption>
        </figure>
      </section>

      {/* 4-Step Evaluation Checklist */}
      <section aria-labelledby="checklist-heading" className="border-b border-[#E5E0D8] dark:border-[#2E2A25] py-10">
        <h2
          id="checklist-heading"
          className="font-serif text-2xl font-semibold text-[#1C1917] dark:text-[#F3EFE7]"
        >
          Four questions to ask before voting for any candidate
        </h2>
        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
          {VOTER_CHECKLIST.map((item) => (
            <div
              key={item.step}
              className="rounded-2xl md:rounded-sm border border-[#E5E0D8] dark:border-[#2E2A25] bg-white dark:bg-[#1D1A17] p-5 sm:p-6"
            >
              <h3 className="font-serif text-lg font-semibold text-[#1C1917] dark:text-[#F3EFE7]">
                {item.step}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#292524] dark:text-[#D6CEBE]">
                {item.detail}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Plain-English Glossary */}
      <section aria-labelledby="glossary-heading" className="pt-10 pb-6">
        <h2
          id="glossary-heading"
          className="font-serif text-2xl font-semibold text-[#1C1917] dark:text-[#F3EFE7]"
        >
          Party Factions &amp; Legislative Glossary
        </h2>
        <dl className="mt-6 divide-y divide-[#E5E0D8] dark:divide-[#2E2A25] rounded-sm border border-[#E5E0D8] dark:border-[#2E2A25] bg-white dark:bg-[#1D1A17]">
          {GLOSSARY_TERMS.map((entry) => (
            <div key={entry.term} className="p-6 grid grid-cols-1 gap-2 md:grid-cols-12 md:gap-6">
              <dt className="md:col-span-4 font-serif text-base font-semibold text-[#1C1917] dark:text-[#F3EFE7]">
                {entry.term}
              </dt>
              <dd className="md:col-span-8 text-sm leading-relaxed text-[#292524] dark:text-[#D6CEBE]">
                {entry.meaning}
              </dd>
            </div>
          ))}
        </dl>
      </section>
    </div>
  );
}
