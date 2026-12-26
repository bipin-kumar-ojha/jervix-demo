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
    slug: 'fitknockk',
    clientName: 'FitKnockk',
    tagline:
      'Find your real-life gym, running, exercise & garden gup-shup partner—launching this winter.',
    industry: 'Fitness & Social App',
    status: 'Winter Launch (10 Days)',
    updatedAt: 'Dec 2026',
    badgeClass: 'bg-[#fdf2f7] text-[#be185d] border-[#e11d74]/25',
    previewTheme: 'pink',
    deliverables: ['App Launch Home Page', '4 Partner Modes', 'Early-Access Waitlist'],
    metrics: [
      { label: 'Launch Window', value: '10 Days' },
      { label: 'Partner Modes', value: '4 Activities' },
    ],
    summary:
      'Vibrant rose-pink and charcoal winter launch page for FitKnockk featuring live app mockup, partner activity showcase, and waitlist registration.',
  },
  {
    slug: 'vimal-innovative',
    clientName: 'Vimal Innovative',
    tagline:
      'Turning disability into mobility — custom DivyaRath side-wheel two-wheeler kits & mobility aids.',
    industry: 'Mobility & MedTech',
    status: 'Client Redesign',
    updatedAt: 'Dec 2026',
    badgeClass: 'bg-[#eef9fa] text-[#0e7490] border-[#0891b2]/25',
    previewTheme: 'orange',
    deliverables: ['Redesigned Home Page', '9-Brand DivyaRath Finder', 'Fitment Quote Flow'],
    metrics: [
      { label: 'Fitment Designs', value: '50+ Models' },
      { label: 'Pan-India Reach', value: '7,500+ Riders' },
    ],
    summary:
      'Modern redesign of vimalinnovative.in featuring an interactive 9-brand DivyaRath model compatibility finder, real product photography, and instant fitment quote flow.',
  },
  {
    slug: 'veloce-pay',
    clientName: 'Veloce Pay',
    tagline: 'Global B2B treasury & instant multi-currency settlement platform.',
    industry: 'FinTech',
    status: 'Live Demo',
    updatedAt: 'Dec 2026',
    badgeClass: 'bg-emerald-50 text-emerald-800 border-emerald-200',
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
    badgeClass: 'bg-amber-50 text-amber-800 border-amber-200',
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
    badgeClass: 'bg-[#f8fafd] text-[#0a2540] border-[#0a2540]/15',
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
