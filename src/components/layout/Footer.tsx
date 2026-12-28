import { Mail, MapPin, Phone } from 'lucide-react';
import { LanguageList } from '@/components/navigation/LanguageSwitcher';
import { AppLink } from '@/components/ui/AppLink';
import { TraceLine } from '@/components/ui/Brand';
import { Logo } from '@/components/ui/Logo';
import { SocialIcon, socialNames } from '@/components/ui/SocialIcon';
import { company } from '@/data/company';
import { footerNav, legalNav } from '@/data/navigation';
import { useLanguage } from '@/hooks/useLanguage';
import { telHref } from '@/utils/format';

const linkClass = 'link-underline inline-block py-0.5 text-navy-200 hover:text-white';

const year = new Date().getFullYear();

export function Footer() {
  const { t, tr } = useLanguage();
  const copy = t.common.footer;
  const socials = company.social.filter((account) => account.url);

  return (
    <footer className="on-dark relative isolate bg-navy-950">
      <TraceLine className="absolute inset-x-0 top-0 -translate-y-1/2 text-gold-500/60" />

      <div className="container-site grid gap-14 pt-24 pb-16 lg:grid-cols-[1.3fr_2fr_1.1fr] lg:gap-16">
        <div>
          <AppLink to="/" className="inline-block rounded-md">
            <Logo variant="light" size="lg" />
            <span className="sr-only"> — {t.common.a11y.home}</span>
          </AppLink>
          <p className="mt-6 max-w-sm text-navy-200">{copy.about}</p>
          <p className="mt-5 text-[0.9375rem] text-gold-300">{tr(company.tagline)}</p>
          <AppLink to={company.group.url} className={`${linkClass} mt-5 text-[0.9375rem]`}>
            {tr(company.group.name)}
          </AppLink>
        </div>

        <nav aria-label={t.common.a11y.footerNavigation} className="grid gap-10 sm:grid-cols-3">
          {footerNav.map((column) => (
            <div key={column.id}>
              <h2 className="mb-5 text-[1rem] font-semibold text-white">{copy.columns[column.id]}</h2>
              <ul className="space-y-3 text-[0.9375rem]">
                {column.links.map((link) => (
                  <li key={link.id}>
                    <AppLink to={link.to} className={linkClass}>
                      {tr(link.label)}
                    </AppLink>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>

        <div>
          <h2 className="mb-5 text-[1rem] font-semibold text-white">{copy.columns.contact}</h2>
          <ul className="space-y-4 text-[0.9375rem] text-navy-200">
            <li className="flex items-start gap-3">
              <MapPin aria-hidden="true" className="mt-1 size-[1.1rem] shrink-0 text-gold-400" strokeWidth={1.7} />
              <span>{tr(company.address)}</span>
            </li>
            <li className="flex items-start gap-3">
              <Phone aria-hidden="true" className="mt-1 size-[1.1rem] shrink-0 text-gold-400" strokeWidth={1.7} />
              <span className="flex flex-col gap-1">
                {company.phones.map((phone) => (
                  <a key={phone} href={telHref(phone)} dir="ltr" className={`${linkClass} self-start`}>
                    {phone}
                  </a>
                ))}
              </span>
            </li>
            <li className="flex items-start gap-3">
              <Mail aria-hidden="true" className="mt-1 size-[1.1rem] shrink-0 text-gold-400" strokeWidth={1.7} />
              <span className="flex flex-col gap-1">
                <a href={`mailto:${company.email}`} dir="ltr" className={`${linkClass} self-start`}>
                  {company.email}
                </a>
                <AppLink to={company.webmail} className={`${linkClass} self-start`}>
                  {t.common.header.webmail}
                </AppLink>
              </span>
            </li>
          </ul>

          {socials.length > 0 && (
            <ul className="mt-6 flex gap-2">
              {socials.map((account) => (
                <li key={account.platform}>
                  <a
                    href={account.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={socialNames[account.platform]}
                    className="grid size-10 place-items-center rounded-md border border-white/15 text-navy-100 transition-colors hover:border-gold-400 hover:text-gold-300"
                  >
                    <SocialIcon platform={account.platform} className="size-[1.1rem]" />
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-site flex flex-col gap-3 py-5 text-[0.9375rem] sm:flex-row sm:items-center sm:gap-6">
          <p className="font-semibold text-white">{t.common.language.label}</p>
          <LanguageList />
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-site flex flex-col gap-4 pt-6 pb-22 text-[0.875rem] text-navy-300 md:flex-row md:items-center md:justify-between md:pe-20 md:pb-6">
          <div>
            <p>
              © {year} {tr(company.shortName)}. {copy.rights}. <span className="max-md:block">{copy.builtBy}.</span>
            </p>
            <p className="mt-1.5">{copy.imagery}</p>
          </div>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <ul aria-label={copy.legal} className="flex flex-wrap gap-x-6 gap-y-1">
              {legalNav.map((link) => (
                <li key={link.id}>
                  <AppLink to={link.to} className={linkClass}>
                    {tr(link.label)}
                  </AppLink>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}
