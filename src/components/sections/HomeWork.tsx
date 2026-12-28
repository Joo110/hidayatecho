import { ArrowRight, ArrowUpRight, ExternalLink } from 'lucide-react';
import { ContactDetails } from '@/components/common/ContactDetails';
import { ContactForm } from '@/components/common/ContactForm';
import { AppLink } from '@/components/ui/AppLink';
import { ArrowLink, ButtonLink } from '@/components/ui/Button';
import { ContentNote } from '@/components/ui/ContentNote';
import { Icon } from '@/components/ui/Icon';
import { Counter } from '@/components/ui/Motion';
import { Kicker, Section, SectionHeading } from '@/components/ui/Section';
import { SmartImage } from '@/components/ui/SmartImage';
import { highlights, stats } from '@/data/company';
import { industries } from '@/data/industries';
import { methodology, whyUs } from '@/data/method';
import { news } from '@/data/news';
import { openPartnerCategories, partnersIn } from '@/data/partners';
import { projects } from '@/data/projects';
import { useLanguage } from '@/hooks/useLanguage';
import { cn } from '@/utils/cn';
import { formatDate } from '@/utils/format';
import { imageUrl } from '@/utils/images';

const stretched = 'after:absolute after:inset-0 after:content-[""]';

export function HomeProjects() {
  const { t, tr } = useLanguage();
  const copy = t.home.projects;
  const ordered = [...projects].sort((a, b) => Number(b.featured) - Number(a.featured));
  return (
    <Section id="projects" tone="white" labelledBy="home-projects-title">
      <SectionHeading
        id="home-projects-title"
        kicker={copy.kicker}
        title={copy.title}
        text={copy.text}
        layout="split"
        action={<ArrowLink to="/projects">{copy.cta}</ArrowLink>}
      />
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
        {ordered.map((project, index) => {
          const lead = index === 0;
          return (
            <li
              key={project.slug}
              className={cn(
                'on-dark plate-zoom group relative isolate flex flex-col justify-end overflow-hidden bg-navy-950 p-6 sm:p-7',
                lead ? 'min-h-[26rem] sm:col-span-2 lg:row-span-2 lg:min-h-[38rem] lg:p-10' : 'min-h-[18.5rem]',
                index >= 3 && 'lg:col-span-2',
                index > 0 && index === ordered.length - 1 && ordered.length % 2 === 0 && 'sm:max-lg:col-span-2',
              )}
            >
              <SmartImage
                image={project.cover}
                alt=""
                fill
                className="-z-20"
                sizes={lead ? '(min-width: 1024px) 50vw, 100vw' : '(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw'}
              />
              <div aria-hidden="true" className="absolute inset-0 -z-10 bg-linear-to-t from-navy-950 from-10% via-navy-950/88 via-50% to-navy-950/15" />
              <ArrowUpRight
                aria-hidden="true"
                strokeWidth={1.5}
                className="absolute end-6 top-6 size-6 text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-within:opacity-100 rtl:-scale-x-100"
              />
              <p className="text-[0.9375rem] font-medium text-gold-300">{t.pages.projects.categories[project.category]}</p>
              <h3 className={cn('mt-2 text-white', lead ? 'text-h3' : 'text-[1.25rem] leading-snug font-semibold')}>
                <AppLink to={`/projects/${project.slug}`} className={stretched}>
                  {tr(project.title)}
                </AppLink>
              </h3>
              <p className="mt-1.5 text-[0.9375rem] text-navy-100">{tr(project.client)}</p>
            </li>
          );
        })}
      </ul>
    </Section>
  );
}

export function HomeIndustries() {
  const { t, tr } = useLanguage();
  const copy = t.home.industries;
  return (
    <Section id="industries" tone="sand" labelledBy="home-industries-title">
      <SectionHeading
        id="home-industries-title"
        kicker={copy.kicker}
        title={copy.title}
        text={copy.text}
        layout="split"
        action={<ArrowLink to="/industries">{copy.cta}</ArrowLink>}
      />
      <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 xl:grid-cols-5">
        {industries.map((industry) => (
          <li key={industry.slug} className="on-dark plate-zoom group relative isolate flex aspect-[4/5] flex-col justify-end overflow-hidden bg-navy-950 p-4 sm:p-6">
            <SmartImage image={industry.image} alt="" fill className="-z-20" sizes="(min-width: 1280px) 20vw, (min-width: 640px) 33vw, 50vw" />
            <div aria-hidden="true" className="absolute inset-0 -z-10 bg-linear-to-t from-navy-950 via-navy-950/60 to-navy-950/10 transition-colors duration-500 group-hover:via-navy-950/80" />
            <Icon name={industry.icon} className="mb-3 size-6 text-gold-300" />
            <h3 className="text-[1.0625rem] leading-snug font-semibold text-white sm:text-[1.25rem]">
              <AppLink to={`/industries#${industry.slug}`} className={stretched}>
                {tr(industry.title)}
              </AppLink>
            </h3>
            <p className="mt-2 line-clamp-3 text-[0.9375rem] leading-normal text-navy-100 max-sm:hidden">{tr(industry.description)}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}

export function GroupLogos({ className }: { className?: string }) {
  const { tr } = useLanguage();
  return (
    <ul className={cn('grid grid-cols-2 gap-px overflow-hidden border border-line bg-line sm:grid-cols-3 lg:grid-cols-6', className)}>
      {partnersIn('group').map((partner) => (
        <li key={partner.id} className="relative aspect-[5/4] bg-white">
          {partner.logo && (
            <img
              src={imageUrl(partner.logo)}
              alt={tr(partner.name)}
              loading="lazy"
              className="absolute inset-0 size-full object-contain p-6 opacity-85 transition-opacity duration-300 hover:opacity-100"
            />
          )}
        </li>
      ))}
    </ul>
  );
}

export function ClientLinks({ className }: { className?: string }) {
  const { tr } = useLanguage();
  return (
    <ul className={cn('flex flex-wrap gap-2.5', className)}>
      {partnersIn('client').map((partner) => (
        <li key={partner.id}>
          {partner.url ? (
            <AppLink
              to={partner.url}
              className="inline-flex items-center gap-2 border border-navy-200 bg-white px-4 py-2.5 font-medium text-navy-800 transition-colors hover:border-gold-500 hover:text-gold-700"
            >
              {tr(partner.name)}
              <ExternalLink aria-hidden="true" className="size-4 text-muted" />
            </AppLink>
          ) : (
            <span className="inline-flex border border-navy-200 bg-white px-4 py-2.5 font-medium text-navy-800">{tr(partner.name)}</span>
          )}
        </li>
      ))}
    </ul>
  );
}

export function HomePartners() {
  const { t } = useLanguage();
  const copy = t.home.partners;
  const tracks = t.pages.partnerships.categories;
  return (
    <Section id="partnerships" tone="white" labelledBy="home-partners-title">
      <SectionHeading
        id="home-partners-title"
        kicker={copy.kicker}
        title={copy.title}
        text={copy.text}
        layout="split"
        action={<ArrowLink to="/partnerships">{copy.cta}</ArrowLink>}
      />
      <h3 className="mb-6 text-[1.125rem] font-semibold text-ink">{copy.groupTitle}</h3>
      <GroupLogos />

      <div className="mt-16 grid gap-x-20 gap-y-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <h3 className="mb-6 text-[1.125rem] font-semibold text-ink">{copy.clientsTitle}</h3>
          <ClientLinks />
        </div>
        <div className="lg:col-span-7">
          <h3 className="mb-2 text-[1.125rem] font-semibold text-ink">{t.pages.partnerships.categoriesTitle}</h3>
          <dl className="border-t border-ink">
            {openPartnerCategories.map((category) => (
              <div key={category} className="grid gap-x-8 gap-y-1 border-b border-line py-5 sm:grid-cols-[14rem_minmax(0,1fr)]">
                <dt className="font-semibold text-ink">{tracks[category].title}</dt>
                <dd className="text-[1rem]">{tracks[category].text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </Section>
  );
}

export function StatsRow() {
  const { tr } = useLanguage();
  return (
    <div className={cn('grid gap-10', stats.length > 0 && 'lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] lg:gap-16')}>
      <dl className={cn('grid gap-8 sm:grid-cols-3', stats.length === 0 && 'hidden')}>
        {stats.map((stat) => (
          <div key={stat.id} className="flex flex-col-reverse border-s border-gold-500/70 ps-6">
            <dt className="mt-2 text-navy-100">{tr(stat.label)}</dt>
            <dd className="flex items-baseline gap-1 text-figure text-white tabular-nums">
              <Counter value={stat.value} />
              {stat.suffix && <span className="text-gold-300">{stat.suffix}</span>}
            </dd>
          </div>
        ))}
      </dl>
      <ul className={cn('self-center', stats.length > 0 ? 'space-y-4' : 'grid gap-x-10 gap-y-4 md:grid-cols-3')}>
        {highlights.map((item) => (
          <li key={item.en} className="flex items-start gap-3 text-navy-100">
            <span aria-hidden="true" className="mt-3 size-2 shrink-0 rotate-45 bg-gold-400" />
            {tr(item)}
          </li>
        ))}
      </ul>
    </div>
  );
}

export function HomeWhyUs() {
  const { t, tr } = useLanguage();
  const copy = t.home.why;
  const method = t.home.methodology;
  return (
    <Section id="why-us" tone="deep" labelledBy="home-why-title">
      <div className="grid gap-x-20 gap-y-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-32">
            <Kicker className="mb-6">{copy.kicker}</Kicker>
            <h2 id="home-why-title" className="text-h2 text-balance text-white">
              {copy.title}
            </h2>
            <p className="mt-6 text-lead">{copy.text}</p>
          </div>
        </div>
        <ul className="grid gap-x-12 border-t border-white/25 sm:grid-cols-2 lg:col-span-8">
          {whyUs.map((item) => (
            <li key={item.id} className="flex gap-5 border-b border-white/14 py-7">
              <Icon name={item.icon} className="mt-1 size-6 shrink-0 text-gold-400" />
              <div>
                <h3 className="text-[1.1875rem] font-semibold text-white">{tr(item.title)}</h3>
                <p className="mt-2 text-[1rem] leading-relaxed">{tr(item.description)}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>

      <div id="methodology" className="mt-24 scroll-mt-32 lg:mt-32">
        <SectionHeading id="home-methodology-title" kicker={method.kicker} title={method.title} text={method.text} size="h3" as="h3" gap="md" />
        <ol className="grid gap-px border border-white/14 bg-white/14 sm:grid-cols-2 lg:grid-cols-5">
          {methodology.map((stage, index) => (
            <li key={stage.id} className="flex flex-col bg-navy-950 p-7">
              <p className="flex items-center justify-between text-[0.9375rem] font-semibold text-gold-300 tabular-nums">
                {String(index + 1).padStart(2, '0')}
                <Icon name={stage.icon} className="size-6 text-gold-400" />
              </p>
              <h4 className="mt-6 text-[1.1875rem] leading-snug font-semibold text-white">{tr(stage.title)}</h4>
              <p className="mt-2.5 text-[0.9375rem] leading-relaxed">{tr(stage.description)}</p>
            </li>
          ))}
        </ol>
      </div>
    </Section>
  );
}

export function HomeNews() {
  const { t, tr, lang } = useLanguage();
  const copy = t.home.news;
  const latest = news.slice(0, 3);
  if (latest.length === 0) return null;
  return (
    <Section id="news" tone="paper" compact labelledBy="home-news-title">
      <div className="grid gap-x-20 gap-y-8 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Kicker className="mb-5">{copy.kicker}</Kicker>
          <h2 id="home-news-title" className="text-h3 text-ink">
            {copy.title}
          </h2>
          <ArrowLink to="/news" className="mt-6">
            {copy.cta}
          </ArrowLink>
        </div>
        <div className="lg:col-span-8">
          <ul className="border-t border-ink">
            {latest.map((item) => (
              <li key={item.slug} className="border-b border-line">
                <AppLink to={`/news/${item.slug}`} className="group grid items-baseline gap-x-8 gap-y-1 py-6 sm:grid-cols-[11rem_minmax(0,1fr)_auto]">
                  <time dateTime={item.date} className="text-[0.9375rem] text-muted">
                    {formatDate(item.date, lang)}
                  </time>
                  <span>
                    <span className="block text-[1.25rem] leading-snug font-semibold text-ink transition-colors group-hover:text-royal-600">{tr(item.title)}</span>
                    <span className="mt-1.5 block text-[1rem] text-body">{tr(item.summary)}</span>
                  </span>
                  <ArrowRight
                    aria-hidden="true"
                    strokeWidth={1.6}
                    className="size-5 text-navy-300 transition-[transform,color] duration-300 ease-soft group-hover:translate-x-1 group-hover:text-gold-600 max-sm:hidden rtl:-scale-x-100 rtl:group-hover:-translate-x-1"
                  />
                </AppLink>
              </li>
            ))}
          </ul>
          <ContentNote className="mt-6">{t.pages.news.sampleNote}</ContentNote>
        </div>
      </div>
    </Section>
  );
}

export function HomeContact() {
  const { t } = useLanguage();
  const copy = t.home.contact;
  return (
    <Section id="contact" tone="white" labelledBy="home-contact-title">
      <div className="grid gap-x-20 gap-y-14 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <Kicker className="mb-6">{copy.kicker}</Kicker>
          <h2 id="home-contact-title" className="text-h2 text-balance text-ink">
            {copy.title}
          </h2>
          <p className="mt-6 mb-10 text-lead">{copy.text}</p>
          <ContactDetails />
          <div className="mt-10 border-t-2 border-gold-500 bg-sand-50 p-7">
            <h3 className="text-[1.3125rem] font-semibold text-ink">{copy.partnershipTitle}</h3>
            <p className="mt-2.5 text-[1rem]">{copy.partnershipText}</p>
            <ButtonLink to="/contact?type=partnership" variant="navy" arrow className="mt-6">
              {copy.partnershipCta}
            </ButtonLink>
          </div>
        </div>
        <div className="lg:col-span-7">
          <ContactForm />
        </div>
      </div>
    </Section>
  );
}
