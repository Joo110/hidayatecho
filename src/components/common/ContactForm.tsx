import { useId, useRef, useState, type FormEvent } from 'react';
import { Check, CircleAlert, CircleCheck, Copy, Mail, MailCheck, Send } from 'lucide-react';
import { useLocation, useSearchParams } from 'react-router-dom';
import { AppLink } from '@/components/ui/AppLink';
import { Button, buttonClass } from '@/components/ui/Button';
import { TextArea, TextField } from '@/components/ui/Field';
import { company } from '@/data/company';
import { useLanguage } from '@/hooks/useLanguage';
import { contactMode, submitContact } from '@/services/contact';
import type { InquiryType } from '@/types';
import { cn } from '@/utils/cn';

const inquiryTypes: InquiryType[] = ['general', 'business', 'partnership', 'consultation', 'training', 'careers'];
const isInquiry = (value: string | null): value is InquiryType => inquiryTypes.includes(value as InquiryType);

interface Values {
  inquiry: InquiryType;
  name: string;
  organization: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  consent: boolean;
  website: string;
}

type ErrorKey = 'name' | 'email' | 'phone' | 'message' | 'consent';
type Errors = Partial<Record<ErrorKey, string>>;
type Status = 'idle' | 'submitting' | 'sent' | 'mailto' | 'error';

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE = /^\+?[\d\s-]{7,18}$/;

export function ContactForm({ className }: { className?: string }) {
  const { t, lang } = useLanguage();
  const copy = t.forms;
  const uid = useId();
  const { pathname } = useLocation();
  const [params] = useSearchParams();
  const requested = params.get('type');
  const formRef = useRef<HTMLFormElement>(null);

  const empty: Values = {
    inquiry: isInquiry(requested) ? requested : 'general',
    name: '',
    organization: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
    consent: false,
    website: '',
  };
  const [values, setValues] = useState<Values>(empty);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>('idle');
  const [prepared, setPrepared] = useState<{ href: string; text: string } | null>(null);
  const [copied, setCopied] = useState(false);

  const set = <K extends keyof Values>(key: K, value: Values[K]) => {
    setValues((current) => ({ ...current, [key]: value }));
    if (key in errors) setErrors((current) => ({ ...current, [key]: undefined }));
  };

  const validate = (): Errors => {
    const next: Errors = {};
    if (values.name.trim().length < 2) next.name = copy.errors.name;
    if (!EMAIL.test(values.email.trim())) next.email = copy.errors.email;
    if (values.phone.trim() && !PHONE.test(values.phone.trim())) next.phone = copy.errors.phone;
    if (values.message.trim().length < 20) next.message = copy.errors.message;
    if (!values.consent) next.consent = copy.errors.consent;
    return next;
  };

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const found = validate();
    setErrors(found);
    const first = (Object.keys(found) as ErrorKey[])[0];
    if (first) {
      formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }
    if (values.website) {
      setStatus('sent');
      return;
    }
    setStatus('submitting');
    const result = await submitContact(
      company.email,
      {
        inquiry: values.inquiry,
        name: values.name.trim(),
        organization: values.organization.trim(),
        email: values.email.trim(),
        phone: values.phone.trim(),
        subject: values.subject.trim(),
        message: values.message.trim(),
        lang,
        page: pathname,
      },
      {
        subjectPrefix: copy.mail.subjectPrefix,
        intro: copy.mail.intro,
        inquiryLabel: copy.inquiryTypes[values.inquiry].label,
        fields: {
          name: copy.labels.name,
          organization: copy.labels.organization,
          email: copy.labels.email,
          phone: copy.labels.phone,
          inquiry: copy.labels.inquiry,
          message: copy.labels.message,
        },
      },
    );
    if (result.status === 'mailto') setPrepared({ href: result.href, text: result.text });
    setStatus(result.status);
  };

  const copyMessage = async () => {
    if (!prepared) return;
    try {
      await navigator.clipboard.writeText(prepared.text);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  if (status === 'sent' || status === 'mailto') {
    const done = status === 'sent';
    return (
      <div role="status" className={cn('rounded-lg border border-success-600/30 bg-success-50 p-7 sm:p-9', className)}>
        {done ? <CircleCheck aria-hidden="true" className="size-10 text-success-600" strokeWidth={1.6} /> : <MailCheck aria-hidden="true" className="size-10 text-success-600" strokeWidth={1.6} />}
        <h3 className="mt-5 text-h3 text-ink">{done ? copy.success.title : copy.mailtoOpened.title}</h3>
        <p className="mt-3 text-body">
          {done ? (
            copy.success.text
          ) : (
            <>
              {copy.mailtoOpened.text}{' '}
              <a href={`mailto:${company.email}`} dir="ltr" className="font-semibold text-royal-600 underline underline-offset-4">
                {company.email}
              </a>
              .
            </>
          )}
        </p>
        <div className="mt-7 flex flex-wrap gap-3">
          {!done && prepared && (
            <>
              <a href={prepared.href} className={buttonClass('navy', 'md')}>
                <Mail aria-hidden="true" className="size-[1.1em]" strokeWidth={1.8} />
                <span>{copy.mailtoOpened.openAgain}</span>
              </a>
              <Button variant="outline" onClick={copyMessage} icon={copied ? <Check aria-hidden="true" className="size-[1.1em]" /> : <Copy aria-hidden="true" className="size-[1.1em]" strokeWidth={1.8} />}>
                {copied ? copy.mailtoOpened.copied : copy.mailtoOpened.copy}
              </Button>
            </>
          )}
          <Button
            variant="ghost"
            onClick={() => {
              setValues(empty);
              setPrepared(null);
              setCopied(false);
              setStatus('idle');
            }}
          >
            {copy.sendAnother}
          </Button>
        </div>
        <p aria-live="polite" className="sr-only">
          {copied ? copy.mailtoOpened.copied : ''}
        </p>
      </div>
    );
  }

  const hasErrors = Object.values(errors).some(Boolean);

  return (
    <form ref={formRef} noValidate onSubmit={onSubmit} aria-label={copy.legend} className={cn('rounded-lg border border-line bg-white p-6 shadow-card sm:p-9', className)}>
      <p className="mb-7 text-[0.9375rem] text-muted">{copy.requiredHint}</p>

      <fieldset className="mb-7">
        <legend className="mb-3 font-semibold text-ink">
          {copy.labels.inquiry}
          <span aria-hidden="true" className="ms-1 text-danger-600">
            *
          </span>
        </legend>
        <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
          {inquiryTypes.map((type) => (
            <label
              key={type}
              className="flex cursor-pointer flex-col rounded-md border border-navy-200 px-4 py-3 transition-colors hover:border-navy-400 has-checked:border-navy-800 has-checked:bg-navy-50 has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-royal-600"
            >
              <input
                type="radio"
                name="inquiry"
                value={type}
                checked={values.inquiry === type}
                onChange={() => set('inquiry', type)}
                className="sr-only"
              />
              <span className="font-semibold text-ink">{copy.inquiryTypes[type].label}</span>
              <span className="mt-0.5 text-[0.8125rem] leading-snug text-muted">{copy.inquiryTypes[type].hint}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <div className="grid gap-6 sm:grid-cols-2">
        <TextField
          id={`${uid}-name`}
          name="name"
          label={copy.labels.name}
          required
          autoComplete="name"
          placeholder={copy.placeholders.name}
          value={values.name}
          onChange={(event) => set('name', event.target.value)}
          error={errors.name}
        />
        <TextField
          id={`${uid}-organization`}
          name="organization"
          label={copy.labels.organization}
          optionalText={copy.optional}
          autoComplete="organization"
          placeholder={copy.placeholders.organization}
          value={values.organization}
          onChange={(event) => set('organization', event.target.value)}
        />
        <TextField
          id={`${uid}-email`}
          name="email"
          type="email"
          inputMode="email"
          dir="ltr"
          label={copy.labels.email}
          required
          autoComplete="email"
          placeholder={copy.placeholders.email}
          value={values.email}
          onChange={(event) => set('email', event.target.value)}
          error={errors.email}
          className="placeholder:text-start"
        />
        <TextField
          id={`${uid}-phone`}
          name="phone"
          type="tel"
          inputMode="tel"
          dir="ltr"
          label={copy.labels.phone}
          optionalText={copy.optional}
          autoComplete="tel"
          placeholder={copy.placeholders.phone}
          value={values.phone}
          onChange={(event) => set('phone', event.target.value)}
          error={errors.phone}
        />
        <TextField
          id={`${uid}-subject`}
          name="subject"
          label={copy.labels.subject}
          optionalText={copy.optional}
          placeholder={copy.placeholders.subject}
          value={values.subject}
          onChange={(event) => set('subject', event.target.value)}
          wrapperClassName="sm:col-span-2"
        />
        <TextArea
          id={`${uid}-message`}
          name="message"
          label={copy.labels.message}
          required
          placeholder={copy.placeholders.message}
          value={values.message}
          onChange={(event) => set('message', event.target.value)}
          error={errors.message}
          wrapperClassName="sm:col-span-2"
        />
      </div>

      <div aria-hidden="true" className="sr-only">
        <label>
          {copy.labels.website}
          <input type="text" name="website" tabIndex={-1} autoComplete="off" value={values.website} onChange={(event) => set('website', event.target.value)} />
        </label>
      </div>

      <div className="mt-6">
        <label className="flex cursor-pointer items-start gap-3">
          <input
            type="checkbox"
            name="consent"
            checked={values.consent}
            onChange={(event) => set('consent', event.target.checked)}
            aria-invalid={errors.consent ? true : undefined}
            aria-describedby={errors.consent ? `${uid}-consent-error` : undefined}
            className="mt-1.5 size-5 shrink-0 rounded-xs accent-navy-800"
          />
          <span className="text-[0.9375rem] text-body">
            {copy.labels.consent}{' '}
            <AppLink to="/privacy" className="font-semibold text-royal-600 underline underline-offset-4">
              {copy.labels.consentLink}
            </AppLink>
            .
            <span aria-hidden="true" className="ms-1 text-danger-600">
              *
            </span>
          </span>
        </label>
        {errors.consent && (
          <p id={`${uid}-consent-error`} className="mt-2 flex items-start gap-1.5 text-[0.875rem] font-medium text-danger-600">
            <CircleAlert aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
            {errors.consent}
          </p>
        )}
      </div>

      <div aria-live="assertive">
        {hasErrors && (
          <p role="alert" className="mt-6 rounded-md bg-danger-50 px-4 py-3 text-[0.9375rem] font-medium text-danger-600">
            {copy.errors.summary}
          </p>
        )}
        {status === 'error' && (
          <div role="alert" className="mt-6 rounded-md bg-danger-50 px-4 py-3 text-[0.9375rem] text-danger-600">
            <strong className="font-semibold">{copy.failure.title}. </strong>
            {copy.failure.text}{' '}
            <a href={`mailto:${company.email}`} dir="ltr" className="font-semibold underline underline-offset-4">
              {company.email}
            </a>
            .
          </div>
        )}
      </div>

      <div className="mt-7 flex flex-col gap-4 sm:flex-row sm:items-center">
        <Button type="submit" variant="navy" size="lg" disabled={status === 'submitting'} icon={<Send aria-hidden="true" className="size-[1.1em] rtl:-scale-x-100" strokeWidth={1.8} />}>
          {status === 'submitting' ? copy.submitting : copy.submit}
        </Button>
        <p className="text-[0.875rem] text-muted">{contactMode === 'mailto' ? copy.delivery.mailto : copy.delivery.endpoint}</p>
      </div>
    </form>
  );
}
