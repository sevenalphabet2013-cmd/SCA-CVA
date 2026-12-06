import {Plus, Search, X} from 'lucide-react';
import React, {useMemo, useState} from 'react';
import {SENSORY_LEXICONS} from '../data/lexicons';
import {useLanguage} from '../i18n/LanguageContext';
import type {LexiconDomain} from '../types/sca';

interface LexiconPickerProps {
  idPrefix: string;
  label: string;
  domain: LexiconDomain;
  selected: string[];
  compact?: boolean;
  onAdd: (term: string) => void;
  onRemove: (term: string) => void;
}

export const LexiconPicker: React.FC<LexiconPickerProps> = ({
  idPrefix,
  label,
  domain,
  selected,
  compact = false,
  onAdd,
  onRemove,
}) => {
  const {lang, t, tr} = useLanguage();
  const [filterText, setFilterText] = useState('');
  const [customTerm, setCustomTerm] = useState('');
  const [dropdownValue, setDropdownValue] = useState('');

  const categories = SENSORY_LEXICONS[domain];
  const isExtrinsic =
    domain === 'farming' || domain === 'processing' || domain === 'trading';

  const totalCount = useMemo(
    () => categories.reduce((acc, c) => acc + c.items.length, 0),
    [categories],
  );

  const filteredCategories = useMemo(() => {
    const q = filterText.trim().toLowerCase();
    if (!q) return categories;
    return categories
      .map((cat) => {
        const translatedGroup = tr(cat.group).toLowerCase();
        const groupMatches =
          cat.group.toLowerCase().includes(q) || translatedGroup.includes(q);
        return {
          group: cat.group,
          items: cat.items.filter(
            (item) =>
              groupMatches ||
              item.toLowerCase().includes(q) ||
              tr(item).toLowerCase().includes(q),
          ),
        };
      })
      .filter((cat) => cat.items.length > 0);
  }, [categories, filterText, tr]);

  const matchingCount = useMemo(
    () => filteredCategories.reduce((acc, c) => acc + c.items.length, 0),
    [filteredCategories],
  );

  const handleSelectChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const value = e.target.value;
    if (value) {
      onAdd(value);
      setDropdownValue('');
    }
  };

  const handleCustomAdd = () => {
    const cleaned = customTerm.trim();
    if (!cleaned) return;
    onAdd(cleaned);
    setCustomTerm('');
  };

  const headingText =
    lang === 'fa'
      ? `${isExtrinsic ? t.lexicon.extrinsicSuffix : t.lexicon.sensorySuffix} · ${label}`
      : `${label} ${isExtrinsic ? t.lexicon.extrinsicSuffix : t.lexicon.sensorySuffix}`;

  return (
    <div className="rounded-xl border border-[#E0E2E4] bg-[#FFFDF5] p-3.5">
      <div className="mb-2.5 flex flex-wrap items-baseline justify-between gap-2">
        <label
          htmlFor={`${idPrefix}-select`}
          className="text-xs font-bold text-[#7A5E00]"
        >
          {headingText}
        </label>
        <span className="text-xs text-[#808285] tabular-nums">
          {t.lexicon.selectedSummary(selected.length, totalCount)}
        </span>
      </div>

      {/* Categorized Dropdown + Search Filter */}
      <div
        className={
          compact
            ? 'flex flex-col gap-2'
            : 'grid grid-cols-1 gap-2 sm:grid-cols-5'
        }
      >
        <div className={compact ? 'relative' : 'relative sm:col-span-2'}>
          <Search
            className="pointer-events-none absolute top-1/2 start-3 h-4 w-4 -translate-y-1/2 text-[#808285]"
            aria-hidden="true"
          />
          <input
            id={`${idPrefix}-filter`}
            type="text"
            value={filterText}
            onChange={(e) => setFilterText(e.target.value)}
            placeholder={t.lexicon.filterPlaceholder}
            aria-label={t.lexicon.filterPlaceholder}
            className="min-h-[44px] w-full rounded-lg border border-[#D5D8DC] bg-white py-2 pe-3 ps-9 text-sm text-[#2B2C2E] placeholder:text-[#808285] focus:border-[#3D3E40] focus:outline-none focus:ring-2 focus:ring-[#FFCC00]/50"
          />
        </div>

        <div className={compact ? '' : 'sm:col-span-3'}>
          <select
            id={`${idPrefix}-select`}
            value={dropdownValue}
            onChange={handleSelectChange}
            aria-label={headingText}
            className="min-h-[44px] w-full rounded-lg border border-[#D5D8DC] bg-white px-3 py-2 text-sm text-[#2B2C2E] focus:border-[#3D3E40] focus:outline-none focus:ring-2 focus:ring-[#FFCC00]/50"
          >
            <option value="">
              {filterText.trim()
                ? t.lexicon.chooseMatching(matchingCount)
                : isExtrinsic
                  ? t.lexicon.chooseAllExtrinsic(totalCount)
                  : t.lexicon.chooseAllSensory(totalCount)}
            </option>
            {filteredCategories.map((cat) => (
              <optgroup key={cat.group} label={tr(cat.group)}>
                {cat.items.map((item) => {
                  const display = tr(item);
                  return (
                    <option key={`${cat.group}-${item}`} value={item}>
                      {selected.includes(item) ? `✓ ${display}` : display}
                    </option>
                  );
                })}
              </optgroup>
            ))}
          </select>
        </div>
      </div>

      {/* Custom Descriptor Input */}
      <div className="mt-2 flex gap-2">
        <input
          id={`${idPrefix}-custom`}
          type="text"
          value={customTerm}
          onChange={(e) => setCustomTerm(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') {
              e.preventDefault();
              handleCustomAdd();
            }
          }}
          placeholder={t.lexicon.customPlaceholder}
          aria-label={t.lexicon.customPlaceholder}
          className="min-h-[44px] flex-1 rounded-lg border border-[#D5D8DC] bg-white px-3 py-2 text-sm text-[#2B2C2E] placeholder:text-[#808285] focus:border-[#3D3E40] focus:outline-none focus:ring-2 focus:ring-[#FFCC00]/50"
        />
        <button
          type="button"
          onClick={handleCustomAdd}
          disabled={!customTerm.trim()}
          aria-label={t.lexicon.add}
          className="inline-flex min-h-[44px] shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg bg-[#3D3E40] px-4 py-2 text-xs font-bold text-[#FFCC00] transition-colors hover:bg-[#2B2C2E] disabled:cursor-not-allowed disabled:opacity-45"
        >
          <Plus className="h-4 w-4" aria-hidden="true" />
          {t.lexicon.add}
        </button>
      </div>

      {/* Selected Descriptors */}
      {selected.length > 0 ? (
        <div
          className="mt-3 flex flex-wrap gap-1.5"
          role="list"
          aria-label={headingText}
        >
          {selected.map((term) => (
            <button
              key={term}
              type="button"
              onClick={() => onRemove(term)}
              aria-label={`Remove ${tr(term)}`}
              className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-[#E5C100] bg-[#FFF8D6] px-2.5 py-1 text-xs font-semibold text-[#2B2C2E] transition-colors hover:border-[#C62828] hover:bg-[#FFF5F5] hover:text-[#C62828]"
            >
              <span>{tr(term)}</span>
              <X className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            </button>
          ))}
        </div>
      ) : (
        <p className="mt-2.5 text-xs text-[#808285]">{t.lexicon.emptyState}</p>
      )}
    </div>
  );
};
