import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Globe2,
  Lock,
  ShieldCheck,
  TrendingUp,
  Zap,
} from 'lucide-react';

const CURRENCIES = [
  { code: 'USD', flag: '🇺🇸', rate: 1, balance: 2450000, apy: 4.85 },
  { code: 'EUR', flag: '🇪🇺', rate: 0.92, balance: 1180000, apy: 3.65 },
  { code: 'GBP', flag: '🇬🇧', rate: 0.79, balance: 640000, apy: 4.4 },
];

export default function VelocePayDemo() {
  const [deposit, setDeposit] = useState(1500000);
  const [selectedCurrency, setSelectedCurrency] = useState('USD');
  const [billingAnnual, setBillingAnnual] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const activeCurrency = useMemo(
    () => CURRENCIES.find((c) => c.code === selectedCurrency) || CURRENCIES[0],
    [selectedCurrency]
  );

  const projectedYield = Math.round(deposit * (activeCurrency.apy / 100));
  const fxSavings = Math.round(deposit * 0.0042);

  return (
    <div className="min-h-screen bg-[#060D0D] text-zinc-100 pb-24">
      {/* Top Bar */}
      <header className="sticky top-0 z-30 border-b border-emerald-500/10 bg-[#060D0D]/85 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-emerald-400 to-cyan-400 text-zinc-950 font-extrabold text-sm">
              V
            </div>
            <span className="text-base font-bold tracking-tight text-white">Veloce Pay</span>
            <span className="ml-1 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2 py-0.5 text-[10px] font-medium text-emerald-300">
              Treasury OS
            </span>
          </div>
          <nav className="hidden items-center gap-7 text-sm text-zinc-400 md:flex">
            <a href="#calculator" className="hover:text-white transition">Yield Calculator</a>
            <a href="#rails" className="hover:text-white transition">Global Rails</a>
            <a href="#pricing" className="hover:text-white transition">Enterprise Tiers</a>
          </nav>
          <button
            type="button"
            onClick={() => {
              setSubmitted(false);
              setModalOpen(true);
            }}
            className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-400 px-4 py-2 text-xs font-semibold text-zinc-950 transition hover:bg-emerald-300"
          >
            <span>Open Sandbox</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden border-b border-white/5">
        <div className="pointer-events-none absolute -top-40 left-1/2 h-96 w-[680px] -translate-x-1/2 rounded-full bg-emerald-500/15 blur-[120px]" />
        <div className="mx-auto grid max-w-6xl gap-12 px-6 py-20 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/25 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-300">
              <Zap className="h-3.5 w-3.5" />
              <span>Real-time settlement across 38 currencies</span>
            </div>
            <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl leading-[1.08]">
              Put idle corporate cash to work at{' '}
              <span className="bg-gradient-to-r from-emerald-300 to-cyan-300 bg-clip-text text-transparent">
                4.85% APY.
              </span>
            </h1>
            <p className="max-w-xl text-base text-zinc-400 leading-relaxed sm:text-lg">
              Veloce unifies multi-currency treasury accounts, zero-markup FX execution, and
              automated sweep rules inside one audit-ready command center.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href="#calculator"
                className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-zinc-950 transition hover:bg-zinc-200"
              >
                <span>Simulate Treasury Yield</span>
                <ArrowRight className="h-4 w-4" />
              </a>
              <button
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  setModalOpen(true);
                }}
                className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-5 py-3 text-sm font-medium text-white transition hover:bg-white/10"
              >
                Book Live Walkthrough
              </button>
            </div>
            <div className="flex flex-wrap gap-6 pt-4 text-xs text-zinc-400">
              <div className="flex items-center gap-1.5">
                <ShieldCheck className="h-4 w-4 text-emerald-400" />
                <span>SOC 2 Type II Certified</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Lock className="h-4 w-4 text-emerald-400" />
                <span>SIPC &amp; Tier-1 Custody</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Globe2 className="h-4 w-4 text-emerald-400" />
                <span>IBANs in 14 Jurisdictions</span>
              </div>
            </div>
          </div>

          {/* Interactive Account Card */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-emerald-500/20 bg-gradient-to-b from-white/[0.06] to-white/[0.02] p-6 shadow-2xl">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-xs text-zinc-400">Select Vault Currency</div>
                  <div className="mt-1 text-2xl font-bold text-white">
                    {activeCurrency.code === 'USD' ? '$' : activeCurrency.code === 'EUR' ? '€' : '£'}
                    {activeCurrency.balance.toLocaleString()}
                  </div>
                </div>
                <div className="flex gap-1 rounded-xl border border-white/10 bg-black/40 p-1">
                  {CURRENCIES.map((cur) => (
                    <button
                      key={cur.code}
                      type="button"
                      onClick={() => setSelectedCurrency(cur.code)}
                      className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition ${
                        selectedCurrency === cur.code
                          ? 'bg-emerald-400 text-zinc-950'
                          : 'text-zinc-400 hover:text-white'
                      }`}
                    >
                      {cur.flag} {cur.code}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-6 grid grid-cols-2 gap-3">
                <div className="rounded-xl border border-white/10 bg-black/30 p-3.5">
                  <div className="text-[11px] text-zinc-400">Live Yield Rate</div>
                  <div className="mt-1 flex items-center gap-1.5 text-lg font-bold text-emerald-300">
                    <span>{activeCurrency.apy}%</span>
                    <TrendingUp className="h-4 w-4" />
                  </div>
                </div>
                <div className="rounded-xl border border-white/10 bg-black/30 p-3.5">
                  <div className="text-[11px] text-zinc-400">Settlement Speed</div>
                  <div className="mt-1 text-lg font-bold text-white">&lt; 4 sec</div>
                </div>
              </div>

              <div className="mt-4 space-y-2 rounded-xl border border-white/10 bg-black/30 p-4 text-xs">
                <div className="flex justify-between text-zinc-400">
                  <span>Auto-Sweep to T-Bills</span>
                  <span className="text-emerald-300 font-medium">Enabled</span>
                </div>
                <div className="flex justify-between text-zinc-400">
                  <span>Next Payout</span>
                  <span className="text-white font-medium">Daily at 17:00 UTC</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Calculator */}
      <section id="calculator" className="mx-auto max-w-6xl px-6 py-20">
        <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-8 md:p-10">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7 space-y-5">
              <div className="text-xs font-semibold tracking-wider text-emerald-400 uppercase">
                Interactive ROI Estimator
              </div>
              <h2 className="text-3xl font-bold text-white">
                See what your idle runway earns in 12 months
              </h2>
              <div className="space-y-3 pt-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-zinc-400">Average Treasury Balance ({activeCurrency.code})</span>
                  <span className="font-mono text-lg font-bold text-white">
                    ${deposit.toLocaleString()}
                  </span>
                </div>
                <input
                  type="range"
                  min={250000}
                  max={10000000}
                  step={250000}
                  value={deposit}
                  onChange={(e) => setDeposit(Number(e.target.value))}
                  className="w-full accent-emerald-400 cursor-pointer"
                />
                <div className="flex justify-between text-xs text-zinc-500 font-mono">
                  <span>$250k</span>
                  <span>$5M</span>
                  <span>$10M</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 grid gap-4">
              <div className="rounded-2xl border border-emerald-400/30 bg-emerald-500/10 p-5">
                <div className="text-xs text-emerald-200">Estimated Annual Yield ({activeCurrency.apy}%)</div>
                <div className="mt-1 text-3xl font-bold text-white">
                  +${projectedYield.toLocaleString()}
                </div>
              </div>
              <div className="rounded-2xl border border-white/10 bg-black/40 p-5">
                <div className="text-xs text-zinc-400">Annual FX Spread Savings vs. Legacy Banks</div>
                <div className="mt-1 text-2xl font-bold text-cyan-300">
                  +${fxSavings.toLocaleString()}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Enterprise Pricing */}
      <section id="pricing" className="mx-auto max-w-6xl px-6 pb-16">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end mb-8">
          <div>
            <h2 className="text-3xl font-bold text-white">Transparent Treasury Tiers</h2>
            <p className="mt-1 text-sm text-zinc-400">Switch billing cadence to preview annual savings.</p>
          </div>
          <button
            type="button"
            onClick={() => setBillingAnnual((b) => !b)}
            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-medium text-white"
          >
            <span className={!billingAnnual ? 'text-white' : 'text-zinc-400'}>Monthly</span>
            <span className="h-4 w-8 rounded-full bg-emerald-500/30 p-0.5 flex items-center">
              <span
                className={`h-3 w-3 rounded-full bg-emerald-400 transition-transform ${
                  billingAnnual ? 'translate-x-4' : 'translate-x-0'
                }`}
              />
            </span>
            <span className={billingAnnual ? 'text-emerald-300' : 'text-zinc-400'}>
              Annual (Save 20%)
            </span>
          </button>
        </div>

        <div id="rails" className="grid gap-6 md:grid-cols-3">
          {[
            {
              name: 'Growth',
              price: billingAnnual ? '$199' : '$249',
              desc: 'For Series A/B teams automating runway & vendor payouts.',
              features: ['Up to 5 entity accounts', '4.60% Treasury APY', 'Unlimited virtual cards'],
            },
            {
              name: 'Scale',
              price: billingAnnual ? '$499' : '$620',
              desc: 'Multi-entity global FX & automated liquidity sweeps.',
              features: ['Unlimited entities', '4.85% Treasury APY', 'NetSuite & QuickBooks sync'],
              featured: true,
            },
            {
              name: 'Enterprise',
              price: 'Custom',
              desc: 'Dedicated treasury desk, custom custody & SLA guarantees.',
              features: ['Custom T-Bill ladders', 'Direct SWIFT & SEPA rails', '24/7 Treasury desk'],
            },
          ].map((tier) => (
            <div
              key={tier.name}
              className={`rounded-2xl border p-6 flex flex-col justify-between ${
                tier.featured
                  ? 'border-emerald-400/50 bg-emerald-500/[0.07]'
                  : 'border-white/10 bg-white/[0.02]'
              }`}
            >
              <div>
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-bold text-white">{tier.name}</h3>
                  {tier.featured && (
                    <span className="rounded-full bg-emerald-400/20 px-2.5 py-0.5 text-[10px] font-semibold text-emerald-300">
                      Most Popular
                    </span>
                  )}
                </div>
                <div className="mt-4 text-3xl font-bold text-white">
                  {tier.price}
                  {tier.price !== 'Custom' && (
                    <span className="text-sm font-normal text-zinc-400">/mo</span>
                  )}
                </div>
                <p className="mt-2 text-xs text-zinc-400">{tier.desc}</p>
                <ul className="mt-6 space-y-2.5 text-xs text-zinc-300">
                  {tier.features.map((f) => (
                    <li key={f} className="flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <button
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  setModalOpen(true);
                }}
                className={`mt-8 w-full rounded-xl py-2.5 text-xs font-semibold transition ${
                  tier.featured
                    ? 'bg-emerald-400 text-zinc-950 hover:bg-emerald-300'
                    : 'border border-white/15 bg-white/5 text-white hover:bg-white/10'
                }`}
              >
                Select {tier.name}
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Sandbox Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-2xl border border-emerald-500/25 bg-[#0A1414] p-6 shadow-2xl">
            {submitted ? (
              <div className="text-center py-6 space-y-3">
                <CheckCircle2 className="mx-auto h-10 w-10 text-emerald-400" />
                <h3 className="text-xl font-bold text-white">Sandbox Provisioned</h3>
                <p className="text-sm text-zinc-400">
                  This is an interactive client demo flow. Your sample request was captured locally.
                </p>
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="mt-4 rounded-xl bg-emerald-400 px-5 py-2 text-xs font-semibold text-zinc-950"
                >
                  Back to Demo
                </button>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setSubmitted(true);
                }}
                className="space-y-4"
              >
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-bold text-white">Request Veloce Sandbox</h3>
                  <button
                    type="button"
                    onClick={() => setModalOpen(false)}
                    className="text-xs text-zinc-400 hover:text-white"
                  >
                    Close
                  </button>
                </div>
                <input
                  required
                  type="text"
                  placeholder="Company Name (e.g. Acme Robotics)"
                  className="w-full rounded-xl border border-white/15 bg-black/40 px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-500 focus:border-emerald-400 focus:outline-none"
                />
                <input
                  required
                  type="email"
                  placeholder="Work Email"
                  className="w-full rounded-xl border border-white/15 bg-black/40 px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-500 focus:border-emerald-400 focus:outline-none"
                />
                <button
                  type="submit"
                  className="w-full rounded-xl bg-emerald-400 py-2.5 text-sm font-semibold text-zinc-950 hover:bg-emerald-300 transition"
                >
                  Launch Interactive Sandbox
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
