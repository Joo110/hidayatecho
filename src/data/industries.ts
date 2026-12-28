import type { Industry, Localized } from '../types';

export const industries: Industry[] = [
  {
    slug: 'government',
    icon: 'landmark',
    image: 'photos/jeddah-skyline',
    title: { ar: 'القطاع الحكومي', en: 'Government sector' },
    description: {
      ar: 'جهات تحتاج إلى أنظمة موثوقة تلتزم بالضوابط التنظيمية وتحفظ بياناتها داخل بيئة مضبوطة.',
      en: 'Entities that need dependable systems which comply with regulatory controls and keep their data in a controlled environment.',
    },
    offerings: {
      ar: ['الخدمات الإلكترونية وبوابات المستفيدين', 'أنظمة إدارة المعاملات والمراسلات', 'البنية التحتية والشبكات الآمنة', 'التدريب ونقل المعرفة للكوادر'],
      en: ['Electronic services and beneficiary portals', 'Transaction and correspondence management systems', 'Secure infrastructure and networks', 'Training and knowledge transfer for staff'],
    },
  },
  {
    slug: 'public-sector',
    icon: 'building',
    image: 'photos/jeddah-corniche',
    title: { ar: 'القطاع العام', en: 'Public sector' },
    description: {
      ar: 'هيئات ومؤسسات عامة تخدم شرائح واسعة وتحتاج إلى خدمات رقمية سهلة الوصول ومستمرة التوافر.',
      en: 'Public bodies and institutions that serve wide audiences and need digital services that are easy to reach and always available.',
    },
    offerings: {
      ar: ['منصات الخدمات والتسجيل', 'المواقع الرسمية ثنائية اللغة', 'تكامل الأنظمة وتبادل البيانات', 'الدعم الفني والتشغيل'],
      en: ['Service and registration platforms', 'Bilingual official websites', 'System integration and data exchange', 'Technical support and operation'],
    },
  },
  {
    slug: 'enterprise',
    icon: 'briefcase',
    image: 'photos/glass-facade',
    title: { ar: 'قطاع الأعمال', en: 'Enterprise sector' },
    description: {
      ar: 'شركات ومجموعات أعمال تحتاج إلى أنظمة تربط إداراتها وفروعها وتعطي الإدارة صورة آنية.',
      en: 'Companies and business groups that need systems connecting their departments and branches and giving management a current picture.',
    },
    offerings: {
      ar: ['أنظمة إدارة المنشآت', 'المواقع والمنصات المؤسسية', 'لوحات المؤشرات والتقارير', 'شبكات المقار والفروع'],
      en: ['Enterprise management systems', 'Corporate websites and platforms', 'Dashboards and reports', 'Head office and branch networks'],
    },
  },
  {
    slug: 'technology',
    icon: 'cpu',
    image: 'photos/pcb-navy',
    title: { ar: 'قطاع التقنية', en: 'Technology sector' },
    description: {
      ar: 'شركات تقنية وشركات ناشئة تحتاج إلى شريك تطوير يبني معها المنتج ويختصر زمن الوصول إلى السوق.',
      en: 'Technology companies and startups that need a development partner to build the product with them and shorten time to market.',
    },
    offerings: {
      ar: ['تطوير المنتجات والنسخ الأولى', 'الواجهات البرمجية والتكامل', 'بيئات النشر والاستضافة السحابية', 'مراجعة الشيفرة والبنية'],
      en: ['Product and first-version development', 'APIs and integration', 'Deployment environments and cloud hosting', 'Code and architecture review'],
    },
  },
  {
    slug: 'telecommunications',
    icon: 'router',
    image: 'photos/blue-cables',
    title: { ar: 'الاتصالات', en: 'Telecommuni\u00ADcations' },
    description: {
      ar: 'قطاع يقوم على التوافر والسعة، وتحتاج جهاته إلى شبكات وأنظمة مساندة تعمل دون انقطاع.',
      en: 'A sector built on availability and capacity, whose organisations need networks and supporting systems that run without interruption.',
    },
    offerings: {
      ar: ['تصميم الشبكات وتنفيذها', 'حلول الاتصال وربط المواقع', 'أنظمة المراقبة والإدارة', 'الخدمات الفنية الميدانية'],
      en: ['Network design and delivery', 'Connectivity and site-link solutions', 'Monitoring and management systems', 'Technical field services'],
    },
  },
  {
    slug: 'education-training',
    icon: 'school',
    image: 'photos/lecture-hall',
    title: { ar: 'التعليم والتدريب', en: 'Education and training' },
    description: {
      ar: 'جهات تعليمية وتدريبية تحتاج إلى منصات تدير المحتوى والمتعلمين، وإلى بنية تقنية للقاعات والمعامل.',
      en: 'Education and training providers that need platforms to manage content and learners, and technical infrastructure for classrooms and labs.',
    },
    offerings: {
      ar: ['منصات التعلم وإدارة المحتوى', 'تجهيز المعامل والقاعات التقنية', 'برامج التدريب التقني', 'أنظمة التسجيل والمتابعة'],
      en: ['Learning and content management platforms', 'Equipping labs and technical classrooms', 'Technical training programmes', 'Registration and tracking systems'],
    },
  },
  {
    slug: 'research-development',
    icon: 'flask',
    image: 'photos/silicon-wafer',
    title: { ar: 'البحث والتطوير', en: 'Research and development' },
    description: {
      ar: 'مراكز بحث وابتكار تحتاج إلى شريك هندسي يحوّل نتائج البحث إلى نماذج ومنتجات.',
      en: 'Research and innovation centers that need an engineering partner to turn research results into prototypes and products.',
    },
    offerings: {
      ar: ['بناء النماذج الأولية', 'دراسات الجدوى التقنية', 'تطوير المنتجات', 'توثيق الابتكارات'],
      en: ['Prototype building', 'Technical feasibility studies', 'Product development', 'Documenting innovations'],
    },
  },
  {
    slug: 'industrial',
    icon: 'factory',
    image: 'photos/pcb-assembly',
    title: { ar: 'القطاع الصناعي', en: 'Industrial sector' },
    description: {
      ar: 'منشآت صناعية تحتاج إلى ربط أنظمتها التشغيلية بالأنظمة الإدارية، وإلى شبكات تتحمل بيئة التشغيل.',
      en: 'Industrial facilities that need their operational systems connected to their management systems, and networks that withstand the operating environment.',
    },
    offerings: {
      ar: ['تكامل الأنظمة التشغيلية والإدارية', 'شبكات المنشآت الصناعية', 'أنظمة المتابعة والتقارير', 'الخدمات الهندسية والفنية'],
      en: ['Integration of operational and management systems', 'Networks for industrial facilities', 'Tracking and reporting systems', 'Engineering and technical services'],
    },
  },
  {
    slug: 'digital-transformation',
    icon: 'workflow',
    image: 'photos/code-python',
    title: { ar: 'التحول الرقمي', en: 'Digital transformation' },
    description: {
      ar: 'جهات في مرحلة انتقال من الإجراءات الورقية والأنظمة المتفرقة إلى خدمات رقمية مترابطة.',
      en: 'Organisations in transition from paper procedures and scattered systems to connected digital services.',
    },
    offerings: {
      ar: ['تقييم الجاهزية وخارطة الطريق', 'أتمتة الإجراءات', 'المنصات والخدمات الرقمية', 'إدارة التغيير والتدريب'],
      en: ['Readiness assessment and roadmap', 'Procedure automation', 'Digital platforms and services', 'Change management and training'],
    },
  },
  {
    slug: 'infrastructure',
    icon: 'server',
    image: 'photos/cabinet-aisle',
    title: { ar: 'قطاع البنية التحتية', en: 'Infra\u00ADstructure sector' },
    description: {
      ar: 'مشاريع ومرافق تحتاج إلى بنية تقنية متينة: مراكز بيانات، وشبكات، وأنظمة تشغيل ومراقبة.',
      en: 'Projects and facilities that need robust technical infrastructure: data centers, networks, and operating and monitoring systems.',
    },
    offerings: {
      ar: ['تجهيز مراكز البيانات وغرف الخوادم', 'البنية التحتية للشبكات', 'أنظمة المراقبة وإدارة السعة', 'الصيانة والدعم'],
      en: ['Fitting out data centers and server rooms', 'Network infrastructure', 'Monitoring and capacity management systems', 'Maintenance and support'],
    },
  },
];

export const portfolioSectors: { title: Localized; examples: Localized }[] = [
  {
    title: { ar: 'المنظمات الرياضية', en: 'Sports organisations' },
    examples: { ar: 'IFFHS، ومنصة Football Family', en: 'IFFHS and the Football Family platform' },
  },
  {
    title: { ar: 'الطيران والسفر', en: 'Aviation and travel' },
    examples: { ar: 'طيران الهداية الأوزبكي', en: 'Al Hidaya Uzbekistan Airlines' },
  },
  {
    title: { ar: 'الضيافة والترفيه', en: 'Hospitality and leisure' },
    examples: { ar: 'جدة ريفاج', en: 'Jeddah Rivage' },
  },
  {
    title: { ar: 'الاستشارات الهندسية', en: 'Engineering consulting' },
    examples: { ar: 'الهداية المتحدة للاستشارات الهندسية', en: 'Hidaya United Engineering Consulting' },
  },
  {
    title: { ar: 'مجموعات الأعمال', en: 'Business groups' },
    examples: { ar: 'مجموعة الهداية الدولية', en: 'Al Hidaya Global Group' },
  },
];
