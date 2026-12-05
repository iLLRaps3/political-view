import { Download, Share, Smartphone, WifiOff, X } from 'lucide-react';
import { useState } from 'react';
import { useOnlineStatus, usePWAInstall } from '../hooks/usePWAInstall';

export function PWAInstallButton() {
  const { canPromptInstall, isInstalled, isIOS, promptInstall } = usePWAInstall();
  const [showInstructions, setShowInstructions] = useState(false);

  if (isInstalled) {
    return null;
  }

  const handleClick = async () => {
    if (canPromptInstall) {
      await promptInstall();
      return;
    }
    setShowInstructions(true);
  };

  return (
    <>
      <button
        type="button"
        data-testid="pwa-install-btn"
        onClick={handleClick}
        className="inline-flex min-h-[44px] sm:min-h-0 items-center gap-1.5 rounded-md border border-[#1E3A8A]/30 dark:border-[#60A5FA]/35 bg-white dark:bg-[#24201C] px-3 py-1.5 text-xs font-medium text-[#1E3A8A] dark:text-[#93C5FD] hover:bg-[#1E3A8A]/5 dark:hover:bg-[#60A5FA]/10 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A8A]"
      >
        <Download className="h-3.5 w-3.5" aria-hidden="true" />
        <span>Install App</span>
      </button>

      {showInstructions && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="pwa-install-guide-title"
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/50 backdrop-blur-xs p-0 sm:p-4"
          onClick={() => setShowInstructions(false)}
        >
          <div
            className="w-full sm:max-w-md rounded-t-3xl sm:rounded-xl border border-[#D6CEBE] dark:border-[#3A342D] bg-[#FBF9F5] dark:bg-[#191613] p-6 pb-8 sm:pb-6 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mx-auto mb-4 h-1 w-10 rounded-full bg-[#D6CEBE] dark:bg-[#3A342D] sm:hidden" />

            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-2.5">
                <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#1E3A8A] text-white">
                  <Smartphone className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <h2
                    id="pwa-install-guide-title"
                    className="font-serif text-lg font-semibold text-[#1C1917] dark:text-[#F3EFE7]"
                  >
                    Install CivicLedger on Your Device
                  </h2>
                  <p className="text-xs text-[#78716C] dark:text-[#A8A29E]">
                    Works offline with standalone mobile navigation
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setShowInstructions(false)}
                aria-label="Close install instructions"
                className="flex h-11 w-11 items-center justify-center rounded-md text-[#57534E] dark:text-[#A8A29E] hover:bg-[#EBE6DF] dark:hover:bg-[#2E2A25] cursor-pointer"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {isIOS ? (
              <ol className="mt-4 space-y-2.5 text-sm text-[#44403C] dark:text-[#D6CEBE]">
                <li className="flex items-start gap-2.5">
                  <span className="font-mono text-xs font-semibold text-[#1E3A8A] dark:text-[#60A5FA] pt-0.5">
                    1.
                  </span>
                  <span>
                    Tap the Safari{' '}
                    <strong className="inline-flex items-center gap-1 font-medium text-[#1C1917] dark:text-[#F3EFE7]">
                      Share <Share className="h-3.5 w-3.5" aria-hidden="true" />
                    </strong>{' '}
                    button in your browser toolbar.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="font-mono text-xs font-semibold text-[#1E3A8A] dark:text-[#60A5FA] pt-0.5">
                    2.
                  </span>
                  <span>
                    Scroll down and select{' '}
                    <strong className="font-medium text-[#1C1917] dark:text-[#F3EFE7]">
                      Add to Home Screen
                    </strong>
                    .
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="font-mono text-xs font-semibold text-[#1E3A8A] dark:text-[#60A5FA] pt-0.5">
                    3.
                  </span>
                  <span>Tap Add to launch CivicLedger as a full-screen mobile app.</span>
                </li>
              </ol>
            ) : (
              <div className="mt-4 space-y-2.5 text-sm text-[#44403C] dark:text-[#D6CEBE]">
                <p>
                  Open your browser menu (or address bar install icon) and choose{' '}
                  <strong className="font-medium text-[#1C1917] dark:text-[#F3EFE7]">
                    Install CivicLedger
                  </strong>{' '}
                  or{' '}
                  <strong className="font-medium text-[#1C1917] dark:text-[#F3EFE7]">
                    Add to Home Screen
                  </strong>
                  .
                </p>
              </div>
            )}

            <button
              type="button"
              onClick={() => setShowInstructions(false)}
              className="mt-6 w-full min-h-[44px] rounded-md bg-[#1E3A8A] dark:bg-[#2563EB] px-4 py-2.5 text-sm font-medium text-white hover:bg-[#172D6B] dark:hover:bg-[#1D4ED8] cursor-pointer"
            >
              Done
            </button>
          </div>
        </div>
      )}
    </>
  );
}

export function OfflineIndicator() {
  const isOnline = useOnlineStatus();

  if (isOnline) {
    return null;
  }

  return (
    <div
      role="status"
      className="border-b border-[#F59E0B]/40 bg-[#FEF3C7] dark:bg-[#2E210F] px-4 py-2 text-xs text-[#92400E] dark:text-[#FCD34D]"
    >
      <div className="mx-auto flex max-w-6xl items-center justify-center gap-2">
        <WifiOff className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
        <span>Offline mode — curated directory &amp; previously viewed records remain available.</span>
      </div>
    </div>
  );
}
