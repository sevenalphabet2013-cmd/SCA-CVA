import {Download, Share, X} from 'lucide-react';
import React, {useState} from 'react';
import {usePWAInstall} from '../hooks/usePWAInstall';
import {useLanguage} from '../i18n/LanguageContext';

export const PWAInstallButton: React.FC = () => {
  const {isInstallable, isInstalled, isIOS, install} = usePWAInstall();
  const {t} = useLanguage();
  const [showIOSGuide, setShowIOSGuide] = useState(false);

  if (isInstalled) {
    return null;
  }

  if (isInstallable) {
    return (
      <button
        type="button"
        onClick={install}
        className="inline-flex min-h-[44px] w-full shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-[#FFCC00] px-4 py-2 text-xs font-bold text-[#2B2C2E] transition-colors hover:bg-[#FFE26A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFCC00]"
      >
        <Download className="h-4 w-4" aria-hidden="true" />
        {t.pwa.installApp}
      </button>
    );
  }

  if (isIOS) {
    return (
      <>
        <button
          type="button"
          onClick={() => setShowIOSGuide(true)}
          className="inline-flex min-h-[44px] w-full shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-[#D1D3D4] bg-white px-4 py-2 text-xs font-semibold text-[#2B2C2E] transition-colors hover:bg-[#F4F5F6]"
        >
          <Share className="h-4 w-4" aria-hidden="true" />
          {t.pwa.installIos}
        </button>

        {showIOSGuide && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs"
            role="dialog"
            aria-modal="true"
            aria-labelledby="ios-install-title"
          >
            <div className="w-full max-w-sm rounded-2xl border border-[#E0E2E4] bg-white p-6 shadow-xl">
              <div className="flex items-center justify-between">
                <h3
                  id="ios-install-title"
                  className="text-base font-bold text-[#2B2C2E]"
                >
                  {t.pwa.iosTitle}
                </h3>
                <button
                  type="button"
                  onClick={() => setShowIOSGuide(false)}
                  aria-label={t.pwa.iosCloseAria}
                  className="flex min-h-[40px] min-w-[40px] items-center justify-center rounded-lg text-[#808285] hover:bg-[#F4F5F6] hover:text-[#2B2C2E]"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>
              <ol className="mt-4 space-y-2.5 text-sm text-[#3D3E40]">
                <li>{t.pwa.iosStep1}</li>
                <li>{t.pwa.iosStep2}</li>
                <li>{t.pwa.iosStep3}</li>
              </ol>
              <button
                type="button"
                onClick={() => setShowIOSGuide(false)}
                className="mt-5 min-h-[44px] w-full rounded-xl bg-[#3D3E40] py-2.5 text-sm font-semibold text-[#FFCC00] transition-colors hover:bg-[#2B2C2E]"
              >
                {t.pwa.done}
              </button>
            </div>
          </div>
        )}
      </>
    );
  }

  return null;
};
