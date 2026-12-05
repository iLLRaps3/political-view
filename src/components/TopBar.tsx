import { AppView } from '../types/politics';

interface TopBarProps {
  activeView: AppView;
  compareCount: number;
  onNavigate: (view: AppView) => void;
  onOpenCompare: () => void;
}

export function TopBar({
  activeView,
  compareCount,
  onNavigate,
  onOpenCompare,
}: TopBarProps) {
  const navItems: Array<{ id: AppView; label: string }> = [
    { id: 'index', label: 'Index' },
    { id: 'decisions', label: 'Key Decisions' },
    { id: 'archive', label: 'Past & Live' },
    { id: 'compare', label: 'Compare' },
    { id: 'guide', label: 'Voter Guide' },
  ];

  const isNavActive = (id: AppView) => {
    if (id === 'index' && activeView === 'dossier') return true;
    return activeView === id;
  };

  return (
    <header className="border-b border-[#E5E0D8] bg-[#FBF9F5] dark:border-[#2E2A25] dark:bg-[#141210]">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 sm:gap-8 px-4 py-2.5 sm:py-4 sm:px-6 lg:px-8">
        {/* Zone 1: Single text element wordmark */}
        <button
          type="button"
          onClick={() => onNavigate('index')}
          className="font-serif text-xl font-semibold tracking-tight text-[#1C1917] dark:text-[#F3EFE7] min-h-[44px] md:min-h-0 flex items-center whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1E3A8A] dark:focus-visible:outline-[#60A5FA]"
        >
          CivicLedger
        </button>

        {/* Zone 2: Concise single-line desktop nav links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-6 text-sm font-medium text-[#57534E] dark:text-[#A8A29E]"
        >
          {navItems.map((item) => {
            const active = isNavActive(item.id);
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                aria-current={active ? 'page' : undefined}
                className={`relative py-1 whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1E3A8A] dark:focus-visible:outline-[#60A5FA] ${
                  active
                    ? 'text-[#1C1917] dark:text-[#F3EFE7] underline decoration-[#1E3A8A] dark:decoration-[#60A5FA] decoration-2 underline-offset-8'
                    : 'hover:text-[#1C1917] dark:hover:text-[#F3EFE7] hover:underline hover:decoration-[#D6CEBE] dark:hover:decoration-[#44403C] hover:underline-offset-8'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Single primary action */}
        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onOpenCompare}
            className="min-h-[44px] md:min-h-0 px-4 py-2 text-xs font-medium text-white bg-[#1E3A8A] dark:bg-[#2563EB] rounded-md hover:bg-[#172D6B] dark:hover:bg-[#1D4ED8] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A8A] dark:focus-visible:outline-[#60A5FA]"
          >
            {compareCount > 0 ? `Compare Selected (${compareCount})` : 'Compare Two'}
          </button>
        </div>
      </div>
    </header>
  );
}
