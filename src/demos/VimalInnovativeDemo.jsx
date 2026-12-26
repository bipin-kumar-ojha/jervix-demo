import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  Award,
  CheckCircle2,
  ChevronDown,
  Compass,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  PlayCircle,
  Quote,
  ShieldCheck,
  Sliders,
  Sparkles,
  Star,
  Truck,
  Wrench,
  X,
} from 'lucide-react';

const SIGNATURE_EDITIONS = [
  {
    id: 'executive-scooter',
    code: '01',
    shortLabel: 'Executive Scooter',
    segment: 'Scooter Retrofits',
    title: 'DivyaRath Executive Scooter',
    tagline: 'Effortless daily poise for India’s most trusted scooters.',
    description:
      'Engineered for Honda Activa, TVS Jupiter, and Suzuki Access. Twin brushed-alloy rear outriggers paired with dual hydraulic coil-over shocks deliver silent, zero-weld balance on every turn.',
    image: '/images/vimal/ai-hero-scooter.jpg',
    imagePos: 'object-[68%_center]',
    highlights: [
      { label: 'Suspension', value: 'Dual hydraulic coil-over dampers' },
      { label: 'Installation', value: 'Zero-weld OEM clamp bracket' },
      { label: 'Platforms', value: 'Activa, Jupiter, Access & Maestro' },
    ],
  },
  {
    id: 'grand-cruiser',
    code: '02',
    shortLabel: 'Grand Cruiser 350',
    segment: 'Cruiser & Motorcycle',
    title: 'Grand Cruiser 350 Stabilizer',
    tagline: 'Command the open road with 350cc authority and three-wheel composure.',
    description:
      'Built for Royal Enfield Classic, Hunter, Meteor, and commuter motorcycles. A reinforced thick-gauge tubular subframe and wide-track rear outriggers tame highway torque and uneven tarmac alike.',
    image: '/images/vimal/ai-cruiser-kit.jpg',
    imagePos: 'object-center',
    highlights: [
      { label: 'Chassis', value: 'Heavy-gauge tubular steel frame' },
      { label: 'Comfort', value: 'Integrated pillion & rider backrest' },
      { label: 'Platforms', value: 'Royal Enfield 350, Hero & Bajaj' },
    ],
  },
  {
    id: 'electric-ev',
    code: '03',
    shortLabel: 'Zero-Emission EV',
    segment: 'Electric Mobility',
    title: 'DivyaRath Electric Edition',
    tagline: 'Whisper-quiet electric commuting, stabilized without compromise.',
    description:
      'Custom-calibrated for Bajaj Chetak Electric, TVS iQube, and modern EV scooters. Modular side-mounting geometry keeps battery enclosures untouched while delivering effortless urban agility.',
    image: '/images/vimal/ai-ev-kit.jpg',
    imagePos: 'object-center',
    highlights: [
      { label: 'Architecture', value: 'Zero-interference EV battery mount' },
      { label: 'Handling', value: 'Low-drag independent alloy hubs' },
      { label: 'Platforms', value: 'Chetak EV, iQube & Urban EVs' },
    ],
  },
  {
    id: 'orthopedic-comfort',
    code: '04',
    shortLabel: 'Orthopedic Comfort',
    segment: 'Bespoke Comfort',
    title: 'Orthopedic Bespoke Edition',
    tagline: 'Tailored seating ergonomics, posture support, and custom hand controls.',
    description:
      'Commissioned individually around the rider. Features a high-back stitched leather orthopedic seat, secure multi-point safety belt, dual suspension, and optional left/right hand-brake adaptation.',
    image: '/images/vimal/ai-ortho-kit.jpg',
    imagePos: 'object-center',
    highlights: [
      { label: 'Seating', value: 'High-back orthopedic leather seat' },
      { label: 'Safety', value: 'Integrated harness & heavy frame' },
      { label: 'Controls', value: 'Custom hand-brake & canopy ready' },
    ],
  },
];

const BRANDS = [
  {
    id: 'honda',
    name: 'Honda DivyaRath',
    short: 'Honda',
    type: 'Scooter & Motorcycle Kits',
    image: '/images/vimal/ai-hero-scooter.jpg',
    imagePos: 'object-[68%_center]',
    models: ['Activa 6G / 125', 'Dio 110 / 125', 'Shine 125', 'SP 125', 'Unicorn'],
    highlight:
      'Precision-engineered rear swingarm clamps with dual hydraulic shock dampers for effortless daily balance.',
    specBadge: 'ARAI Approved Fitment',
    specs: {
      suspension: 'Dual Hydraulic Coil-Over',
      chassis: 'Zero-Weld Bolt-On Bracket',
      finish: 'Anti-Rust Powder Coat',
      dispatch: 'Pan-India (28 States)',
    },
  },
  {
    id: 'tvs',
    name: 'TVS DivyaRath',
    short: 'TVS',
    type: 'Scooter, Moped & Bike Kits',
    image: '/images/vimal/ai-ortho-kit.jpg',
    imagePos: 'object-center',
    models: ['Jupiter 110 / 125', 'XL100 Heavy Duty', 'NTORQ 125', 'Raider 125', 'Apache RTR'],
    highlight:
      'India’s most popular utility and commuter conversions with reinforced rear axle balance and orthopedic seating options.',
    specBadge: 'Heavy-Duty Frame',
    specs: {
      suspension: 'Independent Twin Damper',
      chassis: 'Reinforced Tubular Steel',
      finish: 'Dual-Coat Matte Slate',
      dispatch: 'Pan-India (28 States)',
    },
  },
  {
    id: 'suzuki',
    name: 'Suzuki DivyaRath',
    short: 'Suzuki',
    type: 'Scooter & Commuter Kits',
    image: '/images/vimal/ai-ev-kit.jpg',
    imagePos: 'object-center',
    models: ['Access 125', 'Burgman Street', 'Avenis 125', 'Gixxer 150'],
    highlight:
      'Low-vibration side-wheel geometry tailored for smooth urban cornering and confident braking stability.',
    specBadge: 'Zero-Weld Bolt-On',
    specs: {
      suspension: 'Tuned Urban Coil Shocks',
      chassis: 'Direct Frame Clamp',
      finish: 'OEM-Match Powder Coat',
      dispatch: 'Pan-India (28 States)',
    },
  },
  {
    id: 'hero',
    name: 'Hero DivyaRath',
    short: 'Hero',
    type: 'Commuter & Scooter Kits',
    image: '/images/vimal/ai-cruiser-kit.jpg',
    imagePos: 'object-center',
    models: ['Splendor+ / XTEC', 'HF Deluxe', 'Pleasure+ XTEC', 'Destini 125', 'Passion Pro'],
    highlight:
      'Lightweight high-tensile tubular steel attachment built for daily rural highways and city commutes.',
    specBadge: 'All-Terrain Ready',
    specs: {
      suspension: 'Heavy-Load Twin Shocks',
      chassis: 'High-Tensile Steel Subframe',
      finish: 'Weather-Shield Coat',
      dispatch: 'Pan-India (28 States)',
    },
  },
  {
    id: 'bajaj',
    name: 'Bajaj DivyaRath',
    short: 'Bajaj',
    type: 'Motorcycle & Chetak EV Kits',
    image: '/images/vimal/ai-ev-kit.jpg',
    imagePos: 'object-center',
    models: ['Chetak Electric', 'Platina 100 / 110', 'Pulsar 125 / 150', 'CT 110X'],
    highlight:
      'Balanced twin-wheel rear assembly engineered cleanly for both Chetak Electric scooters and commuter motorcycles.',
    specBadge: 'EV & ICE Compatible',
    specs: {
      suspension: 'Balanced EV/ICE Shocks',
      chassis: 'Modular Alloy & Steel',
      finish: 'Obsidian Matte Coat',
      dispatch: 'Pan-India (28 States)',
    },
  },
  {
    id: 'mahindra',
    name: 'Mahindra DivyaRath',
    short: 'Mahindra',
    type: 'Scooter Retrofits',
    image: '/images/vimal/ai-hero-scooter.jpg',
    imagePos: 'object-[68%_center]',
    models: ['Gusto 110 / 125', 'Duro DZ', 'Rodeo RZ', 'Centuro'],
    highlight:
      'Custom-calibrated mounting brackets built specifically for Mahindra two-wheeler chassis geometry.',
    specBadge: 'Direct Bolt-On',
    specs: {
      suspension: 'Dual Hydraulic Shocks',
      chassis: 'Zero-Drill Clamp Fitment',
      finish: 'Anti-Corrosion Finish',
      dispatch: 'Pan-India (28 States)',
    },
  },
  {
    id: 'royal-enfield',
    name: 'Royal Enfield DivyaRath',
    short: 'Royal Enfield',
    type: 'Cruiser Heavy-Duty Kits',
    image: '/images/vimal/ai-cruiser-kit.jpg',
    imagePos: 'object-center',
    models: ['Hunter 350', 'Classic 350', 'Bullet 350', 'Meteor 350'],
    highlight:
      'Extra-thick gauge steel frame and wide-track alloy wheels engineered specifically for 350cc cruiser torque.',
    specBadge: 'Heavy Cruiser Spec',
    specs: {
      suspension: 'Cruiser Heavy-Duty Coils',
      chassis: 'Thick-Gauge Tubular Frame',
      finish: 'Midnight & Chrome Spec',
      dispatch: 'Pan-India (28 States)',
    },
  },
  {
    id: 'yamaha',
    name: 'Yamaha DivyaRath',
    short: 'Yamaha',
    type: 'Scooter & Sport Commuter Kits',
    image: '/images/vimal/ai-ev-kit.jpg',
    imagePos: 'object-center',
    models: ['Fascino 125', 'RayZR 125', 'FZ-S FI', 'FZ-X'],
    highlight:
      'Compact aerodynamic side-wheel support preserving nimble handling, lean balance, and ground clearance.',
    specBadge: 'Sport-Balanced Kit',
    specs: {
      suspension: 'Progressive Coil Shocks',
      chassis: 'Precision Alloy Bracket',
      finish: 'Satin Charcoal Finish',
      dispatch: 'Pan-India (28 States)',
    },
  },
  {
    id: 'vimal',
    name: 'Vimal DivyaRath',
    short: 'Vimal Special',
    type: 'Specially Designed Mobility Vehicles',
    image: '/images/vimal/ai-ortho-kit.jpg',
    imagePos: 'object-center',
    models: ['Orthopedic High-Back Build', 'Canopy All-Weather Scooter', 'Custom Hand-Control EV'],
    highlight:
      'Turnkey specially designed two-wheelers featuring padded orthopedic seating, safety harnesses, and hand-operated brakes.',
    specBadge: 'Bespoke Rehab Build',
    specs: {
      suspension: 'Comfort-Tuned Twin Coils',
      chassis: 'Custom Ergonomic Frame',
      finish: 'Bespoke Trim & Harness',
      dispatch: 'Pan-India (28 States)',
    },
  },
];

const SAFETY_PILLARS = [
  {
    num: '01',
    title: 'ARAI-Approved Track Geometry',
    desc: 'Every rear axle width and camber angle is calibrated so the vehicle stays planted during sharp city turns and highway braking.',
  },
  {
    num: '02',
    title: 'Dual Hydraulic Coil-Over Shocks',
    desc: 'Independent left and right shock absorbers isolate uneven roads, potholes, and speed breakers without jolting the rider.',
  },
  {
    num: '03',
    title: 'Zero-Weld Reversible Architecture',
    desc: 'Precision brackets bolt directly onto factory frame points—preserving structural integrity and 100% vehicle resale value.',
  },
  {
    num: '04',
    title: 'Monsoon-Proof Powder Coating',
    desc: 'Multi-layer anti-corrosion treatment protects tubular steel joints and wheel hubs across coastal humidity and monsoon seasons.',
  },
];

const BESPOKE_ADAPTATIONS = [
  {
    tag: 'Control Customization',
    title: 'Left or Right Hand-Brake Relocation',
    desc: 'Rear foot-brake and clutch controls seamlessly relocated to ergonomic handlebar levers tailored for single-hand or upper-limb operation.',
  },
  {
    tag: 'Posture & Support',
    title: 'Orthopedic High-Back Seats & Harnesses',
    desc: 'High-density contoured leatherette backrests, padded side armrests, and quick-release safety belts built for long-distance comfort.',
  },
  {
    tag: 'All-Season Comfort',
    title: 'Weather Canopy & Rear Storage Trunks',
    desc: 'Lightweight aerodynamic sun-and-rain canopies paired with lockable rear utility boxes for business, work, or daily errands.',
  },
  {
    tag: 'Step-Through Access',
    title: 'Wide Anti-Slip Footboards & Side Rails',
    desc: 'Extended textured steel footplates and sturdy grab rails that make mounting and dismounting effortless without assistance.',
  },
];

const MOTIVATIONAL_QUOTES = [
  {
    number: '01',
    theme: 'Sovereign Freedom',
    quote:
      'True luxury is never defined by what holds you back—it is defined by the freedom to arrive anywhere, on your own terms.',
    caption: 'Crafted for riders who refuse to wait on anyone else’s schedule.',
  },
  {
    number: '02',
    theme: 'Unmatched Pride',
    quote:
      'You are not adapting to the road. Your machine is engineered around your strength—so every mile belongs uniquely to you.',
    caption: 'Bespoke balance, dignified posture, and effortless poise in every turn.',
  },
  {
    number: '03',
    theme: 'Quiet Confidence',
    quote:
      'Limits are simply engineering challenges waiting for precision, respect, and a fearless spirit ready to move forward.',
    caption: 'Empowering 7,500+ Divyang journeys across 28 Indian states.',
  },
];

const RIDER_STORIES = [
  {
    name: 'Rajesh Verma',
    city: 'Lucknow, Uttar Pradesh',
    vehicle: 'Honda Activa 6G • Executive Kit',
    story:
      '“Fitting the DivyaRath kit onto my Activa gave me back my daily 18 km commute to work. There is zero wobble on speed breakers and my local mechanic installed it in under two hours.”',
  },
  {
    name: 'Amit Kulkarni',
    city: 'Pune, Maharashtra',
    vehicle: 'Royal Enfield Classic 350 • Cruiser Spec',
    story:
      '“I never imagined riding a 350cc cruiser comfortably again. Vimal Innovative’s heavy-gauge side-wheel kit feels rock solid even at highway cruising speeds.”',
  },
  {
    name: 'Sunita Sharma',
    city: 'Jaipur, Rajasthan',
    vehicle: 'Bajaj Chetak EV • Electric Edition',
    story:
      '“Delivered right to Jaipur with video guidance. The electric scooter runs silently, the orthopedic backrest supports my spine, and I ride independently every morning.”',
  },
];

const CLINICAL_AIDS = [
  {
    tag: 'Lightweight Support',
    title: 'Ergonomic Forearm & Underarm Crutches',
    desc: 'Aircraft-grade anodized aluminum shafts with contoured soft-touch cuffs and non-slip high-grip rubber ferrules.',
  },
  {
    tag: 'Everyday Stability',
    title: 'Foldable Precision Walkers',
    desc: 'One-click height adjustment and compact folding geometry engineered for effortless home, clinic, and travel mobility.',
  },
  {
    tag: 'Tailored Alignment',
    title: 'Custom Orthopedic Callipers',
    desc: 'Individually measured supportive braces crafted for posture alignment, joint protection, and all-day comfort.',
  },
];

const FAQS = [
  {
    q: 'Will installing a DivyaRath side-wheel kit require cutting or welding my scooter?',
    a: 'No. Every DivyaRath kit uses precision-engineered bolt-on clamps designed for your specific vehicle model. There is zero drilling or welding, so your factory chassis stays intact and the kit can be removed anytime.',
  },
  {
    q: 'Do you ship kits outside Kanpur and Uttar Pradesh?',
    a: 'Yes. We dispatch customized DivyaRath kits across all 28 Indian states via insured transport, complete with fasteners, step-by-step installation video guides, and live phone support for your local mechanic.',
  },
  {
    q: 'Are electric scooters like Bajaj Chetak EV and TVS iQube supported?',
    a: 'Yes. Our Electric Edition brackets are engineered specifically around EV battery housings and hub motors so charging ports and ground clearance remain unaffected.',
  },
  {
    q: 'Can you customize hand-brakes, backrests, or seating for specific needs?',
    a: 'Absolutely. We specialize in bespoke adaptations—including left/right hand-brake relocation, orthopedic high-back seats with safety belts, canopies, and custom footboard extensions.',
  },
  {
    q: 'What certifications and quality checks back Vimal Innovative kits?',
    a: 'Our designs and manufacturing follow ISO 9001:2015 and ARAI-approved specifications, backed by over 30 years of mobility engineering heritage and 7,500+ riders across India.',
  },
];

const WHATSAPP_NUMBER = '919616278990';

function buildWhatsAppUrl(heading, fields) {
  const lines = [
    heading,
    ...fields.filter(([, val]) => val && String(val).trim()).map(([k, val]) => `• ${k}: ${String(val).trim()}`),
  ].join('\n');
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines)}`;
}

function WhatsAppGlyph({ className = 'h-4 w-4' }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.5 0 .16 5.34.16 11.9c0 2.1.55 4.15 1.6 5.96L0 24l6.33-1.66a11.87 11.87 0 0 0 5.73 1.46h.01c6.56 0 11.9-5.34 11.9-11.9 0-3.18-1.24-6.16-3.45-8.42ZM12.07 21.8h-.01a9.86 9.86 0 0 1-5.03-1.38l-.36-.21-3.76.99 1-3.66-.24-.38a9.86 9.86 0 0 1-1.51-5.26c0-5.45 4.44-9.89 9.9-9.89 2.64 0 5.13 1.03 7 2.9a9.83 9.83 0 0 1 2.9 7c0 5.46-4.44 9.9-9.89 9.9Zm5.42-7.4c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.76-1.66-2.06-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.22 3.08.15.2 2.1 3.21 5.09 4.5.71.31 1.27.49 1.7.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35Z" />
    </svg>
  );
}

const STATS = [
  { value: '50+', label: 'Engineered Fitment Designs' },
  { value: '7,500+', label: 'Satisfied Divyang Riders' },
  { value: '28 States', label: 'Pan-India Dispatch Network' },
  { value: 'ISO 9001', label: 'ARAI Approved Quality' },
];

export default function VimalInnovativeDemo() {
  const [activeEditionId, setActiveEditionId] = useState(SIGNATURE_EDITIONS[0].id);
  const [activeBrandId, setActiveBrandId] = useState('honda');
  const [selectedModel, setSelectedModel] = useState('Activa 6G / 125');
  const [activeQuoteIdx, setActiveQuoteIdx] = useState(0);
  const [openFaqIdx, setOpenFaqIdx] = useState(0);
  const [navModelsOpen, setNavModelsOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [quoteModalOpen, setQuoteModalOpen] = useState(false);
  const [quoteSubject, setQuoteSubject] = useState('');
  const [quoteSent, setQuoteSent] = useState(false);
  const [quoteWaUrl, setQuoteWaUrl] = useState('');
  const [contactSent, setContactSent] = useState(false);
  const [contactWaUrl, setContactWaUrl] = useState('');

  // Sticky Bottom WhatsApp Quick Enquiry state
  const [waOpen, setWaOpen] = useState(false);
  const [waName, setWaName] = useState('');
  const [waPhone, setWaPhone] = useState('');
  const [waVehicle, setWaVehicle] = useState('Honda — Activa 6G / 125');
  const [waCity, setWaCity] = useState('');
  const [waNotes, setWaNotes] = useState('');
  const [waLastUrl, setWaLastUrl] = useState('');

  const handleOpenWhatsAppWidget = () => {
    if (!waOpen) {
      setWaVehicle(`${activeBrand.short} — ${selectedModel}`);
      setWaLastUrl('');
    }
    setWaOpen((prev) => !prev);
  };

  const handleWhatsAppSubmit = (e) => {
    e.preventDefault();
    const url = buildWhatsAppUrl('Hello Vimal Innovative, I would like to submit a quick enquiry:', [
      ['Name', waName],
      ['Phone', waPhone],
      ['Vehicle / Kit', waVehicle],
      ['City / State', waCity],
      ['Notes', waNotes],
    ]);
    setWaLastUrl(url);
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const handleConsultationSubmit = (e) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const url = buildWhatsAppUrl('Hello Vimal Innovative, Fitment Consultation Request:', [
      ['Name', fd.get('name')],
      ['Phone', fd.get('phone')],
      ['Vehicle Brand & Model', fd.get('vehicle')],
      ['City / State', fd.get('city')],
      ['Requirement Notes', fd.get('notes')],
    ]);
    setContactWaUrl(url);
    setContactSent(true);
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const handleQuoteModalSubmit = (e) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const url = buildWhatsAppUrl('Hello Vimal Innovative, DivyaRath Commission Enquiry:', [
      ['Selected Edition / Model', quoteSubject],
      ['Name', fd.get('name')],
      ['Phone', fd.get('phone')],
      ['Delivery City & Pincode', fd.get('city')],
    ]);
    setQuoteWaUrl(url);
    setQuoteSent(true);
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const activeEdition = useMemo(
    () => SIGNATURE_EDITIONS.find((e) => e.id === activeEditionId) || SIGNATURE_EDITIONS[0],
    [activeEditionId]
  );

  const activeBrand = useMemo(
    () => BRANDS.find((b) => b.id === activeBrandId) || BRANDS[0],
    [activeBrandId]
  );

  const handleSelectBrand = (brand) => {
    setActiveBrandId(brand.id);
    setSelectedModel(brand.models[0]);
  };

  const openQuoteModal = (subject) => {
    setQuoteSubject(subject || `${activeBrand.short} — ${selectedModel}`);
    setQuoteSent(false);
    setQuoteModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-white text-[#072a33]">
      {/* Deep Firozi Top Concierge Ribbon */}
      <div className="border-b border-white/10 bg-[#06242c] text-[11px] text-white/80">
        <div className="mx-auto flex max-w-[1320px] flex-wrap items-center justify-between gap-2 px-6 py-2">
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-1.5 font-semibold text-white">
              <span className="h-1.5 w-1.5 rounded-full bg-[#5eead4]" />
              <span>ISO 9001:2015 &amp; ARAI Approved</span>
            </span>
            <span className="hidden text-white/20 sm:inline">|</span>
            <span className="hidden items-center gap-1.5 text-white/75 md:inline-flex">
              <Truck className="h-3.5 w-3.5 text-[#5eead4]" />
              <span>Pan-India Delivery Across 28 States • Kanpur &amp; Unnao</span>
            </span>
          </div>

          <div className="flex items-center gap-4 font-semibold">
            <a
              href="https://wa.me/919616278990"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-[#5eead4] hover:text-[#99f6e4] transition"
            >
              <WhatsAppGlyph className="h-3.5 w-3.5" />
              <span>WhatsApp: +91-9616278990</span>
            </a>
            <span className="hidden text-white/20 sm:inline">|</span>
            <a
              href="tel:+919889826714"
              className="hidden sm:inline-flex items-center gap-1.5 text-white/90 hover:text-white transition"
            >
              <Phone className="h-3 w-3 text-[#5eead4]" />
              <span>+91-9889826714</span>
            </a>
          </div>
        </div>
      </div>

      {/* Creative Flagship Automotive Sticky Header */}
      <header className="sticky top-0 z-30 border-b border-[#072a33]/12 bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-[1320px] items-center justify-between gap-4 px-6 py-3.5">
          {/* Brand Lockup */}
          <a href="#top" className="flex items-center gap-3.5 shrink-0">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#0891b2]/25 bg-[#eef9fa] p-1">
              <img
                src="/images/vimal/logo.png"
                alt="Vimal Innovative"
                className="h-full w-full object-contain"
              />
            </div>
            <div>
              <div className="text-sm font-extrabold tracking-[0.06em] text-[#072a33] uppercase leading-none sm:text-base">
                VIMAL INNOVATIVE
              </div>
              <div className="mt-1 flex items-center gap-1.5 text-[11px] font-medium text-[#0891b2]">
                <span className="font-serif italic">DivyaRath Mobility</span>
                <span className="text-[#072a33]/25">•</span>
                <span className="font-mono text-[10px] uppercase tracking-wider text-[#516d75]">
                  Est. 30+ Yrs
                </span>
              </div>
            </div>
          </a>

          {/* Center Architectural Pill-Rail Navigation */}
          <nav
            aria-label="Primary"
            className="relative hidden items-center gap-1 rounded-full border border-[#072a33]/10 bg-[#f4fbfb] p-1 lg:flex"
          >
            <div className="relative">
              <button
                type="button"
                onClick={() => setNavModelsOpen((prev) => !prev)}
                className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-bold transition ${
                  navModelsOpen
                    ? 'bg-[#072a33] text-white'
                    : 'text-[#072a33] hover:bg-white hover:text-[#0891b2]'
                }`}
              >
                <span>Showroom Editions</span>
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform ${navModelsOpen ? 'rotate-180' : ''}`}
                />
              </button>

              {navModelsOpen && (
                <div className="absolute left-0 top-full mt-3 w-[540px] rounded-2xl border border-[#072a33]/15 bg-white p-3">
                  <div className="flex items-center justify-between border-b border-[#072a33]/10 px-3 pb-2.5 mb-2">
                    <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#0891b2]">
                      DivyaRath Signature Lineup
                    </span>
                    <a
                      href="#lineup"
                      onClick={() => setNavModelsOpen(false)}
                      className="text-[11px] font-semibold text-[#072a33] hover:text-[#0891b2]"
                    >
                      View Full Collection →
                    </a>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    {SIGNATURE_EDITIONS.map((ed) => (
                      <a
                        key={ed.id}
                        href="#lineup"
                        onClick={() => {
                          setActiveEditionId(ed.id);
                          setNavModelsOpen(false);
                        }}
                        className="flex items-center gap-3 rounded-xl border border-transparent p-2 transition hover:border-[#0891b2]/25 hover:bg-[#f4fbfb]"
                      >
                        <img
                          src={ed.image}
                          alt={ed.title}
                          className="h-12 w-16 shrink-0 rounded-lg border border-[#072a33]/10 object-cover"
                        />
                        <div className="min-w-0">
                          <div className="font-mono text-[10px] font-bold text-[#0891b2]">
                            {ed.code} • {ed.segment}
                          </div>
                          <div className="truncate text-xs font-bold text-[#072a33]">
                            {ed.shortLabel}
                          </div>
                        </div>
                      </a>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {[
              { href: '#safety', label: 'Safety' },
              { href: '#bespoke', label: 'Bespoke' },
              { href: '#manifesto', label: 'Rider Spirit' },
              { href: '#finder', label: 'Configurator' },
              { href: '#faq', label: 'FAQ' },
            ].map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setNavModelsOpen(false)}
                className="rounded-full px-3.5 py-1.5 text-xs font-semibold text-[#35555e] transition hover:bg-white hover:text-[#0891b2]"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Right Flagship Actions + Mobile Menu Toggle */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                setWaVehicle(`${activeBrand.short} — ${selectedModel}`);
                setWaLastUrl('');
                setWaOpen(true);
              }}
              className="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-[#16a34a]/30 bg-[#f0fdf4] px-3.5 py-2 text-xs font-bold text-[#15803d] transition hover:bg-[#dcfce7]"
            >
              <WhatsAppGlyph className="h-3.5 w-3.5" />
              <span>Quick Enquiry</span>
            </button>

            <button
              type="button"
              onClick={() => openQuoteModal()}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#06242c] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#0891b2] sm:px-5"
            >
              <span>Commission Kit</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#072a33]/15 bg-white text-[#072a33] lg:hidden"
            >
              {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Drawer */}
        {mobileMenuOpen && (
          <div className="border-t border-[#072a33]/10 bg-[#f4fbfb] px-6 py-5 lg:hidden">
            <div className="grid grid-cols-2 gap-2 text-xs font-semibold">
              {[
                { href: '#lineup', label: 'Showroom Collection' },
                { href: '#safety', label: 'Safety Architecture' },
                { href: '#bespoke', label: 'Bespoke Adaptations' },
                { href: '#manifesto', label: 'Rider Spirit' },
                { href: '#finder', label: 'Model Configurator' },
                { href: '#stories', label: 'Rider Stories' },
                { href: '#faq', label: 'Buyer FAQ' },
                { href: '#contact', label: 'Workshops & Contact' },
              ].map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="rounded-lg border border-[#072a33]/10 bg-white px-3.5 py-2.5 text-[#072a33]"
                >
                  {item.label}
                </a>
              ))}
            </div>
          </div>
        )}
      </header>

      {/* Full-Bleed AI Studio Hero with Firozi Scrim & Palette */}
      <section
        id="top"
        className="relative overflow-hidden border-b border-[#072a33]/10 bg-[#eef9fa]"
      >
        <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
          <img
            src="/images/vimal/ai-hero-scooter.jpg"
            alt="Vimal Innovative DivyaRath Flagship Mobility Conversion"
            className="h-full w-full object-cover object-[72%_center] lg:object-right"
          />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.95)_0%,rgba(238,249,250,0.82)_55%,rgba(238,249,250,0.28)_100%)] lg:bg-[linear-gradient(90deg,rgba(255,255,255,0.98)_0%,rgba(240,250,251,0.92)_36%,rgba(240,250,251,0.38)_54%,rgba(255,255,255,0)_70%)]" />
        </div>

        <div className="relative z-10 mx-auto grid max-w-[1320px] gap-8 px-6 py-16 lg:min-h-[610px] lg:grid-cols-12 lg:items-center lg:py-24">
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#0891b2]/25 bg-white/95 px-3.5 py-1.5 text-xs font-semibold text-[#072a33]">
              <span className="h-2 w-2 rounded-full bg-[#0891b2]" />
              <span>ISO 9001:2015 • ARAI Approved • 30+ Years Heritage</span>
            </div>

            <h1 className="text-4xl font-extrabold tracking-tight text-[#072a33] sm:text-5xl lg:text-[3.6rem] leading-[1.05]">
              Turning Disability Into{' '}
              <span className="font-serif italic font-semibold text-[#0891b2]">
                Independent Mobility.
              </span>
            </h1>

            <p className="max-w-lg text-base leading-relaxed text-[#2b4c56] sm:text-lg">
              Precision-engineered <strong className="text-[#072a33]">DivyaRath</strong> twin
              side-wheel attachment kits, bespoke two-wheelers, and clinical mobility aids—trusted
              by <strong className="text-[#072a33]">7,500+ riders</strong> across India.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href="#finder"
                className="inline-flex items-center gap-2 rounded-full bg-[#0891b2] px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-[#0e7490]"
              >
                <span>Configure Your Vehicle</span>
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="#lineup"
                className="inline-flex items-center gap-2 rounded-full border border-[#072a33]/20 bg-white/95 px-6 py-3.5 text-sm font-semibold text-[#072a33] transition hover:border-[#0891b2] hover:text-[#0891b2]"
              >
                <span>Explore Showroom</span>
              </a>
            </div>

            <div className="flex flex-wrap gap-5 pt-2 text-xs font-semibold text-[#072a33]">
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="h-4 w-4 text-[#0d9488]" />
                Zero-Weld Bolt-On Fitment
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Award className="h-4 w-4 text-[#0891b2]" />
                50+ Vehicle Fitment Designs
              </span>
            </div>
          </div>

          <div className="lg:col-span-6 flex min-h-[240px] lg:min-h-[440px] items-end justify-end">
            <div className="rounded-xl bg-white/95 px-5 py-3.5 backdrop-blur-xs">
              <div className="flex items-center gap-4">
                <div>
                  <div className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#0891b2]">
                    DivyaRath Flagship Series
                  </div>
                  <div className="text-xs font-bold text-[#072a33]">
                    Dual Coil Shocks • Twin Alloy Outriggers
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => openQuoteModal('DivyaRath Flagship Series')}
                  className="rounded-full bg-[#072a33] px-4 py-2 text-[11px] font-semibold text-white hover:bg-[#0891b2] transition"
                >
                  Enquire
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Borderless Tonal Metrics Strip */}
      <section className="bg-white py-10">
        <div className="mx-auto grid max-w-[1320px] grid-cols-2 gap-4 px-6 lg:grid-cols-4">
          {STATS.map((stat) => (
            <div key={stat.label} className="rounded-2xl bg-[#f1fafb] px-7 py-6">
              <div className="text-3xl font-extrabold tracking-tight text-[#0891b2]">
                {stat.value}
              </div>
              <div className="mt-1.5 text-xs font-semibold tracking-wide text-[#35555e] uppercase">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Luxury Flagship Product Showcase (Borderless Tonal Layers) */}
      <section id="lineup" className="mx-auto max-w-[1320px] px-6 py-16 lg:py-22">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-extrabold tracking-[0.18em] text-[#0891b2] uppercase">
              The DivyaRath Collection
            </p>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#072a33] sm:text-4xl lg:text-[2.75rem] leading-[1.08]">
              Four Signature Editions,{' '}
              <span className="font-serif italic font-normal text-[#0891b2]">
                Engineered for Sovereignty.
              </span>
            </h2>
          </div>

          <div className="flex flex-wrap gap-2 rounded-full bg-[#f1fafb] p-1.5">
            {SIGNATURE_EDITIONS.map((ed) => {
              const active = ed.id === activeEditionId;
              return (
                <button
                  key={ed.id}
                  type="button"
                  onClick={() => setActiveEditionId(ed.id)}
                  className={`rounded-full px-4 py-2 text-xs font-bold tracking-wide transition ${
                    active
                      ? 'bg-[#06242c] text-white'
                      : 'text-[#516d75] hover:bg-white hover:text-[#072a33]'
                  }`}
                >
                  <span className={`font-mono mr-1.5 ${active ? 'text-[#5eead4]' : 'text-[#0891b2]'}`}>
                    {ed.code}
                  </span>
                  <span>{ed.shortLabel}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Main Interactive Showroom Stage */}
        <div className="mt-10 grid overflow-hidden rounded-3xl bg-[#eef9fa] lg:grid-cols-12">
          <div className="lg:col-span-8 relative overflow-hidden bg-[#e7f5f7]">
            <img
              src={activeEdition.image}
              alt={activeEdition.title}
              className={`h-full w-full min-h-[300px] lg:min-h-[500px] object-cover ${activeEdition.imagePos}`}
            />
            <div className="absolute top-5 left-5 flex items-center gap-2 rounded-full bg-white/95 px-4 py-1.5">
              <span className="font-mono text-[11px] font-bold text-[#0891b2]">
                EDITION {activeEdition.code}
              </span>
              <span className="text-[#072a33]/25">•</span>
              <span className="text-[11px] font-semibold text-[#072a33]">
                {activeEdition.segment}
              </span>
            </div>
          </div>

          <div className="lg:col-span-4 flex flex-col justify-between bg-[#f6fcfc] p-8 lg:p-10">
            <div className="space-y-6">
              <div>
                <div className="font-serif italic text-base text-[#0891b2]">
                  {activeEdition.tagline}
                </div>
                <h3 className="mt-2 text-2xl font-extrabold tracking-tight text-[#072a33] sm:text-3xl">
                  {activeEdition.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#35555e]">
                  {activeEdition.description}
                </p>
              </div>

              {/* Clean Tonal Spec Tiles (No Left Border Bars) */}
              <div className="space-y-2.5 pt-1">
                {activeEdition.highlights.map((item) => (
                  <div
                    key={item.label}
                    className="flex items-center gap-3.5 rounded-xl bg-white px-4 py-3"
                  >
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#e2f5f7] text-[#0891b2]">
                      <CheckCircle2 className="h-4 w-4" />
                    </span>
                    <div>
                      <div className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#516d75]">
                        {item.label}
                      </div>
                      <div className="text-sm font-bold text-[#072a33]">{item.value}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-8 flex flex-col gap-2.5 pt-2">
              <button
                type="button"
                onClick={() => openQuoteModal(activeEdition.title)}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#0891b2] py-3.5 text-xs font-semibold text-white transition hover:bg-[#0e7490]"
              >
                <span>Commission {activeEdition.shortLabel}</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
              <a
                href="#finder"
                className="inline-flex w-full items-center justify-center rounded-full bg-white py-2.5 text-xs font-semibold text-[#072a33] transition hover:bg-[#e2f5f7]"
              >
                Check Vehicle Compatibility
              </a>
            </div>
          </div>
        </div>

        {/* 4-Card Showroom Selector Strip */}
        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {SIGNATURE_EDITIONS.map((ed) => {
            const active = ed.id === activeEditionId;
            return (
              <div
                key={ed.id}
                onClick={() => setActiveEditionId(ed.id)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') setActiveEditionId(ed.id);
                }}
                className={`group cursor-pointer overflow-hidden rounded-2xl transition ${
                  active
                    ? 'bg-[#06242c] text-white'
                    : 'bg-[#f4fbfb] text-[#072a33] hover:bg-[#e7f6f8]'
                }`}
              >
                <div className="aspect-[16/10] w-full overflow-hidden bg-[#e7f5f7]">
                  <img
                    src={ed.image}
                    alt={ed.title}
                    className={`h-full w-full object-cover transition duration-500 group-hover:scale-[1.04] ${ed.imagePos}`}
                  />
                </div>
                <div className="p-5">
                  <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-[0.14em]">
                    <span className={active ? 'text-[#5eead4]' : 'text-[#0891b2]'}>
                      {ed.code} • {ed.segment}
                    </span>
                    <span className={active ? 'text-white/80' : 'text-[#516d75]'}>
                      {active ? 'Active' : 'Inspect →'}
                    </span>
                  </div>
                  <h4 className={`mt-1.5 text-base font-extrabold ${active ? 'text-white' : 'text-[#072a33]'}`}>
                    {ed.title}
                  </h4>
                  <p className={`mt-1 text-xs line-clamp-2 ${active ? 'text-white/75' : 'text-[#35555e]'}`}>
                    {ed.tagline}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Clinical Assistive Aids Band */}
        <div className="mt-12 rounded-3xl bg-[#eef9fa] p-8 md:p-10">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-xs font-extrabold tracking-[0.16em] text-[#0891b2] uppercase">
                Clinical Mobility Division
              </p>
              <h3 className="mt-1.5 text-2xl font-extrabold text-[#072a33]">
                Crutches, Walkers &amp; Custom Orthopedic Callipers
              </h3>
            </div>
            <button
              type="button"
              onClick={() => openQuoteModal('Clinical Mobility Aids (Crutches / Walkers / Callipers)')}
              className="self-start rounded-full bg-[#072a33] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#0891b2] transition"
            >
              Enquire Clinical Aids
            </button>
          </div>

          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {CLINICAL_AIDS.map((aid) => (
              <div key={aid.title} className="rounded-2xl bg-white p-7 space-y-2.5">
                <span className="inline-block rounded-full bg-[#e6f7f9] px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-[#0e7490]">
                  {aid.tag}
                </span>
                <h4 className="text-base font-bold text-[#072a33]">{aid.title}</h4>
                <p className="text-xs leading-relaxed text-[#35555e]">{aid.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Precision Safety & Engineering Standards */}
      <section id="safety" className="bg-[#f4fbfb] py-20">
        <div className="mx-auto max-w-[1320px] px-6">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="text-xs font-extrabold tracking-[0.18em] text-[#0891b2] uppercase">
                Safety Architecture
              </p>
              <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#072a33] sm:text-4xl">
                Built around real road physics,{' '}
                <span className="font-serif italic font-normal text-[#0891b2]">
                  never shortcuts.
                </span>
              </h2>
            </div>
            <p className="max-w-md text-sm text-[#35555e]">
              Every DivyaRath frame passes structural alignment and shock-damping checks before
              leaving our Kanpur &amp; Unnao workshops.
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {SAFETY_PILLARS.map((item) => (
              <article key={item.num} className="rounded-2xl bg-white p-7 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#e2f5f7] font-mono text-xs font-bold text-[#0891b2]">
                    {item.num}
                  </span>
                  <ShieldCheck className="h-4 w-4 text-[#0d9488]" />
                </div>
                <h3 className="text-base font-extrabold text-[#072a33]">{item.title}</h3>
                <p className="text-xs leading-relaxed text-[#35555e]">{item.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Bespoke Engineering Editorial Split */}
      <section id="engineering" className="bg-white py-20">
        <div className="mx-auto grid max-w-[1320px] gap-12 px-6 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6 overflow-hidden rounded-3xl bg-[#eef9fa]">
            <div className="relative aspect-[16/10] w-full overflow-hidden">
              <img
                src="/images/vimal/ai-hero-scooter.jpg"
                alt="Precision Dual Coil-Over Suspension and Alloy Outrigger Assembly"
                className="h-full w-full object-cover scale-150 object-[76%_68%]"
              />
              <div className="absolute bottom-4 left-4 rounded-full bg-white/95 px-4 py-1.5 text-[11px] font-semibold text-[#072a33]">
                Detail: Dual Coil-Over Damper &amp; Alloy Outrigger Hub
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 space-y-6">
            <p className="text-xs font-extrabold tracking-[0.16em] text-[#0891b2] uppercase">
              Chassis &amp; Suspension
            </p>
            <h2 className="text-3xl font-extrabold tracking-tight text-[#072a33] sm:text-4xl leading-tight">
              Crafted for stability on{' '}
              <span className="font-serif italic font-normal text-[#0891b2]">
                real Indian roads.
              </span>
            </h2>
            <p className="text-sm leading-relaxed text-[#35555e] sm:text-base">
              Every DivyaRath conversion is engineered around rider ergonomics and long-term
              chassis protection—combining independent suspension travel, balanced track width, and
              detachable architecture so your vehicle remains pristine.
            </p>

            <div className="space-y-3 pt-2">
              {[
                {
                  title: 'Independent Twin-Shock Absorption',
                  desc: 'Absorbs speed breakers, uneven tarmac, and cornering loads without transferring jolts to the rider.',
                },
                {
                  title: 'Zero-Damage Clamp Architecture',
                  desc: 'Precision-machined mounting brackets bolt onto existing structural points with zero frame cutting or welding.',
                },
                {
                  title: 'Tailored Rider Controls & Seating',
                  desc: 'Optional left/right hand-brake relocation, padded orthopedic backrests, safety belts, and all-weather canopies.',
                },
              ].map((item) => (
                <div
                  key={item.title}
                  className="flex items-start gap-3.5 rounded-2xl bg-[#f4fbfb] p-4"
                >
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#e0f4f7] text-[#0891b2] mt-0.5">
                    <CheckCircle2 className="h-4 w-4" />
                  </span>
                  <div>
                    <div className="text-sm font-bold text-[#072a33]">{item.title}</div>
                    <div className="mt-0.5 text-xs leading-relaxed text-[#35555e]">{item.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Bespoke Personalization & Rider Adaptations */}
      <section id="bespoke" className="bg-[#eef9fa] py-20">
        <div className="mx-auto max-w-[1320px] px-6">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5 space-y-5">
              <div className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-1.5 text-xs font-semibold text-[#0891b2]">
                <Sliders className="h-3.5 w-3.5" />
                <span>Bespoke Commission</span>
              </div>
              <h2 className="text-3xl font-extrabold tracking-tight text-[#072a33] sm:text-4xl">
                Personalized to your exact{' '}
                <span className="font-serif italic font-normal text-[#0891b2]">
                  posture &amp; control.
                </span>
              </h2>
              <p className="text-sm leading-relaxed text-[#35555e]">
                No two riders have identical comfort needs. Our engineers adapt seating height,
                braking linkages, backrests, and weather enclosures before your build ships.
              </p>
              <button
                type="button"
                onClick={() => openQuoteModal('Bespoke Rider Adaptation Build')}
                className="inline-flex items-center gap-2 rounded-full bg-[#072a33] px-6 py-3 text-xs font-semibold text-white hover:bg-[#0891b2] transition"
              >
                <span>Request Custom Adaptation</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>

            <div className="lg:col-span-7 grid gap-5 sm:grid-cols-2">
              {BESPOKE_ADAPTATIONS.map((item) => (
                <div key={item.title} className="rounded-2xl bg-white p-7 space-y-3">
                  <span className="inline-block rounded-full bg-[#e6f7f9] px-3 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-[#0e7490]">
                    {item.tag}
                  </span>
                  <h3 className="text-base font-extrabold text-[#072a33]">{item.title}</h3>
                  <p className="text-xs leading-relaxed text-[#35555e]">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Motivational Product Quotes & Rider Spirit Section */}
      <section id="manifesto" className="bg-[#06242c] text-white py-22">
        <div className="mx-auto max-w-[1320px] px-6">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-[#5eead4]">
                <Quote className="h-3.5 w-3.5" />
                <span>The Rider Manifesto • Built for You</span>
              </div>

              <blockquote className="font-serif text-3xl italic leading-snug text-white sm:text-4xl lg:text-[2.6rem]">
                “{MOTIVATIONAL_QUOTES[activeQuoteIdx].quote}”
              </blockquote>

              <p className="text-sm leading-relaxed text-white/75 max-w-xl">
                {MOTIVATIONAL_QUOTES[activeQuoteIdx].caption}
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <button
                  type="button"
                  onClick={() => openQuoteModal('Bespoke Rider Consultation')}
                  className="inline-flex items-center gap-2 rounded-full bg-[#5eead4] px-6 py-3 text-xs font-bold text-[#06242c] hover:bg-[#99f6e4] transition"
                >
                  <span>Begin Your Custom Build</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
                <span className="text-xs text-white/65">
                  Crafted individually for every rider’s dignity &amp; independence
                </span>
              </div>
            </div>

            <div className="lg:col-span-5 space-y-3">
              {MOTIVATIONAL_QUOTES.map((q, idx) => {
                const active = idx === activeQuoteIdx;
                return (
                  <button
                    key={q.number}
                    type="button"
                    onClick={() => setActiveQuoteIdx(idx)}
                    className={`w-full rounded-2xl p-6 text-left transition ${
                      active
                        ? 'bg-white/[0.12]'
                        : 'bg-white/[0.04] hover:bg-white/[0.08]'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#5eead4]">
                        {q.number} • {q.theme}
                      </span>
                      <span className="text-[11px] text-white/60">
                        {active ? 'Selected' : 'Read'}
                      </span>
                    </div>
                    <p className="mt-2 font-serif text-base italic text-white/95 line-clamp-2">
                      “{q.quote}”
                    </p>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 9-Brand Interactive Configurator */}
      <section id="finder" className="mx-auto max-w-[1320px] px-6 py-20">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs font-extrabold tracking-[0.16em] text-[#0891b2] uppercase">
              9 Supported DivyaRath Brand Lines
            </p>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#072a33] sm:text-4xl">
              Configure Your Two-Wheeler Model
            </h2>
          </div>
          <button
            type="button"
            onClick={() => openQuoteModal('Custom Unlisted Vehicle Fitment')}
            className="self-start rounded-full bg-[#eef9fa] px-5 py-2.5 text-xs font-semibold text-[#072a33] hover:bg-[#d8f1f4] transition"
          >
            Unlisted model? Request custom fitment
          </button>
        </div>

        <div className="mt-8 flex flex-wrap gap-2">
          {BRANDS.map((brand) => {
            const active = brand.id === activeBrandId;
            return (
              <button
                key={brand.id}
                type="button"
                onClick={() => handleSelectBrand(brand)}
                className={`rounded-full px-4 py-2 text-xs font-semibold transition ${
                  active
                    ? 'bg-[#0891b2] text-white'
                    : 'bg-[#f4fbfb] text-[#35555e] hover:bg-[#e2f5f7] hover:text-[#072a33]'
                }`}
              >
                {brand.name}
              </button>
            );
          })}
        </div>

        <div className="mt-8 grid gap-8 rounded-3xl bg-[#eef9fa] p-6 md:p-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5 overflow-hidden rounded-2xl bg-white">
            <div className="relative aspect-[16/10] w-full overflow-hidden">
              <img
                src={activeBrand.image}
                alt={activeBrand.name}
                className={`h-full w-full object-cover ${activeBrand.imagePos}`}
              />
              <span className="absolute top-3.5 right-3.5 rounded-full bg-white/95 px-3 py-1 text-[10px] font-bold text-[#072a33]">
                {activeBrand.specBadge}
              </span>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-white px-3.5 py-1 text-xs font-semibold text-[#072a33]">
                {activeBrand.type}
              </span>
              <span className="rounded-full bg-[#d6f1f5] px-3.5 py-1 text-xs font-semibold text-[#0e7490]">
                {activeBrand.specBadge}
              </span>
            </div>

            <h3 className="text-2xl font-extrabold text-[#072a33] sm:text-3xl">
              {activeBrand.name}
            </h3>
            <p className="text-sm leading-relaxed text-[#35555e]">{activeBrand.highlight}</p>

            <div>
              <div className="mb-2.5 text-xs font-bold uppercase tracking-wider text-[#516d75]">
                Select Compatible Model
              </div>
              <div className="flex flex-wrap gap-2">
                {activeBrand.models.map((model) => (
                  <button
                    key={model}
                    type="button"
                    onClick={() => setSelectedModel(model)}
                    className={`rounded-xl px-4 py-2 text-xs font-semibold transition ${
                      selectedModel === model
                        ? 'bg-[#0891b2] text-white'
                        : 'bg-white text-[#35555e] hover:bg-[#d8f1f4] hover:text-[#072a33]'
                    }`}
                  >
                    {model}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {Object.entries(activeBrand.specs).map(([key, val]) => (
                <div key={key} className="rounded-xl bg-white px-3.5 py-3">
                  <div className="text-[10px] font-semibold uppercase tracking-wider text-[#516d75]">
                    {key}
                  </div>
                  <div className="mt-1 text-xs font-bold text-[#072a33]">{val}</div>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => openQuoteModal(`${activeBrand.short} — ${selectedModel}`)}
                className="inline-flex items-center gap-2 rounded-full bg-[#0891b2] px-6 py-3 text-xs font-semibold text-white hover:bg-[#0e7490] transition"
              >
                <span>Get Fitment Quote for {selectedModel}</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
              <a
                href="tel:+919889826714"
                className="inline-flex items-center gap-1.5 rounded-full bg-white px-5 py-3 text-xs font-semibold text-[#072a33] hover:bg-[#d8f1f4] transition"
              >
                <Phone className="h-3.5 w-3.5 text-[#0891b2]" />
                <span>Call Fitment Desk</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Rider Stories & Real Road Test Showcase */}
      <section id="stories" className="bg-[#eef9fa] py-20">
        <div className="mx-auto max-w-[1320px] px-6">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-xs font-extrabold tracking-[0.16em] text-[#0891b2] uppercase">
                Pan-India Rider Voices
              </p>
              <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#072a33] sm:text-4xl">
                7,500+ Journeys Powered Across India
              </h2>
            </div>
            <a
              href="https://www.youtube.com/@handicapsidewheelattachment"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 self-start rounded-full bg-white px-5 py-2.5 text-xs font-semibold text-[#072a33] hover:bg-[#d8f1f4] transition"
            >
              <PlayCircle className="h-4 w-4 text-[#0891b2]" />
              <span>Watch Real Delivery Clips on YouTube</span>
            </a>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {RIDER_STORIES.map((r) => (
              <article
                key={r.name}
                className="flex flex-col justify-between rounded-2xl bg-white p-8 space-y-6"
              >
                <div className="space-y-4">
                  <div className="flex items-center gap-1 text-[#0891b2]">
                    {[0, 1, 2, 3, 4].map((star) => (
                      <Star key={star} className="h-3.5 w-3.5 fill-current" />
                    ))}
                  </div>
                  <p className="font-serif italic text-base leading-relaxed text-[#072a33]">
                    {r.story}
                  </p>
                </div>
                <div className="rounded-xl bg-[#f4fbfb] px-4 py-3">
                  <div className="text-sm font-bold text-[#072a33]">{r.name}</div>
                  <div className="text-xs font-medium text-[#0891b2]">{r.vehicle}</div>
                  <div className="text-[11px] text-[#516d75]">{r.city}</div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Ownership & 3-Step Pan-India Experience */}
      <section id="ownership" className="bg-white py-20">
        <div className="mx-auto max-w-[1320px] px-6">
          <div className="max-w-2xl">
            <p className="text-xs font-extrabold tracking-[0.16em] text-[#0891b2] uppercase">
              Pan-India Ownership
            </p>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#072a33] sm:text-4xl">
              From Custom Fabrication to Your Doorstep
            </h2>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {[
              {
                step: '01',
                icon: Compass,
                title: 'Vehicle & Ergonomic Review',
                desc: 'Share your scooter or motorcycle model along with any left/right hand-brake or seating preferences.',
              },
              {
                step: '02',
                icon: Wrench,
                title: 'Workshop Build in Kanpur / Unnao',
                desc: 'Our engineers fabricate, powder-coat, and inspect your DivyaRath kit for zero-weld accuracy.',
              },
              {
                step: '03',
                icon: Truck,
                title: '28-State Dispatch & Guided Fitment',
                desc: 'Delivered nationwide with complete hardware, video fitment clips, and live support for your local mechanic.',
              },
            ].map(({ step, icon: Icon, title, desc }) => (
              <div key={step} className="rounded-2xl bg-[#f4fbfb] p-8 space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white text-[#0891b2]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="rounded-full bg-[#e0f4f7] px-3 py-1 font-mono text-[11px] font-bold text-[#0891b2]">
                    STEP {step}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-[#072a33]">{title}</h3>
                <p className="text-sm leading-relaxed text-[#35555e]">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive FAQ Accordion */}
      <section id="faq" className="bg-[#f4fbfb] py-20">
        <div className="mx-auto grid max-w-[1320px] gap-12 px-6 lg:grid-cols-12">
          <div className="lg:col-span-4 space-y-4">
            <div className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-1.5 text-xs font-semibold text-[#0891b2]">
              <Sparkles className="h-3.5 w-3.5" />
              <span>Buyer Clarity</span>
            </div>
            <h2 className="text-3xl font-extrabold tracking-tight text-[#072a33]">
              Frequently Asked Questions
            </h2>
            <p className="text-sm leading-relaxed text-[#35555e]">
              Everything riders and families commonly ask before commissioning a DivyaRath side-wheel
              kit or bespoke vehicle.
            </p>
            <a
              href="tel:+919889826714"
              className="inline-flex items-center gap-2 rounded-full bg-[#072a33] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#0891b2] transition"
            >
              <Phone className="h-3.5 w-3.5" />
              <span>Ask Our Engineers</span>
            </a>
          </div>

          <div className="lg:col-span-8 space-y-3">
            {FAQS.map((item, idx) => {
              const open = openFaqIdx === idx;
              return (
                <div
                  key={item.q}
                  className={`rounded-2xl p-6 transition ${open ? 'bg-white' : 'bg-white/75 hover:bg-white'}`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaqIdx(open ? -1 : idx)}
                    className="flex w-full items-center justify-between gap-4 text-left"
                  >
                    <span className="text-sm font-bold text-[#072a33] sm:text-base">{item.q}</span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-[#0891b2] transition-transform ${
                        open ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {open && (
                    <p className="mt-3 text-xs leading-relaxed text-[#35555e] sm:text-sm">
                      {item.a}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Consultation & Showroom Locator */}
      <section id="contact" className="mx-auto max-w-[1320px] px-6 py-20">
        <div className="grid gap-10 rounded-3xl bg-[#eef9fa] p-8 lg:grid-cols-12 md:p-12">
          <div className="lg:col-span-5 space-y-5">
            <p className="text-xs font-extrabold tracking-[0.16em] text-[#0891b2] uppercase">
              Direct Assistance
            </p>
            <h2 className="text-3xl font-extrabold text-[#072a33]">
              Consult Our Mobility Engineers
            </h2>
            <p className="text-sm leading-relaxed text-[#35555e]">
              Over 30 years of rehabilitation craftsmanship—established in Gangaghat, Unnao (2016)
              and Tatmill, Kanpur. Connect with us for kit pricing or custom builds.
            </p>

            <div className="space-y-3 pt-1 text-xs">
              <div className="flex items-start gap-3 rounded-xl bg-white p-4">
                <MapPin className="h-4 w-4 text-[#0891b2] shrink-0 mt-0.5" />
                <div>
                  <div className="font-bold text-[#072a33]">Kanpur Head Office</div>
                  <div className="text-[#35555e]">
                    Ganges Tower, Tatmill, Kanpur, Uttar Pradesh — 208003
                  </div>
                </div>
              </div>
              <div className="flex items-start gap-3 rounded-xl bg-white p-4">
                <MapPin className="h-4 w-4 text-[#0d9488] shrink-0 mt-0.5" />
                <div>
                  <div className="font-bold text-[#072a33]">Gangaghat Manufacturing Unit</div>
                  <div className="text-[#35555e]">
                    13/13 Left From Ganga Bridge, Opposite Gangaghat Railway Station, Unnao — 209861
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 rounded-2xl bg-white p-6 md:p-8">
            {contactSent ? (
              <div className="flex h-full flex-col items-center justify-center rounded-xl bg-[#eef9fa] p-8 text-center space-y-4">
                <CheckCircle2 className="h-10 w-10 text-[#0d9488]" />
                <h3 className="text-xl font-bold text-[#072a33]">Consultation Formatted for WhatsApp</h3>
                <p className="text-sm text-[#35555e] max-w-md">
                  Your consultation details have been prepared for WhatsApp (+91-9616278990). If
                  WhatsApp didn’t open automatically, tap below.
                </p>
                <div className="flex flex-wrap items-center justify-center gap-3">
                  <a
                    href={contactWaUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-[#16a34a] px-5 py-2.5 text-xs font-bold text-white hover:bg-[#15803d] transition"
                  >
                    <WhatsAppGlyph className="h-4 w-4" />
                    <span>Open WhatsApp Chat</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => setContactSent(false)}
                    className="rounded-full bg-white px-5 py-2.5 text-xs font-semibold text-[#072a33]"
                  >
                    Send Another Inquiry
                  </button>
                </div>
              </div>
            ) : (
              <form
                onSubmit={handleConsultationSubmit}
                className="grid gap-4 sm:grid-cols-2"
              >
                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-[#072a33]">
                    Your Name
                  </label>
                  <input
                    required
                    name="name"
                    placeholder="Full Name"
                    className="w-full rounded-xl bg-[#f4fbfb] px-4 py-3 text-sm text-[#072a33] placeholder:text-[#516d75] focus:bg-[#eef9fa] focus:outline-none focus:ring-2 focus:ring-[#0891b2]/30"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-[#072a33]">
                    Phone / WhatsApp Number
                  </label>
                  <input
                    required
                    name="phone"
                    type="tel"
                    placeholder="+91-96XXXXXXXX"
                    className="w-full rounded-xl bg-[#f4fbfb] px-4 py-3 text-sm text-[#072a33] placeholder:text-[#516d75] focus:bg-[#eef9fa] focus:outline-none focus:ring-2 focus:ring-[#0891b2]/30"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-[#072a33]">
                    Vehicle Brand &amp; Model
                  </label>
                  <input
                    name="vehicle"
                    defaultValue={`${activeBrand.short} ${selectedModel}`}
                    className="w-full rounded-xl bg-[#f4fbfb] px-4 py-3 text-sm text-[#072a33] placeholder:text-[#516d75] focus:bg-[#eef9fa] focus:outline-none focus:ring-2 focus:ring-[#0891b2]/30"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-[#072a33]">
                    City / State
                  </label>
                  <input
                    required
                    name="city"
                    placeholder="e.g. Kanpur, Uttar Pradesh"
                    className="w-full rounded-xl bg-[#f4fbfb] px-4 py-3 text-sm text-[#072a33] placeholder:text-[#516d75] focus:bg-[#eef9fa] focus:outline-none focus:ring-2 focus:ring-[#0891b2]/30"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="mb-1.5 block text-xs font-semibold text-[#072a33]">
                    Requirement Notes
                  </label>
                  <textarea
                    rows={3}
                    name="notes"
                    placeholder="Mention if you need side-wheel kit, canopy, orthopedic seat, or clinical mobility aids..."
                    className="w-full rounded-xl bg-[#f4fbfb] px-4 py-3 text-sm text-[#072a33] placeholder:text-[#516d75] focus:bg-[#eef9fa] focus:outline-none focus:ring-2 focus:ring-[#0891b2]/30"
                  />
                </div>
                <div className="sm:col-span-2">
                  <button
                    type="submit"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#0891b2] py-3.5 text-sm font-semibold text-white transition hover:bg-[#0e7490]"
                  >
                    <WhatsAppGlyph className="h-4 w-4" />
                    <span>Send Consultation on WhatsApp</span>
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* Premium Multi-Column Deep Firozi Flagship Footer */}
      <footer className="bg-[#06242c] text-white">
        <div className="mx-auto max-w-[1320px] px-6 pt-20 pb-24 lg:pt-24 lg:pb-20">
          {/* Top Brand & Concierge Row */}
          <div className="flex flex-col gap-8 border-b border-white/10 pb-14 lg:flex-row lg:items-center lg:justify-between">
            <div className="space-y-4 max-w-xl">
              <div className="flex items-center gap-4">
                <img
                  src="/images/vimal/logo.png"
                  alt="Vimal Innovative"
                  className="h-16 w-16 sm:h-20 sm:w-20 shrink-0 rounded-2xl bg-white object-contain p-2"
                />
                <div>
                  <div className="text-xl font-extrabold tracking-tight text-white">
                    VIMAL INNOVATIVE
                  </div>
                  <div className="mt-1 text-xs font-semibold tracking-wide text-[#5eead4]">
                    Turning Disability Into Mobility
                  </div>
                </div>
              </div>
              <p className="text-sm leading-7 text-white/75">
                Over 30 years dedicated to empowering Divyang individuals across India with
                ARAI-approved DivyaRath side-wheel attachments, custom two-wheelers, and clinical
                mobility aids.
              </p>
            </div>

            <div className="flex flex-col items-start gap-4 lg:items-end">
              <div className="flex flex-wrap gap-2.5">
                <span className="rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-[11px] font-semibold tracking-wide text-[#5eead4]">
                  ISO 9001:2015
                </span>
                <span className="rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-[11px] font-semibold tracking-wide text-white/90">
                  ARAI Approved
                </span>
                <span className="rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-[11px] font-semibold tracking-wide text-white/90">
                  JD Verified
                </span>
              </div>
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a
                  href="tel:+919889826714"
                  className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-5 py-2.5 text-xs font-semibold text-white hover:border-[#5eead4] transition"
                >
                  <Phone className="h-3.5 w-3.5 text-[#5eead4]" />
                  <span>+91-9889826714</span>
                </a>
                <button
                  type="button"
                  onClick={() => openQuoteModal('DivyaRath Consultation')}
                  className="inline-flex items-center gap-2 rounded-full bg-[#5eead4] px-5 py-2.5 text-xs font-bold text-[#06242c] hover:bg-[#99f6e4] transition"
                >
                  <span>Commission a Build</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>

          {/* Spacious 4-Column Navigation & Workshop Grid */}
          <div className="grid gap-12 py-14 sm:grid-cols-2 lg:grid-cols-4">
            <div className="space-y-5">
              <div className="text-xs font-bold uppercase tracking-[0.16em] text-[#5eead4]">
                DivyaRath Lineup
              </div>
              <ul className="space-y-3.5 text-sm leading-relaxed text-white/75">
                {[
                  { id: 'honda', label: 'Honda DivyaRath' },
                  { id: 'tvs', label: 'TVS DivyaRath' },
                  { id: 'hero', label: 'Hero DivyaRath' },
                  { id: 'bajaj', label: 'Bajaj & EV Kits' },
                  { id: 'royal-enfield', label: 'Royal Enfield 350' },
                  { id: 'suzuki', label: 'Suzuki & Yamaha' },
                ].map((link) => (
                  <li key={link.id}>
                    <a
                      href="#finder"
                      onClick={() => {
                        const b = BRANDS.find((item) => item.id === link.id);
                        if (b) handleSelectBrand(b);
                      }}
                      className="inline-block hover:text-white transition"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-5">
              <div className="text-xs font-bold uppercase tracking-[0.16em] text-[#5eead4]">
                Mobility Solutions
              </div>
              <ul className="space-y-3.5 text-sm leading-relaxed text-white/75">
                <li>
                  <a href="#lineup" className="inline-block hover:text-white transition">
                    Executive Scooter Kits
                  </a>
                </li>
                <li>
                  <a href="#lineup" className="inline-block hover:text-white transition">
                    Grand Cruiser 350 Series
                  </a>
                </li>
                <li>
                  <a href="#lineup" className="inline-block hover:text-white transition">
                    Electric EV Conversions
                  </a>
                </li>
                <li>
                  <a href="#bespoke" className="inline-block hover:text-white transition">
                    Bespoke Hand Controls
                  </a>
                </li>
                <li>
                  <a href="#lineup" className="inline-block hover:text-white transition">
                    Crutches, Walkers &amp; Callipers
                  </a>
                </li>
              </ul>
            </div>

            <div className="space-y-5">
              <div className="text-xs font-bold uppercase tracking-[0.16em] text-[#5eead4]">
                Ownership &amp; Support
              </div>
              <ul className="space-y-3.5 text-sm leading-relaxed text-white/75">
                <li>
                  <a href="#safety" className="inline-block hover:text-white transition">
                    Safety Architecture
                  </a>
                </li>
                <li>
                  <a href="#manifesto" className="inline-block hover:text-white transition">
                    Rider Manifesto
                  </a>
                </li>
                <li>
                  <a href="#stories" className="inline-block hover:text-white transition">
                    Rider Stories
                  </a>
                </li>
                <li>
                  <a href="#ownership" className="inline-block hover:text-white transition">
                    Pan-India Delivery
                  </a>
                </li>
                <li>
                  <a href="#faq" className="inline-block hover:text-white transition">
                    Buyer FAQ
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.youtube.com/@handicapsidewheelattachment"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-block hover:text-white transition"
                  >
                    YouTube Road Tests
                  </a>
                </li>
              </ul>
            </div>

            <div className="space-y-5">
              <div className="text-xs font-bold uppercase tracking-[0.16em] text-[#5eead4]">
                Connect &amp; Workshops
              </div>
              <ul className="space-y-4 text-sm leading-relaxed text-white/75">
                <li>
                  <a
                    href="tel:+919889826714"
                    className="inline-flex items-center gap-2.5 hover:text-white transition"
                  >
                    <Phone className="h-4 w-4 text-[#5eead4] shrink-0" />
                    <span>+91-9889826714 / +91-9616278990</span>
                  </a>
                </li>
                <li>
                  <a
                    href="mailto:vimal_innovative@rediffmail.com"
                    className="inline-flex items-center gap-2.5 hover:text-white transition"
                  >
                    <Mail className="h-4 w-4 text-[#5eead4] shrink-0" />
                    <span>vimal_innovative@rediffmail.com</span>
                  </a>
                </li>
                <li>
                  <a
                    href="https://wa.me/919616278990"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2.5 text-[#5eead4] hover:text-[#99f6e4] transition"
                  >
                    <MessageCircle className="h-4 w-4 shrink-0" />
                    <span>WhatsApp Desk (+91-9616278990)</span>
                  </a>
                </li>
                <li className="pt-1 text-xs leading-6 text-white/65">
                  <strong className="block text-white/90">Kanpur Office:</strong>
                  Ganges Tower, Tatmill, Kanpur (208003)
                </li>
                <li className="text-xs leading-6 text-white/65">
                  <strong className="block text-white/90">Unnao Unit:</strong>
                  13/13 Left From Ganga Bridge, Gangaghat (209861)
                </li>
              </ul>
            </div>
          </div>

          {/* Bottom Legal & Location Bar */}
          <div className="flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 text-xs leading-relaxed text-white/60 sm:flex-row sm:items-center">
            <div>
              © 2026 <strong className="text-white">Vimal Innovative</strong>. All rights reserved.
            </div>
            <div>Serving Divyang Riders Across All 28 Indian States</div>
          </div>
        </div>
      </footer>

      {/* Sticky Bottom WhatsApp Quick Enquiry Widget */}
      <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-3">
        {waOpen && (
          <div className="w-[min(92vw,370px)] overflow-hidden rounded-2xl border border-[#072a33]/15 bg-white">
            {/* Widget Header */}
            <div className="flex items-center justify-between border-b border-white/10 bg-[#06242c] px-5 py-4 text-white">
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#16a34a] text-white">
                  <WhatsAppGlyph className="h-4 w-4" />
                </div>
                <div>
                  <div className="text-sm font-bold leading-tight">Quick WhatsApp Enquiry</div>
                  <div className="text-[11px] text-[#5eead4]">
                    Direct to Vimal Innovative (+91-9616278990)
                  </div>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setWaOpen(false)}
                aria-label="Close WhatsApp enquiry form"
                className="rounded-lg p-1 text-white/70 hover:bg-white/10 hover:text-white transition"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Widget Form or Confirmation */}
            {waLastUrl ? (
              <div className="p-6 text-center space-y-4">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#dcfce7] text-[#15803d]">
                  <WhatsAppGlyph className="h-6 w-6" />
                </div>
                <div className="space-y-1">
                  <h4 className="text-base font-extrabold text-[#072a33]">
                    Ready to Send on WhatsApp
                  </h4>
                  <p className="text-xs leading-relaxed text-[#35555e]">
                    Your enquiry details for <strong className="text-[#072a33]">{waVehicle}</strong>{' '}
                    have been formatted for WhatsApp.
                  </p>
                </div>
                <div className="flex flex-col gap-2">
                  <a
                    href={waLastUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#16a34a] py-3 text-xs font-bold text-white hover:bg-[#15803d] transition"
                  >
                    <WhatsAppGlyph className="h-4 w-4" />
                    <span>Open WhatsApp Chat Now</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setWaLastUrl('');
                      setWaNotes('');
                    }}
                    className="rounded-full border border-[#072a33]/15 py-2 text-xs font-semibold text-[#072a33] hover:border-[#0891b2]"
                  >
                    Edit or Send New Enquiry
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleWhatsAppSubmit} className="p-5 space-y-3">
                {/* Quick Interest Chips */}
                <div className="flex flex-wrap gap-1.5">
                  {[
                    'Scooter Side-Wheel Kit',
                    'Cruiser 350 Kit',
                    'Electric EV Kit',
                    'Orthopedic Seat Build',
                    'Mobility Aids',
                  ].map((preset) => (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => setWaVehicle(preset)}
                      className={`rounded-full border px-2.5 py-1 text-[10px] font-semibold transition ${
                        waVehicle === preset
                          ? 'border-[#0891b2] bg-[#0891b2] text-white'
                          : 'border-[#072a33]/12 bg-[#f4fbfb] text-[#35555e] hover:border-[#0891b2]'
                      }`}
                    >
                      {preset}
                    </button>
                  ))}
                </div>

                <div className="grid grid-cols-2 gap-2.5">
                  <input
                    required
                    value={waName}
                    onChange={(e) => setWaName(e.target.value)}
                    placeholder="Your Name *"
                    className="w-full rounded-lg border border-[#072a33]/15 bg-[#f4fbfb] px-3 py-2 text-xs text-[#072a33] placeholder:text-[#516d75] focus:border-[#0891b2] focus:bg-white focus:outline-none"
                  />
                  <input
                    required
                    type="tel"
                    value={waPhone}
                    onChange={(e) => setWaPhone(e.target.value)}
                    placeholder="Mobile No. *"
                    className="w-full rounded-lg border border-[#072a33]/15 bg-[#f4fbfb] px-3 py-2 text-xs text-[#072a33] placeholder:text-[#516d75] focus:border-[#0891b2] focus:bg-white focus:outline-none"
                  />
                </div>

                <input
                  required
                  value={waVehicle}
                  onChange={(e) => setWaVehicle(e.target.value)}
                  placeholder="Vehicle Brand & Model (e.g. Honda Activa 6G) *"
                  className="w-full rounded-lg border border-[#072a33]/15 bg-[#f4fbfb] px-3 py-2 text-xs text-[#072a33] placeholder:text-[#516d75] focus:border-[#0891b2] focus:bg-white focus:outline-none"
                />

                <input
                  required
                  value={waCity}
                  onChange={(e) => setWaCity(e.target.value)}
                  placeholder="City & State (e.g. Kanpur, UP) *"
                  className="w-full rounded-lg border border-[#072a33]/15 bg-[#f4fbfb] px-3 py-2 text-xs text-[#072a33] placeholder:text-[#516d75] focus:border-[#0891b2] focus:bg-white focus:outline-none"
                />

                <textarea
                  rows={2}
                  value={waNotes}
                  onChange={(e) => setWaNotes(e.target.value)}
                  placeholder="Any specific need (hand brake, backrest, canopy)..."
                  className="w-full rounded-lg border border-[#072a33]/15 bg-[#f4fbfb] px-3 py-2 text-xs text-[#072a33] placeholder:text-[#516d75] focus:border-[#0891b2] focus:bg-white focus:outline-none"
                />

                <button
                  type="submit"
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-[#16a34a] py-3 text-xs font-bold text-white transition hover:bg-[#15803d]"
                >
                  <WhatsAppGlyph className="h-4 w-4" />
                  <span>Send Enquiry on WhatsApp</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </form>
            )}
          </div>
        )}

        {/* Beautiful Sticky Floating Quick Enquiry Button */}
        <button
          type="button"
          onClick={handleOpenWhatsAppWidget}
          aria-expanded={waOpen}
          className="group inline-flex items-center gap-3 rounded-full border border-[#06242c]/15 bg-[#06242c] py-2 pl-2.5 pr-4 text-white transition hover:bg-[#0891b2]"
        >
          <span className="relative flex h-9 w-9 items-center justify-center rounded-full bg-[#16a34a] text-white">
            <WhatsAppGlyph className="h-4 w-4" />
            <span className="absolute -top-0.5 -right-0.5 h-2.5 w-2.5 rounded-full border-2 border-[#06242c] bg-[#5eead4]" />
          </span>
          <span className="text-left">
            <span className="block text-[10px] font-semibold uppercase tracking-wider text-[#5eead4]">
              WhatsApp Desk
            </span>
            <span className="block text-xs font-bold leading-tight text-white">
              {waOpen ? 'Close Enquiry' : 'Quick Enquiry'}
            </span>
          </span>
        </button>
      </div>

      {/* Fitment Quote Modal */}
      {quoteModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#06242c]/50 p-4 backdrop-blur-xs">
          <div className="w-full max-w-md rounded-xl border border-[#072a33]/15 bg-white p-6">
            <div className="flex items-center justify-between border-b border-[#072a33]/10 pb-3">
              <div>
                <h3 className="text-lg font-bold text-[#072a33]">Commission DivyaRath Fitment</h3>
                <p className="text-xs text-[#516d75]">
                  Selected: <strong className="text-[#0891b2]">{quoteSubject}</strong>
                </p>
              </div>
              <button
                type="button"
                onClick={() => setQuoteModalOpen(false)}
                className="rounded-lg p-1 text-[#516d75] hover:bg-[#eef9fa] hover:text-[#072a33]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {quoteSent ? (
              <div className="py-6 text-center space-y-4">
                <CheckCircle2 className="mx-auto h-10 w-10 text-[#0d9488]" />
                <div className="text-base font-bold text-[#072a33]">Enquiry Formatted for WhatsApp</div>
                <p className="text-xs text-[#35555e]">
                  Your fitment enquiry for <strong>{quoteSubject}</strong> is ready on WhatsApp
                  (+91-9616278990).
                </p>
                <div className="flex flex-col gap-2">
                  <a
                    href={quoteWaUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#16a34a] px-5 py-2.5 text-xs font-bold text-white hover:bg-[#15803d] transition"
                  >
                    <WhatsAppGlyph className="h-4 w-4" />
                    <span>Open WhatsApp Chat</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => setQuoteModalOpen(false)}
                    className="rounded-full border border-[#072a33]/15 px-5 py-2 text-xs font-semibold text-[#072a33]"
                  >
                    Done
                  </button>
                </div>
              </div>
            ) : (
              <form
                onSubmit={handleQuoteModalSubmit}
                className="mt-4 space-y-3.5"
              >
                <input
                  required
                  name="name"
                  placeholder="Your Name"
                  className="w-full rounded-lg border border-[#072a33]/15 bg-[#f4fbfb] px-3.5 py-2.5 text-sm focus:border-[#0891b2] focus:bg-white focus:outline-none"
                />
                <input
                  required
                  name="phone"
                  type="tel"
                  placeholder="Phone / WhatsApp Number"
                  className="w-full rounded-lg border border-[#072a33]/15 bg-[#f4fbfb] px-3.5 py-2.5 text-sm focus:border-[#0891b2] focus:bg-white focus:outline-none"
                />
                <input
                  required
                  name="city"
                  placeholder="Delivery City & Pincode"
                  className="w-full rounded-lg border border-[#072a33]/15 bg-[#f4fbfb] px-3.5 py-2.5 text-sm focus:border-[#0891b2] focus:bg-white focus:outline-none"
                />
                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#16a34a] py-3 text-sm font-semibold text-white hover:bg-[#15803d] transition"
                >
                  <WhatsAppGlyph className="h-4 w-4" />
                  <span>Send Fitment Inquiry on WhatsApp</span>
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
