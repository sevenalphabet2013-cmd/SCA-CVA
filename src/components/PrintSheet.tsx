import React from 'react';
import {
  AFFECTIVE_ATTRIBUTES,
  CAT1_DEFECTS,
  CAT2_DEFECTS,
  DEFECT_TYPES,
  EXTRINSIC_CERTIFICATION_CHECKS,
  EXTRINSIC_FARMING_CHECKS,
  EXTRINSIC_PROCESSING_CHECKS,
  EXTRINSIC_TRADING_CHECKS,
  FLAVOR_CATA_GROUPS,
  GREEN_COFFEE_COLORS,
  MAIN_TASTES,
  MOUTHFEEL_CATA,
  SCREEN_SIZES,
} from '../data/lexicons';
import {useLanguage} from '../i18n/LanguageContext';
import {getLocalizedScoreTier} from '../i18n/translations';
import type {CoffeeSample, ExportMode, SessionState} from '../types/sca';
import {
  calculateAffectiveScore,
  calculatePhysicalSummary,
} from '../utils/scaScoring';
import {KiaLogo} from './KiaLogo';

interface PrintSheetProps {
  session: SessionState;
  mode: ExportMode;
  preview?: boolean;
}

const PdfCheckbox: React.FC<{
  label: string;
  checked: boolean;
  bold?: boolean;
}> = ({label, checked, bold}) => (
  <span
    className={`me-1.5 inline-flex items-center gap-0.5 whitespace-nowrap ${
      bold ? 'font-bold text-[#111]' : 'font-normal text-[#2B2C2E]'
    }`}
  >
    <span
      className={`inline-flex h-[8px] w-[8px] items-center justify-center border border-[#3D3E40] text-[6.5px] font-bold leading-none ${
        checked ? 'bg-[#FFCC00] text-[#111]' : 'bg-white text-transparent'
      }`}
    >
      ✓
    </span>
    <span>{label}</span>
  </span>
);

const PdfIntensityRow: React.FC<{
  title: string;
  value: number;
  compact?: boolean;
}> = ({title, value, compact}) => {
  const {t, fmtNum} = useLanguage();
  const pct = Math.max(0, Math.min(100, (value / 15) * 100));
  const markerStyle = {left: `${pct}%`, transform: 'translateX(-50%)'};

  return (
    <div
      className={
        compact ? 'mb-1 flex items-center gap-1.5' : 'mb-1.5 flex items-center gap-2'
      }
    >
      <div
        className={compact ? 'w-[28%] leading-tight' : 'w-[24%] leading-tight'}
      >
        <div
          className={
            compact
              ? 'text-[8.5px] font-bold text-[#2B2C2E]'
              : 'text-[9.5px] font-bold text-[#2B2C2E]'
          }
        >
          {title}
        </div>
        <div className="text-[7px] text-[#6E7073] tabular-nums">
          {t.printSheet.intensity} ({fmtNum(value.toFixed(1))})
        </div>
      </div>
      <div dir="ltr" className={compact ? 'w-[72%]' : 'w-[76%]'}>
        <div className="mb-0.5 flex justify-around text-[6px] font-bold tracking-wide text-[#808285]">
          <span>{t.printSheet.low}</span>
          <span>{t.printSheet.medium}</span>
          <span>{t.printSheet.high}</span>
        </div>
        <div className="relative h-[6px] w-full border border-[#808285] bg-gradient-to-r from-[#E6E7E8] via-[#808285] to-[#2B2C2E]">
          <div
            className="absolute -top-[3px] h-[12px] w-[4px] border border-[#2B2C2E] bg-[#FFCC00]"
            style={markerStyle}
          />
        </div>
        <div className="mt-0.5 flex justify-between text-[6px] text-[#555] tabular-nums">
          <span>{fmtNum(0)}</span>
          <span>{fmtNum(5)}</span>
          <span>{fmtNum(10)}</span>
          <span>{fmtNum(15)}</span>
        </div>
      </div>
    </div>
  );
};

const PdfRoastBar: React.FC<{roastLevel: number}> = ({roastLevel}) => {
  const markerStyle = {left: `${roastLevel}%`, transform: 'translateX(-50%)'};

  return (
    <div
      dir="ltr"
      className="relative h-[8px] w-full border border-[#808285] bg-gradient-to-r from-[#D7CCC8] via-[#6D4C41] to-[#1B1210]"
    >
      <div
        className="absolute -top-[3px] h-[14px] w-[5px] border border-[#2B2C2E] bg-[#FFCC00]"
        style={markerStyle}
      />
    </div>
  );
};

const PdfNotesCell: React.FC<{lexicon: string[]; notes: string}> = ({
  lexicon,
  notes,
}) => {
  const {t, tr} = useLanguage();
  return (
    <div className="w-[34%] px-2 py-1.5 text-[8px] leading-snug">
      <div className="mb-0.5 text-[7.5px] font-bold uppercase tracking-wide text-[#808285]">
        {t.printSheet.notes}
      </div>
      {lexicon.length > 0 && (
        <div className="mb-1 font-semibold text-[#2B2C2E]">
          {lexicon.map(tr).join(' · ')}
        </div>
      )}
      {notes.trim() ? (
        <div className="whitespace-pre-wrap text-[#3D3E40]">{notes}</div>
      ) : (
        lexicon.length === 0 && <div className="text-[#C5C7C9]">—</div>
      )}
    </div>
  );
};

const PdfFlavorCata: React.FC<{
  selected: string[];
  includeMainTastes?: boolean;
  mainTastes?: string[];
}> = ({selected, includeMainTastes, mainTastes = []}) => {
  const {t, tr} = useLanguage();
  const renderCol = (col: 1 | 2) =>
    FLAVOR_CATA_GROUPS.filter((g) => g.col === col).map((g) => (
      <div key={g.parent} className="leading-[1.4]">
        <PdfCheckbox
          label={tr(g.parent)}
          checked={selected.includes(g.parent)}
          bold
        />
        {g.children.map((c) => (
          <PdfCheckbox key={c} label={tr(c)} checked={selected.includes(c)} />
        ))}
      </div>
    ));

  return (
    <div className="mt-1 flex gap-1.5 border-t border-[#D1D3D4] pt-1 text-[7px]">
      <div className="flex-1">{renderCol(1)}</div>
      <div className="flex-1">{renderCol(2)}</div>
      {includeMainTastes && (
        <div className="w-[24%] border-s border-[#D1D3D4] ps-1.5">
          <div className="mb-0.5 font-bold text-[#2B2C2E]">
            {t.printSheet.mainTastes}
          </div>
          <div className="flex flex-wrap gap-y-0.5">
            {MAIN_TASTES.map((taste) => (
              <PdfCheckbox
                key={taste}
                label={tr(taste)}
                checked={mainTastes.includes(taste)}
                bold
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

/* ============================================================
   FORM 1: PHYSICAL FORM (2 Samples / A4)
   ============================================================ */
const PdfPhysicalSample: React.FC<{sample: CoffeeSample}> = ({sample}) => {
  const {t, tr, fmtNum} = useLanguage();
  const phys = sample.physical;
  const summary = calculatePhysicalSummary(phys);

  return (
    <div className="mb-3 border border-[#808285] bg-white text-[7.5px]">
      {/* Sample Header */}
      <div className="flex items-center border-b border-[#808285] text-[8.5px] font-bold">
        <div className="w-[15%] bg-[#3D3E40] px-2 py-1 text-[#FFCC00]">
          {t.printSheet.sampleNo}
        </div>
        <div className="w-[25%] border-e border-[#808285] px-2 py-1 text-[#111]">
          {sample.sampleNo || '—'}
        </div>
        <div className="w-[18%] bg-[#808285] px-2 py-1 text-center text-white">
          {t.printSheet.sampleWeight}
        </div>
        <div className="w-[14%] border-e border-[#808285] px-2 py-1 text-center tabular-nums text-[#111]">
          {fmtNum(phys.sampleWeightGrams)} {t.physical.gramUnit}
        </div>
        <div className="w-[14%] bg-[#808285] px-2 py-1 text-center text-white">
          {t.printSheet.moisture}
        </div>
        <div className="w-[14%] px-2 py-1 text-center tabular-nums text-[#111]">
          {phys.moisture ? `${fmtNum(phys.moisture)}%` : '—'}
        </div>
      </div>

      {/* Color Row */}
      <div className="flex items-center border-b border-[#B0B2B5] px-2 py-1">
        <strong className="me-2 text-[#2B2C2E]">{t.printSheet.color}</strong>
        <div className="flex flex-wrap gap-y-0.5">
          {GREEN_COFFEE_COLORS.map((color) => (
            <PdfCheckbox
              key={color}
              label={tr(color)}
              checked={phys.colors.includes(color)}
            />
          ))}
        </div>
      </div>

      {/* Defects + Screen Size Grid */}
      <div className="flex">
        {/* Category 1 & 2 Defects */}
        <div className="w-[66%] border-e border-[#B0B2B5]">
          <div className="flex border-b border-[#B0B2B5]">
            {/* Category 1 */}
            <div className="w-1/2 border-e border-[#D1D3D4] p-1.5">
              <div className="mb-1 flex justify-between border-b border-[#3D3E40] pb-0.5 font-bold text-[#2B2C2E]">
                <span>{t.physical.cat1Title}</span>
                <span>{t.printSheet.cntFull}</span>
              </div>
              {CAT1_DEFECTS.map((def) => (
                <div
                  key={def.key}
                  className="flex justify-between border-b border-dotted border-[#E0E2E4] py-[1.5px]"
                >
                  <span>
                    {tr(def.label)}{' '}
                    <span dir="ltr" className="inline-block text-[#808285]">
                      ({fmtNum(def.ratioLabel)})
                    </span>
                  </span>
                  <span className="font-semibold tabular-nums">
                    {fmtNum(phys.cat1Counts[def.key] || 0)} /{' '}
                    {fmtNum((summary.cat1FullDefects[def.key] || 0).toFixed(2))}
                  </span>
                </div>
              ))}
              <div className="mt-1 flex justify-between bg-[#F4F5F6] px-1 py-0.5 font-bold">
                <span>{t.printSheet.totalCat1}</span>
                <span className="tabular-nums">
                  {fmtNum(summary.totalCat1.toFixed(2))}
                </span>
              </div>
            </div>

            {/* Category 2 */}
            <div className="w-1/2 p-1.5">
              <div className="mb-1 flex justify-between border-b border-[#3D3E40] pb-0.5 font-bold text-[#2B2C2E]">
                <span>{t.physical.cat2Title}</span>
                <span>{t.printSheet.cntFull}</span>
              </div>
              {CAT2_DEFECTS.map((def) => (
                <div
                  key={def.key}
                  className="flex justify-between border-b border-dotted border-[#E0E2E4] py-[1px]"
                >
                  <span>
                    {tr(def.label)}{' '}
                    <span dir="ltr" className="inline-block text-[#808285]">
                      ({fmtNum(def.ratioLabel)})
                    </span>
                  </span>
                  <span className="font-semibold tabular-nums">
                    {fmtNum(phys.cat2Counts[def.key] || 0)} /{' '}
                    {fmtNum((summary.cat2FullDefects[def.key] || 0).toFixed(2))}
                  </span>
                </div>
              ))}
              <div className="mt-1 flex justify-between bg-[#F4F5F6] px-1 py-0.5 font-bold">
                <span>{t.printSheet.totalCat2}</span>
                <span className="tabular-nums">
                  {fmtNum(summary.totalCat2.toFixed(2))}
                </span>
              </div>
            </div>
          </div>

          {/* Total Green Defects Bar */}
          <div className="flex items-center justify-between bg-[#3D3E40] px-2 py-1 text-white">
            <span className="font-bold">
              {t.printSheet.totalGreenDefects}{' '}
              <span className="text-[#FFCC00] tabular-nums">
                {fmtNum(summary.totalGreenDefects.toFixed(2))}
              </span>
            </span>
            <span className="font-semibold text-[#FFE26A]">
              {summary.specialtyGradePass
                ? t.printSheet.specialtyPass
                : t.printSheet.specialtyFail}
            </span>
          </div>
        </div>

        {/* Screen Size Distribution (#10 - #23) */}
        <div className="w-[34%] p-1.5">
          <div className="mb-1 flex justify-between border-b border-[#3D3E40] pb-0.5 font-bold text-[#2B2C2E]">
            <span>{t.printSheet.screenSize}</span>
            <span>{t.physical.gramUnit} / %</span>
          </div>
          <div className="grid grid-cols-2 gap-x-2">
            {SCREEN_SIZES.map((scr) => {
              const gStr = phys.screenGrams[scr];
              const pct = summary.screenPercentages[scr] || 0;
              return (
                <div
                  key={scr}
                  className="flex justify-between border-b border-dotted border-[#E0E2E4] py-[1px] tabular-nums"
                >
                  <strong dir="ltr" className="text-[#2B2C2E]">
                    {fmtNum(scr)}
                  </strong>
                  <span>
                    {gStr ? fmtNum(gStr) : '—'} / {fmtNum(pct.toFixed(1))}%
                  </span>
                </div>
              );
            })}
          </div>
          <div className="mt-1 flex justify-between bg-[#F4F5F6] px-1 py-0.5 font-bold tabular-nums">
            <span>{t.printSheet.total}</span>
            <span>
              {fmtNum(summary.totalWeighedGrams.toFixed(1))} {t.physical.gramUnit}{' '}
              ({fmtNum(summary.totalScreenPct.toFixed(1))}%)
            </span>
          </div>
          {phys.notes.trim() && (
            <div className="mt-1 border-t border-[#D1D3D4] pt-1 text-[7px] text-[#3D3E40]">
              <strong>{t.printSheet.notes}:</strong> {phys.notes}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

/* ============================================================
   FORM 2: DESCRIPTIVE FORM (2 Samples / A4)
   ============================================================ */
const PdfDescriptiveSample: React.FC<{sample: CoffeeSample}> = ({sample}) => {
  const {t, tr} = useLanguage();
  return (
    <div className="mb-3 border border-[#808285] bg-white">
      <div className="flex items-center border-b border-[#808285] text-[9px] font-bold">
        <div className="w-[16%] bg-[#3D3E40] px-2 py-1 text-[#FFCC00]">
          {t.printSheet.sampleNo}
        </div>
        <div className="w-[24%] border-e border-[#808285] bg-white px-2 py-1 text-[#111]">
          {sample.sampleNo || '—'}
        </div>
        <div className="w-[16%] bg-[#808285] px-2 py-1 text-center text-white">
          {t.printSheet.roastLevel}
        </div>
        <div className="w-[44%] bg-white px-2.5 py-1">
          <PdfRoastBar roastLevel={sample.roastLevel} />
        </div>
      </div>

      <div className="flex border-b border-[#B0B2B5]">
        <div className="w-[66%] border-e border-[#B0B2B5] px-2 py-1.5">
          <PdfIntensityRow
            title={t.descriptive.fragrance}
            value={sample.fragrance}
          />
          <PdfIntensityRow title={t.descriptive.aroma} value={sample.aroma} />
          <PdfFlavorCata selected={sample.faCata} />
        </div>
        <PdfNotesCell lexicon={sample.faLexicon} notes={sample.faNotes} />
      </div>

      <div className="flex border-b border-[#B0B2B5]">
        <div className="w-[66%] border-e border-[#B0B2B5] px-2 py-1.5">
          <PdfIntensityRow title={t.descriptive.flavor} value={sample.flavor} />
          <PdfIntensityRow
            title={t.descriptive.aftertaste}
            value={sample.aftertaste}
          />
          <PdfFlavorCata
            selected={sample.flCata}
            includeMainTastes
            mainTastes={sample.mainTastes}
          />
        </div>
        <PdfNotesCell lexicon={sample.flLexicon} notes={sample.flNotes} />
      </div>

      <div className="flex border-b border-[#B0B2B5]">
        <div className="w-[66%] border-e border-[#B0B2B5] px-2 py-1.5">
          <PdfIntensityRow
            title={t.descriptive.acidityTitle}
            value={sample.acidity}
          />
        </div>
        <PdfNotesCell
          lexicon={sample.acidityLexicon}
          notes={sample.acidityNotes}
        />
      </div>

      <div className="flex border-b border-[#B0B2B5]">
        <div className="w-[66%] border-e border-[#B0B2B5] px-2 py-1.5">
          <PdfIntensityRow
            title={t.descriptive.sweetnessTitle}
            value={sample.sweetness}
          />
        </div>
        <PdfNotesCell
          lexicon={sample.sweetnessLexicon}
          notes={sample.sweetnessNotes}
        />
      </div>

      <div className="flex">
        <div className="w-[66%] border-e border-[#B0B2B5] px-2 py-1.5">
          <PdfIntensityRow
            title={t.descriptive.mouthfeelTitle}
            value={sample.mouthfeel}
          />
          <div className="mt-1 border-t border-[#D1D3D4] pt-1 text-[7.5px]">
            {MOUTHFEEL_CATA.map((item) => (
              <PdfCheckbox
                key={item}
                label={tr(item)}
                checked={sample.mouthfeelCata.includes(item)}
              />
            ))}
          </div>
        </div>
        <PdfNotesCell
          lexicon={sample.mouthfeelLexicon}
          notes={[sample.mouthfeelNotes, sample.otherDescriptiveNotes]
            .filter((s) => s.trim())
            .join('\n')}
        />
      </div>
    </div>
  );
};

/* ============================================================
   FORM 3: AFFECTIVE FORM (2 Samples / A4)
   ============================================================ */
const PdfAffectiveSample: React.FC<{sample: CoffeeSample}> = ({sample}) => {
  const {lang, t, tr, fmtNum} = useLanguage();
  const scoreRes = calculateAffectiveScore(sample.affective);
  const tier = getLocalizedScoreTier(scoreRes.score, lang);

  return (
    <div className="mb-3 border border-[#808285] bg-white">
      <div className="flex items-center border-b border-[#808285] text-[9px] font-bold">
        <div className="w-[16%] bg-[#3D3E40] px-2 py-1 text-[#FFCC00]">
          {t.printSheet.sampleNo}
        </div>
        <div className="w-[24%] border-e border-[#808285] bg-white px-2 py-1 text-[#111]">
          {sample.sampleNo || '—'}
        </div>
        <div className="w-[20%] bg-[#808285] px-2 py-1 text-center text-white">
          {t.printSheet.impressionOfQuality}
        </div>
        <div
          dir="ltr"
          className="flex w-[40%] justify-between bg-white px-2 py-1 text-[7.5px] font-medium text-[#6E7073]"
        >
          <span>{t.printSheet.scaleMin}</span>
          <span>{t.printSheet.scaleMid}</span>
          <span>{t.printSheet.scaleMax}</span>
        </div>
      </div>

      {AFFECTIVE_ATTRIBUTES.map((attr) => {
        const val = sample.affective.scores[attr.key];
        const lex = sample.affective.lexicon[attr.key];
        const note = sample.affective.notes[attr.key];
        return (
          <div
            key={attr.key}
            className="flex items-center border-b border-[#D1D3D4] px-2 py-1 text-[8.5px]"
          >
            <div className="w-[22%] font-bold text-[#2B2C2E]">
              {t.affective.attributes[attr.key]}
            </div>
            <div dir="ltr" className="flex w-[43%] items-center gap-1">
              {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => (
                <span
                  key={n}
                  className={`inline-flex h-[16px] w-[16px] items-center justify-center rounded-full border text-[8px] font-bold tabular-nums ${
                    val === n
                      ? 'border-[#2B2C2E] bg-[#FFCC00] text-[#111]'
                      : 'border-[#808285] bg-white text-[#6E7073]'
                  }`}
                >
                  {fmtNum(n)}
                </span>
              ))}
            </div>
            <div className="w-[35%] border-s border-[#D1D3D4] ps-2 text-[7.5px] leading-snug">
              {lex.length > 0 && (
                <span className="font-semibold text-[#2B2C2E]">
                  {lex.map(tr).join(' · ')}
                  {note.trim() ? ' — ' : ''}
                </span>
              )}
              <span className="text-[#3D3E40]">{note}</span>
            </div>
          </div>
        );
      })}

      <div className="flex border-t border-[#3D3E40] bg-[#FAFAFB]">
        <div className="flex w-[72%] flex-col justify-center gap-1.5 px-2.5 py-2 text-[8px]">
          <div className="flex flex-wrap items-center gap-4">
            <div className="flex items-center gap-1">
              <strong className="text-[#2B2C2E]">
                {t.printSheet.nonUniform}
              </strong>
              <span dir="ltr" className="inline-flex items-center gap-1">
                {[1, 2, 3, 4, 5].map((n) => {
                  const active = n <= sample.affective.nonUniformCups;
                  return (
                    <span
                      key={n}
                      className={`inline-flex h-[13px] w-[13px] items-center justify-center border text-[7.5px] font-bold ${
                        active
                          ? 'border-[#2B2C2E] bg-[#FFCC00] text-[#111]'
                          : 'border-[#808285] bg-white text-transparent'
                      }`}
                    >
                      ✓
                    </span>
                  );
                })}
              </span>
            </div>
            <div className="flex items-center gap-1">
              <strong className="text-[#2B2C2E]">
                {t.printSheet.defective}
              </strong>
              <span dir="ltr" className="inline-flex items-center gap-1">
                {[1, 2, 3, 4, 5].map((n) => {
                  const active = n <= sample.affective.defectiveCups;
                  return (
                    <span
                      key={n}
                      className={`inline-flex h-[13px] w-[13px] items-center justify-center border text-[7.5px] font-bold ${
                        active
                          ? 'border-[#8E0000] bg-[#C62828] text-white'
                          : 'border-[#808285] bg-white text-transparent'
                      }`}
                    >
                      ×
                    </span>
                  );
                })}
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-1">
            <strong className="me-1 text-[#2B2C2E]">
              {t.printSheet.defects}
            </strong>
            {DEFECT_TYPES.map((d) => (
              <PdfCheckbox
                key={d}
                label={tr(d)}
                checked={sample.affective.defectTypes.includes(d)}
              />
            ))}
          </div>

          {sample.affective.generalNotes.trim() && (
            <div className="text-[#3D3E40]">
              <strong className="text-[#2B2C2E]">
                {t.printSheet.comments}{' '}
              </strong>
              {sample.affective.generalNotes}
            </div>
          )}
        </div>

        <div className="flex w-[28%] flex-col items-center justify-center bg-[#3D3E40] px-2 py-2 text-center text-white">
          <span className="text-[7px] font-semibold tracking-wider text-[#D1D3D4]">
            {t.printSheet.finalCvaScore}
          </span>
          <strong className="text-[20px] font-bold leading-tight text-[#FFCC00] tabular-nums">
            {scoreRes.complete && scoreRes.score !== null
              ? fmtNum(scoreRes.score.toFixed(2))
              : '—'}
          </strong>
          <span className="text-[7px] text-[#FFE26A]">
            {scoreRes.complete
              ? tier
              : t.printSheet.ratedCount(scoreRes.ratedCount)}
          </span>
        </div>
      </div>
    </div>
  );
};

/* ============================================================
   FORM 4: EXTRINSIC FORM (2 Samples / A4)
   ============================================================ */
const PdfExtrinsicSample: React.FC<{sample: CoffeeSample}> = ({sample}) => {
  const {t, tr} = useLanguage();
  const ext = sample.extrinsic;

  const renderSection = (
    title: string,
    infoTitle: string,
    checks: React.ReactNode,
    lexicon: string[],
    info: string,
  ) => (
    <div className="flex border-b border-[#B0B2B5] last:border-b-0">
      <div className="w-[46%] border-e border-[#B0B2B5] px-2 py-1.5">
        <div className="mb-1 text-[8px] font-bold uppercase tracking-wide text-[#2B2C2E]">
          {title}
        </div>
        <div className="flex flex-wrap gap-y-0.5 text-[7.5px]">{checks}</div>
      </div>
      <div className="w-[54%] px-2 py-1.5 text-[7.5px] leading-snug">
        <div className="mb-0.5 text-[7px] font-bold uppercase tracking-wide text-[#808285]">
          {infoTitle}
        </div>
        {lexicon.length > 0 && (
          <div className="mb-0.5 font-semibold text-[#2B2C2E]">
            {lexicon.map(tr).join(' · ')}
          </div>
        )}
        {info.trim() ? (
          <div className="whitespace-pre-wrap text-[#3D3E40]">{info}</div>
        ) : (
          lexicon.length === 0 && <div className="text-[#C5C7C9]">—</div>
        )}
      </div>
    </div>
  );

  return (
    <div className="mb-3 border border-[#808285] bg-white">
      <div className="flex items-center border-b border-[#808285] text-[9px] font-bold">
        <div className="w-[18%] bg-[#3D3E40] px-2 py-1 text-[#FFCC00]">
          {t.printSheet.sampleNo}
        </div>
        <div className="w-[32%] border-e border-[#808285] px-2 py-1 text-[#111]">
          {sample.sampleNo || '—'}
        </div>
        <div className="w-[50%] bg-[#F4F5F6] px-2 py-1 text-[8px] font-semibold text-[#3D3E40]">
          {t.printSheet.extrinsicBar}
        </div>
      </div>

      {renderSection(
        t.extrinsic.farmingTitle,
        t.extrinsic.farmingInfoLabel,
        EXTRINSIC_FARMING_CHECKS.map((c) => (
          <PdfCheckbox
            key={c.label}
            label={tr(c.label)}
            checked={ext.farmingChecks.includes(c.label)}
            bold={!c.indent}
          />
        )),
        ext.farmingLexicon,
        ext.farmingInfo,
      )}

      {renderSection(
        t.extrinsic.processingTitle,
        t.extrinsic.processingInfoLabel,
        EXTRINSIC_PROCESSING_CHECKS.map((c) => (
          <PdfCheckbox
            key={c.value}
            label={tr(c.label)}
            checked={ext.processingChecks.includes(c.value)}
            bold={!c.indent}
          />
        )),
        ext.processingLexicon,
        ext.processingInfo,
      )}

      {renderSection(
        t.extrinsic.tradingTitle,
        t.extrinsic.tradingInfoLabel,
        EXTRINSIC_TRADING_CHECKS.map((c) => (
          <PdfCheckbox
            key={c}
            label={tr(c)}
            checked={ext.tradingChecks.includes(c)}
          />
        )),
        ext.tradingLexicon,
        ext.tradingInfo,
      )}

      {renderSection(
        t.extrinsic.certTitle,
        t.extrinsic.certInfoLabel,
        EXTRINSIC_CERTIFICATION_CHECKS.map((c) => (
          <PdfCheckbox
            key={c}
            label={tr(c)}
            checked={ext.certificationChecks.includes(c)}
          />
        )),
        [],
        ext.certificationInfo,
      )}

      {renderSection(
        t.extrinsic.otherTitle,
        t.extrinsic.otherInfoLabel,
        <PdfCheckbox
          label={t.printSheet.awards}
          checked={ext.otherAwards}
          bold
        />,
        [],
        ext.otherInfo,
      )}
    </div>
  );
};

/* ============================================================
   COMBINED FORM (Part 1 Descriptive + Part 2 Affective Side-by-Side)
   ============================================================ */
const PdfCombinedSample: React.FC<{sample: CoffeeSample}> = ({sample}) => {
  const {lang, t, tr, fmtNum} = useLanguage();
  const scoreRes = calculateAffectiveScore(sample.affective);
  const tier = getLocalizedScoreTier(scoreRes.score, lang);

  return (
    <div className="border border-[#808285] bg-white">
      {/* Shared Top Sample Bar */}
      <div className="flex items-center border-b border-[#808285] text-[9px] font-bold">
        <div className="w-[15%] bg-[#3D3E40] px-2 py-1 text-[#FFCC00]">
          {t.printSheet.sampleNo}
        </div>
        <div className="w-[25%] border-e border-[#808285] px-2 py-1 text-[#111]">
          {sample.sampleNo || '—'}
        </div>
        <div className="w-[15%] bg-[#808285] px-2 py-1 text-center text-white">
          {t.printSheet.roastLevel}
        </div>
        <div className="w-[45%] px-2.5 py-1">
          <PdfRoastBar roastLevel={sample.roastLevel} />
        </div>
      </div>

      <div className="flex">
        {/* Part 1: Descriptive (58%) */}
        <div className="w-[58%] border-e-2 border-[#3D3E40]">
          <div className="border-b border-[#808285] bg-[#F4F5F6] px-2 py-1 text-[8.5px] font-bold uppercase tracking-wide text-[#2B2C2E]">
            {t.printSheet.part1Title}
          </div>
          <div className="divide-y divide-[#D1D3D4] p-2">
            <div className="pb-1.5">
              <PdfIntensityRow
                title={t.descriptive.fragrance}
                value={sample.fragrance}
                compact
              />
              <PdfIntensityRow
                title={t.descriptive.aroma}
                value={sample.aroma}
                compact
              />
              <PdfFlavorCata selected={sample.faCata} />
              {(sample.faLexicon.length > 0 || sample.faNotes.trim()) && (
                <div className="mt-1 text-[7px] text-[#3D3E40]">
                  <strong>{t.printSheet.notes}: </strong>
                  {[sample.faLexicon.map(tr).join('، '), sample.faNotes]
                    .filter(Boolean)
                    .join(' — ')}
                </div>
              )}
            </div>

            <div className="py-1.5">
              <PdfIntensityRow
                title={t.descriptive.flavor}
                value={sample.flavor}
                compact
              />
              <PdfIntensityRow
                title={t.descriptive.aftertaste}
                value={sample.aftertaste}
                compact
              />
              <PdfFlavorCata
                selected={sample.flCata}
                includeMainTastes
                mainTastes={sample.mainTastes}
              />
              {(sample.flLexicon.length > 0 || sample.flNotes.trim()) && (
                <div className="mt-1 text-[7px] text-[#3D3E40]">
                  <strong>{t.printSheet.notes}: </strong>
                  {[sample.flLexicon.map(tr).join('، '), sample.flNotes]
                    .filter(Boolean)
                    .join(' — ')}
                </div>
              )}
            </div>

            <div className="py-1.5">
              <PdfIntensityRow
                title={t.descriptive.acidityTitle}
                value={sample.acidity}
                compact
              />
              {(sample.acidityLexicon.length > 0 ||
                sample.acidityNotes.trim()) && (
                <div className="text-[7px] text-[#3D3E40]">
                  {[
                    sample.acidityLexicon.map(tr).join('، '),
                    sample.acidityNotes,
                  ]
                    .filter(Boolean)
                    .join(' — ')}
                </div>
              )}
            </div>

            <div className="py-1.5">
              <PdfIntensityRow
                title={t.descriptive.sweetnessTitle}
                value={sample.sweetness}
                compact
              />
              {(sample.sweetnessLexicon.length > 0 ||
                sample.sweetnessNotes.trim()) && (
                <div className="text-[7px] text-[#3D3E40]">
                  {[
                    sample.sweetnessLexicon.map(tr).join('، '),
                    sample.sweetnessNotes,
                  ]
                    .filter(Boolean)
                    .join(' — ')}
                </div>
              )}
            </div>

            <div className="pt-1.5">
              <PdfIntensityRow
                title={t.descriptive.mouthfeelTitle}
                value={sample.mouthfeel}
                compact
              />
              <div className="mt-1 text-[7px]">
                {MOUTHFEEL_CATA.map((item) => (
                  <PdfCheckbox
                    key={item}
                    label={tr(item)}
                    checked={sample.mouthfeelCata.includes(item)}
                  />
                ))}
              </div>
              {(sample.mouthfeelLexicon.length > 0 ||
                sample.mouthfeelNotes.trim() ||
                sample.otherDescriptiveNotes.trim()) && (
                <div className="mt-1 text-[7px] text-[#3D3E40]">
                  <strong>{t.printSheet.notes}: </strong>
                  {[
                    sample.mouthfeelLexicon.map(tr).join('، '),
                    sample.mouthfeelNotes,
                    sample.otherDescriptiveNotes,
                  ]
                    .filter(Boolean)
                    .join(' — ')}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Part 2: Affective (42%) */}
        <div className="flex w-[42%] flex-col justify-between">
          <div>
            <div className="border-b border-[#808285] bg-[#F4F5F6] px-2 py-1 text-[8.5px] font-bold uppercase tracking-wide text-[#2B2C2E]">
              {t.printSheet.part2Title}
            </div>
            <div className="divide-y divide-[#D1D3D4]">
              {AFFECTIVE_ATTRIBUTES.map((attr) => {
                const val = sample.affective.scores[attr.key];
                const note = [
                  sample.affective.lexicon[attr.key].map(tr).join('، '),
                  sample.affective.notes[attr.key],
                ]
                  .filter(Boolean)
                  .join(' — ');
                return (
                  <div key={attr.key} className="px-2 py-1.5 text-[7.5px]">
                    <div className="mb-1 flex items-center justify-between gap-1">
                      <strong className="text-[#2B2C2E]">
                        {t.affective.attributes[attr.key]}
                      </strong>
                      <div dir="ltr" className="flex shrink-0 gap-0.5">
                        {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => (
                          <span
                            key={n}
                            className={`inline-flex h-[14px] w-[14px] items-center justify-center rounded-full border text-[7px] font-bold tabular-nums ${
                              val === n
                                ? 'border-[#2B2C2E] bg-[#FFCC00] text-[#111]'
                                : 'border-[#808285] bg-white text-[#6E7073]'
                            }`}
                          >
                            {fmtNum(n)}
                          </span>
                        ))}
                      </div>
                    </div>
                    {note && (
                      <div className="text-[6.8px] text-[#6E7073]">{note}</div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          <div className="border-t border-[#3D3E40] bg-[#FAFAFB] p-2 text-[7.5px]">
            <div className="mb-1 flex justify-between">
              <span>
                <strong>{t.printSheet.nonUniform}</strong>{' '}
                {fmtNum(`${sample.affective.nonUniformCups}/5`)}
              </span>
              <span>
                <strong>{t.printSheet.defective}</strong>{' '}
                {fmtNum(`${sample.affective.defectiveCups}/5`)}
              </span>
            </div>
            <div className="mb-2">
              {DEFECT_TYPES.map((d) => (
                <PdfCheckbox
                  key={d}
                  label={tr(d)}
                  checked={sample.affective.defectTypes.includes(d)}
                />
              ))}
            </div>
            {sample.affective.generalNotes.trim() && (
              <div className="mb-2 text-[7px] text-[#3D3E40]">
                <strong>{t.printSheet.comments}</strong>{' '}
                {sample.affective.generalNotes}
              </div>
            )}
            <div className="flex items-center justify-between rounded bg-[#3D3E40] px-2.5 py-1.5 text-white">
              <div>
                <div className="text-[7px] font-semibold tracking-wider text-[#D1D3D4]">
                  {t.printSheet.finalCvaScore}
                </div>
                <div className="text-[7px] text-[#FFE26A]">
                  {scoreRes.complete
                    ? tier
                    : t.printSheet.ratedCount(scoreRes.ratedCount)}
                </div>
              </div>
              <strong className="text-[18px] font-bold text-[#FFCC00] tabular-nums">
                {scoreRes.complete && scoreRes.score !== null
                  ? fmtNum(scoreRes.score.toFixed(2))
                  : '—'}
              </strong>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

interface PrintPage {
  title: string;
  versionLabel: string;
  kind: 'physical' | 'descriptive' | 'affective' | 'extrinsic' | 'combined';
  samples: CoffeeSample[];
}

export const PrintSheet: React.FC<PrintSheetProps> = ({
  session,
  mode,
  preview = false,
}) => {
  const {isRtl, t, fmtNum} = useLanguage();
  const pages: PrintPage[] = [];

  const pushChunked = (
    kind: 'physical' | 'descriptive' | 'affective' | 'extrinsic',
  ) => {
    for (let i = 0; i < session.samples.length; i += 2) {
      pages.push({
        title: t.printSheet.pageTitles[kind],
        versionLabel: t.printSheet.versionLabels[kind],
        kind,
        samples: session.samples.slice(i, i + 2),
      });
    }
  };

  if (mode === 'physical' || mode === 'all') {
    pushChunked('physical');
  }
  if (mode === 'descriptive' || mode === 'all') {
    pushChunked('descriptive');
  }
  if (mode === 'affective' || mode === 'all') {
    pushChunked('affective');
  }
  if (mode === 'extrinsic' || mode === 'all') {
    pushChunked('extrinsic');
  }
  if (mode === 'combined') {
    for (const s of session.samples) {
      pages.push({
        title: t.printSheet.pageTitles.combined,
        versionLabel: t.printSheet.versionLabels.combined,
        kind: 'combined',
        samples: [s],
      });
    }
  }

  return (
    <div dir={isRtl ? 'rtl' : 'ltr'} className={preview ? 'space-y-6' : ''}>
      {pages.map((page, pageIdx) => (
        <div
          key={`${page.kind}-${pageIdx}`}
          className={`sca-pdf-page bg-white text-[#111] ${
            preview ? 'rounded-xl border border-[#D1D3D4] p-5 shadow-xs' : ''
          }`}
        >
          {/* Official Page Header */}
          <div className="mb-2.5 flex items-center justify-between gap-4 border-b-2 border-[#808285] pb-2">
            <div>
              <div className="text-[10px] font-semibold text-[#808285]">
                {t.printSheet.headerSuper}
              </div>
              <div className="text-[16px] font-bold leading-tight text-[#2B2C2E]">
                {page.title}
              </div>
            </div>

            <div className="w-[42%] space-y-0.5 text-[9px]">
              <div className="flex border-b border-dotted border-[#808285] pb-0.5">
                <strong className="w-14 text-[#3D3E40]">
                  {t.printSheet.name}
                </strong>
                <span>{session.assessorName || '—'}</span>
              </div>
              <div className="flex border-b border-dotted border-[#808285] pb-0.5">
                <strong className="w-14 text-[#3D3E40]">
                  {t.printSheet.date}
                </strong>
                <span className="tabular-nums">
                  {session.date ? fmtNum(session.date) : '—'}
                </span>
              </div>
              <div className="flex border-b border-dotted border-[#808285] pb-0.5">
                <strong className="w-14 text-[#3D3E40]">
                  {t.printSheet.purpose}
                </strong>
                <span>{session.purpose || '—'}</span>
              </div>
            </div>

            <KiaLogo variant="light" className="h-9 w-auto shrink-0" />
          </div>

          {/* Page Body */}
          {page.samples.map((sample) => {
            if (page.kind === 'physical') {
              return <PdfPhysicalSample key={sample.id} sample={sample} />;
            }
            if (page.kind === 'descriptive') {
              return <PdfDescriptiveSample key={sample.id} sample={sample} />;
            }
            if (page.kind === 'affective') {
              return <PdfAffectiveSample key={sample.id} sample={sample} />;
            }
            if (page.kind === 'extrinsic') {
              return <PdfExtrinsicSample key={sample.id} sample={sample} />;
            }
            return <PdfCombinedSample key={sample.id} sample={sample} />;
          })}

          {/* Footer */}
          <div className="mt-1.5 flex items-center justify-between border-t border-[#FFCC00] pt-1 text-[7.5px] text-[#808285]">
            <span>KIA ACADEMY · {page.versionLabel}</span>
            <span className="tabular-nums">
              {t.printSheet.pageOf(pageIdx + 1, pages.length)}
            </span>
          </div>
        </div>
      ))}
    </div>
  );
};
