import { useParams } from 'react-router-dom';
import { CheckList, CtaBand, DetailLayout, Fact, IconTile, SidePanel } from '@/components/common/Blocks';
import { PageHeader } from '@/components/common/PageHeader';
import { RelatedCapabilities } from '@/components/sections/RelatedCapabilities';
import { Badge } from '@/components/ui/Badge';
import { ArrowLink, ButtonLink } from '@/components/ui/Button';
import { Section } from '@/components/ui/Section';
import { capabilityGroups, findCapability } from '@/data/capabilities';
import { useLanguage } from '@/hooks/useLanguage';
import { useSeo } from '@/hooks/useSeo';
import NotFoundPage from '@/pages/NotFound/NotFoundPage';
import type { Capability } from '@/types';
import { resolveImage } from '@/utils/images';

const deeperPages: Record<string, { to: string; key: 'networks' | 'innovation' | 'training' }> = {
  'network-infrastructure': { to: '/networks', key: 'networks' },
  'network-solutions': { to: '/networks', key: 'networks' },
  'research-and-development': { to: '/innovation', key: 'innovation' },
  'inventions-and-innovations': { to: '/innovation', key: 'innovation' },
  'technical-training': { to: '/training', key: 'training' },
};

function Detail({ capability }: { capability: Capability }) {
  const { t, tr } = useLanguage();
  const copy = t.pages.capabilities;
  const group = capabilityGroups.find((item) => item.id === capability.group);
  const deeper = deeperPages[capability.slug];
  useSeo({ title: tr(capability.title), description: tr(capability.summary), image: resolveImage(capability.image).src });

  return (
    <>
      <PageHeader
        title={tr(capability.title)}
        lead={tr(capability.summary)}
        crumbs={[{ label: copy.seoTitle, to: '/capabilities' }, { label: tr(capability.title) }]}
        image={capability.image}
      >
        {group && (
          <Badge tone="light">
            {copy.pillar}: {tr(group.title)}
          </Badge>
        )}
      </PageHeader>

      <Section tone="white">
        <DetailLayout
          main={
            <>
              <div className="prose-site">
                {tr(capability.description).map((paragraph, index) => (
                  <p key={paragraph} className={index === 0 ? 'text-lead text-ink' : undefined}>
                    {paragraph}
                  </p>
                ))}
              </div>

              <h2 className="mt-14 mb-6 text-h3">{copy.scopeTitle}</h2>
              <CheckList items={tr(capability.scope)} columns={2} />

              <h2 className="mt-14 mb-6 text-h3">{copy.outcomesTitle}</h2>
              <div className="rounded-lg border border-line bg-navy-50 p-6 sm:p-8">
                <CheckList items={tr(capability.outcomes)} columns={2} />
              </div>

              {deeper && (
                <div className="mt-10">
                  <ArrowLink to={deeper.to}>{t.pages[deeper.key].title}</ArrowLink>
                </div>
              )}
            </>
          }
          aside={
            <SidePanel>
              <IconTile name={capability.icon} size="lg" />
              <dl className="mt-6">
                {group && <Fact label={copy.pillar}>{tr(group.title)}</Fact>}
              </dl>
              <p className="mt-5 text-[0.9375rem]">{copy.ctaText}</p>
              <ButtonLink to="/contact?type=consultation" variant="navy" arrow className="mt-6 w-full">
                {t.common.actions.requestConsultation}
              </ButtonLink>
              <ButtonLink to="/capabilities" variant="outline" className="mt-3 w-full">
                {t.home.capabilities.cta}
              </ButtonLink>
            </SidePanel>
          }
        />
      </Section>

      <RelatedCapabilities title={copy.relatedTitle} slugs={capability.related} />

      <div className="bg-white pt-20 sm:pt-24">
        <CtaBand title={copy.ctaTitle} text={copy.ctaText} primary={{ label: t.common.actions.requestConsultation, to: '/contact?type=consultation' }} />
      </div>
    </>
  );
}

export default function CapabilityDetailPage() {
  const { slug } = useParams();
  const capability = findCapability(slug);
  return capability ? <Detail capability={capability} /> : <NotFoundPage />;
}
