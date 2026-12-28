import type { forms as source } from '../ar/forms';

export const forms: typeof source = {
  legend: 'Kontaktformular',
  requiredHint: 'Mit * gekennzeichnete Felder sind Pflichtfelder.',
  optional: 'optional',
  labels: {
    inquiry: 'Art der Anfrage',
    name: 'Vollständiger Name',
    organization: 'Organisation',
    email: 'E-Mail',
    phone: 'Mobilnummer',
    subject: 'Betreff',
    message: 'Nachricht',
    consent: 'Ich bin damit einverstanden, dass meine Angaben zur Beantwortung meiner Anfrage verwendet werden, gemäß der',
    consentLink: 'Datenschutz\u00ADerklärung',
    website: 'Website',
  },
  placeholders: {
    name: 'Der Name, mit dem wir Sie ansprechen sollen',
    organization: 'Name des Unternehmens oder der Organisation',
    email: 'name@example.com',
    phone: '+9665XXXXXXXX',
    subject: 'Ein kurzer Titel für Ihre Anfrage',
    message: 'Beschreiben Sie, was Sie benötigen, was Sie vom Zentrum erwarten und gegebenenfalls den zeitlichen Rahmen.',
  },
  inquiryTypes: {
    general: {
      label: 'Allgemeine Anfrage',
      hint: 'Fragen zum Zentrum und zu seinen Leistungen.',
    },
    business: {
      label: 'Geschäftliche Anfrage',
      hint: 'Ein Angebot oder Informationen zu einer Leistung oder einem Produkt.',
    },
    partnership: {
      label: 'Partnerschafts\u00ADanfrage',
      hint: 'Vorschläge für Technologie-, Hochschul- oder Forschungs\u00ADpartnerschaften.',
    },
    consultation: {
      label: 'Projektberatung',
      hint: 'Ein Technologie\u00ADprojekt besprechen und seinen Umfang festlegen.',
    },
    training: {
      label: 'Schulungs\u00ADanfrage',
      hint: 'Schulungs\u00ADprogramme für ein Team oder eine Organisation.',
    },
    careers: {
      label: 'Karriere',
      hint: 'Fragen zur Arbeit im Zentrum.',
    },
  },
  errors: {
    required: 'Dieses Feld ist erforderlich.',
    name: 'Bitte geben Sie Ihren Namen ein (mindestens zwei Zeichen).',
    email: 'Bitte geben Sie eine gültige E-Mail-Adresse ein, zum Beispiel name@example.com.',
    phone: 'Bitte geben Sie eine gültige Nummer nur mit Ziffern ein; sie darf mit + beginnen.',
    message: 'Bitte schreiben Sie eine Nachricht mit mindestens 20 Zeichen.',
    consent: 'Zum Senden der Nachricht müssen Sie der Datenschutz\u00ADerklärung zustimmen.',
    summary: 'Bitte korrigieren Sie die markierten Felder und senden Sie erneut.',
  },
  delivery: {
    mailto: 'Mit „Nachricht senden“ öffnet sich Ihr E-Mail-Programm mit der fertigen Nachricht; der Versand wird dort abgeschlossen.',
    endpoint: 'Ihre Nachricht geht direkt an das Team des Zentrums, sobald Sie „Nachricht senden“ drücken.',
  },
  submit: 'Nachricht senden',
  submitting: 'Wird gesendet …',
  success: {
    title: 'Ihre Nachricht ist eingegangen',
    text: 'Vielen Dank für Ihre Kontaktaufnahme. Das zuständige Team meldet sich so bald wie möglich bei Ihnen.',
  },
  mailtoOpened: {
    title: 'Ihre Nachricht liegt in Ihrem E-Mail-Programm bereit',
    text: 'Wir haben Ihr E-Mail-Programm mit Ihrer Nachricht geöffnet; drücken Sie dort auf „Senden“, um sie abzuschicken. Falls sich das Programm nicht geöffnet hat, kopieren Sie die Nachricht und senden Sie sie aus Ihrem eigenen Postfach an',
    openAgain: 'Nachricht im E-Mail-Programm öffnen',
    copy: 'Nachricht kopieren',
    copied: 'Nachricht kopiert',
  },
  failure: {
    title: 'Die Nachricht konnte nicht gesendet werden',
    text: 'Ihre Nachricht konnte nicht gesendet werden. Bitte versuchen Sie es erneut oder schreiben Sie uns direkt an',
  },
  sendAnother: 'Weitere Nachricht senden',
  mail: {
    subjectPrefix: 'Anfrage über die Website',
    intro: 'Nachricht aus dem Kontaktformular der Website des Hidaya Techo Center.',
  },
};
