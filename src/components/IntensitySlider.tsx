import React from 'react';
import {useLanguage} from '../i18n/LanguageContext';
import {getIntensityZone} from '../utils/scaScoring';

interface IntensitySliderProps {
  id: string;
  label: string;
  value: number;
  onChange: (value: number) => void;
}

export const IntensitySlider: React.FC<IntensitySliderProps> = ({
  id,
  label,
  value,
  onChange,
}) => {
  const {lang, t, fmtNum} = useLanguage();
  const zoneKey = getIntensityZone(value);
  const zoneLabel = t.intensity.zones[zoneKey];
  const fullLabel =
    lang === 'fa' ? `${t.intensity.suffix} ${label}` : `${label} ${t.intensity.suffix}`;

  return (
    <div className="rounded-xl border border-[#E6E8EA] bg-[#FAFAFB] px-4 py-3.5">
      <div className="mb-2 flex items-baseline justify-between gap-2">
        <label htmlFor={id} className="text-sm font-semibold text-[#2B2C2E]">
          {fullLabel}
        </label>
        <div className="flex items-center gap-2 text-xs tabular-nums">
          <span className="text-[#808285]">{zoneLabel}</span>
          <span aria-hidden="true" className="text-[#D1D3D4]">
            ·
          </span>
          <span className="text-base font-bold text-[#2B2C2E]">
            {fmtNum(value.toFixed(1))}
          </span>
          <span className="text-[#808285]">/ {fmtNum(15)}</span>
        </div>
      </div>

      <div dir="ltr">
        <input
          id={id}
          type="range"
          min={0}
          max={15}
          step={0.5}
          value={value}
          onChange={(e) => onChange(parseFloat(e.target.value))}
          className="sca-slider my-1.5"
          aria-valuetext={`${fmtNum(value.toFixed(1))} / ${fmtNum(15)}, ${zoneLabel}`}
        />

        <div className="mt-1 flex items-center justify-between text-[11px] font-medium text-[#808285] tabular-nums">
          <span>{fmtNum(0)}</span>
          <span>{t.intensity.low}</span>
          <span>{fmtNum(5)}</span>
          <span>{t.intensity.medium}</span>
          <span>{fmtNum(10)}</span>
          <span>{t.intensity.high}</span>
          <span>{fmtNum(15)}</span>
        </div>
      </div>
    </div>
  );
};
