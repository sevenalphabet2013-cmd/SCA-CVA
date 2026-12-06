import {WifiOff} from 'lucide-react';
import React from 'react';
import {useOnlineStatus} from '../hooks/useOnlineStatus';
import {useLanguage} from '../i18n/LanguageContext';

export const OfflineIndicator: React.FC = () => {
  const isOnline = useOnlineStatus();
  const {t} = useLanguage();

  if (isOnline) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="no-print fixed start-4 bottom-20 z-50 flex items-center gap-2 rounded-xl border border-[#FFCC00] bg-[#2B2C2E] px-3.5 py-2 text-xs font-semibold text-[#FFCC00] shadow-lg lg:bottom-5"
    >
      <WifiOff className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
      <span>{t.offline.banner}</span>
    </div>
  );
};
