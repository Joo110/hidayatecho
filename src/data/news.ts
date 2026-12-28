import type { NewsItem } from '../types';

export const news: NewsItem[] = [
  {
    slug: 'new-website-launch',
    category: 'company',
    date: '2026-12-27',
    image: 'photos/glass-corridor',
    title: {
      ar: 'مركز الهداية التقني يطلق موقعه الإلكتروني الجديد',
      en: 'Hidaya Techo Center launches its new website',
    },
    summary: {
      ar: 'موقع جديد بخمس لغات يعرض قدرات المركز ومنتجاته ومشاريعه وبرامجه التدريبية.',
      en: 'A new website in five languages presenting the center’s capabilities, products, projects and training programmes.',
    },
    body: {
      ar: [
        'أطلق مركز الهداية التقني للاتصالات وتقنية المعلومات موقعه الإلكتروني الجديد بتصميم محدَّث يحافظ على هوية المركز وألوانه، ويعرض محتواه بخمس لغات: العربية والإنجليزية والصينية والألمانية والفرنسية.',
        'يضم الموقع صفحات تفصيلية لقدرات المركز في اثنين وعشرين مجالًا تقنيًا، وقسمًا لخدمات الشبكات والبنية التحتية، وآخر للبحث والابتكار، مع عرض للبرامج التدريبية والمنتجات والمشاريع المنفَّذة.',
        'ويتيح الموقع البحث في محتواه، وتصنيف المشاريع بحسب نوعها والجهة، ونموذجًا للتواصل يوجّه الطلب بحسب نوعه: استفسار عام، أو استفسار أعمال، أو طلب شراكة، أو استشارة مشروع.',
      ],
      en: [
        'Hidaya Techo Center for Communication & Information Technology has launched its new website, with an updated design that keeps the center’s identity and colours and presents its content in five languages: Arabic, English, Chinese, German and French.',
        'The website has detailed pages for the center’s capabilities in twenty-two technical disciplines, a section for networks and infrastructure services and another for research and innovation, together with the training programmes, products and delivered projects.',
        'It offers search across its content, filtering of projects by type and by client, and a contact form that routes each request by type: general enquiry, business enquiry, partnership request or project consultation.',
      ],
    },
  },
];

export function findNews(slug: string | undefined): NewsItem | undefined {
  return news.find((item) => item.slug === slug);
}
