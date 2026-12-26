import React from 'react';

/**
 * Renders a flat, structured miniature UI preview for each client demo card.
 */
export default function DemoMiniPreview({ theme = 'emerald', clientName }) {
  if (theme === 'pink') {
    return (
      <div className="relative h-44 w-full overflow-hidden rounded-lg border border-[#e11d74]/20 bg-[#fff5f9] p-4 text-[#111115] select-none">
        <div className="flex items-center justify-between border-b border-[#e11d74]/15 pb-2">
          <img
            src="/images/fitknockk/logo.png"
            alt={clientName}
            className="h-4 w-auto object-contain"
          />
          <span className="rounded bg-[#fce7f3] px-2 py-0.5 text-[9px] font-bold text-[#be185d]">
            10 Days to Launch
          </span>
        </div>
        <div className="mt-2.5 flex items-center gap-3">
          <div className="h-24 w-32 shrink-0 overflow-hidden rounded-md bg-white">
            <img
              src="/images/fitknockk/ai-gym-partners.jpg"
              alt="FitKnockk Partners"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="flex-1 space-y-1.5">
            <div className="text-[11px] font-extrabold leading-snug text-[#111115]">
              Never Skip a Workout Alone Again
            </div>
            <div className="text-[9px] text-[#52525b]">Gym • Run • Yoga • Gup-Shup</div>
            <div className="inline-block rounded bg-[#e11d74] px-2 py-1 text-[9px] font-bold text-white">
              Get Early Access
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (theme === 'orange') {
    return (
      <div className="relative h-44 w-full overflow-hidden rounded-lg border border-[#0891b2]/20 bg-[#eef9fa] p-4 text-[#072a33] select-none">
        <div className="flex items-center justify-between border-b border-[#072a33]/10 pb-2">
          <div className="flex items-center gap-1.5">
            <img
              src="/images/vimal/logo.png"
              alt={clientName}
              className="h-4 w-4 rounded object-contain"
            />
            <span className="text-[10px] font-bold tracking-wide text-[#072a33] uppercase">
              {clientName}
            </span>
          </div>
          <span className="rounded bg-white border border-[#0891b2]/25 px-2 py-0.5 text-[9px] font-semibold text-[#0891b2]">
            ISO &amp; ARAI
          </span>
        </div>
        <div className="mt-2.5 flex items-center gap-3">
          <div className="h-24 w-32 shrink-0 overflow-hidden rounded-md border border-[#072a33]/10 bg-white">
            <img
              src="/images/vimal/ai-hero-scooter.jpg"
              alt="DivyaRath Kit"
              className="h-full w-full object-cover object-right"
            />
          </div>
          <div className="flex-1 space-y-1.5">
            <div className="text-[11px] font-bold leading-snug text-[#072a33]">
              Turning Disability Into Mobility
            </div>
            <div className="text-[9px] text-[#35555e]">9 Brands • 50+ Fitment Designs</div>
            <div className="inline-block rounded bg-[#0891b2] px-2 py-1 text-[9px] font-semibold text-white">
              Select Vehicle Model
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (theme === 'emerald') {
    return (
      <div className="relative h-44 w-full overflow-hidden rounded-lg border border-[#0a2540]/10 bg-[#f8fafd] p-4 text-[#0a2540] select-none">
        <div className="flex items-center justify-between border-b border-[#0a2540]/10 pb-2">
          <div className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-emerald-600" />
            <span className="text-[10px] font-bold tracking-wide text-[#0a2540] uppercase">
              {clientName}
            </span>
          </div>
          <span className="rounded bg-emerald-50 border border-emerald-200 px-2 py-0.5 text-[9px] font-semibold text-emerald-800">
            4.85% APY
          </span>
        </div>
        <div className="mt-3 grid grid-cols-3 gap-2">
          <div className="col-span-2 rounded-md border border-[#0a2540]/10 bg-white p-2.5">
            <div className="text-[9px] text-[#52657a]">Global Treasury Balance</div>
            <div className="mt-0.5 text-base font-bold text-[#0a2540]">$4,280,500</div>
            <div className="mt-2 flex items-end gap-1 h-8">
              {[35, 52, 46, 68, 61, 84, 96].map((h, i) => (
                <div
                  key={i}
                  style={{ height: `${h}%` }}
                  className="flex-1 rounded-xs bg-[#2f80ed]/75"
                />
              ))}
            </div>
          </div>
          <div className="flex flex-col justify-between rounded-md border border-[#0a2540]/10 bg-white p-2.5">
            <div className="text-[9px] text-[#52657a]">FX Rail</div>
            <div className="space-y-1">
              <div className="rounded bg-[#eff6ff] px-1.5 py-0.5 text-[9px] font-mono text-[#1a66cc]">
                USD → EUR
              </div>
              <div className="rounded bg-[#f8fafd] px-1.5 py-0.5 text-[9px] font-mono text-[#425466]">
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
      <div className="relative h-44 w-full overflow-hidden rounded-lg border border-[#0a2540]/10 bg-[#f8f6f0] p-4 text-[#0a2540] select-none">
        <div className="flex items-center justify-between border-b border-[#0a2540]/10 pb-2">
          <span className="font-serif text-sm italic text-[#0a2540]">{clientName}</span>
          <span className="rounded bg-[#0a2540] px-2 py-0.5 text-[9px] font-semibold text-white">
            Book Visit
          </span>
        </div>
        <div className="mt-3 space-y-2">
          <div className="text-xs font-semibold leading-snug text-[#0a2540]">
            Preventive Diagnostics &amp; Longevity Care
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div className="rounded-md border border-[#0a2540]/10 bg-white p-2">
              <div className="text-[9px] text-[#52657a]">Next Available</div>
              <div className="text-[11px] font-semibold text-[#0a2540]">Tomorrow, 10:30 AM</div>
            </div>
            <div className="rounded-md border border-[#0a2540]/10 bg-white p-2">
              <div className="text-[9px] text-[#52657a]">Care Score</div>
              <div className="text-[11px] font-semibold text-emerald-700">98 / 100 Optimal</div>
            </div>
          </div>
          <div className="flex gap-1.5 pt-0.5">
            <span className="rounded bg-white border border-[#0a2540]/10 px-2 py-0.5 text-[9px] font-medium text-[#0a2540]">
              Biomarkers
            </span>
            <span className="rounded bg-white border border-[#0a2540]/10 px-2 py-0.5 text-[9px] font-medium text-[#425466]">
              Cardiology
            </span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="relative h-44 w-full overflow-hidden rounded-lg border border-[#0a2540]/10 bg-[#f5f9ff] p-4 text-[#0a2540] select-none">
      <div className="flex items-center justify-between border-b border-[#0a2540]/10 pb-2">
        <span className="text-[10px] font-bold tracking-[0.16em] text-[#0a2540] uppercase">
          {clientName}
        </span>
        <span className="text-[9px] font-semibold text-[#2f80ed]">Collection 04</span>
      </div>
      <div className="mt-3 flex items-center gap-3">
        <div className="flex h-24 w-24 shrink-0 items-center justify-center rounded-md border border-[#0a2540]/10 bg-white">
          <div className="h-11 w-11 rounded-full border border-[#0a2540]/15 bg-[#f8f6f0]" />
        </div>
        <div className="flex-1 space-y-2">
          <div className="text-xs font-bold text-[#0a2540]">Kuro Pendant No. 3</div>
          <div className="text-[10px] text-[#52657a]">Brushed Bronze • 2700K Warm</div>
          <div className="flex items-center gap-1.5">
            <span className="h-3 w-3 rounded-full border border-[#0a2540]/30 bg-amber-300" />
            <span className="h-3 w-3 rounded-full border border-[#0a2540]/20 bg-zinc-400" />
            <span className="h-3 w-3 rounded-full border border-[#0a2540]/20 bg-stone-800" />
          </div>
          <div className="inline-block rounded bg-[#0a2540] px-2 py-0.5 text-[9px] font-semibold text-white">
            Configure — $1,480
          </div>
        </div>
      </div>
    </div>
  );
}
