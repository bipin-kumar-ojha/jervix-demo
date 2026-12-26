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
        className="fixed bottom-4 right-4 z-50 flex items-center gap-2 rounded-full border border-[#0a2540]/15 bg-white px-3.5 py-2 text-xs font-semibold text-[#0a2540] transition hover:border-[#2f80ed]"
      >
        <span className="h-2 w-2 rounded-full bg-[#2f80ed]" />
        <span>Jervix Demo Bar</span>
      </button>
    );
  }

  return (
    <div className="fixed bottom-4 left-1/2 z-50 w-[min(94vw,860px)] -translate-x-1/2">
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#0a2540]/15 bg-white/95 px-3 py-2 text-xs text-[#0a2540] backdrop-blur-md">
        {/* Left: Back to hub + Demo switcher */}
        <div className="flex items-center gap-2">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#0a2540]/12 bg-[#f5f9ff] px-2.5 py-1.5 font-semibold text-[#0a2540] transition hover:border-[#2f80ed]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Jervix Hub</span>
          </Link>

          <div className="relative">
            <button
              type="button"
              onClick={() => setSwitcherOpen((o) => !o)}
              className="inline-flex items-center gap-2 rounded-lg border border-[#0a2540]/12 bg-white px-3 py-1.5 font-semibold text-[#0a2540] transition hover:border-[#2f80ed]"
            >
              <span className="h-2 w-2 rounded-full bg-[#2f80ed]" />
              <span>{currentClient.clientName}</span>
              <span className="hidden text-[#52657a] font-normal sm:inline">
                • {currentClient.industry}
              </span>
              <ChevronDown className="h-3.5 w-3.5 text-[#52657a]" />
            </button>

            {switcherOpen && (
              <div className="absolute bottom-full left-0 mb-2 w-64 overflow-hidden rounded-xl border border-[#0a2540]/15 bg-white p-1.5">
                <div className="px-2.5 py-1 text-[10px] font-bold tracking-wider text-[#52657a] uppercase">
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
                          ? 'bg-[#f0f6ff] font-semibold text-[#0a2540]'
                          : 'text-[#425466] hover:bg-[#f8fafd] hover:text-[#0a2540]'
                      }`}
                    >
                      <div>
                        <div className="font-semibold">{client.clientName}</div>
                        <div className="text-[10px] text-[#52657a]">{client.industry}</div>
                      </div>
                      {active && <Check className="h-3.5 w-3.5 text-[#2f80ed]" />}
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        {/* Center: Viewport preview toggle */}
        <div className="hidden items-center gap-1 rounded-lg border border-[#0a2540]/12 bg-[#f8fafd] p-0.5 md:flex">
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
              className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1 text-[11px] font-semibold transition ${
                viewport === id
                  ? 'bg-[#0a2540] text-white'
                  : 'text-[#52657a] hover:text-[#0a2540]'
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
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#0a2540]/12 bg-white px-2.5 py-1.5 font-semibold text-[#0a2540] transition hover:border-[#2f80ed]"
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5 text-emerald-600" />
                <span className="text-emerald-700">Copied</span>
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
            className="inline-flex items-center justify-center rounded-lg border border-[#0a2540]/12 bg-white p-1.5 text-[#52657a] transition hover:border-[#2f80ed] hover:text-[#0a2540]"
          >
            <EyeOff className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
