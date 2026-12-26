import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  Calendar,
  CheckCircle2,
  Clock,
  Dumbbell,
  Footprints,
  Heart,
  Instagram,
  MapPin,
  Menu,
  MessageCircle,
  Quote,
  ShieldCheck,
  Smartphone,
  Sparkles,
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

export default function FitKnockkDemo() {
  const [activeModeId, setActiveModeId] = useState(PARTNER_MODES[0].id);
  const [finderFilter, setFinderFilter] = useState('all');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openFaqIdx, setOpenFaqIdx] = useState(0);
  const [waitlistOpen, setWaitlistOpen] = useState(false);
  const [waitlistInterest, setWaitlistInterest] = useState('Gym Partner');
  const [waitlistSubmitted, setWaitlistSubmitted] = useState(false);
  const [inlineWaitlistSent, setInlineWaitlistSent] = useState(false);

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
    <div className="min-h-screen bg-white text-[#111115]">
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
            <a
              href="https://www.instagram.com/fitknockk/?hl=en"
              target="_blank"
              rel="noreferrer"
              className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-[#fdf2f7] px-4 py-2 text-xs font-bold text-[#e11d74] hover:bg-[#fce7f3] transition"
            >
              <Instagram className="h-3.5 w-3.5" />
              <span>Follow Launch</span>
            </a>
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

      {/* Joyful Winter Launch Hero */}
      <section
        id="top"
        className="relative overflow-hidden bg-gradient-to-br from-[#fff5f9] via-white to-[#fdf2f7]"
      >
        <div className="mx-auto grid max-w-[1320px] gap-12 px-6 py-16 lg:grid-cols-12 lg:items-center lg:py-22">
          {/* Left Editorial Pitch */}
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full bg-[#fce7f3] px-4 py-1.5 text-xs font-bold text-[#be185d]">
              <Sparkles className="h-3.5 w-3.5" />
              <span>Launching This Winter • Only 10 Days Left</span>
            </div>

            <h1 className="text-4xl font-extrabold tracking-tight text-[#111115] sm:text-5xl lg:text-[3.7rem] leading-[1.04]">
              Never Skip a Workout{' '}
              <span className="font-serif italic font-semibold text-[#e11d74]">
                Alone Again.
              </span>
            </h1>

            <p className="max-w-xl text-base leading-relaxed text-[#3f3f46] sm:text-lg">
              Thinking <strong className="text-[#111115]">“I’m alone to go to the gym or morning walk”</strong>{' '}
              is the #1 reason fitness plans stop. <strong className="text-[#e11d74]">FitKnockk</strong>{' '}
              matches you with happy, verified workout, running, and garden gup-shup partners right
              in your neighborhood.
            </p>

            {/* Launch Countdown Pill Strip */}
            <div className="inline-flex flex-wrap items-center gap-3 rounded-2xl bg-white px-5 py-3.5">
              <div className="flex items-center gap-2 text-xs font-bold text-[#111115]">
                <Calendar className="h-4 w-4 text-[#e11d74]" />
                <span>Winter Release Countdown:</span>
              </div>
              <div className="flex items-center gap-2 font-mono text-xs font-extrabold">
                <span className="rounded-lg bg-[#fce7f3] px-2.5 py-1 text-[#be185d]">10 DAYS</span>
                <span className="rounded-lg bg-[#f4f4f5] px-2.5 py-1 text-[#111115]">iOS &amp; Android</span>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => openWaitlist('Founding Winter Pass')}
                className="inline-flex items-center gap-2 rounded-full bg-[#e11d74] px-7 py-3.5 text-sm font-bold text-white transition hover:bg-[#be185d]"
              >
                <span>Reserve Your Launch Spot</span>
                <ArrowRight className="h-4 w-4" />
              </button>
              <a
                href="#activities"
                className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-bold text-[#111115] transition hover:bg-[#fce7f3]"
              >
                <span>See Partner Vibes</span>
              </a>
            </div>
          </div>

          {/* Right Stage: Interactive FitKnockk App Preview + Joyful Photo Stack */}
          <div className="lg:col-span-6">
            <div className="grid gap-4 sm:grid-cols-12 sm:items-center">
              {/* Sleek Brand-Matched Phone Preview */}
              <div className="sm:col-span-6 rounded-[2.2rem] bg-[#111115] p-3 text-white">
                <div className="overflow-hidden rounded-[1.7rem] bg-gradient-to-b from-white via-[#fff5f9] to-[#fce7f3] p-4 text-[#111115]">
                  <div className="mx-auto mb-3 h-4 w-20 rounded-full bg-[#111115]" />
                  <div className="flex items-center justify-between pb-3">
                    <img
                      src="/images/fitknockk/logo.png"
                      alt="FitKnockk App"
                      className="h-6 w-auto object-contain"
                    />
                    <span className="rounded-full bg-[#e11d74] px-2.5 py-0.5 text-[9px] font-bold text-white">
                      LIVE IN 10D
                    </span>
                  </div>

                  <div className="rounded-2xl bg-white p-3 space-y-2.5">
                    <div className="text-[10px] font-bold uppercase tracking-wider text-[#e11d74]">
                      Morning Matches Nearby
                    </div>
                    {SAMPLE_PARTNERS.slice(0, 3).map((buddy) => (
                      <div
                        key={buddy.name}
                        className="flex items-center justify-between rounded-xl bg-[#fff5f9] px-3 py-2"
                      >
                        <div>
                          <div className="text-xs font-bold text-[#111115]">{buddy.name}</div>
                          <div className="text-[10px] text-[#52525b]">
                            {buddy.modeLabel} • {buddy.slot.split('•')[0]}
                          </div>
                        </div>
                        <span className="rounded-full bg-[#e11d74] px-2.5 py-1 text-[9px] font-bold text-white">
                          Knock
                        </span>
                      </div>
                    ))}
                  </div>

                  <div className="mt-3 rounded-2xl bg-[#e11d74] p-3 text-white">
                    <div className="text-[10px] font-semibold text-white/85">Today’s Streak</div>
                    <div className="mt-0.5 text-sm font-extrabold">
                      Never Workout Alone Again
                    </div>
                  </div>
                </div>
              </div>

              {/* Two Joyful AI Lifestyle Cards Beside Phone */}
              <div className="sm:col-span-6 space-y-4">
                <div className="overflow-hidden rounded-2xl bg-white">
                  <img
                    src="/images/fitknockk/ai-gym-partners.jpg"
                    alt="Happy Gym Workout Partners"
                    className="aspect-[16/10] w-full object-cover"
                  />
                  <div className="p-3.5">
                    <div className="text-[10px] font-bold uppercase tracking-wider text-[#e11d74]">
                      Gym Buddy Match
                    </div>
                    <div className="text-xs font-bold text-[#111115]">
                      Spot, motivate &amp; celebrate every set
                    </div>
                  </div>
                </div>

                <div className="overflow-hidden rounded-2xl bg-white">
                  <img
                    src="/images/fitknockk/ai-garden-gupshup.jpg"
                    alt="Happy Garden Gup-Shup Fitness Partners"
                    className="aspect-[16/10] w-full object-cover"
                  />
                  <div className="p-3.5">
                    <div className="text-[10px] font-bold uppercase tracking-wider text-[#e11d74]">
                      Morning Walk &amp; Gup-Shup
                    </div>
                    <div className="text-xs font-bold text-[#111115]">
                      Stretch, laugh &amp; connect in the park
                    </div>
                  </div>
                </div>
              </div>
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
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#111115] sm:text-4xl lg:text-[2.75rem] leading-[1.08]">
              Gym, Run, Stretch &amp;{' '}
              <span className="font-serif italic font-normal text-[#e11d74]">
                Garden Gup-Shup Together.
              </span>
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
                <div className="font-serif italic text-base text-[#e11d74]">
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
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#111115] sm:text-4xl">
              From “Maybe Tomorrow” to{' '}
              <span className="font-serif italic font-normal text-[#e11d74]">
                “See You at 6 AM!”
              </span>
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

      {/* Joyful Community Manifesto Band */}
      <section id="community" className="bg-[#111115] text-white py-20">
        <div className="mx-auto max-w-[1320px] px-6">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-[11px] font-bold uppercase tracking-wider text-[#f472b6]">
                <Quote className="h-3.5 w-3.5" />
                <span>Real-Life Consistency</span>
              </div>

              <blockquote className="font-serif text-3xl italic leading-snug text-white sm:text-4xl">
                “When a friend is waiting at the park gate or gym door at 6 AM, excuses vanish—and
                fitness becomes your happiest habit.”
              </blockquote>

              <p className="text-sm leading-relaxed text-white/75">
                Born to turn solo fitness hesitation into shared winter mornings, stronger habits,
                and genuine neighborhood friendships—showcasing live at India Startup Safari ’26 &amp;
                launching nationwide this winter.
              </p>

              <div className="flex flex-wrap gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => openWaitlist('Founding Winter Member')}
                  className="inline-flex items-center gap-2 rounded-full bg-[#e11d74] px-6 py-3 text-xs font-bold text-white hover:bg-[#be185d] transition"
                >
                  <span>Join the Winter Launch</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-6 grid gap-4 sm:grid-cols-2">
              <div className="overflow-hidden rounded-2xl bg-white/5">
                <img
                  src="/images/fitknockk/ai-running-partners.jpg"
                  alt="Morning Running Buddies"
                  className="aspect-[16/10] w-full object-cover"
                />
                <div className="p-4">
                  <div className="text-xs font-bold text-[#f472b6]">6:00 AM Winter Runs</div>
                  <div className="mt-0.5 text-xs text-white/80">
                    No more hitting snooze on chilly mornings.
                  </div>
                </div>
              </div>
              <div className="overflow-hidden rounded-2xl bg-white/5">
                <img
                  src="/images/fitknockk/ai-exercise-partners.jpg"
                  alt="Studio Exercise Partners"
                  className="aspect-[16/10] w-full object-cover"
                />
                <div className="p-4">
                  <div className="text-xs font-bold text-[#f472b6]">Cheer Every Rep</div>
                  <div className="mt-0.5 text-xs text-white/80">
                    Shared energy makes every session fly by.
                  </div>
                </div>
              </div>
            </div>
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

      {/* Spacious Premium Footer */}
      <footer className="bg-[#111115] text-white">
        <div className="mx-auto max-w-[1320px] px-6 pt-20 pb-14">
          <div className="flex flex-col gap-8 border-b border-white/10 pb-14 lg:flex-row lg:items-center lg:justify-between">
            <div className="space-y-4 max-w-xl">
              <div className="inline-flex items-center rounded-2xl bg-white px-5 py-3">
                <img
                  src="/images/fitknockk/logo.png"
                  alt="FitKnockk"
                  className="h-12 sm:h-14 w-auto object-contain"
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

          <div className="flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 text-xs text-white/55 sm:flex-row sm:items-center">
            <div>© 2026 FitKnockk. Building Real-Life Fitness Consistency.</div>
            <div>Launching This Winter • Never Workout Alone Again</div>
          </div>
        </div>
      </footer>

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
