import { useMemo, useState } from 'react';
import { NewsCard, NewsFeature } from '@/components/cards/Cards';
import { PageHeader } from '@/components/common/PageHeader';
import { ButtonLink } from '@/components/ui/Button';
import { ContentNote } from '@/components/ui/ContentNote';
import { Section } from '@/components/ui/Section';
import { EmptyState } from '@/components/ui/States';
import { FilterChips } from '@/components/ui/Tabs';
import { news } from '@/data/news';
import { useLanguage } from '@/hooks/useLanguage';
import { useSeo } from '@/hooks/useSeo';
import type { NewsCategory } from '@/types';

type Filter = 'all' | NewsCategory;

export default function NewsPage() {
  const { t } = useLanguage();
  const copy = t.pages.news;
  const [filter, setFilter] = useState<Filter>('all');
  useSeo({ title: copy.seoTitle, description: copy.seoDescription });

  const categories = useMemo(() => Array.from(new Set(news.map((item) => item.category))), []);
  const visible = filter === 'all' ? news : news.filter((item) => item.category === filter);

  return (
    <>
      <PageHeader title={copy.title} lead={copy.lead} crumbs={[{ label: copy.seoTitle }]} image="photos/glass-corridor" />
      <Section tone="white">
        {news.length === 0 ? (
          <EmptyState
            title={copy.emptyTitle}
            text={copy.emptyText}
            action={
              <ButtonLink to="/contact" variant="navy">
                {t.common.actions.contactUs}
              </ButtonLink>
            }
          />
        ) : (
          <>
            {categories.length > 1 && (
              <FilterChips<Filter>
                label={t.pages.projects.filterCategory}
                value={filter}
                onChange={setFilter}
                options={[{ id: 'all', label: t.pages.projects.all }, ...categories.map((id) => ({ id, label: copy.categories[id] }))]}
                className="mb-8"
              />
            )}
            {visible.length === 1 ? (
              <NewsFeature item={visible[0]} headingLevel="h2" />
            ) : (
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {visible.map((item) => (
                  <NewsCard key={item.slug} item={item} headingLevel="h2" />
                ))}
              </div>
            )}
            <ContentNote className="mt-8">{copy.sampleNote}</ContentNote>
          </>
        )}
      </Section>
    </>
  );
}
