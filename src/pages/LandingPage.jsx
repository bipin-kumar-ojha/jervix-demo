import React, { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Code2,
  Copy,
  Layers,
  MonitorSmartphone,
  Plus,
  Search,
  Sparkles,
  Trash2,
  X,
} from 'lucide-react';
import DemoMiniPreview from '../components/DemoMiniPreview';
import { getAllClients, removeCustomClient, saveCustomClient } from '../utils/clientStorage';

function slugify(text) {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

const ARCHITECTURE_SNIPPET = `// 1. Add your component in src/demos/AcmeDemo.jsx
// 2. Register it in src/data/clients.js
{
  slug: 'acme-corp',
  clientName: 'Acme Corp',
  tagline: 'Interactive B2B portal & pricing configurator.',
  industry: 'SaaS',
  status: 'Live Demo',
  deliverables: ['Landing Page', 'Pricing Matrix'],
}`;

export default function LandingPage() {
  const navigate = useNavigate();
  const [clients, setClients] = useState(() => getAllClients());
  const [search, setSearch] = useState('');
  const [selectedIndustry, setSelectedIndustry] = useState('All');
  const [featuredIndex, setFeaturedIndex] = useState(0);
  const [copiedSlug, setCopiedSlug] = useState(null);
  const [copiedCode, setCopiedCode] = useState(false);

  // New Client Demo Modal state
  const [modalOpen, setModalOpen] = useState(false);
  const [draftName, setDraftName] = useState('');
  const [draftIndustry, setDraftIndustry] = useState('SaaS');
  const [draftTagline, setDraftTagline] = useState('');
  const [draftDeliverables, setDraftDeliverables] = useState('Landing Page, Interactive Calculator, Client Portal');

  const industries = useMemo(
    () => ['All', ...new Set(clients.map((c) => c.industry))],
    [clients]
  );

  const filteredClients = useMemo(() => {
    const q = search.trim().toLowerCase();
    return clients.filter((c) => {
      const matchesIndustry = selectedIndustry === 'All' || c.industry === selectedIndustry;
      const matchesSearch =
        !q ||
        c.clientName.toLowerCase().includes(q) ||
        c.tagline.toLowerCase().includes(q) ||
        c.industry.toLowerCase().includes(q);
      return matchesIndustry && matchesSearch;
    });
  }, [clients, search, selectedIndustry]);

  const activeHeroClient = clients[featuredIndex] || clients[0];

  const handleCopyLink = async (slug) => {
    const url = `${window.location.origin}/demos/${slug}`;
    try {
      await navigator.clipboard.writeText(url);
      setCopiedSlug(slug);
      setTimeout(() => setCopiedSlug(null), 1800);
    } catch {
      // Clipboard fallback
    }
  };

  const handleCopySnippet = async () => {
    try {
      await navigator.clipboard.writeText(ARCHITECTURE_SNIPPET);
      setCopiedCode(true);
      setTimeout(() => setCopiedCode(false), 1800);
    } catch {
      // Clipboard fallback
    }
  };

  const handleCreateDemo = (e) => {
    e.preventDefault();
    const baseSlug = slugify(draftName) || `client-${Date.now()}`;
    const existingSlugs = new Set(clients.map((c) => c.slug));
    const uniqueSlug = existingSlugs.has(baseSlug) ? `${baseSlug}-${clients.length + 1}` : baseSlug;

    const newClient = {
      slug: uniqueSlug,
      clientName: draftName.trim(),
      tagline: draftTagline.trim() || 'Interactive product showcase & conversion experience.',
      industry: draftIndustry.trim() || 'SaaS',
      status: 'Custom Draft',
      updatedAt: 'Just now',
      accentFrom: 'from-indigo-400',
      accentTo: 'to-cyan-400',
      badgeClass: 'bg-indigo-500/10 text-indigo-300 border-indigo-500/25',
      previewTheme: 'indigo',
      deliverables: draftDeliverables
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean),
      metrics: [
        { label: 'Route', value: `/demos/${uniqueSlug}` },
        { label: 'Template', value: 'Ready' },
      ],
      summary: `Custom interactive client demo prepared for ${draftName.trim()} inside the Jervix Demo Studio.`,
      isCustom: true,
    };

    saveCustomClient(newClient);
    setClients(getAllClients());
    setModalOpen(false);
    setDraftName('');
    setDraftTagline('');
    navigate(`/demos/${uniqueSlug}`);
  };

  const handleDeleteCustom = (slug) => {
    removeCustomClient(slug);
    setClients(getAllClients());
  };

  return (
    <div className="min-h-screen bg-[#09090B] text-zinc-100">
      {/* Top Navbar */}
      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#09090B]/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <Link to="/" className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 via-violet-500 to-cyan-400 text-sm font-extrabold text-white shadow-lg shadow-indigo-500/20">
              J
            </div>
            <div>
              <span className="text-base font-bold tracking-tight text-white">Jervix</span>
              <span className="ml-2 hidden rounded-full border border-white/10 bg-white/5 px-2 py-0.5 text-[10px] font-medium text-zinc-400 sm:inline">
                Demo Studio
              </span>
            </div>
          </Link>

          <nav className="hidden items-center gap-8 text-sm text-zinc-400 md:flex">
            <a href="#demos" className="hover:text-white transition">Client Demos</a>
            <a href="#workflow" className="hover:text-white transition">Capabilities</a>
            <a href="#architecture" className="hover:text-white transition">Add a Demo</a>
          </nav>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => setModalOpen(true)}
              className="inline-flex items-center gap-1.5 rounded-xl bg-white px-4 py-2 text-xs font-semibold text-zinc-950 transition hover:bg-zinc-200"
            >
              <Plus className="h-3.5 w-3.5" />
              <span>New Client Demo</span>
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-white/10 bg-grid-subtle">
        <div className="pointer-events-none absolute -top-36 left-1/4 h-[420px] w-[620px] rounded-full bg-indigo-600/15 blur-[130px]" />
        <div className="pointer-events-none absolute -bottom-32 right-1/4 h-[340px] w-[460px] rounded-full bg-cyan-500/10 blur-[120px]" />

        <div className="relative mx-auto grid max-w-7xl gap-12 px-6 py-20 lg:grid-cols-12 lg:items-center lg:py-24">
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-indigo-400/25 bg-indigo-500/10 px-3.5 py-1 text-xs font-medium text-indigo-300">
              <Sparkles className="h-3.5 w-3.5" />
              <span>Multi-Client Interactive Showcase</span>
            </div>

            <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl leading-[1.06]">
              Client Demos,{' '}
              <span className="font-serif italic font-normal text-indigo-300">
                Engineered
              </span>{' '}
              to Win the Room.
            </h1>

            <p className="max-w-xl text-base leading-relaxed text-zinc-400 sm:text-lg">
              Welcome to the <strong className="font-semibold text-zinc-200">Jervix Demo Hub</strong>.
              Every client pitch gets its own bespoke, interactive React experience at a dedicated{' '}
              <code className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-xs text-indigo-300">
                /demos/:client
              </code>{' '}
              route—complete with live responsive previews and zero-friction switching.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href="#demos"
                className="inline-flex items-center gap-2 rounded-xl bg-indigo-500 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-500/25 transition hover:bg-indigo-400"
              >
                <span>Browse Client Demos</span>
                <ArrowRight className="h-4 w-4" />
              </a>
              <button
                type="button"
                onClick={() => setModalOpen(true)}
                className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-5 py-3 text-sm font-medium text-zinc-100 transition hover:bg-white/10"
              >
                <Plus className="h-4 w-4" />
                <span>Create Client Page</span>
              </button>
            </div>

            {/* Live Hub Stats */}
            <div className="grid grid-cols-3 gap-4 border-t border-white/10 pt-6">
              <div>
                <div className="text-2xl font-bold text-white">{clients.length}</div>
                <div className="text-xs text-zinc-400">Active Client Demos</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-white">{industries.length - 1}</div>
                <div className="text-xs text-zinc-400">Industry Verticals</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-white">1-Click</div>
                <div className="text-xs text-zinc-400">Device &amp; Link Sharing</div>
              </div>
            </div>
          </div>

          {/* Interactive Hero Preview Switcher */}
          <div className="lg:col-span-6">
            <div className="rounded-3xl border border-white/15 bg-zinc-950/90 p-5 shadow-[0_25px_80px_rgba(0,0,0,0.65)] backdrop-blur-xl">
              <div className="mb-4 flex items-center justify-between gap-2">
                <div className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-rose-500/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
                  <span className="ml-2 rounded-md bg-white/5 px-2.5 py-0.5 font-mono text-[11px] text-zinc-400">
                    jervix.app/demos/{activeHeroClient?.slug}
                  </span>
                </div>
                <Link
                  to={`/demos/${activeHeroClient?.slug}`}
                  className="inline-flex items-center gap-1 text-xs font-medium text-indigo-300 hover:text-indigo-200"
                >
                  <span>Open Fullscreen</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>

              {activeHeroClient && (
                <DemoMiniPreview
                  theme={activeHeroClient.previewTheme}
                  clientName={activeHeroClient.clientName}
                />
              )}

              <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap gap-1.5">
                  {clients.slice(0, 4).map((client, idx) => (
                    <button
                      key={client.slug}
                      type="button"
                      onClick={() => setFeaturedIndex(idx)}
                      className={`rounded-lg px-3 py-1.5 text-xs font-medium transition ${
                        idx === featuredIndex
                          ? 'bg-white text-zinc-950'
                          : 'border border-white/10 bg-white/5 text-zinc-400 hover:text-white'
                      }`}
                    >
                      {client.clientName}
                    </button>
                  ))}
                </div>
                <Link
                  to={`/demos/${activeHeroClient?.slug}`}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-500/20 px-3 py-1.5 text-xs font-semibold text-indigo-300 hover:bg-indigo-500/30"
                >
                  <span>Launch</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Client Demos Directory */}
      <section id="demos" className="mx-auto max-w-7xl px-6 py-20">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="text-xs font-semibold tracking-wider text-indigo-400 uppercase">
              Client Showcase Directory
            </div>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Explore Active Client Demo Pages
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-zinc-400">
              Select any client experience below to launch its dedicated interactive page, test
              mobile/tablet breakpoints, or copy a direct presentation link.
            </p>
          </div>

          {/* Search Input */}
          <div className="relative w-full md:w-72">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search client or industry..."
              className="w-full rounded-xl border border-white/10 bg-white/[0.04] py-2.5 pl-10 pr-4 text-sm text-white placeholder:text-zinc-500 focus:border-indigo-400 focus:outline-none"
            />
          </div>
        </div>

        {/* Industry Filter Chips */}
        <div className="mt-7 flex flex-wrap items-center gap-2">
          {industries.map((ind) => (
            <button
              key={ind}
              type="button"
              onClick={() => setSelectedIndustry(ind)}
              className={`rounded-full px-4 py-1.5 text-xs font-medium transition ${
                selectedIndustry === ind
                  ? 'bg-white text-zinc-950'
                  : 'border border-white/10 bg-white/[0.03] text-zinc-400 hover:border-white/25 hover:text-white'
              }`}
            >
              {ind}
            </button>
          ))}
        </div>

        {/* Cards Grid */}
        {filteredClients.length === 0 ? (
          <div className="mt-10 rounded-2xl border border-dashed border-white/15 bg-white/[0.02] p-12 text-center">
            <p className="text-sm text-zinc-400">No client demos match your filter.</p>
            <button
              type="button"
              onClick={() => {
                setSearch('');
                setSelectedIndustry('All');
              }}
              className="mt-3 text-xs font-semibold text-indigo-300 hover:underline"
            >
              Reset filters
            </button>
          </div>
        ) : (
          <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredClients.map((client) => (
              <article
                key={client.slug}
                className="group flex flex-col justify-between rounded-2xl border border-white/10 bg-white/[0.025] p-5 transition duration-200 hover:-translate-y-1 hover:border-white/20 hover:bg-white/[0.04]"
              >
                <div>
                  <DemoMiniPreview theme={client.previewTheme} clientName={client.clientName} />

                  <div className="mt-5 flex items-center justify-between gap-2">
                    <span
                      className={`rounded-full border px-2.5 py-0.5 text-[11px] font-medium ${client.badgeClass}`}
                    >
                      {client.status}
                    </span>
                    <span className="text-xs text-zinc-500">
                      {client.industry} • {client.updatedAt}
                    </span>
                  </div>

                  <h3 className="mt-3 text-xl font-bold text-white">{client.clientName}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-zinc-400">{client.tagline}</p>

                  {/* Deliverables */}
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {client.deliverables.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md border border-white/10 bg-white/[0.03] px-2 py-0.5 text-[11px] text-zinc-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-6 border-t border-white/10 pt-4">
                  <div className="mb-4 grid grid-cols-2 gap-2">
                    {client.metrics?.map((m) => (
                      <div key={m.label} className="rounded-lg bg-black/30 px-3 py-2">
                        <div className="text-[10px] text-zinc-500">{m.label}</div>
                        <div className="text-xs font-semibold text-zinc-200 truncate">{m.value}</div>
                      </div>
                    ))}
                  </div>

                  <div className="flex items-center gap-2">
                    <Link
                      to={`/demos/${client.slug}`}
                      className="flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-white py-2.5 text-xs font-semibold text-zinc-950 transition hover:bg-zinc-200"
                    >
                      <span>Launch Demo</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </Link>

                    <button
                      type="button"
                      onClick={() => handleCopyLink(client.slug)}
                      title="Copy direct client URL"
                      className="inline-flex items-center justify-center rounded-xl border border-white/10 bg-white/5 p-2.5 text-zinc-300 transition hover:bg-white/10 hover:text-white"
                    >
                      {copiedSlug === client.slug ? (
                        <Check className="h-4 w-4 text-emerald-400" />
                      ) : (
                        <Copy className="h-4 w-4" />
                      )}
                    </button>

                    {client.isCustom && (
                      <button
                        type="button"
                        onClick={() => handleDeleteCustom(client.slug)}
                        title="Remove custom draft"
                        className="inline-flex items-center justify-center rounded-xl border border-rose-500/20 bg-rose-500/10 p-2.5 text-rose-300 transition hover:bg-rose-500/20"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      {/* Studio Capabilities */}
      <section id="workflow" className="border-y border-white/10 bg-white/[0.015] py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="max-w-2xl">
            <div className="text-xs font-semibold tracking-wider text-indigo-400 uppercase">
              Built for Multi-Client Velocity
            </div>
            <h2 className="mt-2 text-3xl font-bold text-white">
              One Demo Platform, Infinite Client Experiences
            </h2>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {[
              {
                icon: Layers,
                title: 'Isolated Client Pages',
                desc: 'Each client demo lives under /demos/:slug with its own typography, palette, state, and interactive components.',
              },
              {
                icon: MonitorSmartphone,
                title: 'Live Viewport Switcher',
                desc: 'Present Desktop, Tablet, and Mobile layouts live during client calls using the collapsible Jervix Demo Bar.',
              },
              {
                icon: Sparkles,
                title: 'Instant Pitch URLs',
                desc: 'Share direct client links or minimize the demo bar for a 100% distraction-free production feel.',
              },
            ].map(({ icon: Icon, title, desc }) => (
              <div
                key={title}
                className="rounded-2xl border border-white/10 bg-[#0D0D11] p-6 space-y-3"
              >
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-500/15 text-indigo-300">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="text-lg font-semibold text-white">{title}</h3>
                <p className="text-sm leading-relaxed text-zinc-400">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Developer / Architecture Guide */}
      <section id="architecture" className="mx-auto max-w-7xl px-6 py-20">
        <div className="grid gap-10 rounded-3xl border border-white/10 bg-gradient-to-br from-indigo-500/10 via-zinc-900/40 to-cyan-500/5 p-8 md:p-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6 space-y-4">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs text-zinc-300">
              <Code2 className="h-3.5 w-3.5 text-indigo-300" />
              <span>Scalable Demo Registry</span>
            </div>
            <h2 className="text-3xl font-bold text-white">
              Add a New Client Demo Page in Minutes
            </h2>
            <p className="text-sm leading-relaxed text-zinc-400">
              Drop a new React page in <code className="text-indigo-300">src/demos/</code>, add
              its metadata to <code className="text-indigo-300">src/data/clients.js</code>, and it
              automatically appears in the Jervix directory, hero switcher, and demo bar. Or
              draft one right now in the browser.
            </p>
            <button
              type="button"
              onClick={() => setModalOpen(true)}
              className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-2.5 text-xs font-semibold text-zinc-950 hover:bg-zinc-200 transition"
            >
              <Plus className="h-3.5 w-3.5" />
              <span>Draft a Client Demo Now</span>
            </button>
          </div>

          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#07070A]">
              <div className="flex items-center justify-between border-b border-white/10 px-4 py-2.5">
                <span className="font-mono text-[11px] text-zinc-400">src/data/clients.js</span>
                <button
                  type="button"
                  onClick={handleCopySnippet}
                  className="inline-flex items-center gap-1 text-[11px] text-zinc-400 hover:text-white"
                >
                  {copiedCode ? (
                    <>
                      <Check className="h-3 w-3 text-emerald-400" />
                      <span className="text-emerald-300">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3 w-3" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
              <pre className="overflow-x-auto p-4 font-mono text-xs leading-relaxed text-indigo-200">
                <code>{ARCHITECTURE_SNIPPET}</code>
              </pre>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 py-10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 text-xs text-zinc-500 sm:flex-row">
          <div className="flex items-center gap-2">
            <span className="font-semibold text-zinc-200">Jervix</span>
            <span>• Client Demo Studio</span>
          </div>
          <div>Built with React, Vite &amp; Tailwind CSS</div>
        </div>
      </footer>

      {/* New Client Demo Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm">
          <div className="w-full max-w-lg rounded-2xl border border-white/15 bg-[#101014] p-6 shadow-2xl">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <div>
                <h3 className="text-lg font-bold text-white">Create New Client Demo</h3>
                <p className="text-xs text-zinc-400">
                  Generates a live <code className="text-indigo-300">/demos/:slug</code> page immediately.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="rounded-lg p-1 text-zinc-400 hover:bg-white/10 hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleCreateDemo} className="mt-5 space-y-4">
              <div>
                <label className="mb-1.5 block text-xs font-medium text-zinc-300">
                  Client Name
                </label>
                <input
                  required
                  value={draftName}
                  onChange={(e) => setDraftName(e.target.value)}
                  placeholder="e.g. Horizon Logistics"
                  className="w-full rounded-xl border border-white/15 bg-black/40 px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-500 focus:border-indigo-400 focus:outline-none"
                />
                {draftName && (
                  <p className="mt-1 font-mono text-[11px] text-indigo-300">
                    URL: /demos/{slugify(draftName)}
                  </p>
                )}
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-medium text-zinc-300">
                  Industry
                </label>
                <input
                  required
                  value={draftIndustry}
                  onChange={(e) => setDraftIndustry(e.target.value)}
                  placeholder="e.g. Logistics, AI, FinTech, Real Estate"
                  className="w-full rounded-xl border border-white/15 bg-black/40 px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-500 focus:border-indigo-400 focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-medium text-zinc-300">
                  One-Line Value Proposition
                </label>
                <input
                  required
                  value={draftTagline}
                  onChange={(e) => setDraftTagline(e.target.value)}
                  placeholder="Autonomous freight routing & live customs visibility."
                  className="w-full rounded-xl border border-white/15 bg-black/40 px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-500 focus:border-indigo-400 focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-medium text-zinc-300">
                  Demo Modules (comma separated)
                </label>
                <input
                  value={draftDeliverables}
                  onChange={(e) => setDraftDeliverables(e.target.value)}
                  className="w-full rounded-xl border border-white/15 bg-black/40 px-3.5 py-2.5 text-sm text-white focus:border-indigo-400 focus:outline-none"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="rounded-xl border border-white/10 px-4 py-2.5 text-xs font-medium text-zinc-300 hover:bg-white/5"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-500 px-5 py-2.5 text-xs font-semibold text-white hover:bg-indigo-400 transition"
                >
                  <span>Create &amp; Launch Demo</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
