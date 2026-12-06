import {Check} from 'lucide-react';
import React from 'react';
import {
  FLAVOR_CATA_GROUPS,
  MAIN_TASTES,
  MOUTHFEEL_CATA,
} from '../data/lexicons';
import {useLanguage} from '../i18n/LanguageContext';
import type {CoffeeSample} from '../types/sca';
import {toggleCataSelection} from '../utils/scaScoring';
import {IntensitySlider} from './IntensitySlider';
import {LexiconPicker} from './LexiconPicker';

interface DescriptiveFormProps {
  sample: CoffeeSample;
  onChange: (updater: (prev: CoffeeSample) => CoffeeSample) => void;
  onNotify: (message: string) => void;
}

export const DescriptiveForm: React.FC<DescriptiveFormProps> = ({
  sample,
  onChange,
  onNotify,
}) => {
  const {t, tr} = useLanguage();

  const handleCataToggle = (
    field: 'faCata' | 'flCata' | 'mainTastes' | 'mouthfeelCata',
    item: string,
    maxStrict?: number,
    recommendedMax?: number,
  ) => {
    onChange((prev) => {
      const {next, limitReached} = toggleCataSelection(
        prev[field],
        item,
        maxStrict,
      );
      if (limitReached && maxStrict) {
        onNotify(t.toasts.maxMainTastes(maxStrict));
        return prev;
      }
      if (
        recommendedMax &&
        next.length > prev[field].length &&
        next.length > recommendedMax
      ) {
        onNotify(t.toasts.recommendedCata(recommendedMax));
      }
      return {...prev, [field]: next};
    });
  };

  const addLexiconTerm = (
    field:
      | 'faLexicon'
      | 'flLexicon'
      | 'acidityLexicon'
      | 'sweetnessLexicon'
      | 'mouthfeelLexicon',
    term: string,
  ) => {
    onChange((prev) => {
      if (prev[field].includes(term)) {
        onNotify(t.toasts.alreadySelected(tr(term)));
        return prev;
      }
      return {...prev, [field]: [...prev[field], term]};
    });
  };

  const removeLexiconTerm = (
    field:
      | 'faLexicon'
      | 'flLexicon'
      | 'acidityLexicon'
      | 'sweetnessLexicon'
      | 'mouthfeelLexicon',
    term: string,
  ) => {
    onChange((prev) => ({
      ...prev,
      [field]: prev[field].filter((item) => item !== term),
    }));
  };

  const renderFlavorCataGrid = (
    field: 'faCata' | 'flCata',
    sectionLabel: string,
    selected: string[],
  ) => {
    const overRecommended = selected.length > 5;
    return (
      <div className="mt-4">
        <div className="mb-2.5 flex flex-wrap items-baseline justify-between gap-2">
          <span className="text-xs font-bold uppercase tracking-wide text-[#3D3E40]">
            {t.descriptive.officialCata}
          </span>
          <span
            className={`text-xs font-semibold tabular-nums ${
              overRecommended ? 'text-[#7A5E00]' : 'text-[#808285]'
            }`}
          >
            {t.descriptive.recommendedCount(selected.length, 5)}
          </span>
        </div>

        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
          {FLAVOR_CATA_GROUPS.map((group) => {
            const parentSelected = selected.includes(group.parent);
            return (
              <div
                key={`${field}-${group.parent}`}
                className="rounded-xl border border-[#E6E8EA] bg-[#FAFAFB] p-2.5"
              >
                <div className="flex flex-wrap gap-1.5">
                  <button
                    type="button"
                    aria-pressed={parentSelected}
                    aria-label={`${sectionLabel} CATA: ${tr(group.parent)}`}
                    onClick={() =>
                      handleCataToggle(field, group.parent, undefined, 5)
                    }
                    className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-bold transition-colors ${
                      parentSelected
                        ? 'border-[#3D3E40] bg-[#FFCC00] text-[#2B2C2E]'
                        : 'border-[#D5D8DC] bg-[#F1F2F4] text-[#2B2C2E] hover:border-[#808285]'
                    }`}
                  >
                    {parentSelected && (
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    )}
                    <span>{tr(group.parent)}</span>
                  </button>

                  {group.children.map((child) => {
                    const childSelected = selected.includes(child);
                    return (
                      <button
                        key={`${field}-${child}`}
                        type="button"
                        aria-pressed={childSelected}
                        aria-label={`${sectionLabel} CATA: ${tr(child)}`}
                        onClick={() =>
                          handleCataToggle(field, child, undefined, 5)
                        }
                        className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-medium transition-colors ${
                          childSelected
                            ? 'border-[#3D3E40] bg-[#FFCC00] font-semibold text-[#2B2C2E]'
                            : 'border-[#D5D8DC] bg-white text-[#3D3E40] hover:border-[#808285]'
                        }`}
                      >
                        {childSelected && (
                          <Check className="h-3.5 w-3.5" aria-hidden="true" />
                        )}
                        <span>{tr(child)}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-5">
      {/* 1. Fragrance & Aroma */}
      <section className="rounded-2xl border border-[#E0E2E4] bg-white p-5">
        <div className="mb-4 flex items-baseline justify-between border-b border-[#EFEFEF] pb-3">
          <h2 className="text-base font-bold text-[#2B2C2E]">
            {t.descriptive.fragranceAromaTitle}
          </h2>
          <span className="text-xs font-medium text-[#808285]">
            {t.descriptive.fragranceAromaSub}
          </span>
        </div>

        <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
          <IntensitySlider
            id="slider-fragrance"
            label={t.descriptive.fragrance}
            value={sample.fragrance}
            onChange={(v) => onChange((p) => ({...p, fragrance: v}))}
          />
          <IntensitySlider
            id="slider-aroma"
            label={t.descriptive.aroma}
            value={sample.aroma}
            onChange={(v) => onChange((p) => ({...p, aroma: v}))}
          />
        </div>

        {renderFlavorCataGrid(
          'faCata',
          t.descriptive.fragranceAromaTitle,
          sample.faCata,
        )}

        <div className="mt-4">
          <LexiconPicker
            idPrefix="fa-lex"
            label={t.descriptive.fragranceAromaTitle}
            domain="aromaFlavor"
            selected={sample.faLexicon}
            onAdd={(term) => addLexiconTerm('faLexicon', term)}
            onRemove={(term) => removeLexiconTerm('faLexicon', term)}
          />
        </div>

        <div className="mt-4">
          <label
            htmlFor="notes-fa"
            className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-[#808285]"
          >
            {t.descriptive.notesLabel}
          </label>
          <textarea
            id="notes-fa"
            rows={2}
            value={sample.faNotes}
            onChange={(e) => onChange((p) => ({...p, faNotes: e.target.value}))}
            placeholder={t.descriptive.faNotesPlaceholder}
            className="w-full rounded-xl border border-[#D5D8DC] bg-white px-3.5 py-2.5 text-sm text-[#2B2C2E] placeholder:text-[#808285] focus:border-[#3D3E40] focus:outline-none focus:ring-2 focus:ring-[#FFCC00]/50"
          />
        </div>
      </section>

      {/* 2. Flavor & Aftertaste */}
      <section className="rounded-2xl border border-[#E0E2E4] bg-white p-5">
        <div className="mb-4 flex items-baseline justify-between border-b border-[#EFEFEF] pb-3">
          <h2 className="text-base font-bold text-[#2B2C2E]">
            {t.descriptive.flavorAftertasteTitle}
          </h2>
          <span className="text-xs font-medium text-[#808285]">
            {t.descriptive.flavorAftertasteSub}
          </span>
        </div>

        <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
          <IntensitySlider
            id="slider-flavor"
            label={t.descriptive.flavor}
            value={sample.flavor}
            onChange={(v) => onChange((p) => ({...p, flavor: v}))}
          />
          <IntensitySlider
            id="slider-aftertaste"
            label={t.descriptive.aftertaste}
            value={sample.aftertaste}
            onChange={(v) => onChange((p) => ({...p, aftertaste: v}))}
          />
        </div>

        {/* Main Tastes (Strict Max 2) */}
        <div className="mt-4 rounded-xl border border-[#E6E8EA] bg-[#FAFAFB] p-3.5">
          <div className="mb-2.5 flex flex-wrap items-baseline justify-between gap-2">
            <span className="text-xs font-bold uppercase tracking-wide text-[#3D3E40]">
              {t.descriptive.mainTastesLabel}
            </span>
            <span
              className={`text-xs font-semibold tabular-nums ${
                sample.mainTastes.length === 2
                  ? 'text-[#7A5E00]'
                  : 'text-[#808285]'
              }`}
            >
              {t.descriptive.maxCount(sample.mainTastes.length, 2)}
            </span>
          </div>
          <div className="flex flex-wrap gap-2">
            {MAIN_TASTES.map((taste) => {
              const isSelected = sample.mainTastes.includes(taste);
              return (
                <button
                  key={taste}
                  type="button"
                  aria-pressed={isSelected}
                  aria-label={`${t.descriptive.mainTastesLabel}: ${tr(taste)}`}
                  onClick={() => handleCataToggle('mainTastes', taste, 2)}
                  className={`inline-flex min-h-[42px] items-center gap-1.5 rounded-lg border px-3.5 py-2 text-xs font-bold transition-colors ${
                    isSelected
                      ? 'border-[#3D3E40] bg-[#FFCC00] text-[#2B2C2E]'
                      : 'border-[#D5D8DC] bg-white text-[#3D3E40] hover:border-[#808285]'
                  }`}
                >
                  {isSelected && (
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                  )}
                  <span>{tr(taste)}</span>
                </button>
              );
            })}
          </div>
        </div>

        {renderFlavorCataGrid(
          'flCata',
          t.descriptive.flavorAftertasteTitle,
          sample.flCata,
        )}

        <div className="mt-4">
          <LexiconPicker
            idPrefix="fl-lex"
            label={t.descriptive.flavorAftertasteTitle}
            domain="aromaFlavor"
            selected={sample.flLexicon}
            onAdd={(term) => addLexiconTerm('flLexicon', term)}
            onRemove={(term) => removeLexiconTerm('flLexicon', term)}
          />
        </div>

        <div className="mt-4">
          <label
            htmlFor="notes-fl"
            className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-[#808285]"
          >
            {t.descriptive.notesLabel}
          </label>
          <textarea
            id="notes-fl"
            rows={2}
            value={sample.flNotes}
            onChange={(e) => onChange((p) => ({...p, flNotes: e.target.value}))}
            placeholder={t.descriptive.flNotesPlaceholder}
            className="w-full rounded-xl border border-[#D5D8DC] bg-white px-3.5 py-2.5 text-sm text-[#2B2C2E] placeholder:text-[#808285] focus:border-[#3D3E40] focus:outline-none focus:ring-2 focus:ring-[#FFCC00]/50"
          />
        </div>
      </section>

      {/* 3 & 4. Acidity & Sweetness (2-col on desktop) */}
      <div className="grid grid-cols-1 gap-5 xl:grid-cols-2">
        <section className="rounded-2xl border border-[#E0E2E4] bg-white p-5">
          <div className="mb-4 flex items-baseline justify-between border-b border-[#EFEFEF] pb-3">
            <h2 className="text-base font-bold text-[#2B2C2E]">
              {t.descriptive.acidityTitle}
            </h2>
            <span className="text-xs font-medium text-[#808285]">
              {t.descriptive.aciditySub}
            </span>
          </div>

          <IntensitySlider
            id="slider-acidity"
            label={t.descriptive.acidityTitle}
            value={sample.acidity}
            onChange={(v) => onChange((p) => ({...p, acidity: v}))}
          />

          <div className="mt-4">
            <LexiconPicker
              idPrefix="ac-lex"
              label={t.descriptive.acidityTitle}
              domain="acidity"
              compact
              selected={sample.acidityLexicon}
              onAdd={(term) => addLexiconTerm('acidityLexicon', term)}
              onRemove={(term) => removeLexiconTerm('acidityLexicon', term)}
            />
          </div>

          <div className="mt-4">
            <label
              htmlFor="notes-ac"
              className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-[#808285]"
            >
              {t.descriptive.notesLabel}
            </label>
            <textarea
              id="notes-ac"
              rows={2}
              value={sample.acidityNotes}
              onChange={(e) =>
                onChange((p) => ({...p, acidityNotes: e.target.value}))
              }
              placeholder={t.descriptive.acidityNotesPlaceholder}
              className="w-full rounded-xl border border-[#D5D8DC] bg-white px-3.5 py-2.5 text-sm text-[#2B2C2E] placeholder:text-[#808285] focus:border-[#3D3E40] focus:outline-none focus:ring-2 focus:ring-[#FFCC00]/50"
            />
          </div>
        </section>

        <section className="rounded-2xl border border-[#E0E2E4] bg-white p-5">
          <div className="mb-4 flex items-baseline justify-between border-b border-[#EFEFEF] pb-3">
            <h2 className="text-base font-bold text-[#2B2C2E]">
              {t.descriptive.sweetnessTitle}
            </h2>
            <span className="text-xs font-medium text-[#808285]">
              {t.descriptive.sweetnessSub}
            </span>
          </div>

          <IntensitySlider
            id="slider-sweetness"
            label={t.descriptive.sweetnessTitle}
            value={sample.sweetness}
            onChange={(v) => onChange((p) => ({...p, sweetness: v}))}
          />

          <div className="mt-4">
            <LexiconPicker
              idPrefix="sw-lex"
              label={t.descriptive.sweetnessTitle}
              domain="sweetness"
              compact
              selected={sample.sweetnessLexicon}
              onAdd={(term) => addLexiconTerm('sweetnessLexicon', term)}
              onRemove={(term) => removeLexiconTerm('sweetnessLexicon', term)}
            />
          </div>

          <div className="mt-4">
            <label
              htmlFor="notes-sw"
              className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-[#808285]"
            >
              {t.descriptive.notesLabel}
            </label>
            <textarea
              id="notes-sw"
              rows={2}
              value={sample.sweetnessNotes}
              onChange={(e) =>
                onChange((p) => ({...p, sweetnessNotes: e.target.value}))
              }
              placeholder={t.descriptive.sweetnessNotesPlaceholder}
              className="w-full rounded-xl border border-[#D5D8DC] bg-white px-3.5 py-2.5 text-sm text-[#2B2C2E] placeholder:text-[#808285] focus:border-[#3D3E40] focus:outline-none focus:ring-2 focus:ring-[#FFCC00]/50"
            />
          </div>
        </section>
      </div>

      {/* 5. Mouthfeel */}
      <section className="rounded-2xl border border-[#E0E2E4] bg-white p-5">
        <div className="mb-4 flex items-baseline justify-between border-b border-[#EFEFEF] pb-3">
          <h2 className="text-base font-bold text-[#2B2C2E]">
            {t.descriptive.mouthfeelTitle}
          </h2>
          <span className="text-xs font-medium text-[#808285]">
            {t.descriptive.mouthfeelSub}
          </span>
        </div>

        <IntensitySlider
          id="slider-mouthfeel"
          label={t.descriptive.mouthfeelTitle}
          value={sample.mouthfeel}
          onChange={(v) => onChange((p) => ({...p, mouthfeel: v}))}
        />

        <div className="mt-4 rounded-xl border border-[#E6E8EA] bg-[#FAFAFB] p-3.5">
          <div className="mb-2.5 flex flex-wrap items-baseline justify-between gap-2">
            <span className="text-xs font-bold uppercase tracking-wide text-[#3D3E40]">
              {t.descriptive.mouthfeelCataLabel}
            </span>
            <span
              className={`text-xs font-semibold tabular-nums ${
                sample.mouthfeelCata.length > 2
                  ? 'text-[#7A5E00]'
                  : 'text-[#808285]'
              }`}
            >
              {t.descriptive.recommendedCount(sample.mouthfeelCata.length, 2)}
            </span>
          </div>
          <div className="flex flex-wrap gap-2">
            {MOUTHFEEL_CATA.map((item) => {
              const isSelected = sample.mouthfeelCata.includes(item);
              return (
                <button
                  key={item}
                  type="button"
                  aria-pressed={isSelected}
                  aria-label={`${t.descriptive.mouthfeelCataLabel}: ${tr(item)}`}
                  onClick={() =>
                    handleCataToggle('mouthfeelCata', item, undefined, 2)
                  }
                  className={`inline-flex min-h-[42px] items-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-semibold transition-colors ${
                    isSelected
                      ? 'border-[#3D3E40] bg-[#FFCC00] text-[#2B2C2E]'
                      : 'border-[#D5D8DC] bg-white text-[#3D3E40] hover:border-[#808285]'
                  }`}
                >
                  {isSelected && (
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                  )}
                  <span>{tr(item)}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-4">
          <LexiconPicker
            idPrefix="mf-lex"
            label={t.descriptive.mouthfeelLexiconLabel}
            domain="mouthfeel"
            selected={sample.mouthfeelLexicon}
            onAdd={(term) => addLexiconTerm('mouthfeelLexicon', term)}
            onRemove={(term) => removeLexiconTerm('mouthfeelLexicon', term)}
          />
        </div>

        <div className="mt-4">
          <label
            htmlFor="notes-mf"
            className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-[#808285]"
          >
            {t.descriptive.notesLabel}
          </label>
          <textarea
            id="notes-mf"
            rows={2}
            value={sample.mouthfeelNotes}
            onChange={(e) =>
              onChange((p) => ({...p, mouthfeelNotes: e.target.value}))
            }
            placeholder={t.descriptive.mouthfeelNotesPlaceholder}
            className="w-full rounded-xl border border-[#D5D8DC] bg-white px-3.5 py-2.5 text-sm text-[#2B2C2E] placeholder:text-[#808285] focus:border-[#3D3E40] focus:outline-none focus:ring-2 focus:ring-[#FFCC00]/50"
          />
        </div>
      </section>

      {/* 6. Other Descriptive Notes */}
      <section className="rounded-2xl border border-[#E0E2E4] bg-white p-5">
        <label
          htmlFor="notes-desc-other"
          className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-[#808285]"
        >
          {t.descriptive.otherNotesLabel}
        </label>
        <textarea
          id="notes-desc-other"
          rows={2}
          value={sample.otherDescriptiveNotes}
          onChange={(e) =>
            onChange((p) => ({...p, otherDescriptiveNotes: e.target.value}))
          }
          placeholder={t.descriptive.otherNotesPlaceholder}
          className="w-full rounded-xl border border-[#D5D8DC] bg-white px-3.5 py-2.5 text-sm text-[#2B2C2E] placeholder:text-[#808285] focus:border-[#3D3E40] focus:outline-none focus:ring-2 focus:ring-[#FFCC00]/50"
        />
      </section>
    </div>
  );
};
