import { useMemo, useState } from 'react';
import { ProjectCard } from '@/components/cards/Cards';
import { Button } from '@/components/ui/Button';
import { EmptyState } from '@/components/ui/States';
import { FilterChips } from '@/components/ui/Tabs';
import { clientGroupOrder, projectCategoryOrder, projects } from '@/data/projects';
import { useLanguage } from '@/hooks/useLanguage';
import type { ClientGroupId, ProjectCategory } from '@/types';

type CategoryFilter = 'all' | ProjectCategory;
type ClientFilter = 'all' | ClientGroupId;

interface ProjectsExplorerProps {
  withCategories?: boolean;
  featuredFirst?: boolean;
  headingLevel?: 'h2' | 'h3';
}

export function ProjectsExplorer({ withCategories = false, featuredFirst = true, headingLevel = 'h3' }: ProjectsExplorerProps) {
  const { t } = useLanguage();
  const copy = t.pages.projects;
  const [category, setCategory] = useState<CategoryFilter>('all');
  const [client, setClient] = useState<ClientFilter>('all');

  const categories = useMemo(() => projectCategoryOrder.filter((id) => projects.some((project) => project.category === id)), []);
  const clients = useMemo(() => clientGroupOrder.filter((id) => projects.some((project) => project.clientGroup === id)), []);

  const visible = useMemo(() => {
    const list = projects.filter(
      (project) => (category === 'all' || project.category === category) && (client === 'all' || project.clientGroup === client),
    );
    return featuredFirst ? [...list].sort((a, b) => Number(b.featured) - Number(a.featured)) : list;
  }, [category, client, featuredFirst]);

  return (
    <div>
      <div className="mb-8 flex flex-col gap-4">
        {withCategories && (
          <FilterChips<CategoryFilter>
            label={copy.filterCategory}
            value={category}
            onChange={setCategory}
            options={[{ id: 'all', label: copy.all }, ...categories.map((id) => ({ id, label: copy.categories[id] }))]}
          />
        )}
        <FilterChips<ClientFilter>
          label={copy.filterClient}
          value={client}
          onChange={setClient}
          options={[{ id: 'all', label: copy.all }, ...clients.map((id) => ({ id, label: copy.clientGroups[id] }))]}
        />
      </div>

      <p role="status" aria-live="polite" className="sr-only">
        {copy.showing}: {visible.length}
      </p>

      {visible.length > 0 ? (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((project) => (
            <ProjectCard key={project.slug} item={project} headingLevel={headingLevel} />
          ))}
        </div>
      ) : (
        <EmptyState
          title={t.common.states.emptyTitle}
          text={t.common.states.emptyFilter}
          action={
            <Button
              variant="outline"
              onClick={() => {
                setCategory('all');
                setClient('all');
              }}
            >
              {t.common.states.resetFilter}
            </Button>
          }
        />
      )}
    </div>
  );
}
