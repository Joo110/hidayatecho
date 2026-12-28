import type { NavItem, NavLink } from '../types';

export const mainNav: NavItem[] = [
  {
    id: 'about',
    label: { ar: 'عن المركز', en: 'About' },
    to: '/about',
    children: [
      { id: 'overview', label: { ar: 'نبذة عن المركز', en: 'About the center' }, to: '/about', description: { ar: 'من نحن ومجالات خبرتنا', en: 'Who we are and where our expertise lies' } },
      { id: 'vision', label: { ar: 'رؤيتنا', en: 'Our vision' }, to: '/about/vision', description: { ar: 'الصورة التي نعمل للوصول إليها', en: 'The picture we are working towards' } },
      { id: 'mission', label: { ar: 'رسالتنا', en: 'Our mission' }, to: '/about/mission', description: { ar: 'ما نلتزم بتقديمه', en: 'What we commit to delivering' } },
      { id: 'values', label: { ar: 'قيمنا', en: 'Our values' }, to: '/about/values', description: { ar: 'المبادئ التي تحكم عملنا', en: 'The principles that govern our work' } },
      { id: 'partnerships', label: { ar: 'الشراكات', en: 'Partnerships' }, to: '/partnerships', description: { ar: 'المجموعة والعملاء وفئات الشراكة', en: 'The group, clients and partnership tracks' } },
      { id: 'careers', label: { ar: 'الوظائف', en: 'Careers' }, to: '/careers', description: { ar: 'العمل في المركز', en: 'Working at the center' } },
    ],
  },
  {
    id: 'capabilities',
    label: { ar: 'القدرات', en: 'Capabilities' },
    to: '/capabilities',
  },
  { id: 'products', label: { ar: 'المنتجات', en: 'Products' }, to: '/products' },
  { id: 'projects', label: { ar: 'المشاريع', en: 'Projects' }, to: '/projects' },
  { id: 'industries', label: { ar: 'القطاعات', en: 'Sectors' }, to: '/industries' },
  { id: 'news', label: { ar: 'الأخبار', en: 'News' }, to: '/news' },
];

export const capabilityShortcuts: NavLink[] = [
  { id: 'services', label: { ar: 'الخدمات', en: 'Services' }, to: '/services', description: { ar: 'خدمات المركز الأساسية والتقنيات', en: 'Core services and technologies' } },
  { id: 'networks', label: { ar: 'الشبكات والبنية التحتية', en: 'Networks and infrastructure' }, to: '/networks', description: { ar: 'تصميم الشبكات وتنفيذها وإدارتها', en: 'Designing, building and managing networks' } },
  { id: 'innovation', label: { ar: 'الاختراعات والابتكارات', en: 'Inventions and innovations' }, to: '/innovation', description: { ar: 'البحث والنماذج الأولية والملكية الفكرية', en: 'Research, prototypes and intellectual property' } },
  { id: 'training', label: { ar: 'التدريب ونقل المعرفة', en: 'Training and knowledge transfer' }, to: '/training', description: { ar: 'برامج تدريبية للفرق والجهات', en: 'Programmes for teams and organisations' } },
];

export const footerNav: { id: 'center' | 'capabilities' | 'work'; links: NavLink[] }[] = [
  {
    id: 'center',
    links: [
      { id: 'about', label: { ar: 'عن المركز', en: 'About the center' }, to: '/about' },
      { id: 'vision', label: { ar: 'رؤيتنا', en: 'Our vision' }, to: '/about/vision' },
      { id: 'mission', label: { ar: 'رسالتنا', en: 'Our mission' }, to: '/about/mission' },
      { id: 'values', label: { ar: 'قيمنا', en: 'Our values' }, to: '/about/values' },
      { id: 'partnerships', label: { ar: 'الشراكات', en: 'Partnerships' }, to: '/partnerships' },
      { id: 'careers', label: { ar: 'الوظائف', en: 'Careers' }, to: '/careers' },
    ],
  },
  {
    id: 'capabilities',
    links: [
      { id: 'capabilities', label: { ar: 'جميع القدرات', en: 'All capabilities' }, to: '/capabilities' },
      { id: 'services', label: { ar: 'الخدمات', en: 'Services' }, to: '/services' },
      { id: 'software', label: { ar: 'تطوير البرمجيات', en: 'Software development' }, to: '/capabilities/software-development' },
      { id: 'transformation', label: { ar: 'التحول الرقمي', en: 'Digital transformation' }, to: '/capabilities/digital-transformation' },
      { id: 'networks', label: { ar: 'الشبكات والبنية التحتية', en: 'Networks and infrastructure' }, to: '/networks' },
      { id: 'rnd', label: { ar: 'البحث والتطوير', en: 'Research and development' }, to: '/capabilities/research-and-development' },
    ],
  },
  {
    id: 'work',
    links: [
      { id: 'products', label: { ar: 'منتجاتنا المطوَّرة', en: 'Our developed products' }, to: '/products' },
      { id: 'projects', label: { ar: 'المشاريع', en: 'Projects' }, to: '/projects' },
      { id: 'industries', label: { ar: 'القطاعات', en: 'Sectors' }, to: '/industries' },
      { id: 'innovation', label: { ar: 'الاختراعات والابتكارات', en: 'Inventions and innovations' }, to: '/innovation' },
      { id: 'training', label: { ar: 'التدريب ونقل المعرفة', en: 'Training and knowledge transfer' }, to: '/training' },
      { id: 'news', label: { ar: 'الأخبار والفعاليات', en: 'News and events' }, to: '/news' },
    ],
  },
];

export const legalNav: NavLink[] = [
  { id: 'privacy', label: { ar: 'سياسة الخصوصية', en: 'Privacy policy' }, to: '/privacy' },
  { id: 'terms', label: { ar: 'شروط الاستخدام', en: 'Terms of use' }, to: '/terms' },
];
