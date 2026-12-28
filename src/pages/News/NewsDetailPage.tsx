import { useParams } from 'react-router-dom';
import { NewsCard } from '@/components/cards/Cards';
import { PageHeader } from '@/components/common/PageHeader';
import { Badge } from '@/components/ui/Badge';
import { ArrowLink } from '@/components/ui/Button';
import { ContentNote } from '@/components/ui/ContentNote';
import { Section, SectionHeading } from '@/components/ui/Section';
import { SmartImage } from '@/components/ui/SmartImage';
import { findNews, news } from '@/data/news';
import { useLanguage } from '@/hooks/useLanguage';
import { useSeo } from '@/hooks/useSeo';
import NotFoundPage from '@/pages/NotFound/NotFoundPage';
import type { NewsItem } from '@/types';
import { formatDate } from '@/utils/format';
import { resolveImage } from '@/utils/images';
import { absoluteUrl } from '@/utils/site';

function Detail({ item }: { item: NewsItem }) {
  const { t, tr, lang } = useLanguage();
  const copy = t.pages.news;
  const others = news.filter((entry) => entry.slug !== item.slug).slice(0, 3);
  useSeo({
    title: tr(item.title),
    description: tr(item.summary),
    image: resolveImage(item.image).src,
    type: 'article',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'NewsArticle',
      headline: tr(item.title),
      description: tr(item.summary),
      datePublished: item.date,
      inLanguage: lang,
      mainEntityOfPage: absoluteUrl(`/news/${item.slug}`, lang),
      publisher: { '@type': 'Organization', name: t.common.meta.siteName },
    },
  });

  return (
    <>
      <PageHeader title={tr(item.title)} crumbs={[{ label: copy.seoTitle, to: '/news' }, { label: tr(item.title) }]}>
        <div className="flex flex-wrap items-center gap-3 text-[0.9375rem] text-navy-100">
          <Badge tone="light">{copy.categories[item.category]}</Badge>
          <span>
            {copy.publishedOn} <time dateTime={item.date}>{formatDate(item.date, lang)}</time>
          </span>
        </div>
      </PageHeader>

      <Section tone="white">
        <article className="mx-auto max-w-3xl">
          <SmartImage image={item.image} alt="" aspect="aspect-[16/9]" className="mb-10" sizes="(min-width: 768px) 48rem, 100vw" priority />
          <div className="prose-site">
            <p className="text-lead text-ink">{tr(item.summary)}</p>
            {tr(item.body).map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <ContentNote className="mt-10">{copy.sampleNote}</ContentNote>
          <ArrowLink to="/news" className="mt-10">
            {copy.allNews}
          </ArrowLink>
        </article>
      </Section>

      {others.length > 0 && (
        <Section tone="paper">
          <SectionHeading title={copy.otherNews} size="h3" />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {others.map((entry) => (
              <NewsCard key={entry.slug} item={entry} />
            ))}
          </div>
        </Section>
      )}
    </>
  );
}

export default function NewsDetailPage() {
  const { slug } = useParams();
  const item = findNews(slug);
  return item ? <Detail item={item} /> : <NotFoundPage />;
}
