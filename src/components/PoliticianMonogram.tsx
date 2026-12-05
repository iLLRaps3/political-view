import { useState } from 'react';
import { OfficeChamber, PartyAffiliation } from '../types/politics';

interface PoliticianMonogramProps {
  name: string;
  initials: string;
  stateCode: string;
  party: PartyAffiliation;
  chamber?: OfficeChamber;
  portraitUrl?: string;
  size?: 'md' | 'lg';
}

function ChamberArchIcon({ chamber }: { chamber: OfficeChamber }) {
  if (chamber === 'Executive') {
    return (
      <svg viewBox="0 0 24 14" className="h-3 w-5 opacity-60" aria-hidden="true">
        <path
          d="M2 5.5L12 1.5L22 5.5H2ZM4 6.5V12M8 6.5V12M12 6.5V12M16 6.5V12M20 6.5V12M2 12.5H22"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
      </svg>
    );
  }
  if (chamber === 'Senate' || chamber === 'Governor') {
    return (
      <svg viewBox="0 0 24 14" className="h-3 w-5 opacity-60" aria-hidden="true">
        <path
          d="M12 1.5V3M8.5 7.5C8.5 4.8 10 3.2 12 3.2C14 3.2 15.5 4.8 15.5 7.5M5 8H19M6 8V12.5M10 8V12.5M14 8V12.5M18 8V12.5M3 12.5H21"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 14" className="h-3 w-5 opacity-60" aria-hidden="true">
      <path
        d="M3 4.5H21M5 4.5V12M9.5 4.5V12M14.5 4.5V12M19 4.5V12M2 12.5H22"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function PoliticianMonogram({
  name,
  initials,
  stateCode,
  party,
  chamber = 'Senate',
  portraitUrl,
  size = 'md',
}: PoliticianMonogramProps) {
  const [imgError, setImgError] = useState(false);

  const accentText =
    party === 'Democratic'
      ? 'text-[#1E3A8A] dark:text-[#93C5FD]'
      : party === 'Republican'
        ? 'text-[#9A3412] dark:text-[#FDBA74]'
        : 'text-[#3F3F46] dark:text-[#D6CEBE]';

  const dimensions = size === 'lg' ? 'h-24 w-24' : 'h-16 w-16';
  const initialTextSize = size === 'lg' ? 'text-xl' : 'text-base';

  if (portraitUrl && !imgError) {
    return (
      <div
        className={`${dimensions} shrink-0 overflow-hidden rounded-sm border border-[#D6CEBE] bg-[#F7F4EE] dark:border-[#3A342D] dark:bg-[#26221E]`}
      >
        <img
          src={portraitUrl}
          alt={`Editorial portrait illustration of ${name}`}
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
          className="h-full w-full object-cover object-top dark:brightness-95"
        />
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className={`${dimensions} shrink-0 border border-[#D6CEBE] bg-[#F7F4EE] dark:border-[#3A342D] dark:bg-[#26221E] flex flex-col items-center justify-between py-1.5 rounded-sm select-none ${accentText}`}
    >
      <ChamberArchIcon chamber={chamber} />
      <span className={`font-serif font-semibold leading-none ${initialTextSize}`}>
        {initials}
      </span>
      <span className="font-mono text-[10px] tracking-widest text-[#78716C] dark:text-[#A8A29E] tabular-nums">
        {stateCode}
      </span>
    </div>
  );
}
