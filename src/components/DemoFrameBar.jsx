import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  Check,
  ChevronDown,
  Copy,
  EyeOff,
  Monitor,
  Smartphone,
  Sparkles,
  Tablet,
} from 'lucide-react';

export default function DemoFrameBar({
  currentClient,
  allClients,
  viewport,
  setViewport,
}) {
  const navigate = useNavigate();
  const [hidden, setHidden] = useState(false);
  const [copied, setCopied] = useState(false);
  const [switcherOpen, setSwitcherOpen] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard may be unavailable in restricted contexts
    }
  };

  if (hidden) {
    return (
      <button
        type="button"
        onClick={() => setHidden(false)}
        className="fixed bottom-4 right-4 z-50 flex items-center gap-2 rounded-full border border-white/15 bg-zinc-950/90 px-3.5 py-2 text-xs font-medium text-zinc-200 shadow-2xl backdrop-blur-md transition hover:border-indigo-400/50 hover:text-white"
      >
        <Sparkles className="h-3.5 w-3.5 text-indigo-400" />
        <span>Jervix Demo Bar</span>
      </button>
    );
  }

  return (
    <div className="fixed bottom-4 left-1/2 z-50 w-[min(94vw,860px)] -translate-x-1/2">
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-white/15 bg-zinc-950/90 px-3 py-2 text-xs text-zinc-200 shadow-[0_20px_50px_rgba(0,0,0,0.65)] backdrop-blur-xl">
        {/* Left: Back to hub + Demo switcher */}
        <div className="flex items-center gap-2">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/5 px-2.5 py-1.5 font-medium text-zinc-200 transition hover:bg-white/10 hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Jervix Hub</span>
          </Link>

          <div className="relative">
            <button
              type="button"
              onClick={() => setSwitcherOpen((o) => !o)}
              className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-3 py-1.5 font-medium text-white transition hover:bg-white/10"
            >
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
              <span>{currentClient.clientName}</span>
              <span className="hidden text-zinc-400 sm:inline">• {currentClient.industry}</span>
              <ChevronDown className="h-3.5 w-3.5 text-zinc-400" />
            </button>

            {switcherOpen && (
              <div className="absolute bottom-full left-0 mb-2 w-64 overflow-hidden rounded-xl border border-white/15 bg-zinc-950/95 p-1.5 shadow-2xl backdrop-blur-xl">
                <div className="px-2.5 py-1 text-[10px] font-semibold tracking-wider text-zinc-500 uppercase">
                  Switch Client Demo
                </div>
                {allClients.map((client) => {
                  const active = client.slug === currentClient.slug;
                  return (
                    <button
                      key={client.slug}
                      type="button"
                      onClick={() => {
                        setSwitcherOpen(false);
                        navigate(`/demos/${client.slug}`);
                      }}
                      className={`flex w-full items-center justify-between rounded-lg px-2.5 py-2 text-left text-xs transition ${
                        active
                          ? 'bg-indigo-500/20 text-white'
                          : 'text-zinc-300 hover:bg-white/5 hover:text-white'
                      }`}
                    >
                      <div>
                        <div className="font-medium">{client.clientName}</div>
                        <div className="text-[10px] text-zinc-400">{client.industry}</div>
                      </div>
                      {active && <Check className="h-3.5 w-3.5 text-indigo-400" />}
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        {/* Center: Viewport preview toggle */}
        <div className="hidden items-center gap-1 rounded-xl border border-white/10 bg-white/[0.03] p-0.5 md:flex">
          {[
            { id: 'desktop', label: 'Desktop', icon: Monitor },
            { id: 'tablet', label: 'Tablet', icon: Tablet },
            { id: 'mobile', label: 'Mobile', icon: Smartphone },
          ].map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              type="button"
              onClick={() => setViewport(id)}
              title={`${label} preview`}
              className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-[11px] font-medium transition ${
                viewport === id
                  ? 'bg-white text-zinc-950 shadow-sm'
                  : 'text-zinc-400 hover:text-zinc-100'
              }`}
            >
              <Icon className="h-3.5 w-3.5" />
              <span>{label}</span>
            </button>
          ))}
        </div>

        {/* Right: Copy share link + Hide bar */}
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/5 px-2.5 py-1.5 font-medium text-zinc-200 transition hover:bg-white/10"
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5 text-emerald-400" />
                <span className="text-emerald-300">Copied</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Copy Link</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => setHidden(true)}
            title="Minimize demo bar"
            className="inline-flex items-center justify-center rounded-xl border border-white/10 bg-white/5 p-1.5 text-zinc-400 transition hover:bg-white/10 hover:text-white"
          >
            <EyeOff className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
