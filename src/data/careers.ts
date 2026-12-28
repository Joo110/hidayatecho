import type { InfoItem, JobOpening, Localized } from '../types';

export const culture: InfoItem[] = [
  {
    id: 'variety',
    icon: 'layers',
    title: { ar: 'مشاريع متنوعة', en: 'Varied projects' },
    description: {
      ar: 'يعمل الفريق على مواقع ومنصات وأنظمة في قطاعات مختلفة، من الطيران والضيافة إلى المنظمات الرياضية.',
      en: 'The team works on websites, platforms and systems in different sectors, from aviation and hospitality to sports organisations.',
    },
  },
  {
    id: 'craft',
    icon: 'drafting',
    title: { ar: 'عناية بالإتقان', en: 'Care for the craft' },
    description: {
      ar: 'نراجع عملنا ونوثقه ونختبره، ونتوقع من كل عضو في الفريق أن يفعل ذلك.',
      en: 'We review, document and test our work, and expect every member of the team to do the same.',
    },
  },
  {
    id: 'learning',
    icon: 'book-open',
    title: { ar: 'تعلّم مستمر', en: 'Continuous learning' },
    description: {
      ar: 'نقل المعرفة ليس للعملاء وحدهم؛ يتبادل أعضاء الفريق الخبرة فيما بينهم.',
      en: 'Knowledge transfer is not only for clients; members of the team share experience with one another.',
    },
  },
];

export const careerAreas: Localized[] = [
  { ar: 'تطوير البرمجيات', en: 'Software development' },
  { ar: 'الشبكات والبنية التحتية', en: 'Networks and infrastructure' },
  { ar: 'الدعم الفني', en: 'Technical support' },
  { ar: 'تصميم تجربة المستخدم', en: 'User experience design' },
  { ar: 'إدارة المشاريع التقنية', en: 'Technology project management' },
  { ar: 'البحث والتطوير', en: 'Research and development' },
];

export const openings: JobOpening[] = [];
