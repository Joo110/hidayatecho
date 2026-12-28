import { Mail, MapPin, Phone } from 'lucide-react';
import type { ReactNode } from 'react';
import { ContentNote } from '@/components/ui/ContentNote';
import { SocialIcon, socialNames } from '@/components/ui/SocialIcon';
import { company } from '@/data/company';
import { useLanguage } from '@/hooks/useLanguage';
import { telHref } from '@/utils/format';

function Row({ icon, label, children }: { icon: ReactNode; label: string; children: ReactNode }) {
  return (
    <li className="flex gap-4 border-t border-line py-5 first:border-t-0 first:pt-0">
      <span className="grid size-11 shrink-0 place-items-center bg-navy-800 text-gold-400">{icon}</span>
      <div>
        <p className="text-[0.875rem] text-muted">{label}</p>
        <div className="mt-0.5 font-semibold text-ink">{children}</div>
      </div>
    </li>
  );
}

export function ContactDetails({ showNotes = true }: { showNotes?: boolean }) {
  const { t, tr } = useLanguage();
  const copy = t.pages.contact;
  const socials = company.social.filter((account) => account.url);

  return (
    <div>
      <ul>
        <Row icon={<MapPin aria-hidden="true" className="size-5" strokeWidth={1.7} />} label={copy.address}>
          {tr(company.address)}
        </Row>
        <Row icon={<Phone aria-hidden="true" className="size-5" strokeWidth={1.7} />} label={copy.phone}>
          <span className="flex flex-col gap-1">
            {company.phones.map((phone) => (
              <a key={phone} href={telHref(phone)} dir="ltr" className="link-underline self-start hover:text-royal-600">
                {phone}
              </a>
            ))}
          </span>
        </Row>
        <Row icon={<Mail aria-hidden="true" className="size-5" strokeWidth={1.7} />} label={copy.email}>
          <a href={`mailto:${company.email}`} dir="ltr" className="link-underline hover:text-royal-600">
            {company.email}
          </a>
        </Row>
      </ul>

      {socials.length > 0 && (
        <div className="mt-6">
          <h3 className="mb-3 text-[0.875rem] text-muted">{copy.social}</h3>
          <ul className="flex gap-2">
            {socials.map((account) => (
              <li key={account.platform}>
                <a
                  href={account.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={socialNames[account.platform]}
                  className="grid size-11 place-items-center rounded-md border border-navy-200 bg-white text-navy-700 transition-colors hover:border-gold-500 hover:text-gold-700"
                >
                  <SocialIcon platform={account.platform} className="size-5" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}

      {showNotes && (
        <div className="mt-6 space-y-3">
          <ContentNote>{copy.emailNote}</ContentNote>
          {socials.length === 0 && <ContentNote>{copy.socialNote}</ContentNote>}
        </div>
      )}
    </div>
  );
}
