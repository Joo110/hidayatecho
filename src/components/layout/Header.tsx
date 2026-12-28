import { useEffect, useState, type FocusEvent } from 'react';
import { AnimatePresence, m } from 'framer-motion';
import { ChevronDown, Mail, Menu, Phone, Search } from 'lucide-react';
import { useLocation } from 'react-router-dom';
import { LanguageMenu } from '@/components/navigation/LanguageSwitcher';
import { MobileDrawer } from '@/components/navigation/MobileDrawer';
import { SearchDialog } from '@/components/navigation/SearchDialog';
import { AppLink } from '@/components/ui/AppLink';
import { ArrowLink, ButtonLink } from '@/components/ui/Button';
import { Icon } from '@/components/ui/Icon';
import { Logo } from '@/components/ui/Logo';
import { capabilities, capabilityGroups } from '@/data/capabilities';
import { company } from '@/data/company';
import { capabilityShortcuts, mainNav } from '@/data/navigation';
import { useLanguage } from '@/hooks/useLanguage';
import { useScrolled } from '@/hooks/useScrolled';
import { cn } from '@/utils/cn';
import { telHref } from '@/utils/format';
import { stripLang } from '@/utils/site';

const panelMotion = {
  initial: { opacity: 0, y: 10 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: 6 },
  transition: { duration: 0.22, ease: [0.22, 1, 0.36, 1] as const },
};

const capabilityRoutes = ['/services', '/networks', '/innovation', '/training'];

export function Header() {
  const { t, tr } = useLanguage();
  const { pathname } = useLocation();
  const scrolled = useScrolled(12);
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const current = stripLang(pathname);
  const solid = scrolled || openMenu !== null;

  const [shownPath, setShownPath] = useState(pathname);
  if (shownPath !== pathname) {
    setShownPath(pathname);
    setOpenMenu(null);
    setDrawerOpen(false);
    setSearchOpen(false);
  }

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpenMenu(null);
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setSearchOpen(true);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const isActive = (to: string) => (to === '/' ? current === '/' : current === to || current.startsWith(`${to}/`));
  const closeMenu = (id: string) => setOpenMenu((value) => (value === id ? null : value));
  const closeOnBlur = (id: string) => (event: FocusEvent<HTMLLIElement>) => {
    if (!event.currentTarget.contains(event.relatedTarget as Node | null)) closeMenu(id);
  };

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,color] duration-300',
        solid ? 'on-light bg-white shadow-header' : 'on-dark bg-linear-to-b from-navy-950/85 via-navy-950/45 to-transparent',
      )}
    >
      <div
        className={cn(
          'hidden overflow-hidden border-b text-[0.875rem] transition-[height,opacity,border-color] duration-300 xl:block',
          scrolled ? 'h-0 border-transparent opacity-0' : 'h-(--utility-height) border-(--c-line)',
        )}
      >
        <div className="container-site flex h-(--utility-height) items-center justify-between gap-8">
          <AppLink to={company.group.url} className="link-underline text-(--c-text) hover:text-(--c-heading)">
            {t.home.intro.group}
          </AppLink>
          <ul className="flex items-center gap-7">
            <li>
              <a href={telHref(company.phones[0])} dir="ltr" className="inline-flex items-center gap-2 text-(--c-text) hover:text-(--c-heading)">
                <Phone aria-hidden="true" className="size-3.5 text-(--c-accent)" strokeWidth={1.8} />
                {company.phones[0]}
              </a>
            </li>
            <li>
              <a href={`mailto:${company.email}`} dir="ltr" className="inline-flex items-center gap-2 text-(--c-text) hover:text-(--c-heading)">
                <Mail aria-hidden="true" className="size-3.5 text-(--c-accent)" strokeWidth={1.8} />
                {company.email}
              </a>
            </li>
            <li>
              <AppLink to={company.webmail} className="link-underline text-(--c-text) hover:text-(--c-heading)">
                {t.common.header.webmail}
              </AppLink>
            </li>
          </ul>
        </div>
      </div>

      <div className="container-site relative flex h-(--header-height) items-center gap-4 xl:gap-6 2xl:gap-10">
        <AppLink to="/" className="shrink-0 rounded-sm">
          <Logo variant={solid ? 'color' : 'light'} className="[&>span]:max-sm:sr-only max-3xl:[&>span>span:last-child]:hidden" />
          <span className="sr-only"> — {t.common.a11y.home}</span>
        </AppLink>

        <nav aria-label={t.common.a11y.mainNavigation} className="ms-auto hidden xl:block">
          <ul className="flex items-center gap-1">
            {mainNav.map((item) => {
              const mega = item.id === 'capabilities';
              const hasPanel = Boolean(item.children) || mega;
              const open = openMenu === item.id;
              const active = isActive(item.to) || (mega && capabilityRoutes.some(isActive));
              return (
                <li
                  key={item.id}
                  className={cn(!mega && 'relative')}
                  onMouseEnter={() => hasPanel && setOpenMenu(item.id)}
                  onMouseLeave={() => hasPanel && closeMenu(item.id)}
                  onBlur={hasPanel ? closeOnBlur(item.id) : undefined}
                >
                  <div className="flex items-center">
                    <AppLink
                      to={item.to}
                      aria-current={current === item.to ? 'page' : undefined}
                      className={cn(
                        'relative flex h-(--header-height) items-center px-2.5 text-[1.0625rem] font-medium whitespace-nowrap text-(--c-heading) transition-colors hover:text-(--c-kicker) 2xl:px-3',
                        hasPanel && 'pe-1 2xl:pe-1',
                      )}
                    >
                      {tr(item.label)}
                      <span
                        aria-hidden="true"
                        className={cn(
                          'absolute inset-x-3 bottom-0 h-0.5 origin-center bg-gold-500 transition-transform duration-300 ease-soft',
                          active || open ? 'scale-x-100' : 'scale-x-0',
                        )}
                      />
                    </AppLink>
                    {hasPanel && (
                      <button
                        type="button"
                        aria-expanded={open}
                        aria-controls={`nav-panel-${item.id}`}
                        aria-label={`${tr(item.label)}: ${t.common.a11y.submenu}`}
                        onClick={() => setOpenMenu(open ? null : item.id)}
                        className="grid size-8 place-items-center rounded-sm text-(--c-muted) hover:text-(--c-heading)"
                      >
                        <ChevronDown aria-hidden="true" className={cn('size-4 transition-transform duration-200', open && 'rotate-180')} />
                      </button>
                    )}
                  </div>

                  <AnimatePresence>
                    {open && item.children && (
                      <m.div id={`nav-panel-${item.id}`} {...panelMotion} className="absolute start-0 top-full w-[24rem]">
                        <ul className="on-light border border-t-0 border-line bg-white p-2 shadow-raised">
                          {item.children.map((child) => (
                            <li key={child.id}>
                              <AppLink to={child.to} className="group block rounded-sm px-4 py-3 hover:bg-navy-50">
                                <span className="block font-semibold text-ink group-hover:text-royal-600">{tr(child.label)}</span>
                                {child.description && <span className="mt-0.5 block text-[0.9375rem] text-muted">{tr(child.description)}</span>}
                              </AppLink>
                            </li>
                          ))}
                        </ul>
                      </m.div>
                    )}

                    {open && mega && (
                      <m.div id={`nav-panel-${item.id}`} {...panelMotion} className="absolute inset-x-5 top-full lg:inset-x-12">
                        <div className="on-light grid grid-cols-[minmax(0,1fr)_20rem] border border-t-0 border-line bg-white shadow-raised">
                          <div className="grid grid-cols-5 gap-x-7 p-9">
                            {capabilityGroups.map((group) => (
                              <div key={group.id}>
                                <p className="mb-4 flex min-h-12 items-end border-b border-line pb-3 text-[0.9375rem] font-semibold text-gold-700">
                                  {tr(group.title)}
                                </p>
                                <ul className="space-y-0.5">
                                  {capabilities
                                    .filter((capability) => capability.group === group.id)
                                    .map((capability) => (
                                      <li key={capability.slug}>
                                        <AppLink
                                          to={`/capabilities/${capability.slug}`}
                                          className="group -mx-2 flex items-start gap-2.5 rounded-sm px-2 py-2 text-[0.9375rem] leading-snug text-body hover:bg-navy-50 hover:text-ink"
                                        >
                                          <Icon name={capability.icon} className="mt-0.5 size-[1.1rem] shrink-0 text-gold-600" />
                                          <span>{tr(capability.title)}</span>
                                        </AppLink>
                                      </li>
                                    ))}
                                </ul>
                              </div>
                            ))}
                          </div>
                          <div className="border-s border-line bg-navy-50 p-9">
                            <p className="mb-4 text-[0.9375rem] font-semibold text-gold-700">{t.common.header.featured}</p>
                            <ul className="space-y-1">
                              {capabilityShortcuts.map((link) => (
                                <li key={link.id}>
                                  <AppLink to={link.to} className="group -mx-2 block rounded-sm px-2 py-2 hover:bg-white">
                                    <span className="block font-semibold text-ink group-hover:text-royal-600">{tr(link.label)}</span>
                                    {link.description && <span className="block text-[0.875rem] text-muted">{tr(link.description)}</span>}
                                  </AppLink>
                                </li>
                              ))}
                            </ul>
                            <ArrowLink to="/capabilities" className="mt-6">
                              {t.home.capabilities.cta}
                            </ArrowLink>
                          </div>
                        </div>
                      </m.div>
                    )}
                  </AnimatePresence>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="ms-auto flex items-center gap-1 xl:ms-0">
          <button
            type="button"
            onClick={() => setSearchOpen(true)}
            aria-label={t.common.header.search}
            aria-haspopup="dialog"
            className="grid size-11 place-items-center rounded-sm text-(--c-heading) transition-colors hover:bg-(--c-surface-hover)"
          >
            <Search aria-hidden="true" className="size-5" strokeWidth={1.6} />
          </button>
          <LanguageMenu compact />
          <div className="ms-3 hidden md:block">
            <ButtonLink to="/contact" variant="gold" size="sm">
              {t.common.header.contact}
            </ButtonLink>
          </div>
          <button
            type="button"
            onClick={() => setDrawerOpen(true)}
            aria-label={t.common.a11y.openMenu}
            aria-haspopup="dialog"
            aria-expanded={drawerOpen}
            className="ms-1 grid size-11 place-items-center rounded-sm text-(--c-heading) transition-colors hover:bg-(--c-surface-hover) xl:hidden"
          >
            <Menu aria-hidden="true" className="size-6" strokeWidth={1.6} />
          </button>
        </div>
      </div>

      <MobileDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} onSearch={() => setSearchOpen(true)} />
      <SearchDialog open={searchOpen} onClose={() => setSearchOpen(false)} />
    </header>
  );
}
