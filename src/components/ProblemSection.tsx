import { AlertTriangle, Flame, ShieldAlert, TrendingDown } from 'lucide-react';
import { fragmentationSources, problemThemes } from '../data/flipbookContent';

const themeIcons = [AlertTriangle, TrendingDown, ShieldAlert, Flame];

export function ProblemSection() {
  return (
    <section id="overview" className="bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-3xl">
          <span className="inline-block rounded-full bg-amber-100 px-3 py-1 text-xs font-bold uppercase tracking-wider text-amber-900">
            The Problem &amp; Reality
          </span>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">
            You Are Not Failing Because of Effort. You Are Operating Without Visibility.
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-slate-600">
            Most solo business owners are hardworking, capable, and constantly busy—yet still
            experience bounced debit orders, sleepless nights, and fragile cash reserves. Here is
            what is actually happening beneath the surface.
          </p>
        </div>

        {/* 4 Core Flipbook Problem Themes */}
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {problemThemes.map((theme, idx) => {
            const Icon = themeIcons[idx % themeIcons.length];
            return (
              <article
                key={theme.id}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-stone-50 p-6 shadow-sm transition hover:border-amber-300 hover:shadow-md sm:p-7"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-xs font-bold uppercase tracking-wider text-amber-700">
                      {theme.tag}
                    </span>
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-slate-900 text-amber-400">
                      <Icon className="h-4 w-4" />
                    </div>
                  </div>
                  <h3 className="mt-3 text-xl font-bold text-slate-950">
                    {theme.title}: <span className="font-semibold text-slate-700">{theme.headline}</span>
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600">
                    {theme.description}
                  </p>
                  <ul className="mt-4 space-y-2 border-t border-slate-200 pt-4 text-sm text-slate-700">
                    {theme.bullets.map((bullet) => (
                      <li key={bullet} className="flex items-start gap-2">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-500" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <blockquote className="mt-5 rounded-xl bg-slate-900 px-4 py-3 text-xs font-medium italic leading-relaxed text-amber-200">
                  “{theme.quote}”
                </blockquote>
              </article>
            );
          })}
        </div>

        {/* Survival Mode vs Structured Foresight + Fragmentation Strip */}
        <div className="mt-12 grid gap-6 lg:grid-cols-12">
          <div className="rounded-2xl border border-rose-200 bg-rose-50/70 p-6 lg:col-span-6 sm:p-7">
            <span className="text-xs font-bold uppercase tracking-wider text-rose-700">
              Survival Mode · Reactive Firefighting
            </span>
            <h3 className="mt-2 text-xl font-bold text-slate-950">
              Are you building a business — or constantly trying to rescue one?
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-slate-700">
              When cash flow is unpredictable, long-term thinking disappears. You take low-margin
              work for quick cash, delay maintenance, postpone tax obligations, push rest aside,
              and make urgent decisions instead of smart ones.
            </p>
            <div className="mt-4">
              <p className="text-xs font-bold uppercase tracking-wide text-slate-700">
                Why it happens — Fragmented Visibility:
              </p>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {fragmentationSources.map((src) => (
                  <span
                    key={src}
                    className="rounded-full border border-rose-200 bg-white px-3 py-1 text-xs font-medium text-slate-700"
                  >
                    {src}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-6 lg:col-span-6 sm:p-7">
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-800">
              Structured Foresight · Predictable Control
            </span>
            <h3 className="mt-2 text-xl font-bold text-slate-950">
              “Just use software” fails without a weekly visibility system.
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-slate-700">
              Generic advice assumes stable income, extra time, and paid subscriptions. You do not
              need more complexity—you need clear weekly visibility so problems become predictable
              weeks before they hit your bank balance.
            </p>
            <div className="mt-5 rounded-xl border border-emerald-200 bg-white p-4">
              <p className="text-sm font-semibold text-slate-900">
                The Breakthrough Shift:
              </p>
              <p className="mt-1 text-sm text-slate-600">
                Stop asking only <span className="font-medium text-slate-900">“How much did I invoice?”</span>{' '}
                Start asking{' '}
                <span className="font-semibold text-emerald-800">
                  “What money is actually arriving, what must survive until then, and what risks are
                  building next month?”
                </span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
