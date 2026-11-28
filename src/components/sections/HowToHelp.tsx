'use client';

import {
  ArrowUpRight,
  Building2,
  Check,
  ChevronRight,
  ExternalLink,
  Heart,
  Users,
} from 'lucide-react';
import { CopyBizumButton } from '@/components/ui/CopyBizumButton';
import { useLang } from '@/context/LangContext';
import { DONATION_CONFIG } from '@/data/donationConfig';

const SPONSOR_FORM_URL = 'https://forms.gle/syyGMY9kBKWLsoQq9';

export function HowToHelp() {
  const { tr } = useLang();
  const d = tr.donar;
  const sp = tr.sponsorship;

  const ihelpUrl = DONATION_CONFIG.ihelpUrl || 'https://www.ihelp.org.es/';
  const teamingUrl =
    DONATION_CONFIG.teamingUrl ||
    'https://www.teaming.net/unaescuela-milesdesuenosenkenia';

  return (
    <section
      id="donar"
      style={{
        backgroundColor: '#186ed7',
        backgroundImage:
          'radial-gradient(ellipse at 35% 20%, #1f7de8 0%, #186ed7 52%, #1158b0 100%)',
      }}
      className="relative w-full py-12 sm:py-16 lg:py-20 text-white overflow-hidden"
      aria-labelledby="donar-heading"
    >
      {/* Sutil textura táctil imperceptible (elimina sensación de plástico plano sin ser glossy) */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.035]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
          backgroundSize: '180px 180px',
        }}
        aria-hidden="true"
      />

      {/* Legacy anchor compatibility */}
      <span id="ayuda" className="absolute -top-20" aria-hidden="true" />
      <span id="colabora" className="absolute -top-20" aria-hidden="true" />

      <div className="relative z-10 container-page max-w-6xl mx-auto px-6 sm:px-10 lg:px-12">
        {/* ── Encabezado superior ──────────────────────────────────────────── */}
        <div className="max-w-3xl mb-8 sm:mb-10 lg:mb-12">
          <div className="flex items-center gap-3 mb-2.5 sm:mb-3">
            <span
              className="text-xs sm:text-[13px] font-semibold tracking-[0.25em] text-white/90 uppercase"
              style={{ fontFamily: 'var(--font-body)' }}
            >
              {d.tag || 'DONACIONES'}
            </span>
            <span
              className="h-px w-14 sm:w-16 bg-white/40 inline-block"
              aria-hidden="true"
            />
          </div>

          <h2
            id="donar-heading"
            className="text-3xl sm:text-4xl lg:text-[44px] font-normal leading-[1.15] text-white tracking-tight mb-2.5 sm:mb-3"
            style={{ fontFamily: 'var(--font-editorial)' }}
          >
            {d.headline}
          </h2>

          <p
            className="text-sm sm:text-base text-white/85 max-w-xl leading-relaxed"
            style={{ fontFamily: 'var(--font-body)' }}
          >
            {d.supporting}
          </p>
        </div>

        {/* ── Dos peticiones principales: apadrinar y Bizum ─────────────────── */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 lg:gap-6 items-stretch">
          {/* Apadrinar */}
          <div
            id="apadrina"
            className="scroll-mt-24 flex flex-col rounded-2xl bg-[#F6E7CF] text-[var(--ink)] p-6 sm:p-8 shadow-sm"
          >
            <h3
              className="text-2xl sm:text-3xl font-normal leading-tight mb-3 text-balance"
              style={{ fontFamily: 'var(--font-editorial)' }}
            >
              {sp.heading}
            </h3>
            <p
              className="text-sm sm:text-base text-[var(--ink-muted)] leading-relaxed mb-5 text-pretty"
              style={{ fontFamily: 'var(--font-body)' }}
            >
              {sp.body}
            </p>
            <ul className="mb-6 divide-y divide-[#E3CFA9]">
              {sp.items.map((item: string) => (
                <li
                  key={item}
                  className="flex items-center gap-3 py-2.5 text-sm font-medium"
                  style={{ fontFamily: 'var(--font-body)' }}
                >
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
            <div className="mt-auto">
              <a
                href={SPONSOR_FORM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 min-h-[44px] rounded-full bg-[var(--forest)] hover:bg-[var(--forest-dark)] text-white text-sm font-semibold transition-[background-color,transform] duration-200 active:scale-[0.96] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--forest)] focus-visible:ring-offset-2"
                style={{ fontFamily: 'var(--font-body)' }}
              >
                {sp.cta}
                <ArrowUpRight size={16} strokeWidth={2} aria-hidden="true" />
              </a>
              <p className="mt-3 text-xs text-[var(--text-secondary)]">{sp.note}</p>
            </div>
          </div>

          {/* Bizum */}
          <div className="flex flex-col rounded-2xl border border-white/25 bg-white/10 p-6 sm:p-8">
            <div className="flex items-center gap-3 mb-3">
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="text-white shrink-0"
                aria-hidden="true"
              >
                <circle cx="6.5" cy="7" r="2.2" fill="currentColor" />
                <rect
                  x="10.8"
                  y="2.5"
                  width="3.2"
                  height="19"
                  rx="1.6"
                  transform="rotate(28 12.4 12)"
                  fill="currentColor"
                />
                <circle cx="17.5" cy="17" r="2.2" fill="currentColor" />
              </svg>
              <h3
                className="text-2xl sm:text-3xl font-normal text-white"
                style={{ fontFamily: 'var(--font-editorial)' }}
              >
                {d.bizumTitle || 'Bizum'}
              </h3>
            </div>

            <p
              className="text-sm sm:text-base text-white/85 leading-relaxed mb-6 text-pretty"
              style={{ fontFamily: 'var(--font-body)' }}
            >
              {d.bizumExplanation}
            </p>

            <span
              className="text-[11px] font-semibold tracking-[0.2em] text-white/70 uppercase block mb-1"
              style={{ fontFamily: 'var(--font-body)' }}
            >
              {d.bizumCodeLabel}
            </span>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-3 mb-4">
              <span
                className="text-5xl sm:text-6xl font-normal tracking-tight text-white select-all leading-none tabular-nums"
                style={{ fontFamily: 'var(--font-editorial)' }}
              >
                {DONATION_CONFIG.bizumCode}
              </span>
              <CopyBizumButton
                code={DONATION_CONFIG.bizumCode}
                labelCopy={d.bizumCopy}
                labelCopied={d.bizumCopied}
              />
            </div>
            {d.bizumBankNotice && (
              <p
                className="text-xs text-white/80 leading-relaxed mb-5"
                style={{ fontFamily: 'var(--font-body)' }}
              >
                {d.bizumBankNotice}
              </p>
            )}
            <p
              className="mt-auto pt-4 border-t border-white/20 text-sm sm:text-base font-semibold text-white"
              style={{ fontFamily: 'var(--font-body)' }}
            >
              {d.taxLine}
            </p>
          </div>
        </div>

        {/* ── Otras formas: iHelp, Teaming, empresas ───────────────────────── */}
        <h3
          className="text-xl sm:text-2xl font-normal text-white mt-10 sm:mt-12 mb-4"
          style={{ fontFamily: 'var(--font-editorial)' }}
        >
          {d.otherWaysTitle}
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            { Icon: Heart, title: d.ihelpTitle, desc: d.ihelpDesc, href: ihelpUrl, cta: d.ihelpLink, ext: true },
            { Icon: Users, title: d.teamingTitle, desc: d.teamingExplanation, href: teamingUrl, cta: d.teamingButton, ext: true },
            { Icon: Building2, title: d.companiesTitle, desc: d.companiesDesc, href: '#contacto', cta: d.companiesCta, ext: false },
          ].map(({ Icon, title, desc, href, cta, ext }) => (
            <div key={title} className="flex flex-col rounded-2xl border border-white/25 bg-white/10 p-5">
              <div className="flex items-center gap-3 mb-2">
                <Icon size={20} strokeWidth={1.8} className="text-white shrink-0" aria-hidden="true" />
                <h4
                  className="text-xl font-normal text-white"
                  style={{ fontFamily: 'var(--font-editorial)' }}
                >
                  {title}
                </h4>
              </div>
              <p
                className="text-xs sm:text-sm text-white/85 leading-relaxed mb-4 text-pretty"
                style={{ fontFamily: 'var(--font-body)' }}
              >
                {desc}
              </p>
              <a
                href={href}
                {...(ext ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                className="mt-auto self-start inline-flex items-center gap-1.5 px-4 py-2 min-h-[40px] rounded-full border border-white/40 bg-white/10 hover:bg-white hover:text-[#186ed7] text-white text-xs sm:text-sm font-semibold transition-[background-color,color,transform] duration-200 active:scale-[0.96] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                style={{ fontFamily: 'var(--font-body)' }}
              >
                {ext && <ExternalLink size={14} strokeWidth={2} aria-hidden="true" />}
                <span>{cta}</span>
                <ChevronRight size={14} strokeWidth={2} aria-hidden="true" />
              </a>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
