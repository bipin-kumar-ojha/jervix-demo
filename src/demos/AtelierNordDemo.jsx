import React, { useState } from 'react';
import { Check, Minus, Plus, ShoppingBag, X } from 'lucide-react';

const FINISHES = [
  { id: 'bronze', name: 'Brushed Bronze', swatch: 'bg-amber-300', priceDelta: 0 },
  { id: 'titanium', name: 'Anodized Titanium', swatch: 'bg-zinc-400', priceDelta: 120 },
  { id: 'obsidian', name: 'Matte Obsidian', swatch: 'bg-stone-800', priceDelta: 180 },
];

const TEMPS = [
  { id: '2400k', label: '2400K Candle', glow: 'shadow-[0_0_90px_rgba(251,191,36,0.55)] bg-amber-200' },
  { id: '2700k', label: '2700K Warm', glow: 'shadow-[0_0_90px_rgba(253,230,138,0.55)] bg-amber-100' },
  { id: '3000k', label: '3000K Gallery', glow: 'shadow-[0_0_90px_rgba(224,231,255,0.55)] bg-indigo-50' },
];

export default function AtelierNordDemo() {
  const [finish, setFinish] = useState(FINISHES[0]);
  const [temp, setTemp] = useState(TEMPS[1]);
  const [bagOpen, setBagOpen] = useState(false);
  const [cart, setCart] = useState([
    {
      id: 'kuro-bronze-2700k',
      name: 'Kuro Pendant No. 3',
      meta: 'Brushed Bronze • 2700K Warm',
      price: 1480,
      qty: 1,
    },
  ]);

  const unitPrice = 1480 + finish.priceDelta;
  const totalCount = cart.reduce((acc, item) => acc + item.qty, 0);
  const subtotal = cart.reduce((acc, item) => acc + item.price * item.qty, 0);

  const addCurrentConfig = () => {
    const id = `kuro-${finish.id}-${temp.id}`;
    const meta = `${finish.name} • ${temp.label}`;
    setCart((prev) => {
      const existing = prev.find((i) => i.id === id);
      if (existing) {
        return prev.map((i) => (i.id === id ? { ...i, qty: i.qty + 1 } : i));
      }
      return [...prev, { id, name: 'Kuro Pendant No. 3', meta, price: unitPrice, qty: 1 }];
    });
    setBagOpen(true);
  };

  const updateQty = (id, delta) => {
    setCart((prev) =>
      prev
        .map((item) => (item.id === id ? { ...item, qty: item.qty + delta } : item))
        .filter((item) => item.qty > 0)
    );
  };

  return (
    <div className="min-h-screen bg-[#0D0D12] text-zinc-100 pb-24">
      {/* Header */}
      <header className="sticky top-0 z-30 border-b border-white/10 bg-[#0D0D12]/85 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <span className="text-sm font-semibold tracking-[0.25em] uppercase text-white">
            Atelier Nord
          </span>
          <div className="hidden gap-8 text-xs tracking-widest text-zinc-400 uppercase sm:flex">
            <span>Luminaires</span>
            <span>Bespoke</span>
            <span>Showrooms</span>
          </div>
          <button
            type="button"
            onClick={() => setBagOpen(true)}
            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-medium text-white hover:bg-white/10"
          >
            <ShoppingBag className="h-3.5 w-3.5" />
            <span>Bag ({totalCount})</span>
          </button>
        </div>
      </header>

      {/* Main Configurator Stage */}
      <main className="mx-auto max-w-6xl px-6 py-16">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
          {/* Light Preview Canvas */}
          <div className="lg:col-span-7">
            <div className="relative flex h-[440px] flex-col items-center justify-center overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-b from-[#171723] to-[#0B0B0F] p-8">
              <div className="absolute top-5 left-5 text-[11px] font-mono text-zinc-400">
                COLLECTION 04 // {finish.name.toUpperCase()}
              </div>
              <div className="h-24 w-0.5 bg-zinc-700" />
              <div className="h-4 w-24 rounded-t-full border border-white/15 bg-zinc-800" />
              <div className={`h-24 w-24 rounded-full transition-all duration-500 ${temp.glow}`} />
              <div className="mt-10 text-xs text-zinc-400">
                Live Illumination Preview • {temp.label}
              </div>
            </div>
          </div>

          {/* Configurator Controls */}
          <div className="lg:col-span-5 space-y-7">
            <div>
              <div className="text-xs font-medium tracking-widest text-indigo-300 uppercase">
                Architectural Pendant
              </div>
              <h1 className="mt-2 text-4xl font-semibold tracking-tight text-white">
                Kuro Pendant No. 3
              </h1>
              <div className="mt-2 text-2xl font-light text-zinc-200">
                ${unitPrice.toLocaleString()}
              </div>
              <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                Machined from solid aerospace billet with hand-blown opal glass diffuser and
                stepless DALI dimming.
              </p>
            </div>

            {/* Finish Selector */}
            <div>
              <div className="mb-2.5 flex justify-between text-xs">
                <span className="text-zinc-400 uppercase tracking-wider">Metal Finish</span>
                <span className="font-medium text-white">{finish.name}</span>
              </div>
              <div className="grid grid-cols-3 gap-2.5">
                {FINISHES.map((f) => (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => setFinish(f)}
                    className={`flex items-center gap-2 rounded-xl border px-3 py-2.5 text-xs transition ${
                      finish.id === f.id
                        ? 'border-white bg-white/10 text-white'
                        : 'border-white/10 bg-white/[0.02] text-zinc-400 hover:border-white/25'
                    }`}
                  >
                    <span className={`h-3.5 w-3.5 rounded-full border border-white/30 ${f.swatch}`} />
                    <span className="truncate">{f.name.split(' ')[1]}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Color Temp Selector */}
            <div>
              <div className="mb-2.5 text-xs text-zinc-400 uppercase tracking-wider">
                Color Temperature
              </div>
              <div className="grid grid-cols-3 gap-2.5">
                {TEMPS.map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setTemp(t)}
                    className={`rounded-xl border px-3 py-2.5 text-xs font-medium transition ${
                      temp.id === t.id
                        ? 'border-indigo-400 bg-indigo-500/20 text-white'
                        : 'border-white/10 bg-white/[0.02] text-zinc-400 hover:border-white/25'
                    }`}
                  >
                    {t.label}
                  </button>
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={addCurrentConfig}
              className="w-full rounded-xl bg-white py-3.5 text-sm font-semibold text-zinc-950 transition hover:bg-zinc-200"
            >
              Add Configured Piece — ${unitPrice.toLocaleString()}
            </button>
          </div>
        </div>
      </main>

      {/* Slide-Over Bag Drawer */}
      {bagOpen && (
        <div className="fixed inset-0 z-50 flex justify-end bg-black/70 backdrop-blur-sm">
          <div className="flex h-full w-full max-w-md flex-col justify-between border-l border-white/10 bg-[#111117] p-6">
            <div>
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <h2 className="text-lg font-semibold text-white">Your Specification Bag</h2>
                <button
                  type="button"
                  onClick={() => setBagOpen(false)}
                  className="rounded-lg p-1 text-zinc-400 hover:bg-white/10 hover:text-white"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="mt-5 space-y-4">
                {cart.length === 0 ? (
                  <p className="text-sm text-zinc-400">Your specification bag is empty.</p>
                ) : (
                  cart.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.03] p-4"
                    >
                      <div>
                        <div className="text-sm font-medium text-white">{item.name}</div>
                        <div className="text-xs text-zinc-400">{item.meta}</div>
                        <div className="mt-1 text-xs font-semibold text-indigo-300">
                          ${(item.price * item.qty).toLocaleString()}
                        </div>
                      </div>
                      <div className="flex items-center gap-2 rounded-lg border border-white/10 px-2 py-1">
                        <button
                          type="button"
                          onClick={() => updateQty(item.id, -1)}
                          className="text-zinc-400 hover:text-white"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="text-xs font-medium w-4 text-center">{item.qty}</span>
                        <button
                          type="button"
                          onClick={() => updateQty(item.id, 1)}
                          className="text-zinc-400 hover:text-white"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>

            <div className="border-t border-white/10 pt-5 space-y-4">
              <div className="flex justify-between text-sm">
                <span className="text-zinc-400">Estimated Subtotal</span>
                <span className="font-semibold text-white">${subtotal.toLocaleString()}</span>
              </div>
              <button
                type="button"
                onClick={() => setBagOpen(false)}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-500 py-3 text-sm font-semibold text-white hover:bg-indigo-400 transition"
              >
                <Check className="h-4 w-4" />
                <span>Request Trade Quote</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
