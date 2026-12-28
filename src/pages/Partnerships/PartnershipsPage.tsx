import { ExternalLink } from 'lucide-react';
import { CtaBand } from '@/components/common/Blocks';
import { PageHeader } from '@/components/common/PageHeader';
import { ClientLinks, GroupLogos } from '@/components/sections/HomeWork';
import { AppLink } from '@/components/ui/AppLink';
import { ContentNote } from '@/components/ui/ContentNote';
import { Section, SectionHeading } from '@/components/ui/Section';
import { company } from '@/data/company';
import { openPartnerCategories, partnersIn } from '@/data/partners';
import { useLanguage } from '@/hooks/useLanguage';
import { useSeo } from '@/hooks/useSeo';
import { imageUrl } from '@/utils/images';

export default function PartnershipsPage() {
  const { t, tr } = useLanguage();
  const copy = t.pages.partnerships;
  useSeo({ title: copy.seoTitle, description: copy.seoDescription });

  return (
    <>
      <PageHeader title={copy.title} lead={copy.lead} crumbs={[{ label: copy.seoTitle }]} image="photos/boardroom-chairs" />

      <Section tone="white" labelledBy="partners-group">
        <SectionHeading
          id="partners-group"
          kicker={t.home.partners.kicker}
          title={copy.groupTitle}
          text={copy.groupText}
          action={
            <AppLink to={company.group.url} className="inline-flex items-center gap-2 font-semibold text-royal-600 hover:text-gold-700">
              <span className="link-underline">{t.pages.about.groupCta}</span>
              <ExternalLink aria-hidden="true" className="size-4" />
            </AppLink>
          }
        />
        <GroupLogos />
      </Section>

      <Section tone="paper" labelledBy="partners-clients">
        <SectionHeading id="partners-clients" title={copy.clientsTitle} text={copy.clientsText} size="h3" />
        <ClientLinks />
      </Section>

      <Section tone="white" labelledBy="partners-categories">
        <SectionHeading id="partners-categories" title={copy.categoriesTitle} text={copy.categoriesText} size="h3" />
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {openPartnerCategories.map((category) => {
            const members = partnersIn(category);
            return (
              <li key={category} className="rounded-lg border border-line bg-white p-6 sm:p-7">
                <h3 className="text-[1.1875rem] font-semibold text-ink">{copy.categories[category].title}</h3>
                <p className="mt-2.5">{copy.categories[category].text}</p>
                {members.length > 0 ? (
                  <ul className="mt-5 flex flex-wrap items-center gap-4 border-t border-line pt-5">
                    {members.map((partner) => (
                      <li key={partner.id} className="font-semibold text-ink">
                        {partner.logo ? <img src={imageUrl(partner.logo)} alt={tr(partner.name)} loading="lazy" className="h-10 w-auto" /> : tr(partner.name)}
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="mt-5 border-t border-line pt-5 text-[0.9375rem] text-muted">{copy.noneYet}</p>
                )}
              </li>
            );
          })}
        </ul>
        <ContentNote className="mt-8">{copy.verifiedNote}</ContentNote>
      </Section>

      <CtaBand title={copy.ctaTitle} text={copy.ctaText} primary={{ label: copy.ctaButton, to: '/contact?type=partnership' }} />
    </>
  );
}
