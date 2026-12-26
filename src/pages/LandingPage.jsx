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

const CAPABILITY_ROWS = [
  {
    kicker: 'Architecture',
    title: 'Isolated Client Routes',
    desc: 'Every client engagement receives an independent /demos/:slug route with its own brand typography, layout structure, and interactive state.',
    icon: Layers,
    actionLabel: 'View Active Demos',
    href: '#demos',
  },
  {
    kicker: 'Presentation',
    title: 'Responsive Device Preview',
    desc: 'Switch cleanly between Desktop, Tablet, and Mobile viewports inside any demo page using the collapsible Jervix Demo Bar.',
    icon: MonitorSmartphone,
    actionLabel: 'See Workflow',
    href: '#process',
  },
  {
    kicker: 'Velocity',
    title: 'Instant Client Drafts',
    desc: 'Create a new client preview page directly from this hub in seconds, or register a custom React module in src/demos/ for full bespoke builds.',
    icon: Sparkles,
    actionLabel: 'Add a Demo',
    href: '#architecture',
  },
];

const WORKFLOW_STEPS = [
  {
    step: '01',
    title: 'Requirement & Brand Audit',
    desc: 'We review the client’s existing website, brand palette, product catalog, and conversion bottlenecks before writing code.',
  },
  {
    step: '02',
    title: 'Structured React Implementation',
    desc: 'We build a clean, accessible, responsive demo page under src/demos/ tailored to the client’s domain and user journeys.',
  },
  {
    step: '03',
    title: 'Shareable Pitch URL',
    desc: 'Present live at /demos/:slug with one-click link copying and instant switching across all active client demos.',
  },
];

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
  const [draftDeliverables, setDraftDeliverables] = useState(
    'Landing Page, Interactive Calculator, Client Portal'
  );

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
      badgeClass: 'bg-[#eff6ff] text-[#1a66cc] border-[#2f80ed]/25',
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
    <div className="min-h-screen bg-white text-[#0a2540]">
      {/* Sticky Header matching jervix.com */}
      <header className="sticky top-0 z-40 border-b border-[#0a2540]/10 bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-[1320px] items-center justify-between px-6 py-4">
          <div className="flex items-center gap-3">
            <Link to="/" className="flex items-center">
              <img
                src="/images/jervix/logo.png"
                alt="Jervix Technologies"
                className="h-7 w-auto object-contain"
              />
            </Link>
            <span className="hidden rounded-full border border-[#0a2540]/12 bg-[#f5f9ff] px-2.5 py-0.5 text-[11px] font-semibold text-[#0a2540] sm:inline-block">
              Client Demo Hub
            </span>
          </div>

          <nav className="hidden items-center gap-8 text-sm font-medium text-[#425466] md:flex">
            <a href="#demos" className="hover:text-[#0a2540] transition">
              Client Demos
            </a>
            <a href="#capabilities" className="hover:text-[#0a2540] transition">
              Capabilities
            </a>
            <a href="#process" className="hover:text-[#0a2540] transition">
              Workflow
            </a>
            <a href="#architecture" className="hover:text-[#0a2540] transition">
              Add a Demo
            </a>
          </nav>

          <div className="flex items-center gap-2.5">
            <a
              href="https://www.jervix.com/"
              target="_blank"
              rel="noreferrer"
              className="hidden rounded-full border border-[#0a2540]/15 bg-white px-4 py-2 text-xs font-semibold text-[#0a2540] transition hover:border-[#2f80ed] sm:inline-flex items-center gap-1"
            >
              <span>jervix.com</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-[#2f80ed]" />
            </a>
            <button
              type="button"
              onClick={() => setModalOpen(true)}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#0a2540] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#2f80ed]"
            >
              <Plus className="h-3.5 w-3.5" />
              <span>New Client Demo</span>
            </button>
          </div>
        </div>
      </header>

      {/* Structured Hero Section matching jervix.com (#f5f9ff) */}
      <section className="border-b border-[#0a2540]/10 bg-[#f5f9ff]">
        <div className="mx-auto grid max-w-[1320px] gap-12 px-6 py-16 lg:grid-cols-12 lg:items-center lg:py-20">
          <div className="lg:col-span-6 space-y-6">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#0a2540]/12 bg-white px-3.5 py-1.5 text-xs font-semibold text-[#0a2540]">
              <span className="h-2 w-2 rounded-full bg-[#2f80ed]" />
              <span>Jervix Technologies • Demo Engineering</span>
            </span>

            <h1 className="text-4xl font-extrabold tracking-tight text-[#0a2540] sm:text-5xl lg:text-[3.4rem] leading-[1.06]">
              Client Demo Systems{' '}
              <span className="text-[#2f80ed]">Built to Scale</span>
            </h1>

            <p className="max-w-xl text-base leading-relaxed text-[#425466] sm:text-lg">
              We design and engineer custom client demo pages, web apps, and SaaS prototypes for
              live walkthroughs—each hosted cleanly on its own{' '}
              <code className="rounded border border-[#0a2540]/10 bg-white px-1.5 py-0.5 font-mono text-xs text-[#0a2540]">
                /demos/:slug
              </code>{' '}
              route.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href="#demos"
                className="inline-flex items-center gap-2 rounded-full bg-[#0a2540] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#2f80ed]"
              >
                <span>Explore Client Demos</span>
                <ArrowRight className="h-4 w-4" />
              </a>
              <button
                type="button"
                onClick={() => setModalOpen(true)}
                className="inline-flex items-center gap-2 rounded-full border border-[#0a2540]/15 bg-white px-6 py-3 text-sm font-semibold text-[#0a2540] transition hover:border-[#2f80ed]"
              >
                <Plus className="h-4 w-4 text-[#2f80ed]" />
                <span>Create Client Page</span>
              </button>
            </div>
          </div>

          {/* Flat Bordered Demo Preview Panel */}
          <div className="lg:col-span-6">
            <div className="rounded-xl border border-[#0a2540]/12 bg-white p-5">
              <div className="mb-4 flex items-center justify-between gap-2 border-b border-[#0a2540]/10 pb-3">
                <div className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-[#2f80ed]" />
                  <span className="font-mono text-xs font-medium text-[#52657a]">
                    /demos/{activeHeroClient?.slug}
                  </span>
                </div>
                <Link
                  to={`/demos/${activeHeroClient?.slug}`}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#2f80ed] hover:text-[#1a66cc]"
                >
                  <span>Open Demo</span>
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
                      className={`rounded-md px-3 py-1.5 text-xs font-semibold transition ${
                        idx === featuredIndex
                          ? 'bg-[#0a2540] text-white'
                          : 'border border-[#0a2540]/12 bg-[#f8fafd] text-[#425466] hover:border-[#2f80ed] hover:text-[#0a2540]'
                      }`}
                    >
                      {client.clientName}
                    </button>
                  ))}
                </div>
                <Link
                  to={`/demos/${activeHeroClient?.slug}`}
                  className="inline-flex items-center gap-1.5 rounded-md bg-[#eff6ff] px-3 py-1.5 text-xs font-semibold text-[#1a66cc] hover:bg-[#2f80ed] hover:text-white transition"
                >
                  <span>Launch</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Band matching jervix.com .stats-band */}
      <section className="border-b border-[#0a2540]/10 bg-white">
        <div className="mx-auto grid max-w-[1320px] grid-cols-2 divide-y divide-[#0a2540]/10 md:grid-cols-4 md:divide-x md:divide-y-0">
          {[
            { value: String(clients.length).padStart(2, '0'), label: 'Active Client Demos' },
            { value: String(industries.length - 1).padStart(2, '0'), label: 'Industry Verticals' },
            { value: '100%', label: 'Dedicated /demos/:slug Routes' },
            { value: '3 Modes', label: 'Desktop, Tablet & Mobile Preview' },
          ].map((item) => (
            <div key={item.label} className="px-6 py-6">
              <div className="text-2xl font-extrabold tracking-tight text-[#0a2540]">
                {item.value}
              </div>
              <div className="mt-1 text-xs font-medium text-[#52657a]">{item.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Client Demos Directory */}
      <section id="demos" className="mx-auto max-w-[1320px] px-6 py-16 lg:py-20">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-extrabold tracking-[0.16em] text-[#2f80ed] uppercase">
              Client Demos
            </p>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#0a2540] sm:text-4xl">
              Active client pages built for{' '}
              <span className="font-serif italic font-normal text-[#2f80ed]">
                live walkthroughs.
              </span>
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#425466]">
              Select any client below to open its dedicated route, inspect responsive breakpoints,
              or copy a direct presentation URL.
            </p>
          </div>

          {/* Search Input */}
          <div className="relative w-full md:w-72">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#52657a]" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search client or industry..."
              className="w-full rounded-lg border border-[#0a2540]/15 bg-[#f8fafd] py-2.5 pl-10 pr-4 text-sm text-[#0a2540] placeholder:text-[#52657a] focus:border-[#2f80ed] focus:bg-white focus:outline-none"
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
              className={`rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                selectedIndustry === ind
                  ? 'bg-[#0a2540] text-white'
                  : 'border border-[#0a2540]/12 bg-white text-[#425466] hover:border-[#2f80ed] hover:text-[#0a2540]'
              }`}
            >
              {ind}
            </button>
          ))}
        </div>

        {/* Flat Bordered Cards Grid */}
        {filteredClients.length === 0 ? (
          <div className="mt-10 rounded-lg border border-dashed border-[#0a2540]/20 bg-[#f8fafd] p-12 text-center">
            <p className="text-sm text-[#425466]">No client demos match your current filter.</p>
            <button
              type="button"
              onClick={() => {
                setSearch('');
                setSelectedIndustry('All');
              }}
              className="mt-3 text-xs font-semibold text-[#2f80ed] hover:underline"
            >
              Reset filters
            </button>
          </div>
        ) : (
          <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredClients.map((client) => (
              <article
                key={client.slug}
                className="flex flex-col justify-between rounded-lg border border-[#0a2540]/12 bg-white p-5 transition hover:border-[#2f80ed]"
              >
                <div>
                  <DemoMiniPreview theme={client.previewTheme} clientName={client.clientName} />

                  <div className="mt-4 flex items-center justify-between gap-2">
                    <span
                      className={`rounded border px-2.5 py-0.5 text-[11px] font-semibold ${client.badgeClass}`}
                    >
                      {client.status}
                    </span>
                    <span className="text-xs font-medium text-[#52657a]">
                      {client.industry} • {client.updatedAt}
                    </span>
                  </div>

                  <h3 className="mt-3 text-lg font-bold text-[#0a2540]">{client.clientName}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#425466]">{client.tagline}</p>

                  {/* Deliverables */}
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {client.deliverables.map((tag) => (
                      <span
                        key={tag}
                        className="rounded border border-[#0a2540]/10 bg-[#f8fafd] px-2 py-0.5 text-[11px] font-medium text-[#425466]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-6 border-t border-[#0a2540]/10 pt-4">
                  <div className="mb-4 grid grid-cols-2 gap-2">
                    {client.metrics?.map((m) => (
                      <div
                        key={m.label}
                        className="rounded border border-[#0a2540]/10 bg-[#f8fafd] px-3 py-2"
                      >
                        <div className="text-[10px] font-medium text-[#52657a]">{m.label}</div>
                        <div className="text-xs font-bold text-[#0a2540] truncate">{m.value}</div>
                      </div>
                    ))}
                  </div>

                  <div className="flex items-center gap-2">
                    <Link
                      to={`/demos/${client.slug}`}
                      className="flex flex-1 items-center justify-center gap-1.5 rounded-md bg-[#0a2540] py-2.5 text-xs font-semibold text-white transition hover:bg-[#2f80ed]"
                    >
                      <span>Launch Demo</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </Link>

                    <button
                      type="button"
                      onClick={() => handleCopyLink(client.slug)}
                      title="Copy direct client URL"
                      className="inline-flex items-center justify-center rounded-md border border-[#0a2540]/15 bg-white p-2.5 text-[#425466] transition hover:border-[#2f80ed] hover:text-[#0a2540]"
                    >
                      {copiedSlug === client.slug ? (
                        <Check className="h-4 w-4 text-emerald-600" />
                      ) : (
                        <Copy className="h-4 w-4" />
                      )}
                    </button>

                    {client.isCustom && (
                      <button
                        type="button"
                        onClick={() => handleDeleteCustom(client.slug)}
                        title="Remove custom draft"
                        className="inline-flex items-center justify-center rounded-md border border-rose-200 bg-rose-50 p-2.5 text-rose-700 transition hover:bg-rose-100"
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

      {/* Capabilities List matching jervix.com .service-card rows */}
      <section id="capabilities" className="border-y border-[#0a2540]/10 bg-[#f8fafd] py-16 lg:py-20">
        <div className="mx-auto max-w-[1320px] px-6">
          <div className="max-w-2xl mb-8">
            <p className="text-xs font-extrabold tracking-[0.16em] text-[#2f80ed] uppercase">
              Capabilities
            </p>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#0a2540] sm:text-4xl">
              Structured demo engineering{' '}
              <span className="font-serif italic font-normal text-[#2f80ed]">
                for client pitches.
              </span>
            </h2>
          </div>

          <div className="border-t border-[#0a2540]/10">
            {CAPABILITY_ROWS.map(({ kicker, title, desc, icon: Icon, actionLabel, href }) => (
              <div
                key={title}
                className="grid gap-4 border-b border-[#0a2540]/10 py-6 md:grid-cols-[72px_1fr_auto] md:items-center md:gap-8"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-lg border border-[#0a2540]/10 bg-white text-[#0a2540]">
                  <Icon className="h-6 w-6 text-[#2f80ed]" />
                </div>
                <div>
                  <div className="text-[11px] font-bold tracking-wider text-[#2f80ed] uppercase">
                    {kicker}
                  </div>
                  <h3 className="mt-0.5 text-lg font-bold text-[#0a2540]">{title}</h3>
                  <p className="mt-1 max-w-2xl text-sm text-[#425466]">{desc}</p>
                </div>
                <a
                  href={href}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0a2540] hover:text-[#2f80ed] transition"
                >
                  <span>{actionLabel}</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Client-Friendly Workflow matching jervix.com .process-step */}
      <section id="process" className="mx-auto max-w-[1320px] px-6 py-16 lg:py-20">
        <div className="max-w-2xl">
          <p className="text-xs font-extrabold tracking-[0.16em] text-[#2f80ed] uppercase">
            Client-Friendly Workflow
          </p>
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#0a2540] sm:text-4xl">
            A clear process that keeps every{' '}
            <span className="font-serif italic font-normal text-[#2f80ed]">
              client demo predictable.
            </span>
          </h2>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {WORKFLOW_STEPS.map((item) => (
            <article
              key={item.step}
              className="rounded-lg border border-[#0a2540]/12 bg-white p-6 space-y-3"
            >
              <div className="flex items-center justify-between border-b border-[#0a2540]/10 pb-3">
                <span className="font-mono text-sm font-bold text-[#2f80ed]">{item.step}</span>
                <span className="text-[11px] font-semibold text-[#52657a] uppercase">Phase</span>
              </div>
              <h3 className="text-lg font-bold text-[#0a2540]">{item.title}</h3>
              <p className="text-sm leading-relaxed text-[#425466]">{item.desc}</p>
            </article>
          ))}
        </div>
      </section>

      {/* Developer / Architecture Band */}
      <section id="architecture" className="border-t border-[#0a2540]/10 bg-[#f5f9ff] py-16">
        <div className="mx-auto grid max-w-[1320px] gap-10 px-6 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6 space-y-4">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#0a2540]/12 bg-white px-3 py-1 text-xs font-semibold text-[#0a2540]">
              <Code2 className="h-3.5 w-3.5 text-[#2f80ed]" />
              <span>Modular Demo Registry</span>
            </div>
            <h2 className="text-3xl font-extrabold tracking-tight text-[#0a2540]">
              Add a New Client Demo Page in Minutes
            </h2>
            <p className="text-sm leading-relaxed text-[#425466]">
              Create a React component inside{' '}
              <code className="rounded border border-[#0a2540]/10 bg-white px-1.5 py-0.5 font-mono text-xs text-[#0a2540]">
                src/demos/
              </code>
              , register its metadata in{' '}
              <code className="rounded border border-[#0a2540]/10 bg-white px-1.5 py-0.5 font-mono text-xs text-[#0a2540]">
                src/data/clients.js
              </code>
              , and map it in{' '}
              <code className="rounded border border-[#0a2540]/10 bg-white px-1.5 py-0.5 font-mono text-xs text-[#0a2540]">
                src/demos/registry.js
              </code>
              . Or draft a live prototype directly in the browser.
            </p>
            <button
              type="button"
              onClick={() => setModalOpen(true)}
              className="inline-flex items-center gap-2 rounded-full bg-[#0a2540] px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-[#2f80ed]"
            >
              <Plus className="h-3.5 w-3.5" />
              <span>Draft a Client Demo Now</span>
            </button>
          </div>

          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-lg border border-[#0a2540]/15 bg-[#0a2540]">
              <div className="flex items-center justify-between border-b border-white/10 px-4 py-2.5">
                <span className="font-mono text-[11px] text-white/70">src/data/clients.js</span>
                <button
                  type="button"
                  onClick={handleCopySnippet}
                  className="inline-flex items-center gap-1 text-[11px] font-medium text-white/75 hover:text-white"
                >
                  {copiedCode ? (
                    <>
                      <Check className="h-3 w-3 text-emerald-300" />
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
              <pre className="overflow-x-auto p-4 font-mono text-xs leading-relaxed text-blue-100">
                <code>{ARCHITECTURE_SNIPPET}</code>
              </pre>
            </div>
          </div>
        </div>
      </section>

      {/* Navy Footer matching jervix.com (--footer-bg: #0a2540) */}
      <footer className="bg-[#0a2540] text-white">
        <div className="mx-auto max-w-[1320px] px-6 py-12">
          <div className="grid gap-8 border-b border-white/10 pb-8 md:grid-cols-12">
            <div className="md:col-span-5 space-y-3">
              <div className="inline-flex items-center gap-2 rounded-md bg-white px-2.5 py-1.5">
                <img
                  src="/images/jervix/logo.png"
                  alt="Jervix Technologies"
                  className="h-5 w-auto object-contain"
                />
              </div>
              <p className="max-w-sm text-xs leading-relaxed text-white/70">
                Jervix Technologies builds custom software, AI systems, web &amp; mobile platforms,
                and interactive client demos.
              </p>
            </div>

            <div className="md:col-span-4 space-y-2">
              <div className="text-xs font-bold uppercase tracking-wider text-white/55">
                Active Client Routes
              </div>
              <ul className="space-y-1.5 text-xs text-white/80">
                {clients.map((c) => (
                  <li key={c.slug}>
                    <Link to={`/demos/${c.slug}`} className="hover:text-[#2f80ed] transition">
                      /demos/{c.slug} — {c.clientName}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="md:col-span-3 space-y-2">
              <div className="text-xs font-bold uppercase tracking-wider text-white/55">
                Company
              </div>
              <ul className="space-y-1.5 text-xs text-white/80">
                <li>
                  <a
                    href="https://www.jervix.com/"
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-[#2f80ed] transition"
                  >
                    Official Website (jervix.com)
                  </a>
                </li>
                <li>
                  <a href="#demos" className="hover:text-[#2f80ed] transition">
                    Client Demo Directory
                  </a>
                </li>
                <li>
                  <a href="#architecture" className="hover:text-[#2f80ed] transition">
                    Developer Guide
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-6 flex flex-col items-center justify-between gap-3 text-xs text-white/55 sm:flex-row">
            <div>Jervix Technologies • Client Demo Studio</div>
            <div>New Delhi &amp; Patna • MSME Registered</div>
          </div>
        </div>
      </footer>

      {/* New Client Demo Modal (Zero Shadow, Clean Border) */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#0a2540]/45 p-4 backdrop-blur-xs">
          <div className="w-full max-w-lg rounded-xl border border-[#0a2540]/15 bg-white p-6">
            <div className="flex items-center justify-between border-b border-[#0a2540]/10 pb-4">
              <div>
                <h3 className="text-lg font-bold text-[#0a2540]">Create New Client Demo</h3>
                <p className="text-xs text-[#52657a]">
                  Generates a live{' '}
                  <code className="font-mono text-[#2f80ed]">/demos/:slug</code> page immediately.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="rounded-lg p-1 text-[#52657a] hover:bg-[#f5f9ff] hover:text-[#0a2540]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleCreateDemo} className="mt-5 space-y-4">
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-[#0a2540]">
                  Client Name
                </label>
                <input
                  required
                  value={draftName}
                  onChange={(e) => setDraftName(e.target.value)}
                  placeholder="e.g. Horizon Logistics"
                  className="w-full rounded-lg border border-[#0a2540]/15 bg-[#f8fafd] px-3.5 py-2.5 text-sm text-[#0a2540] placeholder:text-[#52657a] focus:border-[#2f80ed] focus:bg-white focus:outline-none"
                />
                {draftName && (
                  <p className="mt-1 font-mono text-[11px] text-[#2f80ed]">
                    Route: /demos/{slugify(draftName)}
                  </p>
                )}
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold text-[#0a2540]">
                  Industry
                </label>
                <input
                  required
                  value={draftIndustry}
                  onChange={(e) => setDraftIndustry(e.target.value)}
                  placeholder="e.g. Logistics, AI, FinTech, Real Estate"
                  className="w-full rounded-lg border border-[#0a2540]/15 bg-[#f8fafd] px-3.5 py-2.5 text-sm text-[#0a2540] placeholder:text-[#52657a] focus:border-[#2f80ed] focus:bg-white focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold text-[#0a2540]">
                  One-Line Value Proposition
                </label>
                <input
                  required
                  value={draftTagline}
                  onChange={(e) => setDraftTagline(e.target.value)}
                  placeholder="Autonomous freight routing & live customs visibility."
                  className="w-full rounded-lg border border-[#0a2540]/15 bg-[#f8fafd] px-3.5 py-2.5 text-sm text-[#0a2540] placeholder:text-[#52657a] focus:border-[#2f80ed] focus:bg-white focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold text-[#0a2540]">
                  Demo Modules (comma separated)
                </label>
                <input
                  value={draftDeliverables}
                  onChange={(e) => setDraftDeliverables(e.target.value)}
                  className="w-full rounded-lg border border-[#0a2540]/15 bg-[#f8fafd] px-3.5 py-2.5 text-sm text-[#0a2540] focus:border-[#2f80ed] focus:bg-white focus:outline-none"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="rounded-lg border border-[#0a2540]/15 px-4 py-2.5 text-xs font-semibold text-[#425466] hover:bg-[#f8fafd]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#0a2540] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#2f80ed] transition"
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
