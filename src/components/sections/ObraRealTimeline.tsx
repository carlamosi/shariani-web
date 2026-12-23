'use client';

import { useEffect, useRef, useState, type RefObject } from 'react';
import Image from 'next/image';
import { useLang } from '@/context/LangContext';
import { t } from '@/data/translations';
import { images } from '@/data/images';

/* ─────────────────────────────────────────────────────────────
   Photo mapping per milestone across all five years (2023–2027)
   2023: colaborarOngs (initial dialogue and listening with community)
   2024: mesas (wooden desks & chairs built by local carpenters)
   2025: higieneBucal (oral hygiene workshops and classroom painting)
   2026: ninaFalda (300 school skirts project & entrance mural)
   2027: valla (school grounds where the solar-powered technology classroom is planned)
   ───────────────────────────────────────────────────────────── */
const YEAR_PHOTOS = [
  { img: images.colaborarOngs, isFirst: true,  alt: 'Reunión y escucha activa con docentes y familias de Shariani en 2023' },
  { img: images.mesas,         isFirst: false, alt: 'Pupitres y mesas de madera construidos con carpinteros locales en 2024' },
  { img: images.higieneBucal,  isFirst: false, alt: 'Talleres prácticos de higiene bucodental y aulas restauradas en 2025' },
  { img: images.ninaFalda,     isFirst: false, alt: 'Alumna con falda escolar confeccionada en el proyecto de 300 faldas en 2026' },
  { img: images.valla,         isFirst: false, alt: 'Recinto e instalaciones de Shariani donde se proyecta el aula de tecnología con energía solar para 2027' },
];

/* ─────────────────────────────────────────────────────────────
   useReducedMotion hook
   ───────────────────────────────────────────────────────────── */
function useReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReduced(mq.matches);
    const handler = (e: MediaQueryListEvent) => setReduced(e.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);
  return reduced;
}

/* ─────────────────────────────────────────────────────────────
   useInView hook — triggers once at 15% visibility
   ───────────────────────────────────────────────────────────── */
function useInView(threshold = 0.15) {
  const ref = useRef<HTMLElement>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          obs.disconnect();
        }
      },
      { threshold }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);
  return { ref, inView };
}

/* ─────────────────────────────────────────────────────────────
   useTimelineProgress — draws the thread down to a reading line at 60% of the
   viewport and returns the index of the last year that line has reached
   ───────────────────────────────────────────────────────────── */
function useTimelineProgress(
  containerRef: RefObject<HTMLDivElement | null>,
  threadRef: RefObject<HTMLDivElement | null>
) {
  const [active, setActive] = useState(-1);
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const { top, height } = container.getBoundingClientRect();
      const drawn = Math.max(0, Math.min(height, window.innerHeight * 0.6 - top));
      if (threadRef.current) threadRef.current.style.transform = `scaleY(${drawn / height})`;
      const rows = [...container.querySelectorAll<HTMLElement>(':scope > article')];
      setActive(rows.filter((row) => row.offsetTop + 48 <= drawn).length - 1);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [containerRef, threadRef]);
  return active;
}

/* ─────────────────────────────────────────────────────────────
   ThreeStepStrip — editorial 3-step summary with interactive indicator
   ───────────────────────────────────────────────────────────── */
type Step = { label: string; action: string };

function ThreeStepStrip({ steps, note }: { steps: readonly Step[]; note: string }) {
  return (
    <div className="mb-10 sm:mb-12 md:mb-14">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
        {steps.map((s, i) => (
          <StepItem key={i} label={s.label} action={s.action} />
        ))}
      </div>
      <p
        className="mt-3 text-xs sm:text-[13px] text-[var(--text-secondary)] leading-relaxed"
        style={{ fontFamily: 'var(--font-body)' }}
      >
        {note}
      </p>
    </div>
  );
}

function StepItem({ label, action }: { label: string; action: string }) {
  return (
    <div
      tabIndex={0}
      className="relative pt-3.5 pr-2 pb-1.5 outline-none cursor-default group"
    >
      {/* Base hairline border */}
      <div
        className="absolute top-0 left-0 right-0 h-px bg-[var(--border)]"
        aria-hidden="true"
      />
      {/* Accent border that draws on hover/focus in 250ms */}
      <div
        className="absolute top-0 left-0 h-[2px] bg-[var(--forest)] transition-all duration-300 ease-out w-0 group-hover:w-full group-focus-within:w-full"
        aria-hidden="true"
      />
      <p
        className="text-[11px] font-semibold tracking-[0.14em] uppercase text-[var(--forest)] mb-1"
        style={{ fontFamily: 'var(--font-body)' }}
      >
        {label}
      </p>
      <p
        className="text-base sm:text-[17px] font-normal text-[var(--ink)] leading-snug"
        style={{ fontFamily: 'var(--font-editorial)' }}
      >
        {action}
      </p>
    </div>
  );
}

const LABDOO_VIDEO = '/videos/labdoo-shariani.mp4';

/** YouTube videos shown under the photo of a year */
const YEAR_VIDEO: Record<string, string> = {
  '2026': 'https://www.youtube-nocookie.com/embed/9G5SYwl5JeU?rel=0',
};

/* ─────────────────────────────────────────────────────────────
   YearRow — single editorial milestone row
   Desktop alternates:
     - Even rows (0, 2, 4): Numeral left (2 cols), Story middle (5 cols), Photo right (5 cols)
     - Odd rows (1, 3): Photo left (5 cols), Numeral middle (2 cols), Story right (5 cols)
   Mobile reading order:
     - Year numeral & tag -> Photo -> Heading & body text & actions
   ───────────────────────────────────────────────────────────── */
interface YearRowData {
  year: string;
  tag: string;
  title: string;
  body: string;
  pullQuote: string | null;
  videoLabel: string | null;
  upcoming: boolean;
  ctaPrimary: string | null;
  ctaSecondary: string | null;
  caption?: string;
}

function YearRow({
  data,
  index,
  photo,
  reached,
  active,
  donateHref,
  projectHref,
}: {
  data: YearRowData;
  index: number;
  photo: typeof YEAR_PHOTOS[number];
  reached: boolean;
  active: boolean;
  donateHref: string;
  projectHref: string;
}) {
  const { ref, inView } = useInView(0.15);
  const reduced = useReducedMotion();

  const visible = reduced || inView;
  const isEven = index % 2 === 0;

  return (
    <article
      ref={ref}
      id={data.year}
      className={`relative py-10 sm:py-12 md:py-14 border-t ${
        data.upcoming ? 'border-dashed border-[var(--forest)]/50' : 'border-[var(--border)]'
      }`}
    >
      {/* ── Aligned Year Marker on Timeline Spine ── */}
      <div
        className={`absolute -left-[24px] sm:-left-[33px] md:-left-[37px] top-10 sm:top-12 md:top-14 w-3.5 h-3.5 -translate-y-1/2 rounded-full border-2 transition-all duration-500 motion-reduce:transition-none ${
          data.upcoming ? 'border-dashed' : ''
        } ${
          reached
            ? data.upcoming
              ? 'border-[var(--forest)] bg-[var(--ivory)]'
              : 'border-[var(--forest)] bg-[var(--forest)]'
            : 'border-[var(--border)] bg-[var(--ivory)]'
        } ${active ? 'scale-125 ring-[6px] ring-[var(--forest)]/20' : 'ring-0 ring-transparent'}`}
        aria-hidden="true"
      />

      <div className={`timeline-row ${visible ? 'is-visible' : ''} grid grid-cols-1 md:grid-cols-12 gap-5 sm:gap-6 md:gap-8 lg:gap-10 items-start`}>
        {/*
          Reading sequence on Mobile (< md):
            1. Numeral + Tag (order-0)
            2. Photo (order-1)
            3. Story / Content (order-2)
          Desktop layout:
            Even: Numeral (col 1-2, order-0), Story (col 3-7, order-1), Photo (col 8-12, order-2)
            Odd: Photo (col 1-5, order-0), Numeral (col 6-7, order-1), Story (col 8-12, order-2)
        */}

        {/* 1. Year Numeral + Tag */}
        <div
          className={`flex flex-col gap-1 md:sticky md:top-24 ${
            isEven
              ? 'md:col-span-2 md:order-0 order-0'
              : 'md:col-span-2 md:order-1 order-0'
          }`}
        >
          <span
            className={`text-3xl sm:text-4xl md:text-[42px] lg:text-[46px] font-normal tracking-tight block leading-none origin-left transition-[color,transform] duration-500 motion-reduce:transition-none ${active ? 'scale-110' : ''}`}
            style={{
              fontFamily: 'var(--font-editorial)',
              color: active
                ? 'var(--forest)'
                : reached
                ? 'var(--ink)'
                : 'var(--text-secondary)',
            }}
          >
            {data.year}
          </span>
          <span
            className="text-[11px] font-semibold tracking-[0.14em] uppercase text-[var(--text-secondary)] mt-1.5 block"
            style={{ fontFamily: 'var(--font-body)' }}
          >
            {data.tag}
          </span>
        </div>

        {/* 2. Middle: Title, text, pullquote, video, buttons */}
        <div
          className={`flex flex-col ${
            isEven
              ? 'md:col-span-5 md:order-1 order-2'
              : 'md:col-span-5 md:order-2 order-2'
          }`}
        >
          <h2
            className="text-xl sm:text-2xl lg:text-[26px] font-normal leading-[1.2] tracking-tight text-[var(--ink)] mb-2.5 sm:mb-3"
            style={{ fontFamily: 'var(--font-editorial)' }}
          >
            {data.title}
          </h2>

          <p
            className="text-sm sm:text-[15px] leading-relaxed text-[var(--ink-muted)]"
            style={{ fontFamily: 'var(--font-body)' }}
          >
            {data.body}
          </p>

          {/* Pull-quote (verified testimony for 2024) */}
          {data.pullQuote && (
            <blockquote
              className="border-l-2 border-[var(--forest)] pl-3.5 my-3 sm:my-3.5 text-sm sm:text-[15px] italic text-[var(--ink)] leading-snug"
              style={{ fontFamily: 'var(--font-editorial)' }}
            >
              “{data.pullQuote.replace(/^[“"«]\s*|\s*[”"»]$/g, '')}”
            </blockquote>
          )}

          {/* Upcoming 2027 Objective CTAs */}
          {data.upcoming && (
            <div className="flex flex-wrap items-center gap-3 pt-3.5">
              {data.ctaPrimary && (
                <a
                  href={donateHref}
                  className="editorial-btn-primary inline-flex items-center justify-center gap-2 min-h-[44px] px-5 sm:px-6 rounded-full text-xs sm:text-sm font-semibold text-white bg-[var(--forest)] hover:bg-[var(--forest-dark)] active:scale-[0.98] transition-all cursor-pointer shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--forest)] focus-visible:ring-offset-2"
                  style={{ fontFamily: 'var(--font-body)' }}
                >
                  <span>{data.ctaPrimary}</span>
                  <span className="btn-arrow transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true">
                    →
                  </span>
                </a>
              )}
              {data.ctaSecondary && (
                <a
                  href={projectHref}
                  className="editorial-btn-secondary inline-flex items-center justify-center min-h-[44px] px-4.5 sm:px-5 rounded-full text-xs sm:text-sm font-semibold text-[var(--ink)] bg-white/70 hover:bg-white border border-[var(--border)] active:scale-[0.98] transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--forest)] focus-visible:ring-offset-2"
                  style={{ fontFamily: 'var(--font-body)' }}
                >
                  {data.ctaSecondary}
                </a>
              )}
            </div>
          )}
        </div>

        {/* 3. Photo column */}
        <div
          className={`flex flex-col ${
            isEven
              ? 'md:col-span-5 md:order-2 order-1'
              : 'md:col-span-5 md:order-0 order-1'
          }`}
        >
          <figure
            className={`photo-card relative w-full aspect-[4/3] rounded-xl overflow-hidden border ${
              data.upcoming
                ? 'border-dashed border-[var(--forest)]/50 bg-[var(--paper)]'
                : 'border-[var(--border)] bg-[var(--paper)] shadow-sm'
            } group`}
          >
            {data.year === '2027' ? (
              <video
                src={LABDOO_VIDEO}
                poster={LABDOO_VIDEO.replace('.mp4', '-poster.jpg')}
                aria-label={data.caption}
                controls
                playsInline
                preload="none"
                className="absolute inset-0 w-full h-full object-cover bg-black"
              />
            ) : (
            <div className="w-full h-full relative overflow-hidden">
              <Image
                src={photo.img.src}
                alt={data.caption || photo.alt || photo.img.alt}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 45vw, 40vw"
                priority={photo.isFirst}
                loading={photo.isFirst ? 'eager' : 'lazy'}
                placeholder="blur"
                blurDataURL={photo.img.placeholderSrc || 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0IiBoZWlnaHQ9IjMiPjxyZWN0IHdpZHRoPSI0IiBoZWlnaHQ9IjMiIGZpbGw9IiNmM2VmZTciLz48L3N2Zz4='}
                className="photo-img object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.025]"
              />
            </div>
            )}
            {/* Documentary caption (not over the video controls) */}
            {data.year !== '2027' && (
            <figcaption className="photo-caption absolute bottom-0 inset-x-0 p-3 sm:p-3.5 bg-gradient-to-t from-black/80 via-black/40 to-transparent text-white text-xs leading-snug">
              <span className="font-medium text-[11.5px] sm:text-xs text-white/95 block drop-shadow-sm">
                {data.caption || photo.img.alt}
              </span>
            </figcaption>
            )}
          </figure>

          {YEAR_VIDEO[data.year] && (
            <div className="relative w-full aspect-video mt-4 rounded-xl overflow-hidden border border-[var(--border)] bg-black shadow-sm">
              <iframe
                src={YEAR_VIDEO[data.year]}
                title={data.videoLabel ?? data.title}
                loading="lazy"
                allow="encrypted-media; picture-in-picture; fullscreen"
                allowFullScreen
                className="absolute inset-0 w-full h-full border-0"
              />
            </div>
          )}
        </div>
      </div>
    </article>
  );
}

/* ─────────────────────────────────────────────────────────────
   Main ObraRealTimeline component
   ───────────────────────────────────────────────────────────── */
export function ObraRealTimeline() {
  const { lang } = useLang();
  const content = t[lang].obraReal;
  const containerRef = useRef<HTMLDivElement>(null);

  const threadRef = useRef<HTMLDivElement>(null);
  const active = useTimelineProgress(containerRef, threadRef);

  // Functional navigation destinations
  const donateHref = `/${lang.toLowerCase()}#donar`;
  const projectHref = `/${lang.toLowerCase()}#proyecto`;

  return (
    <section
      id="obra-real"
      aria-label={content.eyebrow}
      className="pt-28 pb-16 md:pt-36 md:pb-24"
      style={{ background: 'var(--ivory)' }}
    >
      {/* Component-scoped microinteractions */}
      <style>{`
        /* Photo hover zoom */
        .photo-img {
          transition: transform 500ms cubic-bezier(0.16, 1, 0.3, 1);
        }
        @media (hover: hover) and (pointer: fine) {
          .photo-card:hover .photo-img {
            transform: scale(1.025);
          }
          .photo-caption {
            opacity: 0.88;
            transform: translateY(2px);
            transition: opacity 300ms ease, transform 300ms ease;
          }
          .photo-card:hover .photo-caption {
            opacity: 1;
            transform: translateY(0);
          }
        }
        @media (hover: none) {
          .photo-caption {
            opacity: 0.95;
            transform: none;
          }
        }

        /* Editorial link underline grows from left in 200ms */
        .editorial-link-underline {
          position: absolute;
          bottom: -2px;
          left: 0;
          width: 100%;
          height: 1.5px;
          background-color: var(--forest);
          transform: scaleX(0);
          transform-origin: left;
          transition: transform 200ms cubic-bezier(0.16, 1, 0.3, 1);
        }
        .editorial-link:hover .editorial-link-underline,
        .editorial-link:focus-visible .editorial-link-underline {
          transform: scaleX(1);
        }

        /* Button microinteractions: hover raises 1px, active scales 0.98 in 120ms */
        .editorial-btn-primary,
        .editorial-btn-secondary {
          transition: transform 120ms cubic-bezier(0.16, 1, 0.3, 1), background-color 200ms ease, box-shadow 200ms ease, border-color 200ms ease;
        }
        .editorial-btn-primary:hover,
        .editorial-btn-secondary:hover {
          transform: translateY(-1px);
        }
        .editorial-btn-primary:active,
        .editorial-btn-secondary:active {
          transform: scale(0.98);
        }

        /* Each year slides in: year, then photo, then story */
        .timeline-row > * {
          opacity: 0;
          translate: 0 28px;
          transition: opacity 700ms ease, translate 700ms cubic-bezier(0.16, 1, 0.3, 1);
        }
        .timeline-row.is-visible > * { opacity: 1; translate: none; }
        .timeline-row.is-visible > .order-1 { transition-delay: 90ms; }
        .timeline-row.is-visible > .order-2 { transition-delay: 180ms; }

        /* Prefers-reduced-motion overrides */
        @media (prefers-reduced-motion: reduce) {
          .photo-img { transform: none !important; transition: none !important; }
          .photo-caption { opacity: 1 !important; transform: none !important; transition: none !important; }
          .editorial-link-underline { transform: scaleX(1) !important; transition: none !important; }
          .editorial-btn-primary, .editorial-btn-secondary { transform: none !important; transition: none !important; }
          .timeline-row > * { opacity: 1; translate: none; transition: none; }
        }
      `}</style>

      <div className="container-page">
        {/* 2. Single H1 */}
        <h1
          className="text-[var(--ink)] mb-4 sm:mb-5"
          style={{
            fontFamily: 'var(--font-editorial)',
            fontSize: 'clamp(32px, 4.8vw, 56px)',
            letterSpacing: '-0.025em',
            lineHeight: 1.08,
            fontWeight: 600,
          }}
        >
          {content.h1}
        </h1>

        {/* 3. Lead text */}
        <p
          className="text-[var(--ink-muted)] mb-8 sm:mb-10"
          style={{
            fontFamily: 'var(--font-body)',
            fontSize: 'clamp(15px, 1.6vw, 17.5px)',
            lineHeight: 1.68,
            maxWidth: '680px',
          }}
        >
          {content.lead}
        </p>

        {/* 4. Three-step summary strip */}
        <ThreeStepStrip steps={content.steps} note={content.stepsNote} />

        {/* 5. Year rows with vertical timeline spine & markers */}
        <div ref={containerRef} className="relative pl-8 sm:pl-12 md:pl-14">
          {/* Thread: dashed rail, filled down to the reading line */}
          <div
            aria-hidden="true"
            className="absolute left-[14px] sm:left-[21px] md:left-[25px] inset-y-0 border-l-2 border-dashed border-[var(--border)]"
          />
          <div
            ref={threadRef}
            aria-hidden="true"
            className="absolute left-[14px] sm:left-[21px] md:left-[25px] inset-y-0 w-0.5 rounded-full bg-[var(--forest)] origin-top"
            style={{ transform: 'scaleY(0)' }}
          />

          {content.years.map((yearData, idx) => (
            <YearRow
              key={yearData.year}
              data={yearData}
              index={idx}
              photo={YEAR_PHOTOS[idx]}
              reached={idx <= active}
              active={idx === active}
              donateHref={donateHref}
              projectHref={projectHref}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
