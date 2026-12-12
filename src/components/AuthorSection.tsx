import { Award, Building2, CheckCircle2, Compass } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { trackClick } from '../services/analytics';

export function AuthorSection() {
  return (
    <section id="author" className="bg-stone-50 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid items-center gap-10 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-10 lg:grid-cols-12">
          {/* Left Author Credibility Card */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl bg-slate-950 p-6 text-white sm:p-8">
              <div className="flex items-center gap-4">
                <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-amber-400/40 bg-gradient-to-br from-amber-400 to-amber-600 text-2xl font-black text-slate-950">
                  AM
                </div>
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-amber-400">
                    About the Author
                  </span>
                  <h3 className="text-2xl font-extrabold text-white">Ali Maseko</h3>
                  <p className="text-xs text-slate-300">
                    South African Entrepreneur &amp; Small Business Consultant
                  </p>
                </div>
              </div>

              <div className="mt-6 grid grid-cols-2 gap-3 border-t border-slate-800 pt-6">
                <div className="rounded-xl bg-slate-900 p-3.5">
                  <p className="text-2xl font-black text-amber-400">15+</p>
                  <p className="mt-0.5 text-xs text-slate-300">
                    Years in hands-on business operations
                  </p>
                </div>
                <div className="rounded-xl bg-slate-900 p-3.5">
                  <p className="text-2xl font-black text-amber-400">3 Sectors</p>
                  <p className="mt-0.5 text-xs text-slate-300">
                    Construction, community orgs &amp; solo owners
                  </p>
                </div>
              </div>

              <ul className="mt-5 space-y-2.5 text-xs text-slate-300">
                <li className="flex items-center gap-2">
                  <Building2 className="h-4 w-4 text-amber-400" />
                  <span>Built for real South African payment timing realities</span>
                </li>
                <li className="flex items-center gap-2">
                  <Compass className="h-4 w-4 text-amber-400" />
                  <span>Founder of Ask-Ally.com business clarity advisory</span>
                </li>
                <li className="flex items-center gap-2">
                  <Award className="h-4 w-4 text-amber-400" />
                  <span>Published under {siteConfig.PRODUCT.publisher}</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Right Bio & Philosophy */}
          <div className="lg:col-span-7">
            <span className="inline-block rounded-full bg-amber-100 px-3 py-1 text-xs font-bold uppercase tracking-wider text-amber-900">
              Clarity &amp; Mechanics — Not Empty Motivation
            </span>

            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">
              Why Ali Maseko Wrote This Survival Guide
            </h2>

            <p className="mt-4 text-base leading-relaxed text-slate-600">
              Ali Maseko is a South African entrepreneur and small business consultant with over 15
              years of hands-on experience in business operations and financial survival
              strategies. Having worked closely with construction companies, community
              organisations, and solo business owners, he has seen first-hand how cash flow—not
              lack of effort—determines whether a business survives or collapses.
            </p>

            <blockquote className="mt-6 rounded-2xl border-l-4 border-amber-500 bg-amber-50/70 p-5 text-sm font-medium leading-relaxed text-slate-800 sm:text-base">
              “This is not a motivational book. It isn’t designed to tell you to just stay positive
              or promise that things will magically get better if you want it badly enough. This is
              about clarity and mechanics—implementing the systems that allow you to see the truth
              of your business so you can finally take back control.”
            </blockquote>

            <div className="mt-6 flex flex-wrap items-center gap-4">
              <a
                href="#checkout"
                onClick={() => trackClick('Author Section Get Guide CTA', 'author')}
                className="inline-flex items-center gap-2 rounded-xl bg-slate-950 px-5 py-3 text-sm font-bold text-white transition hover:bg-slate-800"
              >
                <CheckCircle2 className="h-4 w-4 text-amber-400" />
                <span>Get The Cash Flow Survival Guide</span>
              </a>

              <a
                href={siteConfig.ASK_ALLY_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackClick('Author Section Ask-Ally Link', 'author')}
                className="text-sm font-bold text-amber-800 underline decoration-amber-400 underline-offset-4 hover:text-amber-950"
              >
                Visit ask-ally.com →
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
