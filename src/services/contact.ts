import type { InquiryType, Lang } from '@/types';
import { plainText } from '@/utils/format';

export interface ContactPayload {
  inquiry: InquiryType;
  name: string;
  organization: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  lang: Lang;
  page: string;
}

export type ContactResult =
  | { status: 'sent' }
  | { status: 'mailto'; href: string; text: string }
  | { status: 'error' };

export type ContactMode = 'endpoint' | 'mailto';

const endpoint = (import.meta.env.VITE_CONTACT_ENDPOINT || '').trim();

export const contactMode: ContactMode = endpoint ? 'endpoint' : 'mailto';

interface MailLabels {
  subjectPrefix: string;
  intro: string;
  inquiryLabel: string;
  fields: { name: string; organization: string; email: string; phone: string; inquiry: string; message: string };
}

export function buildMessage(payload: ContactPayload, labels: MailLabels): { subject: string; body: string } {
  const subject = `${labels.subjectPrefix} — ${labels.inquiryLabel}${payload.subject ? `: ${payload.subject}` : ''}`;
  const lines = [
    labels.intro,
    '',
    `${labels.fields.inquiry}: ${labels.inquiryLabel}`,
    `${labels.fields.name}: ${payload.name}`,
    payload.organization && `${labels.fields.organization}: ${payload.organization}`,
    `${labels.fields.email}: ${payload.email}`,
    payload.phone && `${labels.fields.phone}: ${payload.phone}`,
    '',
    `${labels.fields.message}:`,
    payload.message,
  ].filter((line): line is string => typeof line === 'string');
  return { subject: plainText(subject), body: plainText(lines.join('\n')) };
}

export function buildMailto(to: string, payload: ContactPayload, labels: MailLabels): string {
  const { subject, body } = buildMessage(payload, labels);
  return `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export async function submitContact(to: string, payload: ContactPayload, labels: MailLabels): Promise<ContactResult> {
  if (endpoint) {
    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(payload),
      });
      return response.ok ? { status: 'sent' } : { status: 'error' };
    } catch {
      return { status: 'error' };
    }
  }

  const href = buildMailto(to, payload, labels);
  const { subject, body } = buildMessage(payload, labels);
  window.location.href = href;
  return { status: 'mailto', href, text: `${to}\n${subject}\n\n${body}` };
}
