import type { ClientGroupId, Project, ProjectCategory } from '../types';

export const projectCategoryOrder: ProjectCategory[] = [
  'software',
  'digital-platforms',
  'technology',
  'infrastructure',
  'innovation',
  'training',
  'digital-transformation',
];

export const clientGroupOrder: ClientGroupId[] = ['al-hidaya', 'iffhs', 'football-family'];

export const projects: Project[] = [
  {
    slug: 'al-hidaya-global-group',
    title: { ar: 'موقع مجموعة الهداية الدولية', en: 'Al Hidaya Global Group website' },
    client: { ar: 'مجموعة الهداية الدولية', en: 'Al Hidaya Global Group' },
    clientGroup: 'al-hidaya',
    category: 'software',
    status: 'completed',
    featured: true,
    cover: 'projects/alhidaya-group',
    gallery: [
      {
        key: 'projects/alhidaya-group-full',
        alt: { ar: 'الصفحة الرئيسية لموقع مجموعة الهداية الدولية', en: 'Home page of the Al Hidaya Global Group website' },
      },
    ],
    overview: {
      ar: [
        'الموقع الرسمي لمجموعة الهداية الدولية، يعرّف بالمجموعة ورؤيتها وشركاتها وخدماتها باللغتين العربية والإنجليزية.',
        'يشير تذييل الموقع إلى أنه من تطوير الهداية لتقنية المعلومات.',
      ],
      en: [
        'The official website of Al Hidaya Global Group, presenting the group, its vision, its companies and its services in Arabic and English.',
        'The footer of the website credits its development to Al Hidaya Information Technology.',
      ],
    },
    scope: {
      ar: ['التعريف بالمجموعة ورؤيتها', 'دليل شركات المجموعة وروابط مواقعها', 'عرض خدمات المجموعة', 'واجهة عربية وإنجليزية', 'بيانات التواصل وخريطة الموقع', 'رابط بريد الموظفين'],
      en: ['Introduction to the group and its vision', 'Directory of group companies with links to their websites', 'Presentation of the group’s services', 'Arabic and English interface', 'Contact details and location map', 'Staff webmail link'],
    },
    link: 'https://alhidaya.com/',
  },
  {
    slug: 'iffhs',
    title: { ar: 'موقع الاتحاد الدولي لتاريخ وإحصاءات كرة القدم', en: 'IFFHS website' },
    client: { ar: 'الاتحاد الدولي لتاريخ وإحصاءات كرة القدم (IFFHS)', en: 'International Federation of Football History & Statistics (IFFHS)' },
    clientGroup: 'iffhs',
    category: 'digital-platforms',
    status: 'completed',
    featured: true,
    cover: 'projects/iffhs',
    gallery: [
      {
        key: 'projects/iffhs-full',
        alt: { ar: 'ترويسة موقع الاتحاد الدولي لتاريخ وإحصاءات كرة القدم', en: 'Header of the IFFHS website' },
      },
    ],
    overview: {
      ar: [
        'موقع إخباري ومعرفي للاتحاد الدولي لتاريخ وإحصاءات كرة القدم، وارد ضمن أعمال المركز المنشورة.',
        'يعرض الموقع الأخبار المميزة ومنشورات الاتحاد، وأقسامًا للتعريف بالمنظمة والأساطير وجوائز الحفل السنوي ومحتوى الفيديو.',
      ],
      en: [
        'A news and knowledge website for the International Federation of Football History & Statistics, listed in the center’s published work.',
        'The website presents featured news and the federation’s posts, with sections on the organisation, legends, the annual gala awards and video content.',
      ],
    },
    scope: {
      ar: ['الأخبار المميزة والمنشورات', 'قسم التعريف بالمنظمة', 'قسم الأساطير', 'جوائز الحفل السنوي (GALA Awards)', 'محتوى الفيديو (IFFHS Tube)', 'ربط بمنصة Football Families'],
      en: ['Featured news and posts', 'Organisation section', 'Legends section', 'GALA Awards', 'Video content (IFFHS Tube)', 'Link to the Football Families platform'],
    },
    link: 'https://iffhs.com/',
  },
  {
    slug: 'football-family',
    title: { ar: 'منصة Football Family', en: 'Football Family platform' },
    client: { ar: 'Football Family', en: 'Football Family' },
    clientGroup: 'football-family',
    category: 'digital-platforms',
    status: 'completed',
    featured: true,
    cover: 'projects/football-family',
    gallery: [
      {
        key: 'projects/football-family-full',
        alt: { ar: 'شاشة تسجيل الدخول في منصة Football Family', en: 'Sign-in screen of the Football Family platform' },
      },
    ],
    overview: {
      ar: [
        'منصة عضويات لمجتمع كرة القدم، تجمع أسرة اللعبة في منصة واحدة.',
        'تتضمن المنصة تسجيل الأعضاء الجدد، ودخول الأعضاء إلى حساباتهم، واستعادة كلمة المرور.',
      ],
      en: [
        'A membership platform for the football community, bringing the football family together in one place.',
        'The platform includes registration for new members, sign-in to member accounts and password recovery.',
      ],
    },
    scope: {
      ar: ['تسجيل الأعضاء الجدد', 'دخول الأعضاء إلى حساباتهم', 'استعادة كلمة المرور', 'صفحة تعريفية بالمنصة'],
      en: ['Registration for new members', 'Sign-in to member accounts', 'Password recovery', 'Introductory page for the platform'],
    },
    link: 'https://football-family.net',
  },
  {
    slug: 'jeddah-rivage',
    title: { ar: 'موقع جدة ريفاج', en: 'Jeddah Rivage website' },
    client: { ar: 'جدة ريفاج', en: 'Jeddah Rivage' },
    clientGroup: 'al-hidaya',
    category: 'software',
    status: 'completed',
    featured: false,
    cover: 'projects/jeddah-rivage',
    gallery: [
      {
        key: 'projects/jeddah-rivage-full',
        alt: { ar: 'الصفحة الرئيسية لموقع جدة ريفاج', en: 'Home page of the Jeddah Rivage website' },
      },
    ],
    overview: {
      ar: [
        'موقع وجهة جدة ريفاج الترفيهية، إحدى أعمال مجموعة الهداية الدولية.',
        'يعرّف الموقع بمرافق الوجهة: المطاعم والشاطئ ومناطق اللعب والفعاليات والخدمات، بواجهتين عربية وإنجليزية.',
      ],
      en: [
        'The website of the Jeddah Rivage leisure destination, one of the businesses of Al Hidaya Global Group.',
        'It presents the destination’s facilities: dining, beach, play areas, events and services, in Arabic and English.',
      ],
    },
    scope: {
      ar: ['أقسام المطاعم والشاطئ ومناطق اللعب', 'قسم الفعاليات', 'قسم الخدمات', 'بيانات التواصل وروابط التواصل الاجتماعي', 'واجهة عربية وإنجليزية'],
      en: ['Dining, beach and play sections', 'Events section', 'Services section', 'Contact details and social media links', 'Arabic and English interface'],
    },
    link: 'https://jeddahrivage.com/',
  },
  {
    slug: 'al-hidaya-uzbekistan-airlines',
    title: { ar: 'موقع طيران الهداية الأوزبكي', en: 'Al Hidaya Uzbekistan Airlines website' },
    client: { ar: 'طيران الهداية الأوزبكي', en: 'Al Hidaya Uzbekistan Airlines' },
    clientGroup: 'al-hidaya',
    category: 'software',
    status: 'completed',
    featured: false,
    cover: 'projects/uzbekistan-airlines',
    gallery: [
      {
        key: 'projects/uzbekistan-airlines-full',
        alt: { ar: 'الصفحة الرئيسية لموقع طيران الهداية الأوزبكي', en: 'Home page of the Al Hidaya Uzbekistan Airlines website' },
      },
    ],
    overview: {
      ar: [
        'موقع طيران الهداية الأوزبكي، إحدى شركات مجموعة الهداية الدولية.',
        'يتيح الموقع البحث عن الرحلات بتحديد نقطة المغادرة والوجهة والدرجة وعدد المسافرين، مع أقسام للتذاكر وإنهاء إجراءات السفر والحجوزات.',
      ],
      en: [
        'The website of Al Hidaya Uzbekistan Airlines, one of the companies of Al Hidaya Global Group.',
        'It offers a flight search by origin, destination, class and number of passengers, with sections for tickets, check-in and reservations.',
      ],
    },
    scope: {
      ar: ['نموذج البحث عن الرحلات والحجز', 'قسم التذاكر', 'إنهاء إجراءات السفر', 'قسم الحجوزات', 'رابط بريد الموظفين'],
      en: ['Flight search and booking form', 'Tickets section', 'Check-in', 'Reservations section', 'Staff webmail link'],
    },
    link: 'https://alhidayauzairlines.com/',
  },
  {
    slug: 'hidaya-united-engineering-consulting',
    title: { ar: 'موقع الهداية المتحدة للاستشارات الهندسية', en: 'Hidaya United Engineering Consulting website' },
    client: { ar: 'شركة الهداية المتحدة للاستشارات الهندسية', en: 'Hidaya United Engineering Consulting Co.' },
    clientGroup: 'al-hidaya',
    category: 'software',
    status: 'completed',
    featured: false,
    cover: 'projects/engineering-consulting',
    gallery: [
      {
        key: 'projects/engineering-consulting-full',
        alt: { ar: 'الصفحة الرئيسية لموقع الهداية المتحدة للاستشارات الهندسية', en: 'Home page of the Hidaya United Engineering Consulting website' },
      },
    ],
    overview: {
      ar: [
        'الموقع الرسمي لشركة الهداية المتحدة للاستشارات الهندسية، إحدى شركات مجموعة الهداية الدولية.',
        'يعرض الموقع خدمات الشركة والقطاعات التي تعمل فيها ومشاريعها، بواجهتين عربية وإنجليزية.',
      ],
      en: [
        'The official website of Hidaya United Engineering Consulting Co., one of the companies of Al Hidaya Global Group.',
        'It presents the company’s services, the sectors it works in and its projects, in Arabic and English.',
      ],
    },
    scope: {
      ar: ['عرض الخدمات الهندسية', 'قسم القطاعات', 'معرض المشاريع', 'بيانات التواصل', 'واجهة عربية وإنجليزية'],
      en: ['Presentation of engineering services', 'Sectors section', 'Projects gallery', 'Contact details', 'Arabic and English interface'],
    },
    link: 'https://hidaya-eng.com/',
  },
];

export function findProject(slug: string | undefined): Project | undefined {
  return projects.find((item) => item.slug === slug);
}
