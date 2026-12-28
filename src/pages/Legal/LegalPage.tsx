import { PageHeader } from '@/components/common/PageHeader';
import { ContentNote } from '@/components/ui/ContentNote';
import { Section } from '@/components/ui/Section';
import { privacyPolicy, termsOfUse } from '@/data/legal';
import { useLanguage } from '@/hooks/useLanguage';
import { useSeo } from '@/hooks/useSeo';
import { formatDate } from '@/utils/format';

export default function LegalPage({ kind }: { kind: 'privacy' | 'terms' }) {
  const { t, tr, lang } = useLanguage();
  const copy = t.pages.legal;
  const doc = kind === 'privacy' ? privacyPolicy : termsOfUse;
  useSeo({
    title: kind === 'privacy' ? copy.privacySeoTitle : copy.termsSeoTitle,
    description: kind === 'privacy' ? copy.privacySeoDescription : copy.termsSeoDescription,
  });

  return (
    <>
      <PageHeader title={tr(doc.title)} lead={tr(doc.intro)} crumbs={[{ label: tr(doc.title) }]} />
      <Section tone="white">
        <div className="mx-auto max-w-3xl">
          <p className="mb-6 text-[0.9375rem] text-muted">
            {copy.updated}: <time dateTime={doc.updated}>{formatDate(doc.updated, lang)}</time>
          </p>
          <ContentNote className="mb-10">{copy.reviewNote}</ContentNote>
          <div className="prose-site">
            {doc.sections.map((section) => (
              <section key={section.heading.en}>
                <h2>{tr(section.heading)}</h2>
                {section.paragraphs && tr(section.paragraphs).map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                {section.list && (
                  <ul>
                    {tr(section.list).map((entry) => (
                      <li key={entry}>{entry}</li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
          </div>
        </div>
      </Section>
    </>
  );
}
