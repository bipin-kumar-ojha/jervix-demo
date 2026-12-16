/**
 * Central Registry of Client Demo Pages
 * -------------------------------------
 * To add a new client demo:
 * 1. Create a folder/component under `src/demos/<ClientDemo>.jsx`
 * 2. Register its metadata below with a unique `slug`
 * 3. Map the `slug` in `src/demos/registry.js`
 */
export const CLIENTS = [
  {
    slug: 'veloce-pay',
    clientName: 'Veloce Pay',
    tagline: 'Global B2B treasury & instant multi-currency settlement platform.',
    industry: 'FinTech',
    status: 'Live Demo',
    updatedAt: 'Dec 2026',
    accentFrom: 'from-emerald-400',
    accentTo: 'to-cyan-400',
    badgeClass: 'bg-emerald-500/10 text-emerald-300 border-emerald-500/25',
    previewTheme: 'emerald',
    deliverables: ['Landing Page', 'Yield & FX Calculator', 'Onboarding Flow'],
    metrics: [
      { label: 'Conversion Lift', value: '+38%' },
      { label: 'Interactive Modules', value: '4' },
    ],
    summary:
      'Built to demonstrate real-time FX conversion, treasury yield projections, and self-serve enterprise onboarding.',
  },
  {
    slug: 'lumina-clinic',
    clientName: 'Lumina Health',
    tagline: 'Modern concierge longevity & preventive diagnostics clinic experience.',
    industry: 'Healthcare',
    status: 'Interactive Prototype',
    updatedAt: 'Dec 2026',
    accentFrom: 'from-amber-300',
    accentTo: 'to-rose-300',
    badgeClass: 'bg-amber-500/10 text-amber-300 border-amber-500/25',
    previewTheme: 'amber',
    deliverables: ['Editorial Landing', 'Appointment Scheduler', 'Care Pathways'],
    metrics: [
      { label: 'Booking Flow', value: '3 Steps' },
      { label: 'Specialists', value: '4 Profiles' },
    ],
    summary:
      'Designed for patient trust with calm editorial typography, interactive specialist filtering, and instant slot booking.',
  },
  {
    slug: 'atelier-nord',
    clientName: 'Atelier Nord',
    tagline: 'Architectural lighting studio & custom fixture configurator storefront.',
    industry: 'Luxury Retail',
    status: 'Live Demo',
    updatedAt: 'Dec 2026',
    accentFrom: 'from-indigo-400',
    accentTo: 'to-violet-400',
    badgeClass: 'bg-indigo-500/10 text-indigo-300 border-indigo-500/25',
    previewTheme: 'indigo',
    deliverables: ['Flagship Storefront', 'Finish Configurator', 'Slide-Over Bag'],
    metrics: [
      { label: 'SKU Variants', value: '12 Combos' },
      { label: 'Cart Experience', value: 'Live Drawer' },
    ],
    summary:
      'Showcases bespoke material swatches, color-temperature lighting preview, and a frictionless checkout drawer.',
  },
];

export const INDUSTRIES = ['All', ...new Set(CLIENTS.map((c) => c.industry))];
