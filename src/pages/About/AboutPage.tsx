import { ExternalLink } from 'lucide-react';
import { CtaBand, InfoCard } from '@/components/common/Blocks';
import { PageHeader } from '@/components/common/PageHeader';
import { GroupLogos, StatsRow } from '@/components/sections/HomeWork';
import { StageGrid } from '@/components/sections/ProcessBlocks';
import { AppLink } from '@/components/ui/AppLink';
import { StarMark } from '@/components/ui/Brand';
import { ArrowLink, ButtonLink } from '@/components/ui/Button';
import { ContentNote } from '@/components/ui/ContentNote';
import { Icon } from '@/components/ui/Icon';
import { Logo } from '@/components/ui/Logo';
import { Section, SectionHeading } from '@/components/ui/Section';
import { expertise, mission, objectives, values, vision } from '@/data/about';
import { capabilityGroups } from '@/data/capabilities';
import { company, stats } from '@/data/company';
import { methodology, whyUs } from '@/data/method';
import { useLanguage } from '@/hooks/useLanguage';
import { useSeo } from '@/hooks/useSeo';

export default function AboutPage() {
  const { t, tr } = useLanguage();
  const copy = t.pages.about;
  useSeo({ title: copy.seoTitle, description: copy.seoDescription });

  return (
    <>
      <PageHeader title={copy.title} lead={copy.lead} crumbs={[{ label: copy.seoTitle }]} image="photos/glass-facade" />

      <Section tone="white" labelledBy="about-overview">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] lg:gap-20">
          <div>
            <SectionHeading id="about-overview" kicker={t.home.about.kicker} title={copy.overviewTitle} gap="sm" />
            <div className="space-y-5">
              <p className="text-lead text-ink">{t.home.about.p2}</p>
              <p>{t.home.about.p1}</p>
            </div>
            <h2 className="mt-12 text-h3 text-ink">{copy.historyTitle}</h2>
            <p className="mt-4">{copy.historyText}</p>
            <ContentNote className="mt-5">{copy.historyNote}</ContentNote>
          </div>

          <aside className="self-start rounded-lg border border-line bg-navy-50 p-7 sm:p-8">
            <Logo size="xl" />
            <h2 className="mt-7 text-[1.1875rem] font-semibold text-ink">{copy.groupTitle}</h2>
            <p className="mt-3 text-[0.9375rem]">{copy.groupText}</p>
            <AppLink to={company.group.url} className="mt-5 inline-flex items-center gap-2 font-semibold text-royal-600 hover:text-gold-700">
              <span className="link-underline">{copy.groupCta}</span>
              <ExternalLink aria-hidden="true" className="size-4" />
            </AppLink>
          </aside>
        </div>
        <GroupLogos className="mt-14" />
      </Section>

      <Section tone="deep" labelledBy="about-statements">
        <SectionHeading id="about-statements" kicker={copy.statementsTitle} title={copy.statementsHeading} />
        <div className="grid gap-6 lg:grid-cols-2">
          {[
            { id: 'vision', title: copy.visionTitle, text: tr(vision), to: '/about/vision' },
            { id: 'mission', title: copy.missionTitle, text: tr(mission), to: '/about/mission' },
          ].map((statement) => (
            <article key={statement.id} id={statement.id} className="scroll-mt-28 rounded-lg border border-white/12 bg-white/4 p-7 sm:p-9">
              <StarMark nodes className="size-10 text-gold-400" strokeWidth={2.4} />
              <h3 className="mt-6 text-h3 text-white">{statement.title}</h3>
              <p className="mt-4 text-lead text-navy-100">{statement.text}</p>
              <ArrowLink to={statement.to} className="mt-6">
                {copy.readMore}
              </ArrowLink>
            </article>
          ))}
        </div>

        <div id="values" className="mt-16 scroll-mt-28">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <h3 className="text-h3 text-white">{copy.valuesTitle}</h3>
            <ArrowLink to="/about/values">{copy.readMore}</ArrowLink>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {values.map((value) => (
              <InfoCard key={value.id} item={value} />
            ))}
          </div>
        </div>
        <ContentNote className="mt-10">{copy.statementsNote}</ContentNote>
      </Section>

      <Section tone="paper" labelledBy="about-objectives">
        <div className="grid gap-14 lg:grid-cols-2 lg:gap-20">
          <div>
            <SectionHeading id="about-objectives" title={copy.objectivesTitle} size="h3" gap="sm" />
            <ul className="space-y-0">
              {objectives.map((objective) => (
                <li key={objective.en} className="flex items-start gap-4 border-t border-line py-5 text-ink first:border-t-0 first:pt-0">
                  <span aria-hidden="true" className="mt-2.5 size-2.5 shrink-0 rotate-45 bg-gold-500" />
                  {tr(objective)}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <SectionHeading title={copy.expertiseTitle} text={copy.expertiseText} size="h3" gap="sm" />
            <ul className="grid gap-4 sm:grid-cols-2">
              {capabilityGroups.map((group) => (
                <li key={group.id}>
                  <AppLink to={`/capabilities#${group.id}`} className="group block h-full rounded-lg border border-line bg-white p-5 transition-colors hover:border-gold-500">
                    <span className="font-semibold text-ink group-hover:text-gold-700">{tr(group.title)}</span>
                    <span className="mt-1.5 block text-[0.9375rem] text-body">{tr(group.description)}</span>
                  </AppLink>
                </li>
              ))}
            </ul>
            <ul className="mt-6 flex flex-wrap gap-2">
              {expertise.map((item) => (
                <li key={item.en} className="rounded-sm border border-navy-200 bg-white px-3 py-1.5 text-[0.9375rem] text-navy-700">
                  {tr(item)}
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink to="/capabilities" variant="navy" arrow>
                {t.pages.capabilities.title}
              </ButtonLink>
              <ButtonLink to="/services" variant="outline">
                {t.pages.services.title}
              </ButtonLink>
            </div>
          </div>
        </div>
      </Section>

      <Section tone="white" labelledBy="about-why">
        <SectionHeading id="about-why" kicker={t.home.why.kicker} title={t.home.why.title} text={t.home.why.text} />
        <ul className="grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
          {whyUs.map((item) => (
            <li key={item.id} className="flex gap-4 border-t border-line py-6">
              <Icon name={item.icon} className="mt-0.5 size-6 shrink-0 text-gold-600" />
              <div>
                <h3 className="font-semibold text-ink">{tr(item.title)}</h3>
                <p className="mt-1.5 text-[0.9375rem]">{tr(item.description)}</p>
              </div>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="methodology" tone="deep" labelledBy="about-method">
        <SectionHeading id="about-method" kicker={t.home.methodology.kicker} title={t.home.methodology.title} text={t.home.methodology.text} />
        <StageGrid stages={methodology} outputsLabel={t.home.methodology.outputs} />
      </Section>

      <Section tone="navy" compact labelledBy="about-stats">
        <div className="mb-10">
          <h2 id="about-stats" className="text-h3 text-white">
            {t.home.stats.title}
          </h2>
          <p className="mt-2 text-[0.9375rem] text-navy-200">{t.home.stats.text}</p>
        </div>
        <StatsRow />
        {stats.length > 0 && <ContentNote className="mt-10">{t.home.stats.note}</ContentNote>}
      </Section>

      <div className="bg-white pt-20 sm:pt-24 lg:pt-28">
        <CtaBand
          title={t.home.contact.title}
          text={t.home.contact.text}
          primary={{ label: t.common.actions.contactUs, to: '/contact' }}
          secondary={{ label: t.pages.partnerships.title, to: '/partnerships' }}
        />
      </div>
    </>
  );
}
