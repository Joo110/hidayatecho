import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { IconTile } from '@/components/common/Blocks';
import { AppLink } from '@/components/ui/AppLink';
import { Badge } from '@/components/ui/Badge';
import { Icon } from '@/components/ui/Icon';
import { SmartImage } from '@/components/ui/SmartImage';
import { useLanguage } from '@/hooks/useLanguage';
import type { Capability, Industry, NewsItem, Project, TrainingProgram } from '@/types';
import { cn } from '@/utils/cn';
import { formatDate } from '@/utils/format';

const cardBase =
  'group relative flex h-full flex-col overflow-hidden rounded-lg border border-(--c-line) bg-(--c-surface) ' +
  'transition-[box-shadow,transform,border-color] duration-300 ease-soft hover:-translate-y-1 hover:border-gold-400/70 hover:shadow-raised ' +
  'focus-within:border-gold-400/70';

const stretched = 'after:absolute after:inset-0 after:content-[""]';

function MoreLabel({ children }: { children: string }) {
  return (
    <span className="mt-auto inline-flex items-center gap-2 pt-5 font-semibold text-(--c-link) transition-colors group-hover:text-(--c-accent)">
      {children}
      <ArrowRight aria-hidden="true" strokeWidth={1.8} className="size-[1.05em] transition-transform duration-300 ease-soft group-hover:translate-x-1 rtl:-scale-x-100 rtl:group-hover:-translate-x-1" />
    </span>
  );
}

export function CapabilityCard({ item, headingLevel = 'h3' }: { item: Capability; headingLevel?: 'h2' | 'h3' }) {
  const { t, tr } = useLanguage();
  const Heading = headingLevel;
  return (
    <article className={cardBase}>
      <div className="relative">
        <SmartImage
          image={item.image}
          alt=""
          aspect="aspect-[16/10]"
          sizes="(min-width: 1280px) 25vw, (min-width: 640px) 50vw, 100vw"
          imgClassName="transition-transform duration-700 ease-soft group-hover:scale-105"
        />
        <div aria-hidden="true" className="absolute inset-0 bg-linear-to-t from-navy-950/70 to-transparent" />
        <IconTile name={item.icon} size="lg" tone="gold" className="absolute start-5 -bottom-6 shadow-card" />
      </div>
      <div className="flex flex-1 flex-col p-6 pt-10">
        <Heading className="text-[1.1875rem] font-semibold text-(--c-heading)">
          <AppLink to={`/capabilities/${item.slug}`} className={stretched}>
            {tr(item.title)}
          </AppLink>
        </Heading>
        <p className="mt-3 line-clamp-3 text-(--c-text)">{tr(item.summary)}</p>
        <MoreLabel>{t.common.actions.learnMore}</MoreLabel>
      </div>
    </article>
  );
}

export function TrainingCard({ item }: { item: TrainingProgram }) {
  const { t, tr } = useLanguage();
  return (
    <article className={cn(cardBase, 'p-6 sm:p-7')}>
      <IconTile name={item.icon} />
      <h3 className="mt-5 text-[1.1875rem] font-semibold text-(--c-heading)">
        <AppLink to={`/training/${item.slug}`} className={stretched}>
          {tr(item.title)}
        </AppLink>
      </h3>
      <p className="mt-3 text-(--c-text)">{tr(item.summary)}</p>
      <MoreLabel>{t.common.actions.viewProgram}</MoreLabel>
    </article>
  );
}

export function ProjectCard({ item, headingLevel = 'h3' }: { item: Project; headingLevel?: 'h2' | 'h3' }) {
  const { t, tr } = useLanguage();
  const Heading = headingLevel;
  return (
    <article className={cardBase}>
      <div className="relative">
        <SmartImage
          image={item.cover}
          alt=""
          aspect="aspect-[16/10]"
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          imgClassName="transition-transform duration-700 ease-soft group-hover:scale-105"
        />
        <div className="absolute start-4 top-4 flex gap-2">
          <Badge tone="navy">{t.pages.projects.categories[item.category]}</Badge>
        </div>
      </div>
      <div className="flex flex-1 flex-col p-6">
        <p className="text-[0.875rem] text-(--c-muted)">{tr(item.client)}</p>
        <Heading className="mt-1.5 text-[1.1875rem] font-semibold text-(--c-heading)">
          <AppLink to={`/projects/${item.slug}`} className={stretched}>
            {tr(item.title)}
          </AppLink>
        </Heading>
        <MoreLabel>{t.common.actions.viewProject}</MoreLabel>
      </div>
    </article>
  );
}

export function NewsCard({ item, headingLevel = 'h3' }: { item: NewsItem; headingLevel?: 'h2' | 'h3' }) {
  const { t, tr, lang } = useLanguage();
  const Heading = headingLevel;
  return (
    <article className={cardBase}>
      <SmartImage
        image={item.image}
        alt=""
        aspect="aspect-[16/9]"
        sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
        imgClassName="transition-transform duration-700 ease-soft group-hover:scale-105"
      />
      <div className="flex flex-1 flex-col p-6">
        <div className="flex flex-wrap items-center gap-3 text-[0.875rem] text-(--c-muted)">
          <Badge tone="gold">{t.pages.news.categories[item.category]}</Badge>
          <time dateTime={item.date}>{formatDate(item.date, lang)}</time>
        </div>
        <Heading className="mt-4 text-[1.1875rem] font-semibold text-(--c-heading)">
          <AppLink to={`/news/${item.slug}`} className={stretched}>
            {tr(item.title)}
          </AppLink>
        </Heading>
        <p className="mt-3 line-clamp-3 text-(--c-text)">{tr(item.summary)}</p>
        <MoreLabel>{t.common.actions.readArticle}</MoreLabel>
      </div>
    </article>
  );
}

export function NewsFeature({ item, headingLevel = 'h3' }: { item: NewsItem; headingLevel?: 'h2' | 'h3' }) {
  const { t, tr, lang } = useLanguage();
  const Heading = headingLevel;
  return (
    <article className={cn(cardBase, 'lg:grid lg:grid-cols-2')}>
      <div className="relative min-h-60 lg:min-h-88">
        <SmartImage
          image={item.image}
          alt=""
          fill
          sizes="(min-width: 1024px) 50vw, 100vw"
          imgClassName="transition-transform duration-700 ease-soft group-hover:scale-105"
        />
      </div>
      <div className="flex flex-1 flex-col justify-center p-7 sm:p-10 lg:p-12">
        <div className="flex flex-wrap items-center gap-3 text-[0.9375rem] text-(--c-muted)">
          <Badge tone="gold">{t.pages.news.categories[item.category]}</Badge>
          <time dateTime={item.date}>{formatDate(item.date, lang)}</time>
        </div>
        <Heading className="mt-5 text-h3 text-(--c-heading)">
          <AppLink to={`/news/${item.slug}`} className={stretched}>
            {tr(item.title)}
          </AppLink>
        </Heading>
        <p className="mt-4 text-lead text-(--c-text)">{tr(item.summary)}</p>
        <span className="mt-7 inline-flex items-center gap-2 font-semibold text-(--c-link) transition-colors group-hover:text-(--c-accent)">
          {t.common.actions.readArticle}
          <ArrowRight aria-hidden="true" strokeWidth={1.8} className="size-[1.05em] transition-transform duration-300 ease-soft group-hover:translate-x-1 rtl:-scale-x-100 rtl:group-hover:-translate-x-1" />
        </span>
      </div>
    </article>
  );
}

export function IndustryTile({ item }: { item: Industry }) {
  const { tr } = useLanguage();
  return (
    <AppLink
      to={`/industries#${item.slug}`}
      className="on-dark group relative isolate flex aspect-[4/5] flex-col justify-end overflow-hidden rounded-lg bg-navy-900 p-4 sm:p-5"
    >
      <SmartImage
        image={item.image}
        alt=""
        fill
        className="-z-20"
        sizes="(min-width: 1280px) 20vw, (min-width: 640px) 33vw, 50vw"
        imgClassName="transition-transform duration-700 ease-soft group-hover:scale-105"
      />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-linear-to-t from-navy-950 via-navy-950/55 to-navy-950/10" />
      <span
        aria-hidden="true"
        className="absolute end-4 top-4 grid size-9 place-items-center rounded-md bg-navy-950/60 text-gold-300 opacity-0 backdrop-blur-sm transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100"
      >
        <ArrowUpRight className="size-4 rtl:-scale-x-100" />
      </span>
      <Icon name={item.icon} className="mb-3 size-7 text-gold-300" />
      <h3 className="text-[1rem] leading-snug font-semibold hyphens-auto text-white sm:text-[1.125rem]">{tr(item.title)}</h3>
    </AppLink>
  );
}
