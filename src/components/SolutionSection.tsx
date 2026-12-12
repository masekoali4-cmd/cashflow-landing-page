import { useState, type FormEvent } from 'react';
import { CalendarCheck2, CheckSquare, ExternalLink, FileSpreadsheet, Square, Sparkles } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { visibilityPillars, weeklyResetSteps } from '../data/flipbookContent';
import { trackClick, trackLead } from '../services/analytics';

export function SolutionSection() {
  const [checkedSteps, setCheckedSteps] = useState<Record<number, boolean>>({
    0: true,
    1: true,
  });
  const [leadName, setLeadName] = useState('');
  const [leadEmail, setLeadEmail] = useState('');
  const [leadSubmitted, setLeadSubmitted] = useState(false);

  const toggleStep = (index: number) => {
    setCheckedSteps((prev) => {
      const next = !prev[index];
      trackClick(`Weekly Reset Checklist Item #${index + 1}`, 'solution_weekly_reset', {
        checked: next,
      });
      return { ...prev, [index]: next };
    });
  };

  const handleTrackerLeadSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!leadEmail.trim()) return;
    await trackLead('Ask-Ally Weekly Tracker & Clarity Call Lead', 'solution_clarity_hook', {
      name: leadName.trim() || 'Solo Owner',
      email: leadEmail.trim(),
      interest: 'Free Cash-Flow Clarity Call + Weekly Tracker',
    });
    setLeadSubmitted(true);
  };

  const completedCount = Object.values(checkedSteps).filter(Boolean).length;

  return (
    <section id="whats-inside" className="border-y border-slate-200 bg-stone-50 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-3xl">
          <span className="inline-block rounded-full bg-slate-900 px-3 py-1 text-xs font-bold uppercase tracking-wider text-amber-400">
            What&apos;s Inside · The Visibility System
          </span>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">
            Simple Systems Create Financial Control. Consistency Beats Sophistication.
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-slate-600">
            Once financial pressure becomes visible, it becomes manageable. Inside the paperback
            guide—and previewed in the free digital flipbook—you will learn the 4-part visibility
            structure and a repeatable 30-minute weekly habit that stops problems from ambushing
            you.
          </p>
        </div>

        {/* 4 Pillars */}
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {visibilityPillars.map((pillar) => (
            <div
              key={pillar.number}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
            >
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-amber-100 text-xs font-extrabold text-amber-900">
                {pillar.number}
              </span>
              <h3 className="mt-4 text-lg font-bold text-slate-950">{pillar.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{pillar.description}</p>
            </div>
          ))}
        </div>

        {/* 30-Minute Weekly Reset + Clarity Call Hook */}
        <div className="mt-12 grid gap-8 lg:grid-cols-12">
          {/* Interactive 30-Minute Weekly Reset */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm lg:col-span-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-amber-700">
                  The Weekly Reset Habit
                </span>
                <h3 className="mt-1 text-2xl font-extrabold text-slate-950">
                  30 Minutes Can Change Your Entire Week
                </h3>
              </div>
              <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-bold text-emerald-800">
                {completedCount}/{weeklyResetSteps.length} previewed
              </span>
            </div>

            <p className="mt-3 text-sm text-slate-600">
              Most crises do not appear suddenly—the warning signs sit weeks earlier inside ignored
              numbers and delayed follow-ups. Tap to preview the 6-step weekly reset:
            </p>

            <ul className="mt-5 space-y-2.5">
              {weeklyResetSteps.map((step, index) => {
                const isChecked = Boolean(checkedSteps[index]);
                return (
                  <li key={step}>
                    <button
                      type="button"
                      onClick={() => toggleStep(index)}
                      className={`flex w-full items-start gap-3 rounded-xl border px-4 py-3 text-left text-sm transition ${
                        isChecked
                          ? 'border-emerald-300 bg-emerald-50/80 text-slate-900'
                          : 'border-slate-200 bg-stone-50/60 text-slate-700 hover:border-amber-300'
                      }`}
                    >
                      {isChecked ? (
                        <CheckSquare className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                      ) : (
                        <Square className="mt-0.5 h-4 w-4 shrink-0 text-slate-400" />
                      )}
                      <span className={isChecked ? 'font-medium' : ''}>{step}</span>
                    </button>
                  </li>
                );
              })}
            </ul>

            <p className="mt-5 rounded-xl bg-amber-50 px-4 py-3 text-xs font-semibold text-amber-950">
              “Small systems often create the biggest emotional relief. Visibility reduces panic
              because problems are seen earlier.”
            </p>
          </div>

          {/* ask-ally.com Lead / Clarity Hook */}
          <div className="flex flex-col justify-between rounded-2xl bg-slate-950 p-6 text-white shadow-xl lg:col-span-6 sm:p-8">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-amber-400/30 bg-amber-500/10 px-3 py-1 text-xs font-bold text-amber-300">
                <Sparkles className="h-3.5 w-3.5" />
                <span>ASK-ALLY.COM · COMPANION RESOURCES</span>
              </div>

              <h3 className="mt-4 text-2xl font-extrabold leading-snug text-white">
                Book Your Free Cash-Flow Clarity Call &amp; Get the Weekly Cash-Flow Tracker
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-slate-300">
                Ready to pinpoint the hidden cash-flow pressure points inside your own business—late
                payments, weak timing visibility, tax pressure, or untracked exposure? Connect via{' '}
                <strong className="text-amber-300">ask-ally.com</strong> to book a Free Cash-Flow
                Clarity Call and download the Weekly Cash-Flow Tracker.
              </p>

              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                <a
                  href={siteConfig.CLARITY_CALL_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackClick('Book Free Cash-Flow Clarity Call', 'solution_ask_ally')}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-amber-500 px-4 py-3 text-sm font-bold text-slate-950 transition hover:bg-amber-400"
                >
                  <CalendarCheck2 className="h-4 w-4" />
                  <span>Book Clarity Call</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>

                <a
                  href={siteConfig.WEEKLY_TRACKER_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackClick('Download Weekly Cash-Flow Tracker', 'solution_ask_ally')}
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-700 bg-slate-900 px-4 py-3 text-sm font-semibold text-white transition hover:border-amber-400"
                >
                  <FileSpreadsheet className="h-4 w-4 text-amber-400" />
                  <span>Get Weekly Tracker</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>

            {/* Quick Lead Capture Hook logged to Google Drive */}
            <div className="mt-7 rounded-xl border border-slate-800 bg-slate-900/80 p-5">
              <p className="text-xs font-bold uppercase tracking-wider text-amber-400">
                Or request the Weekly Tracker link directly
              </p>
              {leadSubmitted ? (
                <div className="mt-3 rounded-lg border border-emerald-500/40 bg-emerald-500/10 p-3 text-sm text-emerald-200">
                  Logged! Your clarity request has been recorded. Continue to{' '}
                  <a
                    href={siteConfig.ASK_ALLY_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-bold text-amber-300 underline"
                  >
                    ask-ally.com
                  </a>{' '}
                  to pick your call slot and grab the tracker.
                </div>
              ) : (
                <form onSubmit={handleTrackerLeadSubmit} className="mt-3 grid gap-2.5 sm:grid-cols-5">
                  <input
                    type="text"
                    placeholder="Your name"
                    value={leadName}
                    onChange={(e) => setLeadName(e.target.value)}
                    className="rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white placeholder-slate-500 focus:border-amber-400 focus:outline-none sm:col-span-2"
                  />
                  <input
                    type="email"
                    required
                    placeholder="Email for tracker link"
                    value={leadEmail}
                    onChange={(e) => setLeadEmail(e.target.value)}
                    className="rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white placeholder-slate-500 focus:border-amber-400 focus:outline-none sm:col-span-2"
                  />
                  <button
                    type="submit"
                    className="rounded-lg bg-white px-3 py-2 text-sm font-bold text-slate-950 transition hover:bg-amber-300 sm:col-span-1"
                  >
                    Send
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
