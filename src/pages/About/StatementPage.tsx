import { CtaBand, InfoCard } from '@/components/common/Blocks';
import { PageHeader } from '@/components/common/PageHeader';
import { AppLink } from '@/components/ui/AppLink';
import { StarMark } from '@/components/ui/Brand';
import { ContentNote } from '@/components/ui/ContentNote';
import { Section, SectionHeading } from '@/components/ui/Section';
import { mission, missionPoints, values, vision, visionPoints } from '@/data/about';
import { useLanguage } from '@/hooks/useLanguage';
import { useSeo } from '@/hooks/useSeo';

type Statement = 'vision' | 'mission' | 'values';

const order: Statement[] = ['vision', 'mission', 'values'];
const images: Record<Statement, string> = { vision: 'photos/jeddah-skyline', mission: 'photos/plans-desk', values: 'photos/glass-corridor' };

export default function StatementPage({ kind }: { kind: Statement }) {
  const { t, tr } = useLanguage();
  const copy = t.pages[kind];
  const about = t.pages.about;
  useSeo({ title: copy.seoTitle, description: copy.seoDescription });

  const items = kind === 'vision' ? visionPoints : kind === 'mission' ? missionPoints : values;
  const statement = kind === 'vision' ? tr(vision) : kind === 'mission' ? tr(mission) : null;
  const titles: Record<Statement, string> = { vision: about.visionTitle, mission: about.missionTitle, values: about.valuesTitle };

  return (
    <>
      <PageHeader title={copy.title} lead={copy.lead} crumbs={[{ label: about.seoTitle, to: '/about' }, { label: copy.title }]} image={images[kind]} />

      <Section tone="white">
        {statement && (
          <figure className="mx-auto mb-16 max-w-4xl text-center">
            <StarMark nodes className="mx-auto size-14 text-gold-500" strokeWidth={2} />
            <blockquote className="mt-8 text-[clamp(1.5rem,1.2rem+1.4vw,2.25rem)] leading-(--lh-heading) font-semibold text-ink">{statement}</blockquote>
          </figure>
        )}
        <SectionHeading title={copy.supportTitle} size="h3" />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => (
            <InfoCard key={item.id} item={item} />
          ))}
        </div>
        <ContentNote className="mt-10">{about.statementsNote}</ContentNote>
      </Section>

      <Section tone="paper" compact>
        <nav aria-label={about.statementsTitle}>
          <ul className="grid gap-4 sm:grid-cols-3">
            {order.map((item) => (
              <li key={item}>
                <AppLink
                  to={`/about/${item}`}
                  aria-current={item === kind ? 'page' : undefined}
                  className="group flex h-full items-center justify-between gap-4 rounded-lg border border-line bg-white p-6 transition-colors hover:border-gold-500 aria-[current=page]:border-navy-800 aria-[current=page]:bg-navy-800 aria-[current=page]:text-white"
                >
                  <span className="text-[1.125rem] font-semibold">{titles[item]}</span>
                  <StarMark className="size-7 text-gold-500" strokeWidth={3} />
                </AppLink>
              </li>
            ))}
          </ul>
        </nav>
      </Section>

      <div className="bg-white pt-20">
        <CtaBand title={t.home.contact.title} text={t.home.contact.text} primary={{ label: t.common.actions.contactUs, to: '/contact' }} secondary={{ label: about.title, to: '/about' }} />
      </div>
    </>
  );
}
