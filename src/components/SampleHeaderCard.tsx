import {Copy, Trash2} from 'lucide-react';
import React from 'react';
import {useLanguage} from '../i18n/LanguageContext';
import {getLocalizedRoastLabel} from '../i18n/translations';
import type {CoffeeSample} from '../types/sca';

interface SampleHeaderCardProps {
  sample: CoffeeSample;
  sampleIndex: number;
  totalSamples: number;
  onChange: (updater: (prev: CoffeeSample) => CoffeeSample) => void;
  onDuplicate: () => void;
  onRequestDelete: () => void;
}

export const SampleHeaderCard: React.FC<SampleHeaderCardProps> = ({
  sample,
  sampleIndex,
  totalSamples,
  onChange,
  onDuplicate,
  onRequestDelete,
}) => {
  const {lang, t, fmtNum} = useLanguage();
  const roastText = getLocalizedRoastLabel(sample.roastLevel, lang);

  return (
    <section className="rounded-2xl border border-[#E0E2E4] bg-white p-5">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3 border-b border-[#EFEFEF] pb-3">
        <div className="flex items-baseline gap-2">
          <h2 className="text-base font-bold text-[#2B2C2E]">
            {t.samples.activeSample}
          </h2>
          <span className="text-xs font-medium text-[#808285] tabular-nums">
            {fmtNum(sampleIndex + 1)} {t.samples.of} {fmtNum(totalSamples)}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onDuplicate}
            aria-label={`${t.samples.duplicate} ${sample.sampleNo || sampleIndex + 1}`}
            className="inline-flex min-h-[40px] items-center gap-1.5 whitespace-nowrap rounded-lg border border-[#D5D8DC] bg-white px-3 py-1.5 text-xs font-semibold text-[#3D3E40] transition-colors hover:bg-[#F4F5F6]"
          >
            <Copy className="h-3.5 w-3.5" aria-hidden="true" />
            {t.samples.duplicate}
          </button>
          <button
            type="button"
            onClick={onRequestDelete}
            disabled={totalSamples <= 1}
            aria-label={`${t.samples.delete} ${sample.sampleNo || sampleIndex + 1}`}
            className="inline-flex min-h-[40px] items-center gap-1.5 whitespace-nowrap rounded-lg border border-[#FFCDD2] bg-[#FFF5F5] px-3 py-1.5 text-xs font-semibold text-[#C62828] transition-colors hover:bg-[#FFEBEE] disabled:cursor-not-allowed disabled:opacity-45"
          >
            <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
            {t.samples.delete}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-12 md:items-end">
        <div className="md:col-span-5">
          <label
            htmlFor="sample-no-input"
            className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-[#808285]"
          >
            {t.samples.sampleNoLabel}
          </label>
          <input
            id="sample-no-input"
            type="text"
            value={sample.sampleNo}
            onChange={(e) =>
              onChange((prev) => ({...prev, sampleNo: e.target.value}))
            }
            placeholder={t.samples.sampleNoPlaceholder}
            className="min-h-[44px] w-full rounded-xl border border-[#D5D8DC] bg-white px-3.5 py-2 text-sm font-semibold text-[#2B2C2E] placeholder:font-normal placeholder:text-[#808285] focus:border-[#3D3E40] focus:outline-none focus:ring-2 focus:ring-[#FFCC00]/50"
          />
        </div>

        <div className="md:col-span-7">
          <div className="mb-2 flex items-baseline justify-between gap-2">
            <label
              htmlFor="roast-level-slider"
              className="text-xs font-bold uppercase tracking-wide text-[#808285]"
            >
              {t.samples.roastLevel}
            </label>
            <span className="text-xs font-bold text-[#7A5E00] tabular-nums">
              {roastText} · {fmtNum(sample.roastLevel)}%
            </span>
          </div>
          <div dir="ltr">
            <input
              id="roast-level-slider"
              type="range"
              min={0}
              max={100}
              step={1}
              value={sample.roastLevel}
              onChange={(e) =>
                onChange((prev) => ({
                  ...prev,
                  roastLevel: parseInt(e.target.value, 10),
                }))
              }
              className="roast-slider"
              aria-valuetext={`${roastText}, ${fmtNum(sample.roastLevel)}%`}
            />
            <div className="mt-1 flex justify-between text-[11px] font-medium text-[#808285]">
              <span>{t.samples.roastLight}</span>
              <span>{t.samples.roastMedium}</span>
              <span>{t.samples.roastDark}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
