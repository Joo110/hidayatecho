import { useState } from 'react';
import { ExternalLink, MapPin } from 'lucide-react';
import { ContactDetails } from '@/components/common/ContactDetails';
import { ContactForm } from '@/components/common/ContactForm';
import { PageHeader } from '@/components/common/PageHeader';
import { AppLink } from '@/components/ui/AppLink';
import { Button } from '@/components/ui/Button';
import { Section } from '@/components/ui/Section';
import { company } from '@/data/company';
import { useLanguage } from '@/hooks/useLanguage';
import { organizationJsonLd, useSeo } from '@/hooks/useSeo';

function LocationMap() {
  const { t, tr, lang } = useLanguage();
  const copy = t.pages.contact;
  const [loaded, setLoaded] = useState(false);

  return (
    <div className="overflow-hidden rounded-lg border border-line bg-white">
      <div className="bg-navy-50">
        {loaded ? (
          <iframe
            title={copy.mapFrameTitle}
            src={`${company.map.embed}&hl=${lang}`}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
            className="block h-96 w-full border-0"
          />
        ) : (
          <div className="flex min-h-96 flex-col items-center justify-center gap-4 p-6 text-center">
            <span className="grid size-14 place-items-center bg-navy-800 text-gold-400">
              <MapPin aria-hidden="true" className="size-7" strokeWidth={1.6} />
            </span>
            <p className="font-semibold text-ink">{tr(company.address)}</p>
            <p className="max-w-sm text-[0.875rem] text-muted">{copy.mapText}</p>
            <Button variant="navy" onClick={() => setLoaded(true)}>
              {t.common.actions.showMap}
            </Button>
          </div>
        )}
      </div>
      <div className="flex items-center justify-between gap-4 border-t border-line px-5 py-4">
        <h2 className="font-semibold text-ink">{copy.mapTitle}</h2>
        <AppLink to={company.map.link} className="inline-flex items-center gap-2 text-[0.9375rem] font-semibold text-royal-600 hover:text-gold-700">
          <span className="link-underline">{t.common.actions.openInMaps}</span>
          <ExternalLink aria-hidden="true" className="size-4" />
        </AppLink>
      </div>
    </div>
  );
}

export default function ContactPage() {
  const { t, tr, lang } = useLanguage();
  const copy = t.pages.contact;
  useSeo({ title: copy.seoTitle, description: copy.seoDescription, jsonLd: organizationJsonLd(lang, tr) });

  return (
    <>
      <PageHeader title={copy.title} lead={copy.lead} crumbs={[{ label: copy.seoTitle }]} image="photos/jeddah-skyline" />
      <Section tone="paper">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-16">
          <div className="space-y-10">
            <div>
              <h2 className="mb-7 text-h3">{copy.infoTitle}</h2>
              <ContactDetails />
            </div>
            <LocationMap />
          </div>
          <div>
            <h2 className="mb-7 text-h3">{copy.formTitle}</h2>
            <ContactForm />
          </div>
        </div>
      </Section>
    </>
  );
}
