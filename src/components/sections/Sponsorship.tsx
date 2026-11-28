'use client';

import { ArrowUpRight, Check } from 'lucide-react';
import { useLang } from '@/context/LangContext';

const SPONSOR_FORM_URL = 'https://forms.gle/syyGMY9kBKWLsoQq9';

export function Sponsorship() {
  const { tr } = useLang();
  const s = tr.sponsorship;

  return (
    <section
      id="apadrina"
      className="relative w-full bg-[var(--ivory)] py-14 sm:py-18 lg:py-20 text-[var(--ink)] border-t border-[var(--border)] scroll-mt-20"
      aria-labelledby="apadrina-heading"
    >
      <div className="container-page max-w-5xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <div className="lg:col-span-7">
            <h2
              id="apadrina-heading"
              className="text-3xl sm:text-4xl lg:text-[44px] font-normal leading-[1.12] tracking-tight mb-5 text-balance"
              style={{ fontFamily: 'var(--font-editorial)' }}
            >
              {s.heading}
            </h2>
            <p className="text-base leading-relaxed text-[var(--ink-muted)] max-w-[52ch] mb-8 text-pretty">
              {s.body}
            </p>
            <a
              href={SPONSOR_FORM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 min-h-[44px] rounded-full bg-[var(--forest)] hover:bg-[var(--forest-dark)] text-white text-sm font-semibold transition-[background-color,transform] duration-200 active:scale-[0.96] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--forest)] focus-visible:ring-offset-2"
            >
              {s.cta}
              <ArrowUpRight size={16} strokeWidth={2} aria-hidden="true" />
            </a>
            <p className="mt-3 text-xs text-[var(--text-secondary)]">{s.note}</p>
          </div>

          <div className="lg:col-span-5 bg-[var(--paper)] rounded-2xl p-6 sm:p-8 border border-[var(--border)] shadow-xs">
            <h3
              className="text-xl font-normal mb-1"
              style={{ fontFamily: 'var(--font-editorial)' }}
            >
              {s.cardTitle}
            </h3>
            <p className="text-sm text-[var(--text-secondary)] mb-5">{s.cardSub}</p>
            <ul className="divide-y divide-[var(--border)]">
              {s.items.map((item: string) => (
                <li key={item} className="flex items-center gap-3 py-3 text-sm font-medium">
                  <Check
                    size={18}
                    strokeWidth={2}
                    className="shrink-0 text-[var(--forest)]"
                    aria-hidden="true"
                  />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
