import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  Dumbbell,
  Footprints,
  Heart,
  Instagram,
  MapPin,
  Menu,
  MessageCircle,
  ShieldCheck,
  Smartphone,
  Sun,
  Users,
  X,
} from 'lucide-react';

const PARTNER_MODES = [
  {
    id: 'gym',
    code: '01',
    label: 'Gym Partners',
    eyebrow: 'Strength & Spotter Match',
    title: 'Never Lift or Walk Into the Gym Alone.',
    tagline: 'Daily high-fives, spotter confidence, and shared PR celebrations.',
    description:
      'Most people skip the gym because going solo feels intimidating or boring. FitKnockk pairs you with a verified gym partner near your branch and time slot—so showing up becomes the best hour of your day.',
    image: '/images/fitknockk/ai-gym-partners.jpg',
    highlights: [
      { label: 'Match Criteria', value: 'Same Gym, Slot & Fitness Level' },
      { label: 'Safety First', value: 'Verified Profiles & Check-In Streaks' },
      { label: 'Vibe', value: 'Encouraging Spotters & Daily High-Fives' },
    ],
  },
  {
    id: 'running',
    code: '02',
    label: 'Morning Run',
    eyebrow: 'Winter Pace Partners',
    title: 'Brisk Winter Mornings Feel Effortless Together.',
    tagline: 'Match your running pace and park loop with someone waiting at the gate.',
    description:
      'Warm blankets win when no one is waiting for you. Match with neighborhood joggers who share your exact pace (from casual 2K walks to 10K park loops) and turn winter mornings into pure momentum.',
    image: '/images/fitknockk/ai-running-partners.jpg',
    highlights: [
      { label: 'Pace Sync', value: 'Walker, Beginner 3K, or 5K+ Runner' },
      { label: 'Morning Accountability', value: '6:00 AM Park Gate Check-Ins' },
      { label: 'Vibe', value: 'Zero Pressure, Pure Winter Energy' },
    ],
  },
  {
    id: 'exercise',
    code: '03',
    label: 'Exercise & Yoga',
    eyebrow: 'Studio & Home Workouts',
    title: 'Stretch, Train & Cheer Each Other On.',
    tagline: 'Kettlebells, mobility flows, and core routines are twice as fun with a buddy.',
    description:
      'From mat Pilates and kettlebell circuits to evening stretches, FitKnockk connects workout buddies who motivate each other through every rep—no awkward solo sessions.',
    image: '/images/fitknockk/ai-exercise-partners.jpg',
    highlights: [
      { label: 'Focus', value: 'Strength, Yoga, Pilates & Mobility' },
      { label: 'Preference', value: 'Women-Only & Mixed Partner Filters' },
      { label: 'Vibe', value: 'Supportive, Cheerful & Consistent' },
    ],
  },
  {
    id: 'gupshup',
    code: '04',
    label: 'Garden Gup-Shup',
    eyebrow: 'Walks, Chai & Joyful Camaraderie',
    title: 'Morning Walk, Fresh Air & Real Gup-Shup.',
    tagline: 'Because fitness isn’t just reps—it’s laughter, connection, and happy mornings.',
    description:
      'Stretch on the grass, share laughs and life stories in your local garden after a brisk walk, and build friendships that keep you healthy mentally and physically every single morning.',
    image: '/images/fitknockk/ai-garden-gupshup.jpg',
    highlights: [
      { label: 'Community', value: 'Park Walk Groups & Mat Stretch Circles' },
      { label: 'Social Joy', value: 'Post-Walk Garden Gup-Shup & Laughter' },
      { label: 'Vibe', value: 'Warm, Welcoming & Stress-Free' },
    ],
  },
];

const SAMPLE_PARTNERS = [
  {
    name: 'Ananya Verma',
    age: 25,
    mode: 'gym',
    modeLabel: 'Gym Partner',
    slot: '6:30 AM • Morning',
    area: 'Kankarbagh / Boring Road • 0.6 km',
    note: 'Looking for a regular dumbbell & cardio buddy 5 days a week.',
    streak: '14-Day Goal',
  },
  {
    name: 'Rohan & Kabir',
    age: 27,
    mode: 'running',
    modeLabel: 'Morning Run',
    slot: '6:00 AM • Winter Trail',
    area: 'Eco Park Track • 0.9 km',
    note: 'Easy 4 km morning jog + warm-up stretches. Beginners welcome!',
    streak: '30-Day Winter Challenge',
  },
  {
    name: 'Meera & Priya',
    age: 24,
    mode: 'exercise',
    modeLabel: 'Exercise & Yoga',
    slot: '7:00 AM • Studio / Park',
    area: 'Patliputra Colony • 1.1 km',
    note: 'Kettlebell circuits, core workouts, and positive accountability.',
    streak: 'Women-Only Buddy',
  },
  {
    name: 'Saurabh, Neha & Group',
    age: 28,
    mode: 'gupshup',
    modeLabel: 'Garden Gup-Shup',
    slot: '6:45 AM • Park Lawn',
    area: 'Central Botanical Garden • 0.5 km',
    note: '30-min brisk walk, mat stretches & happy morning gup-shup.',
    streak: 'Open Circle (6 Buddies)',
  },
];

const FITKNOCKK_F_PATHS = [
  'M7 22.5C28 15.5 56 9.5 89 5.5C64 13 38 19.5 11 25.5L7 22.5Z',
  'M27.5 17.5L33.5 16L23.5 64.5L17.5 71L18.5 63.5L27.5 17.5Z',
  'M8 44.5C26 40 46 36 69 33.5C50 38.5 31 43 10.5 47.5L8 44.5Z',
];

const FITKNOCKK_F_MASK = `url("data:image/svg+xml,${encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 92 74">${FITKNOCKK_F_PATHS.map(
    (d) => `<path d="${d}" fill="#000"/>`
  ).join('')}</svg>`
)}")`;

function FitKnockkKnockoutWordmark() {
  return (
    <div
      aria-hidden="true"
      className="inline-flex max-w-full items-end justify-center select-none"
    >
      <div className="relative shrink-0 h-[clamp(2.85rem,10.5vw,8.4rem)] w-[clamp(3.55rem,13vw,10.4rem)] -mr-[clamp(1.05rem,3.8vw,3.05rem)] translate-y-[6%]">
        <div
          className="animate-fitknockk-f-fill absolute inset-0"
          style={{
            WebkitMaskImage: FITKNOCKK_F_MASK,
            maskImage: FITKNOCKK_F_MASK,
            WebkitMaskSize: 'contain',
            maskSize: 'contain',
            WebkitMaskRepeat: 'no-repeat',
            maskRepeat: 'no-repeat',
            WebkitMaskPosition: 'center',
            maskPosition: 'center',
          }}
        />
        <svg
          viewBox="0 0 92 74"
          fill="none"
          className="pointer-events-none absolute inset-0 h-full w-full"
        >
          {FITKNOCKK_F_PATHS.map((d) => (
            <path
              key={d}
              d={d}
              stroke="rgba(255, 255, 255, 0.36)"
              strokeWidth="0.9"
            />
          ))}
        </svg>
      </div>
      <span
        style={{ fontFamily: 'var(--font-fit-sans)' }}
        className="animate-fitknockk-wordmark inline-block origin-left scale-x-[1.09] -skew-x-3 text-[clamp(1.8rem,6.6vw,5.4rem)] font-black uppercase italic tracking-[0.11em] leading-none pr-[0.22em] mr-[0.22em] pb-[0.06em]"
      >
        ITKNOCKK
      </span>
    </div>
  );
}

const WHATSAPP_NUMBER = '';

function WhatsAppGlyph({ className = 'h-4 w-4' }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.5 0 .16 5.34.16 11.9c0 2.1.55 4.15 1.6 5.96L0 24l6.33-1.66a11.87 11.87 0 0 0 5.73 1.46h.01c6.56 0 11.9-5.34 11.9-11.9 0-3.18-1.24-6.16-3.45-8.42ZM12.07 21.8h-.01a9.86 9.86 0 0 1-5.03-1.38l-.36-.21-3.76.99 1-3.66-.24-.38a9.86 9.86 0 0 1-1.51-5.26c0-5.45 4.44-9.89 9.9-9.89 2.64 0 5.13 1.03 7 2.9a9.83 9.83 0 0 1 2.9 7c0 5.46-4.44 9.9-9.89 9.9Zm5.42-7.4c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.76-1.66-2.06-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.22 3.08.15.2 2.1 3.21 5.09 4.5.71.31 1.27.49 1.7.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35Z" />
    </svg>
  );
}

function buildWhatsAppUrl(heading, fields) {
  const lines = [
    heading,
    ...fields.filter(([, val]) => val && String(val).trim()).map(([k, val]) => `• ${k}: ${String(val).trim()}`),
  ].join('\n');
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines)}`;
}

const LAUNCH_METRICS = [
  { value: '10 Days', label: 'Winter Mobile App Launch' },
  { value: '3x More', label: 'Workout Consistency With a Buddy' },
  { value: '4 Vibes', label: 'Gym, Run, Exercise & Garden Gup-Shup' },
  { value: '100%', label: 'Verified Real-Life Partners Nearby' },
];

const FAQS = [
  {
    q: 'Why does FitKnockk exist?',
    a: 'Most people want to stay fit, hit the gym, or go for a morning walk—but skip simply because they feel alone. FitKnockk solves solo workout hesitation by matching you with reliable, friendly fitness partners nearby.',
  },
  {
    q: 'When is the FitKnockk mobile app launching?',
    a: 'Our winter mobile app release launches in the next 10 days on iOS and Android! Joining the Founding Waitlist today unlocks instant priority partner matching on Day 1.',
  },
  {
    q: 'Can I choose women-only partners or specific age/pace groups?',
    a: 'Yes. FitKnockk includes verified safety profiles, activity filters (Gym, Morning Run, Yoga/Exercise, Garden Gup-Shup), preferred time slots, and optional women-only buddy matching.',
  },
  {
    q: 'Do I have to be a pro athlete to join?',
    a: 'Not at all! Whether you want a gentle morning walk with cheerful garden gup-shup or an intense 6 AM gym spotter, you match with buddies at your exact comfort level.',
  },
];

const HERO_SCENES = [
  '/images/fitknockk/ai-running-partners.jpg',
  '/images/fitknockk/ai-garden-gupshup.jpg',
  '/images/fitknockk/ai-exercise-partners.jpg',
];

export default function FitKnockkDemo() {
  const [heroSceneIdx, setHeroSceneIdx] = useState(0);
  const [activeModeId, setActiveModeId] = useState(PARTNER_MODES[0].id);
  const [finderFilter, setFinderFilter] = useState('all');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openFaqIdx, setOpenFaqIdx] = useState(0);
  const [waitlistOpen, setWaitlistOpen] = useState(false);
  const [waitlistInterest, setWaitlistInterest] = useState('Gym Partner');
  const [waitlistSubmitted, setWaitlistSubmitted] = useState(false);
  const [inlineWaitlistSent, setInlineWaitlistSent] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setHeroSceneIdx((prev) => (prev + 1) % HERO_SCENES.length);
    }, 4500);
    return () => clearInterval(timer);
  }, []);

  // Sticky Bottom WhatsApp Quick Enquiry state (blank destination number)
  const [waOpen, setWaOpen] = useState(false);
  const [waName, setWaName] = useState('');
  const [waContact, setWaContact] = useState('');
  const [waActivity, setWaActivity] = useState('Gym Partners');
  const [waCity, setWaCity] = useState('');
  const [waNotes, setWaNotes] = useState('');
  const [waLastUrl, setWaLastUrl] = useState('');

  const handleOpenWhatsAppWidget = () => {
    if (!waOpen) {
      setWaActivity(activeMode.label);
      setWaLastUrl('');
    }
    setWaOpen((prev) => !prev);
  };

  const handleWhatsAppSubmit = (e) => {
    e.preventDefault();
    const url = buildWhatsAppUrl('Hello FitKnockk Team, I have a quick winter launch enquiry:', [
      ['Name', waName],
      ['Contact', waContact],
      ['Partner Vibe', waActivity],
      ['City & Time Slot', waCity],
      ['Notes', waNotes],
    ]);
    setWaLastUrl(url);
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const activeMode = useMemo(
    () => PARTNER_MODES.find((m) => m.id === activeModeId) || PARTNER_MODES[0],
    [activeModeId]
  );

  const visiblePartners = useMemo(() => {
    if (finderFilter === 'all') return SAMPLE_PARTNERS;
    return SAMPLE_PARTNERS.filter((p) => p.mode === finderFilter);
  }, [finderFilter]);

  const openWaitlist = (interest) => {
    setWaitlistInterest(interest || activeMode.label);
    setWaitlistSubmitted(false);
    setWaitlistOpen(true);
  };

  return (
    <div
      style={{ fontFamily: 'var(--font-fit-sans)' }}
      className="min-h-screen bg-white text-[#111115]"
    >
      {/* Top Winter Launch Announcement Bar */}
      <div className="bg-[#111115] text-[11px] text-white/85">
        <div className="mx-auto flex max-w-[1320px] flex-wrap items-center justify-between gap-2 px-6 py-2.5">
          <div className="flex items-center gap-2.5 font-semibold">
            <span className="h-2 w-2 rounded-full bg-[#e11d74]" />
            <span>
              Winter Mobile App Launching in <strong className="text-[#f472b6]">10 Days</strong> •
              Building Real-Life Fitness Consistency
            </span>
          </div>
          <div className="flex items-center gap-4 font-semibold">
            <a
              href="https://www.instagram.com/fitknockk/?hl=en"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-[#f472b6] hover:text-white transition"
            >
              <Instagram className="h-3.5 w-3.5" />
              <span>@fitknockk</span>
            </a>
            <a
              href="#waitlist"
              className="hidden sm:inline-flex text-white hover:text-[#f472b6] transition"
            >
              Claim Early Access →
            </a>
          </div>
        </div>
      </div>

      {/* Creative Brand Header */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-[1320px] items-center justify-between gap-4 px-6 py-3.5">
          <a href="#top" className="flex items-center gap-3 shrink-0">
            <img
              src="/images/fitknockk/logo.png"
              alt="FitKnockk Logo"
              className="h-10 w-auto object-contain"
            />
            <span className="hidden rounded-full bg-[#fdf2f7] px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-[#e11d74] sm:inline-block">
              Winter Launch
            </span>
          </a>

          {/* Center Pill-Rail Navigation */}
          <nav
            aria-label="Primary"
            className="hidden items-center gap-1 rounded-full bg-[#fdf2f7] p-1 lg:flex"
          >
            {[
              { href: '#activities', label: 'Partner Modes' },
              { href: '#how', label: 'How It Works' },
              { href: '#match', label: 'Live Matches' },
              { href: '#community', label: 'Happiness' },
              { href: '#faq', label: 'FAQ' },
            ].map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="rounded-full px-4 py-1.5 text-xs font-semibold text-[#3f3f46] transition hover:bg-white hover:text-[#e11d74]"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => {
                setWaActivity(activeMode.label);
                setWaLastUrl('');
                setWaOpen(true);
              }}
              className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-[#f0fdf4] px-4 py-2 text-xs font-bold text-[#15803d] hover:bg-[#dcfce7] transition"
            >
              <WhatsAppGlyph className="h-3.5 w-3.5" />
              <span>Quick Enquiry</span>
            </button>
            <button
              type="button"
              onClick={() => openWaitlist('Founding Winter Member')}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#e11d74] px-5 py-2 text-xs font-bold text-white transition hover:bg-[#be185d]"
            >
              <span>Get Early Access</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((p) => !p)}
              aria-label="Toggle Menu"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#fdf2f7] text-[#111115] lg:hidden"
            >
              {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="bg-[#fdf2f7] px-6 py-4 lg:hidden">
            <div className="grid grid-cols-2 gap-2 text-xs font-semibold">
              {[
                { href: '#activities', label: 'Partner Modes' },
                { href: '#how', label: 'How It Works' },
                { href: '#match', label: 'Find a Buddy' },
                { href: '#community', label: 'Community Joy' },
                { href: '#waitlist', label: 'Join Winter Launch' },
                { href: '#faq', label: 'FAQ' },
              ].map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="rounded-xl bg-white px-3.5 py-2.5 text-[#111115]"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>
        )}
      </header>

      {/* Luxury Obsidian Editorial Hero */}
      <section
        id="top"
        className="relative overflow-hidden bg-[#0b090d] text-white"
      >
        {/* Translucent Animated Multi-Scene Background Reel */}
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          {HERO_SCENES.map((src, idx) => (
            <img
              key={src}
              src={src}
              alt=""
              className={`animate-fitknockk-kenburns absolute inset-0 h-full w-full object-cover object-center brightness-[0.72] contrast-105 saturate-105 transition-opacity duration-1000 ${
                idx === heroSceneIdx ? 'opacity-100' : 'opacity-0'
              }`}
            />
          ))}
          <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(11,9,13,0.68)_0%,rgba(11,9,13,0.42)_48%,rgba(11,9,13,0.16)_100%)]" />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(11,9,13,0.28)_0%,transparent_35%,rgba(11,9,13,0.58)_100%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_78%_34%,rgba(225,29,116,0.2)_0%,transparent_54%)]" />
        </div>

        <div className="relative z-10 mx-auto max-w-[1320px] px-6 pt-14 pb-10 lg:pt-20 lg:pb-12">
          <div className="grid gap-14 lg:grid-cols-12 lg:items-center">
            {/* Left Minimal Editorial Pitch */}
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-2.5 rounded-full border border-white/20 bg-[#0b090d]/45 px-4 py-1.5 backdrop-blur-md">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#f472b6] opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-[#e11d74]" />
                </span>
                <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#f472b6]">
                  Winter 2026 • Launching in 10 Days
                </span>
              </div>

              <div className="space-y-3">
                <div className="inline-flex items-end select-none">
                  <svg
                    viewBox="0 0 92 74"
                    fill="none"
                    aria-hidden="true"
                    className="h-11 w-14 sm:h-13 sm:w-16 lg:h-[4rem] lg:w-[5rem] shrink-0 translate-y-0.5"
                  >
                    <defs>
                      <linearGradient id="fitknockkLogoF" x1="8" y1="6" x2="88" y2="70" gradientUnits="userSpaceOnUse">
                        <stop offset="0%" stopColor="#f472b6" />
                        <stop offset="100%" stopColor="#e11d74" />
                      </linearGradient>
                    </defs>
                    {/* Wide, sharp top wing */}
                    <path
                      d="M7 22.5C28 15.5 56 9.5 89 5.5C64 13 38 19.5 11 25.5L7 22.5Z"
                      fill="url(#fitknockkLogoF)"
                    />
                    {/* Sharp tapered vertical stem */}
                    <path
                      d="M27.5 17.5L33.5 16L23.5 64.5L17.5 71L18.5 63.5L27.5 17.5Z"
                      fill="url(#fitknockkLogoF)"
                    />
                    {/* Wide, sharp crossbar */}
                    <path
                      d="M8 44.5C26 40 46 36 69 33.5C50 38.5 31 43 10.5 47.5L8 44.5Z"
                      fill="url(#fitknockkLogoF)"
                    />
                  </svg>
                  <span
                    style={{ fontFamily: 'var(--font-fit-sans)' }}
                    className="-ml-5 sm:-ml-6 lg:-ml-8 inline-block origin-left scale-x-[1.08] -skew-x-2 text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold uppercase italic tracking-[0.12em] leading-none bg-gradient-to-r from-white via-[#fce7f3] to-[#f9a8d4] bg-clip-text text-transparent pr-3 pb-1"
                  >
                    ITKNOCKK
                  </span>
                </div>

                <h1
                  style={{ fontFamily: 'var(--font-fit-editorial)' }}
                  className="text-2xl font-bold tracking-[-0.025em] text-white sm:text-3xl lg:text-[2.25rem] leading-[1.2]"
                >
                  Real Partners for Every{' '}
                  <span className="block italic font-semibold text-white/90">
                    Gym, Run &amp; Morning Walk.
                  </span>
                </h1>
              </div>

              <p className="max-w-md text-base leading-relaxed text-white/80 font-normal">
                Built so nobody skips a workout feeling alone—match nearby, stay consistent, and enjoy every session together.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <button
                  type="button"
                  onClick={() => openWaitlist('Founding Winter Member')}
                  className="inline-flex items-center gap-2.5 rounded-full bg-[#e11d74] px-8 py-4 text-xs font-bold uppercase tracking-[0.14em] text-white transition hover:bg-[#be185d]"
                >
                  <span>Claim Early Access</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
                <a
                  href="#how"
                  className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-[#0b090d]/35 px-7 py-4 text-xs font-bold uppercase tracking-[0.14em] text-white backdrop-blur-md transition hover:bg-white/15"
                >
                  <span>How It Works</span>
                </a>
              </div>
            </div>

            {/* Right Sculptural Arch Gallery Composition */}
            <div className="lg:col-span-6">
              <div className="relative mx-auto max-w-[460px] lg:ml-auto lg:mr-4 py-4">
                {/* Architectural Hairline Halo Rings */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -inset-6 rounded-full border border-white/20"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-10 top-12 h-64 w-64 rounded-full bg-[#e11d74]/22 blur-3xl"
                />

                {/* Main Tall Arch Portrait */}
                <div className="group relative overflow-hidden rounded-t-full rounded-b-[2.5rem] border border-white/25 bg-[#161218] aspect-[4/4.6]">
                  <img
                    src="/images/fitknockk/ai-gym-partners.jpg"
                    alt="Happy gym partners training together with FitKnockk"
                    className="h-full w-full object-cover object-center transition duration-700 group-hover:scale-[1.03]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0b090d]/45 via-transparent to-transparent" />
                </div>

                {/* Floating Quiet Glass Tag */}
                <div className="hidden sm:inline-flex items-center gap-2 rounded-full border border-white/20 bg-[#0b090d]/60 px-4 py-2 text-[11px] font-semibold tracking-wider text-white backdrop-blur-md absolute -right-6 top-14">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#f472b6]" />
                  <span>FitKnockk • Partner Match</span>
                </div>

                {/* Offset Garden Gup-Shup Vignette Circle */}
                <div className="absolute -left-4 bottom-6 h-32 w-32 sm:-left-10 sm:h-40 sm:w-40 overflow-hidden rounded-full ring-[5px] ring-white/20 bg-[#161218]">
                  <img
                    src="/images/fitknockk/ai-garden-gupshup.jpg"
                    alt="Friends enjoying morning walk and garden gup-shup"
                    className="h-full w-full object-cover object-center"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Quiet Architectural Footer Line */}
          <div className="mt-14 grid gap-4 border-t border-white/20 pt-7 text-xs text-white/85 sm:grid-cols-3">
            <div className="flex items-center gap-3">
              <span className="font-mono text-[11px] font-bold text-[#f472b6]">01</span>
              <span className="font-semibold uppercase tracking-[0.12em] text-white">Gym Partners</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="font-mono text-[11px] font-bold text-[#f472b6]">02</span>
              <span className="font-semibold uppercase tracking-[0.12em] text-white">Morning Runs</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="font-mono text-[11px] font-bold text-[#f472b6]">03</span>
              <span className="font-semibold uppercase tracking-[0.12em] text-white">Garden Walks &amp; Gup-Shup</span>
            </div>
          </div>
        </div>
      </section>

      {/* Borderless Impact Metrics Strip */}
      <section className="bg-white py-10">
        <div className="mx-auto grid max-w-[1320px] grid-cols-2 gap-4 px-6 lg:grid-cols-4">
          {LAUNCH_METRICS.map((m) => (
            <div key={m.label} className="rounded-2xl bg-[#fdf2f7] px-7 py-6">
              <div className="text-3xl font-extrabold tracking-tight text-[#e11d74]">
                {m.value}
              </div>
              <div className="mt-1.5 text-xs font-semibold uppercase tracking-wide text-[#3f3f46]">
                {m.label}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Interactive Partner Activities Showcase (All 4 Joyful AI Photos) */}
      <section id="activities" className="mx-auto max-w-[1320px] px-6 py-18">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-extrabold tracking-[0.18em] text-[#e11d74] uppercase">
              Every Way You Move
            </p>
            <h2 className="mt-2 text-3xl font-black tracking-[-0.025em] text-[#111115] sm:text-4xl lg:text-[2.75rem] leading-[1.08]">
              Gym, Run, Stretch &amp;{' '}
              <span className="text-[#e11d74]">Garden Gup-Shup Together.</span>
            </h2>
          </div>

          <div className="flex flex-wrap gap-2 rounded-full bg-[#fdf2f7] p-1.5">
            {PARTNER_MODES.map((m) => {
              const active = m.id === activeModeId;
              return (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setActiveModeId(m.id)}
                  className={`rounded-full px-4 py-2 text-xs font-bold transition ${
                    active
                      ? 'bg-[#e11d74] text-white'
                      : 'text-[#3f3f46] hover:bg-white hover:text-[#111115]'
                  }`}
                >
                  <span className="font-mono mr-1.5 opacity-80">{m.code}</span>
                  <span>{m.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Main Activity Stage */}
        <div className="mt-10 grid overflow-hidden rounded-3xl bg-[#fdf2f7] lg:grid-cols-12">
          <div className="lg:col-span-7 relative overflow-hidden bg-[#fce7f3]">
            <img
              src={activeMode.image}
              alt={activeMode.title}
              className="h-full w-full min-h-[300px] lg:min-h-[480px] object-cover"
            />
            <div className="absolute top-5 left-5 rounded-full bg-white/95 px-4 py-1.5 text-[11px] font-bold text-[#e11d74]">
              {activeMode.code} • {activeMode.eyebrow}
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col justify-between bg-[#fff8fb] p-8 lg:p-10">
            <div className="space-y-6">
              <div>
                <div className="text-xs font-bold uppercase tracking-[0.16em] text-[#e11d74]">
                  {activeMode.tagline}
                </div>
                <h3 className="mt-2 text-2xl font-extrabold tracking-tight text-[#111115] sm:text-3xl">
                  {activeMode.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#3f3f46]">
                  {activeMode.description}
                </p>
              </div>

              <div className="space-y-2.5">
                {activeMode.highlights.map((h) => (
                  <div
                    key={h.label}
                    className="flex items-center gap-3.5 rounded-xl bg-white px-4 py-3"
                  >
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#fce7f3] text-[#e11d74]">
                      <CheckCircle2 className="h-4 w-4" />
                    </span>
                    <div>
                      <div className="text-[10px] font-bold uppercase tracking-wider text-[#71717a]">
                        {h.label}
                      </div>
                      <div className="text-sm font-bold text-[#111115]">{h.value}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-8">
              <button
                type="button"
                onClick={() => openWaitlist(activeMode.label)}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#e11d74] py-3.5 text-xs font-bold text-white transition hover:bg-[#be185d]"
              >
                <span>Find a {activeMode.label} Partner</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>

        {/* 4-Card Joyful Lifestyle Gallery */}
        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {PARTNER_MODES.map((m) => {
            const active = m.id === activeModeId;
            return (
              <div
                key={m.id}
                onClick={() => setActiveModeId(m.id)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') setActiveModeId(m.id);
                }}
                className={`group cursor-pointer overflow-hidden rounded-2xl transition ${
                  active
                    ? 'bg-[#111115] text-white'
                    : 'bg-[#fdf2f7] text-[#111115] hover:bg-[#fce7f3]'
                }`}
              >
                <div className="aspect-[16/10] w-full overflow-hidden">
                  <img
                    src={m.image}
                    alt={m.label}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.04]"
                  />
                </div>
                <div className="p-5">
                  <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-[0.14em]">
                    <span className={active ? 'text-[#f472b6]' : 'text-[#e11d74]'}>
                      {m.code} • {m.label}
                    </span>
                    <span className={active ? 'text-white/75' : 'text-[#71717a]'}>
                      {active ? 'Viewing' : 'Explore →'}
                    </span>
                  </div>
                  <h4
                    className={`mt-1.5 text-base font-extrabold ${
                      active ? 'text-white' : 'text-[#111115]'
                    }`}
                  >
                    {m.eyebrow}
                  </h4>
                  <p
                    className={`mt-1 text-xs line-clamp-2 ${
                      active ? 'text-white/75' : 'text-[#3f3f46]'
                    }`}
                  >
                    {m.tagline}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* How FitKnockk Works in 3 Steps */}
      <section id="how" className="bg-[#fdf2f7] py-20">
        <div className="mx-auto max-w-[1320px] px-6">
          <div className="max-w-2xl">
            <p className="text-xs font-extrabold tracking-[0.16em] text-[#e11d74] uppercase">
              Simple 3-Step Matching
            </p>
            <h2 className="mt-2 text-3xl font-black tracking-[-0.025em] text-[#111115] sm:text-4xl">
              From “Maybe Tomorrow” to{' '}
              <span className="text-[#e11d74]">“See You at 6 AM!”</span>
            </h2>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {[
              {
                step: '01',
                icon: Dumbbell,
                title: 'Pick Your Activity & Schedule',
                desc: 'Choose Gym, Morning Run, Yoga/Exercise, or Garden Gup-Shup along with your neighborhood and preferred time.',
              },
              {
                step: '02',
                icon: Users,
                title: 'Knock & Match Nearby Buddies',
                desc: 'Browse verified local partners with matching fitness goals, pace, and energy—and send a friendly Knock.',
              },
              {
                step: '03',
                icon: Heart,
                title: 'Show Up Happy & Build Streaks',
                desc: 'Meet up at the gym or park gate, cheer each other on, enjoy post-workout gup-shup, and never miss a day.',
              },
            ].map(({ step, icon: Icon, title, desc }) => (
              <div key={step} className="rounded-2xl bg-white p-8 space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#fce7f3] text-[#e11d74]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="rounded-full bg-[#fdf2f7] px-3 py-1 font-mono text-[11px] font-bold text-[#e11d74]">
                    STEP {step}
                  </span>
                </div>
                <h3 className="text-lg font-extrabold text-[#111115]">{title}</h3>
                <p className="text-sm leading-relaxed text-[#3f3f46]">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Live Sample Partner Discovery Section */}
      <section id="match" className="mx-auto max-w-[1320px] px-6 py-20">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs font-extrabold tracking-[0.16em] text-[#e11d74] uppercase">
              Preview the App Experience
            </p>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#111115] sm:text-4xl">
              Discover Verified Buddies Near You
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {[
              { id: 'all', label: 'All Buddies' },
              { id: 'gym', label: 'Gym' },
              { id: 'running', label: 'Running' },
              { id: 'exercise', label: 'Exercise' },
              { id: 'gupshup', label: 'Garden Gup-Shup' },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFinderFilter(tab.id)}
                className={`rounded-full px-4 py-2 text-xs font-bold transition ${
                  finderFilter === tab.id
                    ? 'bg-[#e11d74] text-white'
                    : 'bg-[#fdf2f7] text-[#3f3f46] hover:bg-[#fce7f3]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {visiblePartners.map((buddy) => (
            <article
              key={buddy.name}
              className="flex flex-col justify-between rounded-2xl bg-[#fdf2f7] p-6 space-y-5"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="rounded-full bg-white px-3 py-1 text-[10px] font-bold text-[#e11d74]">
                    {buddy.modeLabel}
                  </span>
                  <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-[#15803d]">
                    <ShieldCheck className="h-3.5 w-3.5" />
                    Verified
                  </span>
                </div>

                <div>
                  <h3 className="text-lg font-extrabold text-[#111115]">
                    {buddy.name}, <span className="font-normal text-[#52525b]">{buddy.age}</span>
                  </h3>
                  <div className="mt-1 flex items-center gap-1.5 text-xs font-medium text-[#e11d74]">
                    <Clock className="h-3.5 w-3.5" />
                    <span>{buddy.slot}</span>
                  </div>
                  <div className="mt-0.5 flex items-center gap-1.5 text-xs text-[#52525b]">
                    <MapPin className="h-3.5 w-3.5" />
                    <span>{buddy.area}</span>
                  </div>
                </div>

                <p className="rounded-xl bg-white p-3.5 text-xs leading-relaxed text-[#3f3f46]">
                  “{buddy.note}”
                </p>
              </div>

              <button
                type="button"
                onClick={() => openWaitlist(`Match with ${buddy.modeLabel}`)}
                className="w-full rounded-full bg-[#111115] py-2.5 text-xs font-bold text-white hover:bg-[#e11d74] transition"
              >
                Knock to Match on Launch
              </button>
            </article>
          ))}
        </div>
      </section>

      {/* Animated Dark Launching Soon Section */}
      <section
        id="community"
        className="relative overflow-hidden bg-[#0c0a0d] text-white py-24 lg:py-32"
      >
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          <img
            src="/images/fitknockk/ai-gym-partners.jpg"
            alt=""
            className="animate-fitknockk-kenburns h-full w-full object-cover object-center brightness-[0.42] contrast-110 saturate-[0.95]"
          />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(12,10,13,0.78)_0%,rgba(22,8,16,0.36)_50%,rgba(12,10,13,0.78)_100%)]" />
          <div
            className="animate-fitknockk-aurora-1 absolute -left-24 -top-20 h-[440px] w-[440px] rounded-full blur-3xl"
            style={{
              background:
                'radial-gradient(circle, rgba(225,29,116,0.26) 0%, rgba(225,29,116,0.05) 55%, transparent 75%)',
            }}
          />
          <div
            className="animate-fitknockk-aurora-2 absolute -bottom-24 -right-20 h-[480px] w-[480px] rounded-full blur-3xl"
            style={{
              background:
                'radial-gradient(circle, rgba(244,114,182,0.22) 0%, rgba(157,23,77,0.06) 55%, transparent 75%)',
            }}
          />
          <div
            className="absolute inset-0 opacity-[0.09]"
            style={{
              backgroundImage:
                'radial-gradient(rgba(255,255,255,0.65) 1px, transparent 1px)',
              backgroundSize: '28px 28px',
            }}
          />
          <span
            className="animate-fitknockk-mote absolute left-[12%] top-[24%] h-2 w-2 rounded-full bg-[#f472b6]"
            style={{ animationDelay: '0s' }}
          />
          <span
            className="animate-fitknockk-mote absolute left-[28%] bottom-[22%] h-1.5 w-1.5 rounded-full bg-white/70"
            style={{ animationDelay: '1.6s', animationDuration: '7s' }}
          />
          <span
            className="animate-fitknockk-mote absolute right-[24%] top-[28%] h-2 w-2 rounded-full bg-[#e11d74]"
            style={{ animationDelay: '2.8s', animationDuration: '6.5s' }}
          />
          <span
            className="animate-fitknockk-mote absolute right-[11%] bottom-[26%] h-1.5 w-1.5 rounded-full bg-[#f472b6]"
            style={{ animationDelay: '0.9s', animationDuration: '8s' }}
          />
        </div>

        <div className="relative z-10 mx-auto max-w-[1320px] px-6 text-center space-y-7">
          <div className="inline-flex items-center gap-2.5 rounded-full bg-white/10 px-4 py-1.5 backdrop-blur-md">
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#f472b6] opacity-75" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#e11d74]" />
            </span>
            <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#f472b6]">
              Launching Soon • Winter 2026
            </span>
          </div>

          <div className="flex w-full justify-center select-none py-1 overflow-hidden">
            <FitKnockkKnockoutWordmark />
          </div>

          <h2 className="mx-auto max-w-3xl text-2xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-[2.6rem] leading-tight">
            We are excited to launch soon—
            <span className="text-[#f472b6]"> be a part of our journey.</span>
          </h2>

          <blockquote className="mx-auto max-w-2xl text-base font-medium italic leading-relaxed text-white/85 sm:text-xl">
            “Because nobody should ever skip the gym, a morning run, or a garden walk feeling alone.”
          </blockquote>

          <div className="pt-2">
            <button
              type="button"
              onClick={() => openWaitlist('Founding Winter Member')}
              className="inline-flex items-center gap-2 rounded-full bg-[#e11d74] px-8 py-3.5 text-xs font-bold uppercase tracking-wider text-white hover:bg-[#be185d] transition"
            >
              <span>Join Early Access</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </section>

      {/* Winter Launch Early Access Waitlist Section */}
      <section id="waitlist" className="mx-auto max-w-[1320px] px-6 py-20">
        <div className="grid gap-10 rounded-3xl bg-[#fdf2f7] p-8 lg:grid-cols-12 md:p-12 lg:items-center">
          <div className="lg:col-span-5 space-y-5">
            <div className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-1.5 text-xs font-bold text-[#e11d74]">
              <Smartphone className="h-3.5 w-3.5" />
              <span>Launching in 10 Days</span>
            </div>
            <h2 className="text-3xl font-extrabold tracking-tight text-[#111115] sm:text-4xl">
              Be First on FitKnockk This Winter
            </h2>
            <p className="text-sm leading-relaxed text-[#3f3f46]">
              Reserve your Founding Member spot before public app store release. Get priority buddy
              matching in your city and early-bird community badges.
            </p>
            <div className="flex flex-wrap gap-3 text-xs font-semibold text-[#111115]">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-2">
                <Footprints className="h-3.5 w-3.5 text-[#e11d74]" />
                Free Founding Access
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-2">
                <Sun className="h-3.5 w-3.5 text-[#e11d74]" />
                Verified Local Buddies
              </span>
            </div>
          </div>

          <div className="lg:col-span-7 rounded-2xl bg-white p-7 md:p-8">
            {inlineWaitlistSent ? (
              <div className="py-8 text-center space-y-3">
                <CheckCircle2 className="mx-auto h-10 w-10 text-[#e11d74]" />
                <h3 className="text-xl font-extrabold text-[#111115]">
                  You’re on the Winter Launch List!
                </h3>
                <p className="text-sm text-[#3f3f46] max-w-md mx-auto">
                  We’ll notify you the moment FitKnockk goes live in 10 days so you can meet your
                  first fitness buddy.
                </p>
                <button
                  type="button"
                  onClick={() => setInlineWaitlistSent(false)}
                  className="rounded-full bg-[#fdf2f7] px-5 py-2 text-xs font-bold text-[#e11d74]"
                >
                  Register Another Buddy
                </button>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setInlineWaitlistSent(true);
                }}
                className="grid gap-4 sm:grid-cols-2"
              >
                <div>
                  <label className="mb-1.5 block text-xs font-bold text-[#111115]">Full Name</label>
                  <input
                    required
                    placeholder="Your Name"
                    className="w-full rounded-xl bg-[#fdf2f7] px-4 py-3 text-sm text-[#111115] placeholder:text-[#71717a] focus:bg-[#fff5f9] focus:outline-none focus:ring-2 focus:ring-[#e11d74]/30"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-bold text-[#111115]">
                    Phone / Email
                  </label>
                  <input
                    required
                    placeholder="+91-98XXXXXXXX or email"
                    className="w-full rounded-xl bg-[#fdf2f7] px-4 py-3 text-sm text-[#111115] placeholder:text-[#71717a] focus:bg-[#fff5f9] focus:outline-none focus:ring-2 focus:ring-[#e11d74]/30"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-bold text-[#111115]">
                    City / Neighborhood
                  </label>
                  <input
                    required
                    placeholder="e.g. Patna, Delhi, Bengaluru"
                    className="w-full rounded-xl bg-[#fdf2f7] px-4 py-3 text-sm text-[#111115] placeholder:text-[#71717a] focus:bg-[#fff5f9] focus:outline-none focus:ring-2 focus:ring-[#e11d74]/30"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-bold text-[#111115]">
                    Favorite Partner Vibe
                  </label>
                  <select className="w-full rounded-xl bg-[#fdf2f7] px-4 py-3 text-sm font-medium text-[#111115] focus:bg-[#fff5f9] focus:outline-none focus:ring-2 focus:ring-[#e11d74]/30">
                    <option>Gym Workout Partner</option>
                    <option>Morning Run Buddy</option>
                    <option>Exercise &amp; Yoga Partner</option>
                    <option>Morning Walk &amp; Garden Gup-Shup</option>
                  </select>
                </div>
                <div className="sm:col-span-2">
                  <button
                    type="submit"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#e11d74] py-3.5 text-sm font-bold text-white hover:bg-[#be185d] transition"
                  >
                    <span>Claim My Early Access Pass</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="bg-[#fff8fb] py-20">
        <div className="mx-auto grid max-w-[1320px] gap-12 px-6 lg:grid-cols-12">
          <div className="lg:col-span-4 space-y-4">
            <span className="inline-block rounded-full bg-[#fce7f3] px-4 py-1.5 text-xs font-bold text-[#e11d74]">
              Questions &amp; Answers
            </span>
            <h2 className="text-3xl font-extrabold tracking-tight text-[#111115]">
              Ready to Find Your Fitness Buddy?
            </h2>
            <p className="text-sm leading-relaxed text-[#3f3f46]">
              Everything you need to know about our upcoming 10-day winter mobile app release.
            </p>
          </div>

          <div className="lg:col-span-8 space-y-3">
            {FAQS.map((item, idx) => {
              const open = openFaqIdx === idx;
              return (
                <div key={item.q} className="rounded-2xl bg-white p-6">
                  <button
                    type="button"
                    onClick={() => setOpenFaqIdx(open ? -1 : idx)}
                    className="flex w-full items-center justify-between gap-4 text-left text-sm font-bold text-[#111115] sm:text-base"
                  >
                    <span>{item.q}</span>
                    <span className="text-lg font-bold text-[#e11d74]">{open ? '−' : '+'}</span>
                  </button>
                  {open && (
                    <p className="mt-3 text-xs leading-relaxed text-[#3f3f46] sm:text-sm">
                      {item.a}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Spacious Premium Footer with Animated Dark Backdrop & Knockout Wordmark */}
      <footer className="relative overflow-hidden bg-[#0c0a0d] text-white">
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          <div
            className="animate-fitknockk-aurora-1 absolute -left-24 top-8 h-[360px] w-[360px] rounded-full blur-3xl"
            style={{
              background:
                'radial-gradient(circle, rgba(225,29,116,0.2) 0%, transparent 72%)',
            }}
          />
          <div
            className="animate-fitknockk-aurora-2 absolute -right-24 bottom-0 h-[420px] w-[420px] rounded-full blur-3xl"
            style={{
              background:
                'radial-gradient(circle, rgba(244,114,182,0.18) 0%, transparent 72%)',
            }}
          />
        </div>
        <div className="relative z-10 mx-auto max-w-[1320px] px-6 pt-20 pb-14">
          <div className="flex flex-col gap-8 border-b border-white/10 pb-14 lg:flex-row lg:items-center lg:justify-between">
            <div className="space-y-5 max-w-xl">
              <div className="inline-flex items-center rounded-2xl bg-white px-6 py-3.5">
                <img
                  src="/images/fitknockk/logo.png"
                  alt="FitKnockk Logo"
                  className="h-14 w-auto object-contain"
                />
              </div>
              <p className="text-sm leading-7 text-white/75">
                Building real-life fitness consistency by connecting solo gym-goers, runners,
                walkers, and garden gup-shup buddies. Launching this winter in 10 days.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href="https://www.instagram.com/fitknockk/?hl=en"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-white/10 px-5 py-2.5 text-xs font-semibold text-white hover:bg-white/20 transition"
              >
                <Instagram className="h-4 w-4 text-[#f472b6]" />
                <span>@fitknockk</span>
              </a>
              <button
                type="button"
                onClick={() => openWaitlist('Founding Winter Member')}
                className="inline-flex items-center gap-2 rounded-full bg-[#e11d74] px-6 py-2.5 text-xs font-bold text-white hover:bg-[#be185d] transition"
              >
                <span>Join Early Access</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          <div className="grid gap-12 py-14 sm:grid-cols-2 lg:grid-cols-4">
            <div className="space-y-4">
              <div className="text-xs font-bold uppercase tracking-[0.16em] text-[#f472b6]">
                Partner Modes
              </div>
              <ul className="space-y-3 text-sm text-white/75">
                <li>
                  <a href="#activities" className="hover:text-white transition">
                    Gym Workout Partners
                  </a>
                </li>
                <li>
                  <a href="#activities" className="hover:text-white transition">
                    Morning Run Buddies
                  </a>
                </li>
                <li>
                  <a href="#activities" className="hover:text-white transition">
                    Exercise &amp; Yoga Partners
                  </a>
                </li>
                <li>
                  <a href="#activities" className="hover:text-white transition">
                    Garden Walk &amp; Gup-Shup
                  </a>
                </li>
              </ul>
            </div>

            <div className="space-y-4">
              <div className="text-xs font-bold uppercase tracking-[0.16em] text-[#f472b6]">
                Winter Launch
              </div>
              <ul className="space-y-3 text-sm text-white/75">
                <li>
                  <a href="#top" className="hover:text-white transition">
                    10-Day Countdown
                  </a>
                </li>
                <li>
                  <a href="#how" className="hover:text-white transition">
                    How Matching Works
                  </a>
                </li>
                <li>
                  <a href="#match" className="hover:text-white transition">
                    Live Partner Preview
                  </a>
                </li>
                <li>
                  <a href="#waitlist" className="hover:text-white transition">
                    Founding Member Pass
                  </a>
                </li>
              </ul>
            </div>

            <div className="space-y-4">
              <div className="text-xs font-bold uppercase tracking-[0.16em] text-[#f472b6]">
                Community
              </div>
              <ul className="space-y-3 text-sm text-white/75">
                <li>
                  <a href="#community" className="hover:text-white transition">
                    Consistency Manifesto
                  </a>
                </li>
                <li>
                  <a href="#faq" className="hover:text-white transition">
                    Safety &amp; Verification
                  </a>
                </li>
                <li>
                  <a href="#faq" className="hover:text-white transition">
                    Launch FAQ
                  </a>
                </li>
              </ul>
            </div>

            <div className="space-y-4">
              <div className="text-xs font-bold uppercase tracking-[0.16em] text-[#f472b6]">
                Connect
              </div>
              <ul className="space-y-3 text-sm text-white/75">
                <li>
                  <a
                    href="https://www.instagram.com/fitknockk/?hl=en"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 hover:text-white"
                  >
                    <Instagram className="h-4 w-4 text-[#f472b6]" />
                    <span>Instagram (@fitknockk)</span>
                  </a>
                </li>
                <li className="inline-flex items-center gap-2 text-white/75">
                  <MessageCircle className="h-4 w-4 text-[#f472b6]" />
                  <span>India Startup Safari ’26 Showcase</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Full-Width Footer Knockout Wordmark */}
          <div className="flex w-full justify-center border-t border-white/10 pt-10 pb-8 text-center select-none overflow-hidden">
            <FitKnockkKnockoutWordmark />
          </div>

          <div className="flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 text-xs text-white/55 sm:flex-row sm:items-center">
            <div>© 2026 FitKnockk. Building Real-Life Fitness Consistency.</div>
            <div>Launching This Winter • Never Workout Alone Again</div>
          </div>
        </div>
      </footer>

      {/* Sticky Bottom WhatsApp Quick Enquiry Widget (Blank Number) */}
      <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-3">
        {waOpen && (
          <div className="w-[min(92vw,370px)] overflow-hidden rounded-2xl border border-[#111115]/10 bg-white">
            {/* Widget Header */}
            <div className="flex items-center justify-between bg-[#111115] px-5 py-4 text-white">
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#16a34a] text-white">
                  <WhatsAppGlyph className="h-4 w-4" />
                </div>
                <div>
                  <div className="text-sm font-bold leading-tight">Quick WhatsApp Enquiry</div>
                  <div className="text-[11px] text-[#f472b6]">
                    FitKnockk Winter App Launch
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

            {waLastUrl ? (
              <div className="p-6 text-center space-y-4">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#dcfce7] text-[#15803d]">
                  <WhatsAppGlyph className="h-6 w-6" />
                </div>
                <div className="space-y-1">
                  <h4 className="text-base font-extrabold text-[#111115]">
                    Ready to Send on WhatsApp
                  </h4>
                  <p className="text-xs leading-relaxed text-[#52525b]">
                    Your enquiry for <strong className="text-[#e11d74]">{waActivity}</strong> is
                    formatted and ready to send via WhatsApp.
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
                    <span>Open WhatsApp Chat</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setWaLastUrl('');
                      setWaNotes('');
                    }}
                    className="rounded-full bg-[#fdf2f7] py-2 text-xs font-bold text-[#e11d74]"
                  >
                    Edit or Send New Enquiry
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleWhatsAppSubmit} className="p-5 space-y-3">
                <div className="flex flex-wrap gap-1.5">
                  {[
                    'Gym Partners',
                    'Morning Run',
                    'Exercise & Yoga',
                    'Garden Gup-Shup',
                    'Early App Access',
                  ].map((preset) => (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => setWaActivity(preset)}
                      className={`rounded-full px-2.5 py-1 text-[10px] font-bold transition ${
                        waActivity === preset
                          ? 'bg-[#e11d74] text-white'
                          : 'bg-[#fdf2f7] text-[#3f3f46] hover:bg-[#fce7f3]'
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
                    className="w-full rounded-xl bg-[#fdf2f7] px-3 py-2.5 text-xs text-[#111115] placeholder:text-[#71717a] focus:bg-[#fff5f9] focus:outline-none focus:ring-2 focus:ring-[#e11d74]/30"
                  />
                  <input
                    required
                    value={waContact}
                    onChange={(e) => setWaContact(e.target.value)}
                    placeholder="Your Contact *"
                    className="w-full rounded-xl bg-[#fdf2f7] px-3 py-2.5 text-xs text-[#111115] placeholder:text-[#71717a] focus:bg-[#fff5f9] focus:outline-none focus:ring-2 focus:ring-[#e11d74]/30"
                  />
                </div>

                <input
                  required
                  value={waActivity}
                  onChange={(e) => setWaActivity(e.target.value)}
                  placeholder="Preferred Partner Activity *"
                  className="w-full rounded-xl bg-[#fdf2f7] px-3 py-2.5 text-xs text-[#111115] placeholder:text-[#71717a] focus:bg-[#fff5f9] focus:outline-none focus:ring-2 focus:ring-[#e11d74]/30"
                />

                <input
                  required
                  value={waCity}
                  onChange={(e) => setWaCity(e.target.value)}
                  placeholder="City & Preferred Time (e.g. 6:30 AM) *"
                  className="w-full rounded-xl bg-[#fdf2f7] px-3 py-2.5 text-xs text-[#111115] placeholder:text-[#71717a] focus:bg-[#fff5f9] focus:outline-none focus:ring-2 focus:ring-[#e11d74]/30"
                />

                <textarea
                  rows={2}
                  value={waNotes}
                  onChange={(e) => setWaNotes(e.target.value)}
                  placeholder="Share your fitness goal or questions..."
                  className="w-full rounded-xl bg-[#fdf2f7] px-3 py-2.5 text-xs text-[#111115] placeholder:text-[#71717a] focus:bg-[#fff5f9] focus:outline-none focus:ring-2 focus:ring-[#e11d74]/30"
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

        <button
          type="button"
          onClick={handleOpenWhatsAppWidget}
          aria-expanded={waOpen}
          className="group inline-flex items-center gap-3 rounded-full bg-[#111115] py-2 pl-2.5 pr-4 text-white transition hover:bg-[#e11d74]"
        >
          <span className="relative flex h-9 w-9 items-center justify-center rounded-full bg-[#16a34a] text-white">
            <WhatsAppGlyph className="h-4 w-4" />
            <span className="absolute -top-0.5 -right-0.5 h-2.5 w-2.5 rounded-full border-2 border-[#111115] bg-[#f472b6]" />
          </span>
          <span className="text-left">
            <span className="block text-[10px] font-semibold uppercase tracking-wider text-[#f472b6] group-hover:text-white">
              WhatsApp Desk
            </span>
            <span className="block text-xs font-bold leading-tight text-white">
              {waOpen ? 'Close Enquiry' : 'Quick Enquiry'}
            </span>
          </span>
        </button>
      </div>

      {/* Early Access Waitlist Modal */}
      {waitlistOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#111115]/55 p-4 backdrop-blur-xs">
          <div className="w-full max-w-md rounded-2xl bg-white p-6">
            <div className="flex items-center justify-between pb-4">
              <div>
                <h3 className="text-lg font-extrabold text-[#111115]">
                  Get FitKnockk Early Access
                </h3>
                <p className="text-xs text-[#71717a]">
                  Interest: <strong className="text-[#e11d74]">{waitlistInterest}</strong>
                </p>
              </div>
              <button
                type="button"
                onClick={() => setWaitlistOpen(false)}
                className="rounded-lg p-1 text-[#71717a] hover:bg-[#fdf2f7]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {waitlistSubmitted ? (
              <div className="py-6 text-center space-y-3">
                <CheckCircle2 className="mx-auto h-10 w-10 text-[#e11d74]" />
                <div className="text-base font-extrabold text-[#111115]">Spot Reserved!</div>
                <p className="text-xs text-[#52525b]">
                  You’re on the priority invite list for our 10-day winter launch ({waitlistInterest}).
                </p>
                <button
                  type="button"
                  onClick={() => setWaitlistOpen(false)}
                  className="rounded-full bg-[#e11d74] px-6 py-2 text-xs font-bold text-white"
                >
                  Done
                </button>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setWaitlistSubmitted(true);
                }}
                className="space-y-3.5"
              >
                <input
                  required
                  placeholder="Your Full Name"
                  className="w-full rounded-xl bg-[#fdf2f7] px-4 py-3 text-sm focus:bg-[#fff5f9] focus:outline-none focus:ring-2 focus:ring-[#e11d74]/30"
                />
                <input
                  required
                  placeholder="WhatsApp No. or Email"
                  className="w-full rounded-xl bg-[#fdf2f7] px-4 py-3 text-sm focus:bg-[#fff5f9] focus:outline-none focus:ring-2 focus:ring-[#e11d74]/30"
                />
                <input
                  required
                  placeholder="City & Morning/Evening Time"
                  className="w-full rounded-xl bg-[#fdf2f7] px-4 py-3 text-sm focus:bg-[#fff5f9] focus:outline-none focus:ring-2 focus:ring-[#e11d74]/30"
                />
                <button
                  type="submit"
                  className="w-full rounded-full bg-[#e11d74] py-3 text-sm font-bold text-white hover:bg-[#be185d] transition"
                >
                  Reserve My Winter App Access
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
