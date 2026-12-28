import type { Product } from '../types';

export const products: Product[] = [
  {
    slug: 'support-ticketing-system',
    name: { ar: 'نظام تذاكر الدعم الفني', en: 'Support ticketing system' },
    tagline: {
      ar: 'استقبال طلبات الدعم ومتابعتها حتى الإغلاق، مع قاعدة معرفة للحلول.',
      en: 'Receiving support requests and following them through to closure, with a knowledge base of solutions.',
    },
    icon: 'ticket',
    description: {
      ar: [
        'نظام لإدارة طلبات الدعم الفني: يستقبل الطلب من العميل، ويصنّفه، ويتابع حالته حتى الحل، ويوثق طريقة الحل ومن أغلق الطلب.',
        'يتضمن قاعدة معرفة تُنشر فيها المقالات الإرشادية مصنّفة بحسب الموضوع، وواجهة بالعربية والإنجليزية بوضعين فاتح وداكن.',
      ],
      en: [
        'A system for managing technical support requests: it receives the request from the customer, classifies it, tracks its status until it is resolved, and records how it was resolved and who closed it.',
        'It includes a knowledge base in which guidance articles are published by topic, and an interface in Arabic and English with light and dark modes.',
      ],
    },
    features: {
      ar: [
        'إنشاء التذاكر ومتابعة حالتها',
        'تصنيف التذاكر في فئات قابلة للإدارة',
        'توثيق الحل وتسجيل من أغلق التذكرة',
        'قاعدة معرفة بمقالات مصنّفة',
        'أدوار للمستخدمين: مشرف وعميل',
        'واجهة عربية وإنجليزية بوضعين فاتح وداكن',
      ],
      en: [
        'Creating tickets and tracking their status',
        'Classifying tickets into manageable categories',
        'Recording the resolution and who closed the ticket',
        'A knowledge base of categorised articles',
        'User roles: administrator and customer',
        'Arabic and English interface with light and dark modes',
      ],
    },
    benefits: {
      ar: [
        'متابعة واضحة لكل طلب من فتحه إلى إغلاقه',
        'سجل موثق للحلول يُرجع إليه',
        'تقليل الطلبات المتكررة عبر قاعدة المعرفة',
      ],
      en: [
        'Clear tracking of every request from opening to closure',
        'A documented record of solutions to refer back to',
        'Fewer repeated requests thanks to the knowledge base',
      ],
    },
    industries: {
      ar: ['إدارات تقنية المعلومات', 'مراكز خدمة العملاء', 'الجهات التي تقدّم دعمًا فنيًا لعملائها أو موظفيها'],
      en: ['IT departments', 'Customer service centers', 'Organisations that provide technical support to customers or staff'],
    },
    technologies: ['Laravel', 'PHP', 'MySQL'],
    status: 'internal',
    images: [],
    screenshots: [],
  },
  {
    slug: 'live-chat-system',
    name: { ar: 'نظام المحادثة المباشرة', en: 'Live chat system' },
    tagline: {
      ar: 'محادثة فورية بين زوار الموقع وفريق الدعم، بالنص والملفات والصور.',
      en: 'Instant conversation between website visitors and the support team, with text, files and images.',
    },
    icon: 'messages',
    description: {
      ar: [
        'نظام محادثة فورية بين زوار الموقع وفريق الدعم: يبدأ الزائر المحادثة باسمه وبريده الإلكتروني، ويردّ عليه المشرف من لوحة التحكم.',
        'يدعم الرسائل النصية والملفات والصور، ويُظهر عدد الرسائل غير المقروءة في كل محادثة وحالة قراءة كل رسالة.',
      ],
      en: [
        'An instant chat system between website visitors and the support team: the visitor starts the conversation with a name and email address, and an administrator replies from the control panel.',
        'It supports text messages, files and images, and shows the number of unread messages in each conversation and whether each message has been read.',
      ],
    },
    features: {
      ar: [
        'محادثات فورية بين العميل والمشرف',
        'رسائل نصية وملفات وصور',
        'عدّاد للرسائل غير المقروءة في كل محادثة',
        'حالة قراءة لكل رسالة',
        'سجل محفوظ للمحادثات',
      ],
      en: [
        'Instant conversations between customer and administrator',
        'Text messages, files and images',
        'An unread message counter for each conversation',
        'Read status for every message',
        'A stored history of conversations',
      ],
    },
    benefits: {
      ar: ['رد سريع على استفسارات الزوار', 'قناة تواصل موثقة يمكن الرجوع إليها', 'متابعة المحادثات التي تنتظر ردًا'],
      en: ['Fast replies to visitors’ questions', 'A documented channel that can be referred back to', 'Visibility of conversations awaiting a reply'],
    },
    industries: {
      ar: ['المواقع الخدمية والتجارية', 'مراكز خدمة العملاء', 'فرق الدعم الفني'],
      en: ['Service and commercial websites', 'Customer service centers', 'Technical support teams'],
    },
    technologies: ['Laravel', 'PHP', 'MySQL'],
    status: 'internal',
    images: [],
    screenshots: [],
  },
];

export function findProduct(slug: string | undefined): Product | undefined {
  return products.find((item) => item.slug === slug);
}
