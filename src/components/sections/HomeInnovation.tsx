import { ArrowUpRight } from 'lucide-react';
import { AppLink } from '@/components/ui/AppLink';
import { ArrowLink, ButtonLink } from '@/components/ui/Button';
import { ContentNote } from '@/components/ui/ContentNote';
import { Icon } from '@/components/ui/Icon';
import { Reveal } from '@/components/ui/Motion';
import { Kicker, Section, SectionHeading } from '@/components/ui/Section';
import { SmartImage } from '@/components/ui/SmartImage';
import { developmentLifecycle, innovationAreas, showcase, showcaseCategories, showcaseIn } from '@/data/innovation';
import { useLanguage } from '@/hooks/useLanguage';

export function HomeResearch() {
  const { t, tr } = useLanguage();
  const copy = t.home.innovation;
  return (
    <Section id="research" tone="white" labelledBy="home-research-title">
      <div className="grid gap-x-20 gap-y-14 lg:grid-cols-12">
        <Reveal className="grid grid-cols-6 grid-rows-[auto_auto] gap-3 sm:gap-4 lg:col-span-6">
          <SmartImage image="photos/microscope-objective" alt="" aspect="aspect-[16/10]" className="col-span-6" sizes="(min-width: 1024px) 50vw, 100vw" />
          <SmartImage image="photos/silicon-wafer" alt="" aspect="aspect-[4/3]" className="col-span-4" sizes="(min-width: 1024px) 33vw, 66vw" />
          <SmartImage image="photos/pcb-assembly" alt="" aspect="aspect-[2/3] sm:aspect-auto" className="col-span-2" sizes="(min-width: 1024px) 17vw, 33vw" />
        </Reveal>

        <div className="lg:col-span-6">
          <Kicker className="mb-6">{copy.kicker}</Kicker>
          <h2 id="home-research-title" className="text-h2 text-balance text-ink">
            {copy.title}
          </h2>
          <p className="mt-6 text-lead">{copy.text}</p>

          <h3 className="mt-12 mb-1 text-[1rem] font-semibold text-gold-700">{copy.areasTitle}</h3>
          <ul className="grid gap-x-10 sm:grid-cols-2">
            {innovationAreas.map((area) => (
              <li key={area.id} className="flex items-center gap-3.5 border-b border-line py-4 text-[1.0625rem] font-medium text-ink">
                <Icon name={area.icon} className="size-5 shrink-0 text-gold-600" />
                {tr(area.title)}
              </li>
            ))}
          </ul>

          <ArrowLink to="/innovation" className="mt-10">
            {copy.cta}
          </ArrowLink>
        </div>
      </div>
    </Section>
  );
}

export function ShowcaseGrid() {
  const { t, tr } = useLanguage();
  const copy = t.home.inventions;
  return (
    <ul className="grid gap-px overflow-hidden border border-(--c-line) bg-(--c-line) sm:grid-cols-2 xl:grid-cols-4">
      {showcaseCategories.map((category) => {
        const count = showcaseIn(category.id).length;
        return (
          <li key={category.id} className="plate-zoom group relative isolate flex min-h-[21rem] flex-col justify-end overflow-hidden bg-navy-950 p-7">
            <SmartImage image={category.image} alt="" fill className="-z-20" imgClassName="opacity-55" sizes="(min-width: 1280px) 25vw, (min-width: 640px) 50vw, 100vw" />
            <div aria-hidden="true" className="absolute inset-0 -z-10 bg-linear-to-t from-navy-950 via-navy-950/80 to-navy-950/55" />
            <span className="absolute start-7 top-7 inline-flex items-center gap-2 text-[0.875rem] font-medium text-gold-300">
              <span aria-hidden="true" className="size-1.5 rotate-45 bg-gold-400" />
              {count > 0 ? `${count} ${copy.published}` : copy.empty}
            </span>
            <ArrowUpRight
              aria-hidden="true"
              strokeWidth={1.5}
              className="absolute end-6 top-6 size-6 text-white/50 transition-[color,transform] duration-300 ease-soft group-hover:-translate-y-0.5 group-hover:text-gold-300 rtl:-scale-x-100"
            />
            <Icon name={category.icon} className="mb-4 size-7 text-gold-400" />
            <h3 className="text-[1.375rem] leading-snug font-semibold text-white">
              <AppLink to={category.to} className='after:absolute after:inset-0 after:content-[""]'>
                {tr(category.title)}
              </AppLink>
            </h3>
            <p className="mt-2.5 text-[1rem] leading-normal text-navy-100">{tr(category.description)}</p>
          </li>
        );
      })}
    </ul>
  );
}

export function LifecycleRail() {
  const { tr } = useLanguage();
  return (
    <ol className="grid gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-7">
      {developmentLifecycle.map((stage, index) => (
        <li key={stage.id} className="relative border-t border-(--c-line) pt-6">
          <span aria-hidden="true" className="absolute -top-[5px] start-0 size-[9px] rotate-45 bg-gold-400" />
          <p className="text-[0.9375rem] font-semibold text-(--c-kicker) tabular-nums">{String(index + 1).padStart(2, '0')}</p>
          <h4 className="mt-2 text-[1.125rem] leading-snug font-semibold text-(--c-heading)">{tr(stage.title)}</h4>
          <p className="mt-2 text-[0.9375rem] leading-relaxed text-(--c-text)">{tr(stage.description)}</p>
        </li>
      ))}
    </ol>
  );
}

export function HomeInventions() {
  const { t } = useLanguage();
  const copy = t.home.inventions;
  return (
    <Section id="inventions" tone="deep" labelledBy="home-inventions-title">
      <SectionHeading
        id="home-inventions-title"
        kicker={copy.kicker}
        title={copy.title}
        text={copy.text}
        layout="split"
        action={
          <ButtonLink to="/innovation" variant="outline-light" arrow>
            {t.home.innovation.cta}
          </ButtonLink>
        }
      />
      <ShowcaseGrid />
      {showcase.length === 0 && <ContentNote className="mt-8">{copy.note}</ContentNote>}

      <h3 id="lifecycle" className="mt-20 mb-10 text-h3 text-white lg:mt-28">
        {t.home.innovation.lifecycleTitle}
      </h3>
      <LifecycleRail />
    </Section>
  );
}
