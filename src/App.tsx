import { Moon, RefreshCw, Sun } from 'lucide-react';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { ArchiveExplorerView } from './components/ArchiveExplorerView';
import { CompareOfficialsView } from './components/CompareOfficialsView';
import { DecisionsExplorerView } from './components/DecisionsExplorerView';
import { MobileBottomNav } from './components/MobileBottomNav';
import { OfflineIndicator, PWAInstallButton } from './components/PWAInstallButton';
import { PoliticianDossierView } from './components/PoliticianDossierView';
import { PoliticianIndexView } from './components/PoliticianIndexView';
import { TopBar } from './components/TopBar';
import { VoterGuideView } from './components/VoterGuideView';
import { DECISIONS, DECISIONS_BY_ID } from './data/decisions';
import { POLITICIANS } from './data/politicians';
import { AppView } from './types/politics';
import {
  filterPoliticians,
  PoliticianFilterCriteria,
} from './utils/politicsIndex';

const DEFAULT_CRITERIA: PoliticianFilterCriteria = {
  query: '',
  chamber: 'All',
  party: 'All',
  faction: 'All',
  topic: 'All',
  stateCode: 'All',
};

interface LiveOverviewStatus {
  syncedAt: string;
  latestSenateDate: string | null;
  latestSenateCongress: string;
  latestExecutiveOrderDate: string | null;
}

export default function App() {
  const [activeView, setActiveView] = useState<AppView>('index');
  const [selectedPoliticianId, setSelectedPoliticianId] = useState<string>(POLITICIANS[0].id);
  const [focusedDecisionId, setFocusedDecisionId] = useState<string | null>(null);
  const [criteria, setCriteria] = useState<PoliticianFilterCriteria>(DEFAULT_CRITERIA);
  const [compareIds, setCompareIds] = useState<string[]>([]);
  const [compareLeftId, setCompareLeftId] = useState<string>('chuck-schumer');
  const [compareRightId, setCompareRightId] = useState<string>('lisa-murkowski');

  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    if (typeof document !== 'undefined' && document.documentElement.classList.contains('dark')) {
      return 'dark';
    }
    return 'light';
  });

  const [liveOverview, setLiveOverview] = useState<LiveOverviewStatus | null>(null);
  const [syncingLive, setSyncingLive] = useState(false);

  const toggleTheme = () => {
    setTheme((prev) => {
      const next = prev === 'dark' ? 'light' : 'dark';
      document.documentElement.classList.toggle('dark', next === 'dark');
      try {
        localStorage.setItem('civicledger-theme', next);
      } catch {
        // Ignore storage errors
      }
      return next;
    });
  };

  const fetchOverview = useCallback(async (forceRefresh = false) => {
    setSyncingLive(true);
    try {
      const res = await fetch(`/api/live/overview${forceRefresh ? '?refresh=1' : ''}`);
      if (res.ok) {
        const data = (await res.json()) as LiveOverviewStatus;
        setLiveOverview(data);
      }
    } catch {
      // Fail gracefully without breaking static directory
    } finally {
      setSyncingLive(false);
    }
  }, []);

  useEffect(() => {
    fetchOverview(false);
  }, [fetchOverview]);

  const filteredPoliticians = useMemo(
    () => filterPoliticians(POLITICIANS, DECISIONS_BY_ID, criteria),
    [criteria],
  );

  const selectedPolitician = useMemo(
    () => POLITICIANS.find((p) => p.id === selectedPoliticianId) ?? POLITICIANS[0],
    [selectedPoliticianId],
  );

  useEffect(() => {
    if (activeView === 'decisions' && focusedDecisionId) {
      const target = document.getElementById(`decision-${focusedDecisionId}`);
      if (target) {
        target.scrollIntoView({ behavior: 'auto', block: 'center' });
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [activeView, selectedPoliticianId, focusedDecisionId]);

  const handleNavigate = (view: AppView) => {
    setActiveView(view);
    if (view !== 'decisions') {
      setFocusedDecisionId(null);
    }
  };

  const handleSelectPolitician = (politicianId: string) => {
    setSelectedPoliticianId(politicianId);
    setActiveView('dossier');
  };

  const handleToggleCompare = (politicianId: string) => {
    setCompareIds((prev) => {
      if (prev.includes(politicianId)) {
        return prev.filter((id) => id !== politicianId);
      }
      if (prev.length >= 2) {
        return [prev[1], politicianId];
      }
      return [...prev, politicianId];
    });
  };

  const handleOpenCompare = () => {
    if (compareIds.length === 2) {
      setCompareLeftId(compareIds[0]);
      setCompareRightId(compareIds[1]);
    } else if (compareIds.length === 1) {
      setCompareLeftId(compareIds[0]);
      const fallback = POLITICIANS.find((p) => p.id !== compareIds[0]);
      if (fallback) setCompareRightId(fallback.id);
    }
    setActiveView('compare');
  };

  const handleOpenDecisionInExplorer = (decisionId: string) => {
    setFocusedDecisionId(decisionId);
    setActiveView('decisions');
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FBF9F5] text-[#1C1917] dark:bg-[#141210] dark:text-[#F3EFE7] transition-colors duration-150 pb-20 md:pb-0">
      <TopBar
        activeView={activeView}
        compareCount={compareIds.length}
        onNavigate={handleNavigate}
        onOpenCompare={handleOpenCompare}
      />

      <OfflineIndicator />

      {/* Compact Archival Utility Bar (non-sticky so mobile fixed chrome stays <= 8% of viewport) */}
      <div className="border-b border-[#E5E0D8] dark:border-[#2E2A25] bg-[#F7F4EE] dark:bg-[#191613]">
        <div className="mx-auto flex max-w-6xl flex-col sm:flex-row sm:items-center sm:justify-between gap-1.5 sm:gap-3 px-4 py-2 text-xs sm:px-6 lg:px-8">
          <div className="flex items-center gap-2.5 text-[#57534E] dark:text-[#A8A29E] tabular-nums">
            <span className="truncate">
              {liveOverview?.latestSenateDate
                ? `Live Federal Sync · Senate (${liveOverview.latestSenateDate}) & EOs (${liveOverview.latestExecutiveOrderDate ?? 'Current'})`
                : 'Federal & State Archive · Historical & Live Records'}
            </span>
            <button
              type="button"
              onClick={() => fetchOverview(true)}
              disabled={syncingLive}
              className="hidden sm:inline-flex items-center gap-1 font-medium text-[#1E3A8A] dark:text-[#60A5FA] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
            >
              <RefreshCw className={`h-3 w-3 ${syncingLive ? 'animate-spin' : ''}`} aria-hidden="true" />
              {syncingLive ? 'Syncing...' : 'Sync live'}
            </button>
          </div>

          <div className="flex items-center justify-between sm:justify-end gap-2 shrink-0">
            <button
              type="button"
              onClick={() => fetchOverview(true)}
              disabled={syncingLive}
              className="sm:hidden inline-flex min-h-[44px] items-center gap-1 font-medium text-[#1E3A8A] dark:text-[#60A5FA] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
            >
              <RefreshCw className={`h-3 w-3 ${syncingLive ? 'animate-spin' : ''}`} aria-hidden="true" />
              {syncingLive ? 'Syncing...' : 'Sync live'}
            </button>
            <div className="flex items-center gap-2">
              <PWAInstallButton />
              <button
                type="button"
                data-testid="theme-toggle"
                onClick={toggleTheme}
                aria-pressed={theme === 'dark'}
                className="inline-flex min-h-[44px] sm:min-h-0 items-center gap-1.5 rounded-md border border-[#D6CEBE] dark:border-[#3A342D] bg-white dark:bg-[#24201C] px-3 py-1.5 font-medium text-[#1C1917] dark:text-[#F3EFE7] hover:bg-[#EBE6DF] dark:hover:bg-[#2E2A25] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A8A] dark:focus-visible:outline-[#60A5FA]"
              >
                {theme === 'dark' ? (
                  <>
                    <Sun className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Light Mode</span>
                  </>
                ) : (
                  <>
                    <Moon className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Dark Mode</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>

      <main className="flex-1">
        {activeView === 'index' && (
          <PoliticianIndexView
            politicians={filteredPoliticians}
            totalCount={POLITICIANS.length}
            totalDecisionsCount={DECISIONS.length}
            criteria={criteria}
            compareIds={compareIds}
            onCriteriaChange={setCriteria}
            onResetFilters={() => setCriteria(DEFAULT_CRITERIA)}
            onSelectPolitician={handleSelectPolitician}
            onToggleCompare={handleToggleCompare}
            onClearCompare={() => setCompareIds([])}
            onOpenCompare={handleOpenCompare}
            onExploreDecisions={() => handleNavigate('decisions')}
            onOpenArchive={() => handleNavigate('archive')}
          />
        )}

        {activeView === 'dossier' && (
          <PoliticianDossierView
            politician={selectedPolitician}
            isCompared={compareIds.includes(selectedPolitician.id)}
            onBack={() => handleNavigate('index')}
            onToggleCompare={handleToggleCompare}
            onOpenDecisionInExplorer={handleOpenDecisionInExplorer}
            onOpenArchive={() => handleNavigate('archive')}
          />
        )}

        {activeView === 'decisions' && (
          <DecisionsExplorerView
            focusedDecisionId={focusedDecisionId}
            onSelectPolitician={handleSelectPolitician}
          />
        )}

        {activeView === 'archive' && (
          <ArchiveExplorerView onRefreshOverview={() => fetchOverview(true)} />
        )}

        {activeView === 'compare' && (
          <CompareOfficialsView
            leftId={compareLeftId}
            rightId={compareRightId}
            onChangeLeft={setCompareLeftId}
            onChangeRight={setCompareRightId}
            onSelectPolitician={handleSelectPolitician}
          />
        )}

        {activeView === 'guide' && (
          <VoterGuideView onBackToIndex={() => handleNavigate('index')} />
        )}
      </main>

      <footer className="mt-12 md:mt-16 border-t border-[#E5E0D8] dark:border-[#2E2A25] bg-[#F7F4EE] dark:bg-[#191613]">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-6 text-xs text-[#57534E] dark:text-[#A8A29E] sm:px-6 lg:px-8">
          <div className="font-serif font-medium text-[#1C1917] dark:text-[#F3EFE7]">
            CivicLedger
          </div>
          <p>
            Public records attributed to Congress.gov, U.S. Senate Roll Call, FederalRegister.gov,
            and official state legislative archives.
          </p>
        </div>
      </footer>

      <MobileBottomNav
        activeView={activeView}
        compareCount={compareIds.length}
        onNavigate={handleNavigate}
      />
    </div>
  );
}
