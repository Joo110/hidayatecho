import type { forms as source } from '../ar/forms';

export const forms: typeof source = {
  legend: 'Formulaire de contact',
  requiredHint: 'Les champs marqués d’un * sont obligatoires.',
  optional: 'facultatif',
  labels: {
    inquiry: 'Type de demande',
    name: 'Nom complet',
    organization: 'Organisation',
    email: 'E-mail',
    phone: 'Numéro de mobile',
    subject: 'Objet',
    message: 'Message',
    consent: 'J’accepte que mes informations soient utilisées pour répondre à ma demande, conformément à la',
    consentLink: 'politique de confidentialité',
    website: 'Site web',
  },
  placeholders: {
    name: 'Le nom que vous souhaitez que nous utilisions',
    organization: 'Nom de la société ou de l’organisation',
    email: 'nom@exemple.com',
    phone: '+9665XXXXXXXX',
    subject: 'Un titre court pour votre demande',
    message: 'Décrivez ce dont vous avez besoin, ce que vous attendez du centre et, le cas échéant, le délai envisagé.',
  },
  inquiryTypes: {
    general: {
      label: 'Demande générale',
      hint: 'Questions sur le centre et ses services.',
    },
    business: {
      label: 'Demande commerciale',
      hint: 'Un devis ou des informations sur un service ou un produit.',
    },
    partnership: {
      label: 'Demande de partenariat',
      hint: 'Propositions de partenariat technologique, académique ou de recherche.',
    },
    consultation: {
      label: 'Consultation de projet',
      hint: 'Échanger sur un projet technologique et en définir le périmètre.',
    },
    training: {
      label: 'Demande de formation',
      hint: 'Programmes de formation pour une équipe ou une organisation.',
    },
    careers: {
      label: 'Carrières',
      hint: 'Questions sur le travail au centre.',
    },
  },
  errors: {
    required: 'Ce champ est obligatoire.',
    name: 'Veuillez saisir votre nom (au moins deux caractères).',
    email: 'Veuillez saisir une adresse e-mail valide, par exemple nom@exemple.com.',
    phone: 'Veuillez saisir un numéro valide composé uniquement de chiffres ; il peut commencer par +.',
    message: 'Veuillez rédiger un message d’au moins 20 caractères.',
    consent: 'Vous devez accepter la politique de confidentialité pour envoyer le message.',
    summary: 'Veuillez corriger les champs signalés, puis envoyer de nouveau.',
  },
  delivery: {
    mailto: 'Le bouton « Envoyer le message » ouvre votre messagerie avec le message prêt ; l’envoi se termine depuis celle-ci.',
    endpoint: 'Votre message est transmis directement à l’équipe du centre lorsque vous appuyez sur « Envoyer le message ».',
  },
  submit: 'Envoyer le message',
  submitting: 'Envoi en cours…',
  success: {
    title: 'Votre message a bien été reçu',
    text: 'Merci de nous avoir contactés. L’équipe concernée vous répondra dans les meilleurs délais.',
  },
  mailtoOpened: {
    title: 'Votre message est prêt dans votre messagerie',
    text: 'Nous avons ouvert votre messagerie avec votre message ; appuyez sur « Envoyer » pour terminer. Si elle ne s’est pas ouverte, copiez le message et envoyez-le depuis votre propre boîte à',
    openAgain: 'Ouvrir le message dans votre messagerie',
    copy: 'Copier le message',
    copied: 'Message copié',
  },
  failure: {
    title: 'Le message n’a pas pu être envoyé',
    text: 'Nous n’avons pas pu envoyer votre message. Veuillez réessayer ou nous écrire directement à',
  },
  sendAnother: 'Envoyer un autre message',
  mail: {
    subjectPrefix: 'Demande depuis le site',
    intro: 'Message envoyé depuis le formulaire de contact du site du Centre Hidaya Techo.',
  },
};
