import { BookOpen, GitCompare, Landmark, Scale, Users } from 'lucide-react';
import { AppView } from '../types/politics';

interface MobileBottomNavProps {
  activeView: AppView;
  compareCount: number;
  onNavigate: (view: AppView) => void;
}

export function MobileBottomNav({
  activeView,
  compareCount,
  onNavigate,
}: MobileBottomNavProps) {
  const tabs: Array<{
    id: AppView;
    label: string;
    Icon: typeof Users;
    badge?: number;
  }> = [
    { id: 'index', label: 'Index', Icon: Users },
    { id: 'decisions', label: 'Laws', Icon: Scale },
    { id: 'archive', label: 'Archive', Icon: Landmark },
    {
      id: 'compare',
      label: 'Compare',
      Icon: GitCompare,
      badge: compareCount > 0 ? compareCount : undefined,
    },
    { id: 'guide', label: 'Guide', Icon: BookOpen },
  ];

  const isTabActive = (id: AppView) => {
    if (id === 'index' && activeView === 'dossier') return true;
    return activeView === id;
  };

  return (
    <nav
      aria-label="Mobile bottom navigation"
      data-testid="mobile-bottom-nav"
      className="fixed bottom-0 left-0 right-0 z-40 md:hidden border-t border-[#E5E0D8] dark:border-[#2E2A25] bg-[#FBF9F5]/95 dark:bg-[#141210]/95 backdrop-blur-md pb-safe"
    >
      <div className="grid h-16 grid-cols-5 items-stretch">
        {tabs.map(({ id, label, Icon, badge }) => {
          const active = isTabActive(id);
          return (
            <button
              key={id}
              type="button"
              onClick={() => onNavigate(id)}
              aria-current={active ? 'page' : undefined}
              className={`relative flex min-h-[44px] flex-col items-center justify-center gap-1 px-1 text-[11px] font-medium transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#1E3A8A] dark:focus-visible:outline-[#60A5FA] ${
                active
                  ? 'text-[#1E3A8A] dark:text-[#60A5FA]'
                  : 'text-[#57534E] dark:text-[#A8A29E] hover:text-[#1C1917] dark:hover:text-[#F3EFE7]'
              }`}
            >
              {active && (
                <span
                  aria-hidden="true"
                  className="absolute top-0 left-3 right-3 h-0.5 rounded-full bg-[#1E3A8A] dark:bg-[#60A5FA]"
                />
              )}
              <span className="relative inline-flex">
                <Icon className="h-5 w-5" aria-hidden="true" />
                {badge !== undefined && (
                  <span
                    aria-label={`${badge} selected`}
                    className="absolute -top-1.5 -right-2.5 flex h-4 min-w-[16px] items-center justify-center rounded-sm bg-[#1E3A8A] dark:bg-[#2563EB] px-1 text-[10px] font-semibold text-white tabular-nums"
                  >
                    {badge}
                  </span>
                )}
              </span>
              <span className="leading-none">{label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
