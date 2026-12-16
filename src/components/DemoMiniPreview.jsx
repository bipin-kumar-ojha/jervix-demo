import React from 'react';

/**
 * Renders a crisp, zero-dependency miniature UI preview for each client demo card.
 */
export default function DemoMiniPreview({ theme = 'emerald', clientName }) {
  if (theme === 'emerald') {
    return (
      <div className="relative h-44 w-full overflow-hidden rounded-xl border border-emerald-500/20 bg-gradient-to-br from-[#071815] via-[#091216] to-[#0B0F19] p-4 select-none">
        <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
          <div className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            <span className="text-[10px] font-semibold tracking-wide text-emerald-200 uppercase">
              {clientName}
            </span>
          </div>
          <span className="rounded-full bg-emerald-400/15 px-2 py-0.5 text-[9px] font-medium text-emerald-300">
            4.85% APY
          </span>
        </div>
        <div className="mt-3 grid grid-cols-3 gap-2">
          <div className="col-span-2 rounded-lg border border-white/10 bg-white/[0.03] p-2.5">
            <div className="text-[9px] text-zinc-400">Global Treasury Balance</div>
            <div className="mt-0.5 text-base font-bold text-white">$4,280,500</div>
            <div className="mt-2 flex items-end gap-1 h-8">
              {[35, 52, 46, 68, 61, 84, 96].map((h, i) => (
                <div
                  key={i}
                  style={{ height: `${h}%` }}
                  className="flex-1 rounded-sm bg-gradient-to-t from-emerald-500/40 to-cyan-400/80"
                />
              ))}
            </div>
          </div>
          <div className="flex flex-col justify-between rounded-lg border border-white/10 bg-white/[0.03] p-2.5">
            <div className="text-[9px] text-zinc-400">FX Rail</div>
            <div className="space-y-1">
              <div className="rounded bg-emerald-500/15 px-1.5 py-0.5 text-[9px] font-mono text-emerald-300">
                USD → EUR
              </div>
              <div className="rounded bg-white/5 px-1.5 py-0.5 text-[9px] font-mono text-zinc-300">
                0.00% Fee
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (theme === 'amber') {
    return (
      <div className="relative h-44 w-full overflow-hidden rounded-xl border border-amber-400/20 bg-gradient-to-br from-[#FBF8F3] via-[#F5EFE6] to-[#EDE5D8] p-4 text-stone-900 select-none">
        <div className="flex items-center justify-between border-b border-stone-900/10 pb-2.5">
          <span className="font-serif text-sm italic text-stone-900">{clientName}</span>
          <span className="rounded-full bg-stone-900 px-2 py-0.5 text-[9px] font-medium text-stone-100">
            Book Visit
          </span>
        </div>
        <div className="mt-3 space-y-2">
          <div className="text-xs font-semibold leading-snug text-stone-800">
            Preventive Diagnostics &amp; Longevity Care
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div className="rounded-lg border border-stone-900/10 bg-white/80 p-2">
              <div className="text-[9px] text-stone-500">Next Available</div>
              <div className="text-[11px] font-semibold text-stone-900">Tomorrow, 10:30 AM</div>
            </div>
            <div className="rounded-lg border border-stone-900/10 bg-white/80 p-2">
              <div className="text-[9px] text-stone-500">Care Score</div>
              <div className="text-[11px] font-semibold text-emerald-700">98 / 100 Optimal</div>
            </div>
          </div>
          <div className="flex gap-1.5 pt-0.5">
            <span className="rounded-md bg-amber-900/10 px-2 py-0.5 text-[9px] font-medium text-amber-900">
              Biomarkers
            </span>
            <span className="rounded-md bg-stone-900/5 px-2 py-0.5 text-[9px] font-medium text-stone-700">
              Cardiology
            </span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="relative h-44 w-full overflow-hidden rounded-xl border border-indigo-400/20 bg-gradient-to-br from-[#121218] via-[#171624] to-[#0D0D12] p-4 select-none">
      <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
        <span className="text-[10px] font-semibold tracking-[0.18em] text-zinc-200 uppercase">
          {clientName}
        </span>
        <span className="text-[9px] text-indigo-300">Collection 04</span>
      </div>
      <div className="mt-3 flex items-center gap-3">
        <div className="flex h-24 w-24 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-gradient-to-b from-indigo-500/20 to-transparent">
          <div className="h-12 w-12 rounded-full bg-gradient-to-tr from-amber-200 via-amber-100 to-white shadow-[0_0_28px_rgba(253,230,138,0.45)]" />
        </div>
        <div className="flex-1 space-y-2">
          <div className="text-xs font-medium text-white">Kuro Pendant No. 3</div>
          <div className="text-[10px] text-zinc-400">Brushed Bronze • 2700K Warm</div>
          <div className="flex items-center gap-1.5">
            <span className="h-3 w-3 rounded-full border border-white/40 bg-amber-300" />
            <span className="h-3 w-3 rounded-full border border-white/20 bg-zinc-400" />
            <span className="h-3 w-3 rounded-full border border-white/20 bg-stone-800" />
          </div>
          <div className="inline-block rounded bg-white px-2 py-0.5 text-[9px] font-semibold text-zinc-950">
            Configure — $1,480
          </div>
        </div>
      </div>
    </div>
  );
}
