import React, {useCallback, useEffect, useState} from 'react';
import {ArrowLeftRight, Check, Pencil, RefreshCw, RotateCcw} from 'lucide-react';
import {CardBackgroundLayer} from './CardBackdropArt';
import type {Language} from '../data/portalData';

const FALLBACK_RATE = 29.99;
const INCENTIVE_MULTIPLIER = 1.025; // Bangladesh 2.5% remittance cash incentive
const STORAGE_KEY_RATE = 'probashi_sheba_myr_bdt_rate';
const STORAGE_KEY_MODE = 'probashi_sheba_myr_bdt_mode';
const STORAGE_KEY_SOURCE = 'probashi_sheba_myr_bdt_source';
const STORAGE_KEY_INCENTIVE = 'probashi_sheba_myr_bdt_incentive';

interface CurrencyConverterProps {
  lang: Language;
}

export function CurrencyConverter({lang}: CurrencyConverterProps) {
  const isBn = lang === 'bn';

  const [amountInput, setAmountInput] = useState<string>('1000');
  const [rateMode, setRateMode] = useState<'auto' | 'custom'>(() => {
    try {
      const savedMode = window.localStorage.getItem(STORAGE_KEY_MODE);
      if (savedMode === 'custom' || savedMode === 'auto') {
        return savedMode;
      }
    } catch {
      // Ignore storage errors
    }
    return 'auto';
  });

  const [rate, setRate] = useState<number>(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY_RATE);
      if (saved) {
        const parsed = parseFloat(saved);
        if (!Number.isNaN(parsed) && parsed > 0) {
          return parsed;
        }
      }
    } catch {
      // Ignore storage errors
    }
    return FALLBACK_RATE;
  });

  const [rateSource, setRateSource] = useState<string>(() => {
    try {
      return window.localStorage.getItem(STORAGE_KEY_SOURCE) || 'Wise Live';
    } catch {
      return 'Wise Live';
    }
  });

  const [withIncentive, setWithIncentive] = useState<boolean>(() => {
    try {
      return window.localStorage.getItem(STORAGE_KEY_INCENTIVE) === 'true';
    } catch {
      return false;
    }
  });

  const [isLoadingRate, setIsLoadingRate] = useState<boolean>(false);
  const [rateError, setRateError] = useState<boolean>(false);
  const [isEditingRate, setIsEditingRate] = useState<boolean>(false);
  const [rateDraft, setRateDraft] = useState<string>(rate.toFixed(2));
  const [isReversed, setIsReversed] = useState<boolean>(false);

  const fetchLiveRate = useCallback(async (forceApply = false) => {
    setIsLoadingRate(true);
    setRateError(false);

    const candidates: {rate: number; source: string}[] = [];

    const fetchWise = async () => {
      try {
        const res = await fetch(
          'https://api.wise.com/v4/comparisons/?sourceCurrency=MYR&targetCurrency=BDT&sendAmount=1000',
          {cache: 'no-store'}
        );
        if (!res.ok) return;
        const data = (await res.json()) as {
          providers?: {name?: string; quotes?: {rate?: number}[]}[];
        };
        const providers = data?.providers ?? [];
        for (const p of providers) {
          const r = p.quotes?.[0]?.rate;
          if (typeof r === 'number' && r > 0) {
            candidates.push({rate: r, source: p.name ? `${p.name} Live` : 'Wise Live'});
          }
        }
      } catch {
        // Ignore individual source failure
      }
    };

    const fetchJsDelivr = async () => {
      try {
        const res = await fetch(
          'https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/myr.json',
          {cache: 'no-store'}
        );
        if (!res.ok) return;
        const data = (await res.json()) as {myr?: {bdt?: number}};
        if (typeof data?.myr?.bdt === 'number' && data.myr.bdt > 0) {
          candidates.push({rate: data.myr.bdt, source: 'Market FX'});
        }
      } catch {
        // Ignore individual source failure
      }
    };

    const fetchOpenEr = async () => {
      try {
        const res = await fetch('https://open.er-api.com/v6/latest/MYR', {
          cache: 'no-store',
        });
        if (!res.ok) return;
        const data = (await res.json()) as {
          result?: string;
          rates?: Record<string, number>;
        };
        if (data?.result === 'success' && typeof data.rates?.BDT === 'number' && data.rates.BDT > 0) {
          candidates.push({rate: data.rates.BDT, source: 'ExchangeRate API'});
        }
      } catch {
        // Ignore individual source failure
      }
    };

    try {
      await Promise.all([fetchWise(), fetchJsDelivr(), fetchOpenEr()]);

      if (candidates.length > 0) {
        // Pick the highest live verified remittance/market rate among all active feeds
        const best = candidates.reduce((prev, curr) => (curr.rate > prev.rate ? curr : prev));
        const rounded = Number(best.rate.toFixed(2));
        setRate(rounded);
        setRateDraft(rounded.toFixed(2));
        setRateSource(best.source);
        if (forceApply) {
          setRateMode('auto');
        }
        try {
          window.localStorage.setItem(STORAGE_KEY_RATE, String(rounded));
          window.localStorage.setItem(STORAGE_KEY_SOURCE, best.source);
          if (forceApply) {
            window.localStorage.setItem(STORAGE_KEY_MODE, 'auto');
          }
        } catch {
          // Ignore storage errors
        }
      } else {
        setRateError(true);
      }
    } catch {
      setRateError(true);
    } finally {
      setIsLoadingRate(false);
    }
  }, []);

  useEffect(() => {
    if (rateMode === 'auto') {
      void fetchLiveRate(false);
    }
  }, [rateMode, fetchLiveRate]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY_RATE, String(rate));
      window.localStorage.setItem(STORAGE_KEY_MODE, rateMode);
      window.localStorage.setItem(STORAGE_KEY_INCENTIVE, String(withIncentive));
    } catch {
      // Ignore storage errors
    }
  }, [rate, rateMode, withIncentive]);

  const effectiveRate = withIncentive ? rate * INCENTIVE_MULTIPLIER : rate;

  const numericAmount = parseFloat(amountInput);
  const validAmount = !Number.isNaN(numericAmount) && numericAmount >= 0 ? numericAmount : 0;

  const convertedValue = isReversed
    ? effectiveRate > 0
      ? validAmount / effectiveRate
      : 0
    : validAmount * effectiveRate;

  const formattedResult = new Intl.NumberFormat('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(convertedValue);

  const handleSaveCustomRate = (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = parseFloat(rateDraft);
    if (!Number.isNaN(parsed) && parsed > 0 && parsed < 1000) {
      setRate(parsed);
      setRateMode('custom');
      setIsEditingRate(false);
    }
  };

  const handleRestoreAutoRate = () => {
    setRateMode('auto');
    setIsEditingRate(false);
    void fetchLiveRate(true);
  };

  const presets = isReversed ? [5000, 10000, 25000] : [100, 500, 1000];

  return (
    <section
      aria-label="MYR to BDT Currency Converter"
      className="relative overflow-hidden rounded-2xl bg-white dark:bg-[#082017] border border-[#0B3B2B]/25 dark:border-emerald-500/25 [--card-lip:#0B3B2B] dark:[--card-lip:#020D08] card-3d-static p-3.5 sm:p-4"
    >
      <CardBackgroundLayer backdropType="currency" />
      <div className="relative z-10 space-y-3">
      {/* Compact Header & Live Remittance Rate Metadata */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 min-w-0">
          <h2 className="text-sm sm:text-base font-bold text-[#0E241C] dark:text-[#E7F2EC] truncate">
            {isBn ? 'টাকার রেট ও কনভার্টার' : 'MYR to BDT Converter'}
          </h2>
          <span className="text-xs text-slate-400 dark:text-slate-500" aria-hidden="true">
            ·
          </span>
          <span className="font-mono text-xs font-semibold tabular-nums text-[#083326] dark:text-emerald-300 whitespace-nowrap">
            1 RM = {effectiveRate.toFixed(2)} ৳
          </span>
          <span className="text-[11px] text-slate-500 dark:text-slate-400 whitespace-nowrap">
            {rateMode === 'auto'
              ? isLoadingRate
                ? isBn
                  ? '· আপডেট হচ্ছে...'
                  : '· Updating...'
                : rateError
                  ? isBn
                    ? '· অফলাইন রেট'
                    : '· Cached rate'
                  : `· ${rateSource}`
              : isBn
                ? '· কাস্টম রেট'
                : '· Custom rate'}
          </span>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={() => void fetchLiveRate(true)}
            disabled={isLoadingRate}
            aria-label={isBn ? 'লাইভ রেট রিফ্রেশ করুন' : 'Refresh live rate'}
            title={isBn ? 'লাইভ রেমিট্যান্স রেট আপডেট করুন' : 'Update live remittance rate'}
            className="min-h-[36px] min-w-[36px] px-2 py-1 rounded-lg bg-[#F4F7F5] hover:bg-[#E7EFEA] dark:bg-[#0D2E22] dark:hover:bg-[#133D2E] border border-[#0B3B2B]/12 dark:border-emerald-500/25 text-[#083326] dark:text-emerald-300 flex items-center justify-center cursor-pointer transition-colors disabled:opacity-60"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isLoadingRate ? 'animate-spin' : ''}`} />
          </button>

          <button
            type="button"
            onClick={() => setIsReversed((prev) => !prev)}
            aria-label="Swap MYR and BDT"
            className="min-h-[36px] px-2.5 py-1 rounded-lg bg-[#F4F7F5] hover:bg-[#E7EFEA] dark:bg-[#0D2E22] dark:hover:bg-[#133D2E] border border-[#0B3B2B]/12 dark:border-emerald-500/25 text-[11px] font-semibold text-[#083326] dark:text-emerald-200 flex items-center gap-1 whitespace-nowrap shrink-0 cursor-pointer transition-colors"
          >
            <ArrowLeftRight className="w-3 h-3 text-[#B8860B] dark:text-[#F5C451] shrink-0" />
            <span>{isReversed ? 'BDT → MYR' : 'MYR → BDT'}</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setRateDraft(rate.toFixed(2));
              setIsEditingRate((prev) => !prev);
            }}
            className="min-h-[36px] px-2.5 py-1 rounded-lg bg-[#083326] hover:bg-[#0B4534] dark:bg-emerald-800 dark:hover:bg-emerald-700 text-[11px] font-semibold text-[#F5C451] flex items-center gap-1 whitespace-nowrap shrink-0 cursor-pointer transition-colors"
          >
            <Pencil className="w-3 h-3 shrink-0" />
            <span>{isBn ? 'রেট' : 'Rate'}</span>
          </button>
        </div>
      </div>

      {/* Inline Rate Editor */}
      {isEditingRate && (
        <form
          onSubmit={handleSaveCustomRate}
          className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-[#F4F8F5] dark:bg-[#0D2B20] border border-[#0B3B2B]/15 dark:border-emerald-500/25 px-3 py-2"
        >
          <label className="flex items-center gap-2 text-xs font-medium text-[#0E241C] dark:text-[#E7F2EC]">
            <span>1 MYR =</span>
            <input
              type="number"
              inputMode="decimal"
              step="0.01"
              min="0.01"
              value={rateDraft}
              onChange={(e) => setRateDraft(e.target.value)}
              aria-label="Custom MYR to BDT exchange rate"
              className="w-20 h-9 px-2 rounded-lg bg-white dark:bg-[#061811] border border-[#0B3B2B]/30 dark:border-emerald-500/35 focus:border-[#083326] dark:focus:border-emerald-400 text-sm font-mono font-bold tabular-nums text-[#0E241C] dark:text-[#E7F2EC] focus:outline-none"
              autoFocus
            />
            <span>BDT</span>
          </label>

          <div className="flex items-center gap-1.5 ml-auto">
            <button
              type="submit"
              className="min-h-[36px] px-3 py-1 rounded-lg bg-[#083326] dark:bg-emerald-700 text-[#F5C451] text-xs font-semibold flex items-center gap-1 whitespace-nowrap cursor-pointer hover:bg-[#0B4534] dark:hover:bg-emerald-600"
            >
              <Check className="w-3.5 h-3.5" />
              <span>{isBn ? 'সেভ' : 'Save'}</span>
            </button>
            <button
              type="button"
              onClick={handleRestoreAutoRate}
              className="min-h-[36px] px-2.5 py-1 rounded-lg bg-white dark:bg-[#082017] border border-slate-200 dark:border-emerald-500/25 text-[#083326] dark:text-emerald-200 text-xs font-medium flex items-center gap-1 whitespace-nowrap cursor-pointer hover:bg-slate-100 dark:hover:bg-[#0D2E22]"
            >
              <RotateCcw className="w-3 h-3" />
              <span>{isBn ? 'অটো রেট' : 'Auto Live'}</span>
            </button>
          </div>
        </form>
      )}

      {/* Compact Input -> Output & Presets + 2.5% BD Remittance Incentive */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-2.5 items-center">
        <div className="md:col-span-7 grid grid-cols-2 gap-2.5">
          <label className="flex items-center gap-2 bg-[#F6F8F6] dark:bg-[#051811] border border-[#0B3B2B]/15 dark:border-emerald-500/25 focus-within:border-[#083326] dark:focus-within:border-emerald-400 rounded-xl px-3 h-11 transition-colors">
            <span className="font-mono text-xs font-bold text-[#083326] dark:text-emerald-300 shrink-0">
              {isReversed ? '৳' : 'RM'}
            </span>
            <input
              type="number"
              inputMode="decimal"
              min="0"
              step="any"
              value={amountInput}
              onChange={(e) => setAmountInput(e.target.value)}
              placeholder="0"
              aria-label={isReversed ? 'Amount in BDT' : 'Amount in MYR'}
              className="w-full bg-transparent text-base sm:text-lg font-mono font-bold tabular-nums text-[#0E241C] dark:text-[#E7F2EC] placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none"
            />
          </label>

          <div className="flex items-center justify-between gap-1.5 bg-[#083326] dark:bg-[#0D3B2B] dark:border dark:border-emerald-400/25 rounded-xl px-3 h-11 text-white overflow-hidden">
            <span className="font-mono text-xs font-bold text-[#F5C451] shrink-0">
              {isReversed ? 'RM' : '৳'}
            </span>
            <span className="font-mono text-base sm:text-lg font-bold tabular-nums text-[#F5C451] truncate">
              {formattedResult}
            </span>
          </div>
        </div>

        <div className="md:col-span-5 flex flex-wrap sm:flex-nowrap items-center gap-1.5">
          {presets.map((preset) => (
            <button
              key={preset}
              type="button"
              onClick={() => setAmountInput(String(preset))}
              className={`flex-1 min-h-[36px] px-2 py-1 rounded-lg text-[11px] font-mono font-semibold tabular-nums transition-colors whitespace-nowrap cursor-pointer ${
                amountInput === String(preset)
                  ? 'bg-[#083326] dark:bg-emerald-700 text-[#F5C451]'
                  : 'bg-[#F2F5F3] dark:bg-[#0D2E22] text-slate-700 dark:text-emerald-100 hover:bg-[#E4EBE6] dark:hover:bg-[#133D2E]'
              }`}
            >
              {isReversed ? `৳${preset / 1000}k` : `RM ${preset}`}
            </button>
          ))}

          <button
            type="button"
            onClick={() => setWithIncentive((prev) => !prev)}
            aria-pressed={withIncentive}
            title={
              isBn
                ? 'বাংলাদেশ সরকারের ২.৫% রেমিট্যান্স প্রণোদনা যোগ করুন'
                : 'Add Bangladesh 2.5% Govt Remittance Incentive'
            }
            className={`min-h-[36px] px-2.5 py-1 rounded-lg text-[11px] font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer border ${
              withIncentive
                ? 'bg-[#FEF3C7] border-[#D97706] text-[#92400E] dark:bg-amber-900/50 dark:border-amber-400/60 dark:text-amber-200'
                : 'bg-[#F2F5F3] border-transparent text-slate-700 hover:bg-[#E4EBE6] dark:bg-[#0D2E22] dark:text-emerald-100 dark:hover:bg-[#133D2E]'
            }`}
          >
            {isBn ? '+২.৫% প্রণোদনা' : '+2.5% Bonus'}
          </button>
        </div>
      </div>
      </div>
    </section>
  );
}
