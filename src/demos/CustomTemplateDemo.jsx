import React, { useState } from 'react';
import { ArrowRight, CheckCircle2, Layers, Sparkles } from 'lucide-react';

/**
 * Dynamic starter demo page rendered for newly drafted custom client demos
 * created directly inside the Jervix Landing Page builder.
 */
export default function CustomTemplateDemo({ client }) {
  const [submitted, setSubmitted] = useState(false);

  return (
    <div className="min-h-screen bg-[#09090F] text-zinc-100 pb-24">
      <header className="border-b border-white/10 bg-black/40 backdrop-blur-xl">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-indigo-400 to-cyan-400 text-xs font-bold text-zinc-950">
              {client.clientName.slice(0, 2).toUpperCase()}
            </div>
            <span className="font-bold text-white">{client.clientName}</span>
          </div>
          <span className="rounded-full border border-indigo-400/30 bg-indigo-500/10 px-3 py-1 text-xs text-indigo-300">
            {client.industry} Demo
          </span>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-6 py-20 space-y-16">
        <div className="space-y-6 max-w-3xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1 text-xs text-zinc-300">
            <Sparkles className="h-3.5 w-3.5 text-indigo-400" />
            <span>Custom Client Prototype • Prepared by Jervix</span>
          </div>
          <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl">
            {client.clientName} — {client.tagline}
          </h1>
          <p className="text-base leading-relaxed text-zinc-400">
            {client.summary}
          </p>
          <div className="flex flex-wrap gap-2">
            {client.deliverables.map((item) => (
              <span
                key={item}
                className="rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs text-zinc-200"
              >
                {item}
              </span>
            ))}
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {client.deliverables.slice(0, 3).map((item, idx) => (
            <div
              key={item}
              className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 space-y-3"
            >
              <Layers className="h-5 w-5 text-indigo-400" />
              <div className="text-xs font-mono text-zinc-500">MODULE 0{idx + 1}</div>
              <h2 className="text-lg font-semibold text-white">{item}</h2>
              <p className="text-xs leading-relaxed text-zinc-400">
                Placeholder interactive section for {client.clientName}. Replace this starter view
                with a dedicated component in <code className="text-indigo-300">src/demos/</code>.
              </p>
            </div>
          ))}
        </div>

        <div className="rounded-2xl border border-indigo-400/20 bg-indigo-500/5 p-8">
          {submitted ? (
            <div className="flex items-center gap-3 text-emerald-300">
              <CheckCircle2 className="h-5 w-5" />
              <span className="text-sm font-medium">
                Sample CTA interaction confirmed for {client.clientName}.
              </span>
            </div>
          ) : (
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h3 className="text-lg font-semibold text-white">
                  Ready to customize {client.clientName}?
                </h3>
                <p className="text-sm text-zinc-400">
                  Test an interactive conversion step right inside this client template.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSubmitted(true)}
                className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-2.5 text-xs font-semibold text-zinc-950 hover:bg-zinc-200"
              >
                <span>Trigger Sample CTA</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
