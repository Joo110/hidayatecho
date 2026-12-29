import { useState, type CSSProperties } from 'react';
import { AnimatePresence, m, useReducedMotion } from 'framer-motion';
import { Pause, Play } from 'lucide-react';
import { TraceMark } from '@/components/ui/Brand';
import { ButtonLink } from '@/components/ui/Button';
import { SmartImage } from '@/components/ui/SmartImage';
import { HERO_INTERVAL, heroSlides } from '@/data/home';
import { useLanguage } from '@/hooks/useLanguage';
import { cn } from '@/utils/cn';

const slides = heroSlides.filter(
  (item): item is typeof item & { id: Exclude<typeof item.id, 'hardware'> } => (item.id as string) !== 'hardware',
);

export function Hero() {
  const { t } = useLanguage();
  const reduce = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [engaged, setEngaged] = useState(false);
  const slide = slides[index];
  const copy = t.home.hero[slide.id];
  const running = playing && !engaged && !reduce;

  return (
    <section
      aria-roledescription="carousel"
      aria-label={t.common.a11y.slides}
      className="on-dark relative isolate flex min-h-[min(100svh,64rem)] flex-col overflow-hidden bg-navy-950"
      onMouseEnter={() => setEngaged(true)}
      onMouseLeave={() => setEngaged(false)}
      onFocus={() => setEngaged(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setEngaged(false);
      }}
    >
      {slides.map((item, itemIndex) => {
        const active = itemIndex === index;
        return (
          <div
            key={item.id}
            aria-hidden="true"
            className={cn('absolute inset-0 -z-20 transition-opacity duration-[1400ms] ease-soft', active ? 'opacity-100' : 'opacity-0')}
          >
            <SmartImage
              image={item.image}
              alt=""
              fill
              priority={itemIndex === 0}
              sizes="100vw"
              imgClassName={cn(active && !reduce && 'hero-image')}
            />
          </div>
        );
      })}
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-navy-950/45" />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-linear-to-r from-navy-950 via-navy-950/75 to-transparent rtl:bg-linear-to-l" />
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 -z-10 h-1/2 bg-linear-to-t from-navy-950 via-navy-950/70 to-transparent" />

      <div className="container-site flex flex-1 flex-col justify-center pt-[calc(var(--header-offset)+3rem)] pb-14">
        <div className="max-w-5xl" aria-live={running ? 'off' : 'polite'}>
          <AnimatePresence mode="wait" initial={false}>
            <m.div
              key={slide.id}
              initial={reduce ? false : { opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduce ? undefined : { opacity: 0, y: -12 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            >
              <p className="mb-7 flex items-center gap-3 text-[1.0625rem] font-semibold text-gold-300">
                <TraceMark />
                {copy.tab}
              </p>
              <h1 className="text-display text-balance text-white">{copy.title}</h1>
              <p className="mt-8 max-w-3xl text-lead text-navy-100">{copy.text}</p>
              <div className="mt-11 flex flex-wrap gap-3.5">
                <ButtonLink to={slide.primaryTo} variant="gold" size="lg" arrow>
                  {copy.primary}
                </ButtonLink>
                <ButtonLink to={slide.secondaryTo} variant="outline-light" size="lg">
                  {copy.secondary}
                </ButtonLink>
              </div>
            </m.div>
          </AnimatePresence>
        </div>
      </div>

      <div className="container-site pb-8">
        <div className="flex items-stretch gap-3 sm:gap-6">
          <div className="grid flex-1 grid-cols-4 gap-2 sm:gap-6">
            {slides.map((item, itemIndex) => {
              const active = itemIndex === index;
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-current={active ? 'true' : undefined}
                  onClick={() => setIndex(itemIndex)}
                  className={cn(
                    'group relative min-h-11 pt-5 text-start text-[1rem] leading-snug font-medium transition-colors',
                    active ? 'text-white' : 'text-navy-300 hover:text-white',
                  )}
                >
                  <span aria-hidden="true" className="absolute inset-x-0 top-0 h-0.5 overflow-hidden bg-white/22">
                    {active && running && (
                      <span
                        key={`${item.id}-${index}`}
                        className="hero-progress block h-full bg-gold-400"
                        style={{ '--hero-interval': `${HERO_INTERVAL}s` } as CSSProperties}
                        onAnimationEnd={() => setIndex((value) => (value + 1) % slides.length)}
                      />
                    )}
                    {active && !running && <span className="block h-full bg-gold-400" />}
                  </span>
                  <span className="max-lg:sr-only">{t.home.hero[item.id].tab}</span>
                </button>
              );
            })}
          </div>
          {!reduce && (
            <button
              type="button"
              onClick={() => setPlaying((value) => !value)}
              aria-label={playing ? t.common.a11y.pauseSlides : t.common.a11y.playSlides}
              className="grid size-11 shrink-0 place-items-center self-start rounded-sm border border-white/25 text-white transition-colors hover:border-gold-300 hover:text-gold-200"
            >
              {playing ? <Pause aria-hidden="true" className="size-4" /> : <Play aria-hidden="true" className="size-4 rtl:-scale-x-100" />}
            </button>
          )}
        </div>
      </div>
    </section>
  );
}