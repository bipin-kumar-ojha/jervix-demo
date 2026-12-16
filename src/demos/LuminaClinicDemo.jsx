import React, { useState } from 'react';
import { Calendar, Check, Clock, HeartPulse, Sparkles, Stethoscope, UserCheck } from 'lucide-react';

const SPECIALISTS = [
  {
    id: 'elena',
    name: 'Dr. Elena Rostova, MD',
    specialty: 'Longevity & Metabolic Health',
    nextSlot: 'Tomorrow • 10:30 AM',
    bio: 'Former Stanford clinical lead specializing in biomarker optimization and metabolic resilience.',
  },
  {
    id: 'marcus',
    name: 'Dr. Marcus Chen, MD',
    specialty: 'Preventive Cardiology',
    nextSlot: 'Thu • 2:00 PM',
    bio: 'Non-invasive vascular imaging, lipidomics, and personalized cardiovascular performance.',
  },
  {
    id: 'priya',
    name: 'Dr. Priya Nair, PhD',
    specialty: 'Sleep & Neuro-Recovery',
    nextSlot: 'Fri • 11:15 AM',
    bio: 'Circadian architecture, HRV recovery protocols, and cognitive longevity programs.',
  },
];

const SLOTS = ['09:30 AM', '10:30 AM', '02:00 PM', '04:15 PM'];

export default function LuminaClinicDemo() {
  const [selectedDoctor, setSelectedDoctor] = useState(SPECIALISTS[0]);
  const [selectedSlot, setSelectedSlot] = useState(SLOTS[1]);
  const [patientName, setPatientName] = useState('');
  const [confirmed, setConfirmed] = useState(false);

  return (
    <div className="min-h-screen bg-[#FAF7F2] text-stone-900 pb-24">
      {/* Header */}
      <header className="sticky top-0 z-30 border-b border-stone-900/10 bg-[#FAF7F2]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-2">
            <HeartPulse className="h-5 w-5 text-amber-800" />
            <span className="font-serif text-2xl italic tracking-tight text-stone-900">
              Lumina Health
            </span>
          </div>
          <nav className="hidden gap-8 text-xs font-medium tracking-wide text-stone-600 uppercase md:flex">
            <a href="#pathways" className="hover:text-stone-950">Care Pathways</a>
            <a href="#specialists" className="hover:text-stone-950">Physicians</a>
            <a href="#booking" className="hover:text-stone-950">Book Visit</a>
          </nav>
          <a
            href="#booking"
            className="rounded-full bg-stone-900 px-5 py-2 text-xs font-medium text-stone-50 transition hover:bg-stone-800"
          >
            Schedule Intake
          </a>
        </div>
      </header>

      {/* Editorial Hero */}
      <section className="mx-auto max-w-6xl px-6 py-20">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-stone-900/15 bg-white px-3.5 py-1 text-xs font-medium text-stone-700">
              <Sparkles className="h-3.5 w-3.5 text-amber-700" />
              <span>Private Preventive &amp; Longevity Medicine</span>
            </div>
            <h1 className="font-serif text-5xl leading-[1.06] text-stone-950 sm:text-6xl">
              Medicine designed around your{' '}
              <span className="italic text-amber-900">next forty years.</span>
            </h1>
            <p className="max-w-xl text-base leading-relaxed text-stone-600">
              Lumina combines 120+ blood biomarkers, whole-body imaging, and unhurried physician
              partnerships in a calm sanctuary built for clarity.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href="#booking"
                className="rounded-full bg-stone-900 px-6 py-3 text-sm font-medium text-white transition hover:bg-stone-800"
              >
                Reserve Initial Consultation
              </a>
              <a
                href="#pathways"
                className="rounded-full border border-stone-900/20 bg-white px-6 py-3 text-sm font-medium text-stone-800 transition hover:bg-stone-100"
              >
                Explore Biomarker Panel
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-3xl border border-stone-900/10 bg-white p-7 shadow-[0_20px_50px_rgba(28,25,23,0.06)] space-y-5">
              <div className="flex items-center justify-between border-b border-stone-900/10 pb-4">
                <div>
                  <div className="text-[11px] uppercase tracking-wider text-stone-500">
                    Sample Member Snapshot
                  </div>
                  <div className="font-serif text-2xl text-stone-900">Quarterly Longevity Index</div>
                </div>
                <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-900">
                  98 / 100
                </span>
              </div>
              <div className="grid grid-cols-2 gap-3 text-xs">
                {[
                  { label: 'Biological Age Delta', val: '-5.4 yrs' },
                  { label: 'VO₂ Max Percentile', val: 'Top 4%' },
                  { label: 'ApoB Target', val: '58 mg/dL' },
                  { label: 'Deep Sleep Avg', val: '1h 52m' },
                ].map((m) => (
                  <div key={m.label} className="rounded-2xl bg-[#FAF7F2] p-3.5">
                    <div className="text-stone-500">{m.label}</div>
                    <div className="mt-1 text-base font-semibold text-stone-900">{m.val}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Care Pathways */}
      <section id="pathways" className="border-y border-stone-900/10 bg-white/70 py-16">
        <div className="mx-auto grid max-w-6xl gap-6 px-6 md:grid-cols-3">
          {[
            {
              icon: Stethoscope,
              title: 'Baseline Deep-Dive',
              desc: '90-minute intake, DEXA body composition, and 120+ metabolic & inflammatory markers.',
            },
            {
              icon: UserCheck,
              title: 'Dedicated Physician',
              desc: 'Direct messaging with your board-certified physician and quarterly protocol updates.',
            },
            {
              icon: Calendar,
              title: 'Same-Week Diagnostics',
              desc: 'Private phlebotomy suite or in-home draw scheduled around your calendar.',
            },
          ].map(({ icon: Icon, title, desc }) => (
            <div key={title} className="rounded-2xl border border-stone-900/10 bg-white p-6">
              <Icon className="h-5 w-5 text-amber-800" />
              <h3 className="mt-4 font-serif text-2xl text-stone-900">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-stone-600">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Interactive Specialist & Booking Section */}
      <section id="booking" className="mx-auto max-w-6xl px-6 py-20">
        <div id="specialists" className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7 space-y-4">
            <h2 className="font-serif text-4xl text-stone-950">1. Choose your physician</h2>
            <div className="space-y-3">
              {SPECIALISTS.map((doc) => {
                const active = selectedDoctor.id === doc.id;
                return (
                  <button
                    key={doc.id}
                    type="button"
                    onClick={() => {
                      setSelectedDoctor(doc);
                      setConfirmed(false);
                    }}
                    className={`w-full rounded-2xl border p-5 text-left transition ${
                      active
                        ? 'border-stone-900 bg-white shadow-md'
                        : 'border-stone-900/10 bg-white/50 hover:bg-white'
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <div className="font-semibold text-stone-950">{doc.name}</div>
                        <div className="text-xs font-medium text-amber-900">{doc.specialty}</div>
                      </div>
                      <span className="rounded-full bg-stone-100 px-3 py-1 text-xs text-stone-700">
                        {doc.nextSlot}
                      </span>
                    </div>
                    <p className="mt-2 text-xs text-stone-600">{doc.bio}</p>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-3xl border border-stone-900/15 bg-white p-7 shadow-lg">
              <h3 className="font-serif text-3xl text-stone-950">2. Confirm Demo Visit</h3>
              <p className="mt-1 text-xs text-stone-500">
                With <span className="font-semibold text-stone-800">{selectedDoctor.name}</span>
              </p>

              {confirmed ? (
                <div className="mt-6 rounded-2xl border border-emerald-200 bg-emerald-50 p-6 text-center space-y-2">
                  <Check className="mx-auto h-8 w-8 text-emerald-700" />
                  <div className="font-semibold text-emerald-950">Appointment Reserved</div>
                  <p className="text-xs text-emerald-800">
                    {patientName || 'Guest'} • {selectedDoctor.name} at {selectedSlot}
                  </p>
                  <button
                    type="button"
                    onClick={() => setConfirmed(false)}
                    className="mt-2 text-xs font-semibold underline text-emerald-900"
                  >
                    Modify booking
                  </button>
                </div>
              ) : (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    setConfirmed(true);
                  }}
                  className="mt-6 space-y-5"
                >
                  <div>
                    <div className="mb-2 flex items-center gap-1.5 text-xs font-medium text-stone-700">
                      <Clock className="h-3.5 w-3.5" />
                      <span>Select Time Slot</span>
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      {SLOTS.map((slot) => (
                        <button
                          key={slot}
                          type="button"
                          onClick={() => setSelectedSlot(slot)}
                          className={`rounded-xl border py-2 text-xs font-medium transition ${
                            selectedSlot === slot
                              ? 'border-stone-900 bg-stone-900 text-white'
                              : 'border-stone-900/15 text-stone-700 hover:bg-stone-50'
                          }`}
                        >
                          {slot}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="mb-1.5 block text-xs font-medium text-stone-700">
                      Patient Full Name
                    </label>
                    <input
                      required
                      value={patientName}
                      onChange={(e) => setPatientName(e.target.value)}
                      placeholder="Alex Morgan"
                      className="w-full rounded-xl border border-stone-900/15 bg-[#FAF7F2] px-3.5 py-2.5 text-sm text-stone-900 focus:border-stone-900 focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full rounded-full bg-stone-900 py-3 text-sm font-medium text-white transition hover:bg-stone-800"
                  >
                    Confirm Appointment ({selectedSlot})
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
