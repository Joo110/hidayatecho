import { ChevronDown, Mail, Search } from 'lucide-react';
import { LanguageList } from '@/components/navigation/LanguageSwitcher';
import { AppLink } from '@/components/ui/AppLink';
import { ButtonLink } from '@/components/ui/Button';
import { Dialog } from '@/components/ui/Dialog';
import { Logo } from '@/components/ui/Logo';
import { capabilities, capabilityGroups } from '@/data/capabilities';
import { company } from '@/data/company';
import { capabilityShortcuts, mainNav } from '@/data/navigation';
import { useLanguage } from '@/hooks/useLanguage';

interface MobileDrawerProps {
  open: boolean;
  onClose: () => void;
  onSearch: () => void;
}

const rowClass = 'flex min-h-13 items-center justify-between gap-3 px-5 text-[1.0625rem] font-semibold text-white';
const subLinkClass = 'block rounded-md px-3 py-2.5 text-navy-100 hover:bg-white/6 hover:text-white';

export function MobileDrawer({ open, onClose, onSearch }: MobileDrawerProps) {
  const { t, tr } = useLanguage();

  return (
    <Dialog open={open} onClose={onClose} label={t.common.a11y.mainNavigation} placement="drawer" showClose className="on-dark flex flex-col bg-navy-950">
      <div className="flex h-(--header-height) shrink-0 items-center border-b border-white/10 px-5">
        <Logo variant="light" size="sm" />
      </div>

      <nav aria-label={t.common.a11y.mainNavigation} className="flex-1 overflow-y-auto overscroll-contain py-2">
        <ul className="divide-y divide-white/8">
          {mainNav.map((item) => {
            const isCapabilities = item.id === 'capabilities';
            if (!item.children && !isCapabilities) {
              return (
                <li key={item.id}>
                  <AppLink to={item.to} onClick={onClose} className={rowClass}>
                    {tr(item.label)}
                  </AppLink>
                </li>
              );
            }
            return (
              <li key={item.id}>
                <details className="group">
                  <summary className={`${rowClass} list-none [&::-webkit-details-marker]:hidden`}>
                    {tr(item.label)}
                    <ChevronDown aria-hidden="true" className="size-5 text-gold-300 transition-transform duration-200 group-open:rotate-180" />
                  </summary>
                  <div className="px-3 pb-4">
                    {item.children && (
                      <ul>
                        {item.children.map((child) => (
                          <li key={child.id}>
                            <AppLink to={child.to} onClick={onClose} className={subLinkClass}>
                              {tr(child.label)}
                            </AppLink>
                          </li>
                        ))}
                      </ul>
                    )}
                    {isCapabilities && (
                      <>
                        <AppLink to="/capabilities" onClick={onClose} className={`${subLinkClass} font-semibold text-gold-300`}>
                          {t.home.capabilities.cta}
                        </AppLink>
                        {capabilityGroups.map((group) => (
                          <div key={group.id} className="mt-3">
                            <p className="px-3 pb-1 text-[0.8125rem] font-semibold text-gold-300">{tr(group.title)}</p>
                            <ul>
                              {capabilities
                                .filter((capability) => capability.group === group.id)
                                .map((capability) => (
                                  <li key={capability.slug}>
                                    <AppLink to={`/capabilities/${capability.slug}`} onClick={onClose} className={subLinkClass}>
                                      {tr(capability.title)}
                                    </AppLink>
                                  </li>
                                ))}
                            </ul>
                          </div>
                        ))}
                        <div className="mt-3 border-t border-white/10 pt-3">
                          <ul>
                            {capabilityShortcuts.map((link) => (
                              <li key={link.id}>
                                <AppLink to={link.to} onClick={onClose} className={subLinkClass}>
                                  {tr(link.label)}
                                </AppLink>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </>
                    )}
                  </div>
                </details>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="shrink-0 space-y-3 border-t border-white/10 p-5">
        <LanguageList className="-mx-1" />
        <button
          type="button"
          onClick={() => {
            onClose();
            onSearch();
          }}
          className="flex h-10 w-full items-center gap-2 rounded-sm px-3 text-[0.9375rem] font-semibold text-white hover:bg-white/8"
        >
          <Search aria-hidden="true" className="size-[1.15rem]" strokeWidth={1.7} />
          {t.common.header.search}
        </button>
        <AppLink to={company.webmail} className="flex h-10 items-center gap-2 rounded-md px-3 text-[0.9375rem] font-semibold text-white hover:bg-white/8">
          <Mail aria-hidden="true" className="size-[1.15rem]" strokeWidth={1.7} />
          {t.common.header.webmail}
        </AppLink>
        <ButtonLink to="/contact" variant="gold" onClick={onClose} className="w-full">
          {t.common.header.contact}
        </ButtonLink>
      </div>
    </Dialog>
  );
}
