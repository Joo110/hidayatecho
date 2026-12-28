import { CtaBand } from '@/components/common/Blocks';
import { CapabilityCard } from '@/components/cards/Cards';
import { PageHeader } from '@/components/common/PageHeader';
import { AppLink } from '@/components/ui/AppLink';
import { ArrowLink } from '@/components/ui/Button';
import { Kicker, Section } from '@/components/ui/Section';
import { SmartImage } from '@/components/ui/SmartImage';
import { capabilities, capabilityGroups } from '@/data/capabilities';
import { capabilityShortcuts } from '@/data/navigation';
import { useLanguage } from '@/hooks/useLanguage';
import { useSeo } from '@/hooks/useSeo';

export default function CapabilitiesPage() {
  const { t, tr } = useLanguage();
  const copy = t.pages.capabilities;
  useSeo({ title: copy.seoTitle, description: copy.seoDescription });

  return (
    <>
      <PageHeader title={copy.title} lead={copy.lead} crumbs={[{ label: copy.seoTitle }]} image="photos/pcb-navy">
        <ul className="flex flex-wrap gap-2.5">
          {capabilityGroups.map((group) => (
            <li key={group.id}>
              <a
                href={`#${group.id}`}
                className="inline-flex h-10 items-center rounded-md border border-white/25 px-4 text-[0.9375rem] font-semibold text-white transition-colors hover:border-gold-300 hover:text-gold-200"
              >
                {tr(group.title)}
              </a>
            </li>
          ))}
        </ul>
      </PageHeader>

      {capabilityGroups.map((group, index) => (
        <Section key={group.id} id={group.id} tone={index % 2 === 0 ? 'white' : 'sand'} labelledBy={`group-${group.id}`} className="scroll-mt-20">
          <div className="mb-14 grid items-end gap-x-16 gap-y-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <Kicker className="mb-6">
                {copy.pillar} {index + 1}
              </Kicker>
              <h2 id={`group-${group.id}`} className="text-h2">
                {tr(group.title)}
              </h2>
              <p className="mt-5 text-lead">{tr(group.description)}</p>
            </div>
            <SmartImage image={group.image} alt="" aspect="aspect-[16/7]" className="lg:col-span-5" sizes="(min-width: 1024px) 40vw, 100vw" />
          </div>
          <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
            {capabilities
              .filter((item) => item.group === group.id)
              .map((item) => (
                <CapabilityCard key={item.slug} item={item} />
              ))}
          </div>
        </Section>
      ))}

      <Section tone="deep" compact>
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {capabilityShortcuts.map((link) => (
            <li key={link.id}>
              <AppLink to={link.to} className="group block h-full rounded-lg border border-white/12 bg-white/4 p-6 transition-colors hover:border-gold-400">
                <span className="block text-[1.125rem] font-semibold text-white group-hover:text-gold-300">{tr(link.label)}</span>
                {link.description && <span className="mt-2 block text-[0.9375rem] text-navy-200">{tr(link.description)}</span>}
              </AppLink>
            </li>
          ))}
        </ul>
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/12 pt-6">
          <p className="text-navy-100">{copy.servicesLinkText}</p>
          <ArrowLink to="/services">{copy.servicesLinkTitle}</ArrowLink>
        </div>
      </Section>

      <div className="bg-white pt-20 sm:pt-24">
        <CtaBand title={copy.ctaTitle} text={copy.ctaText} primary={{ label: t.common.actions.requestConsultation, to: '/contact?type=consultation' }} />
      </div>
    </>
  );
}
