import type { Service, Technology } from '../types';

export const services: Service[] = [
  {
    slug: 'web-development',
    icon: 'code',
    title: { ar: 'تطوير الويب', en: 'Web development' },
    summary: {
      ar: 'نبني تطبيقات الويب لمجالات أعمال متنوعة، مثل التجارة الإلكترونية والتعليم الإلكتروني والتحليلات والخدمات المالية والترفيه.',
      en: 'We build web applications for a range of business domains, such as e-commerce, e-learning, analytics, financial services and entertainment.',
    },
    points: {
      ar: ['تطبيقات ويب متجاوبة مع مختلف الأجهزة', 'لوحات تحكم وإدارة محتوى', 'واجهات برمجية (APIs) لأنظمة سريعة وآمنة', 'محتوى باللغتين العربية والإنجليزية'],
      en: ['Web applications that respond to every device', 'Control panels and content management', 'APIs for fast, secure systems', 'Content in Arabic and English'],
    },
    capability: 'software-development',
  },
  {
    slug: 'custom-web-applications',
    icon: 'app-window',
    title: { ar: 'تطوير تطبيقات الويب المخصصة', en: 'Custom web application development' },
    summary: {
      ar: 'ميزة التطبيقات المخصصة أنها تُصمَّم وفق طريقة عمل منشأتكم. نبني التطبيق من الصفر، أو ننقل النظام الخلفي القديم، أو نبسّط الواجهات القائمة، بكفاءة وتكلفة مدروسة.',
      en: 'The advantage of custom applications is that they are tailored to the way your organisation works. We build the application from scratch, migrate a legacy back end or streamline existing front ends, efficiently and cost-effectively.',
    },
    points: {
      ar: ['بناء التطبيق من الأساس', 'نقل الأنظمة الخلفية القديمة', 'تبسيط الواجهات الأمامية القائمة', 'تكامل مع الأنظمة الأخرى'],
      en: ['Building the application from the ground up', 'Migrating legacy back ends', 'Streamlining existing front ends', 'Integration with other systems'],
    },
    capability: 'software-development',
  },
  {
    slug: 'startup-software-development',
    icon: 'zap',
    title: { ar: 'تطوير برمجيات الشركات الناشئة', en: 'Startup software development' },
    summary: {
      ar: 'شريك تقني للشركات الناشئة: نموذج عمل يقلّل المخاطر، ويختصر زمن الوصول إلى السوق، ويضبط الميزانية، ويحفظ حقوق الملكية الفكرية للشيفرة.',
      en: 'A technology partner for startups: an engagement model that lowers risk, shortens time to market, keeps the budget under control and protects the intellectual property of the code.',
    },
    points: {
      ar: ['بناء النسخة الأولى من المنتج', 'تطوير على مراحل قصيرة', 'ضبط التكلفة وفق الأولويات', 'حفظ حقوق الملكية الفكرية'],
      en: ['Building the first version of the product', 'Development in short stages', 'Cost control according to priorities', 'Intellectual property protection'],
    },
    capability: 'technology-product-development',
  },
  {
    slug: 'cloud-servers',
    icon: 'cloud',
    title: { ar: 'الخوادم السحابية', en: 'Cloud servers' },
    summary: {
      ar: 'تتيح الحوسبة السحابية الوصول إلى مجموعة من الموارد، كالشبكات والتخزين، والتوسع بسرعة مع زيادة عدد المستخدمين. نبني حلولًا سحابية قابلة للتوسع، مهيأة للأداء، وآمنة.',
      en: 'Cloud computing gives access to a pool of resources, such as networking and storage, and rapid scaling as the number of users grows. We build cloud solutions that are scalable, tuned for performance and secure.',
    },
    points: {
      ar: ['خوادم قابلة للتوسع', 'تهيئة للأداء', 'استضافة المواقع وصيانتها', 'مراقبة ودعم'],
      en: ['Servers that scale', 'Performance tuning', 'Website hosting and maintenance', 'Monitoring and support'],
    },
    capability: 'technology-infrastructure',
  },
  {
    slug: 'storage',
    icon: 'hard-drive',
    title: { ar: 'وحدات التخزين', en: 'Block storage' },
    summary: {
      ar: 'وحدات تخزين دائمة عالية التوافر تُضاف إلى الخادم عند الحاجة، مع إمكان ربط أكثر من وحدة بالخادم الواحد، حتى لا تضيق المساحة بنمو البيانات.',
      en: 'Persistent, highly available storage volumes that are attached to a server as needed, with several volumes per server, so that space never runs short as data grows.',
    },
    points: {
      ar: ['تخزين دائم عالي التوافر', 'ربط وحدات متعددة بالخادم', 'توسعة المساحة عند الحاجة', 'نسخ احتياطي للبيانات'],
      en: ['Persistent, highly available storage', 'Several volumes per server', 'Extra space when needed', 'Data backup'],
    },
    capability: 'technology-infrastructure',
  },
  {
    slug: 'application-deployment',
    icon: 'boxes',
    title: { ar: 'نشر التطبيقات', en: 'Apps' },
    summary: {
      ar: 'بيئات جاهزة تغني عن التثبيت والتهيئة، لنشر التطبيقات مباشرة على منصات مثل Node.js وRails وRedis وMongoDB وCassandra وDocker وغيرها.',
      en: 'Ready-made environments that remove the need for installation and configuration, so applications can be deployed straight onto platforms such as Node.js, Rails, Redis, MongoDB, Cassandra, Docker and more.',
    },
    points: {
      ar: ['صور جاهزة لبيئات التشغيل', 'نشر سريع دون تهيئة يدوية', 'دعم منصات وقواعد بيانات متعددة', 'حاويات Docker'],
      en: ['Pre-built runtime images', 'Fast deployment without manual set-up', 'Support for many platforms and databases', 'Docker containers'],
    },
    capability: 'technology-infrastructure',
  },
  {
    slug: 'high-speed-networking',
    icon: 'zap',
    title: { ar: 'شبكات بتقنيات عالية السرعة', en: 'Lightning-fast networking' },
    summary: {
      ar: 'بنية شبكية متينة تُنشأ وتُدار وتؤتمت، تشمل نظام أسماء النطاقات (DNS)، وعناوين بديلة للتعافي من الأعطال، وشبكات خاصة، وبروتوكول الإنترنت الإصدار السادس (IPv6).',
      en: 'A robust network infrastructure that is created, managed and automated, with DNS, floating addresses for failover, private networking and IPv6.',
    },
    points: {
      ar: ['نظام أسماء النطاقات (DNS)', 'عناوين بديلة للتعافي من الأعطال', 'شبكات خاصة', 'دعم IPv6'],
      en: ['DNS', 'Floating addresses for failover', 'Private networking', 'IPv6 support'],
    },
    capability: 'network-solutions',
  },
  {
    slug: 'security',
    icon: 'shield-check',
    title: { ar: 'الحماية', en: 'Security' },
    summary: {
      ar: 'هجمات تطبيقات الويب من أبرز المخاطر على المؤسسات، بينما يتجه معظم الإنفاق الأمني إلى حماية محيط الشبكة والأجهزة الطرفية. نعالج ذلك بتأمين التطبيق نفسه وسد ثغراته.',
      en: 'Attacks on web applications are among the greatest risks to organisations, while most security spending goes on the network perimeter and endpoints. We address this by securing the application itself and closing its vulnerabilities.',
    },
    points: {
      ar: ['مراجعة أمن التطبيقات', 'شهادات التشفير SSL', 'ضبط الصلاحيات والوصول', 'حماية البيانات واستعادتها بعد الطوارئ'],
      en: ['Application security review', 'SSL certificates', 'Permission and access control', 'Data protection and recovery after incidents'],
    },
    capability: 'information-technology',
  },
];

export const technologies: Technology[] = [
  { name: 'Laravel', kind: { ar: 'إطار عمل PHP', en: 'PHP framework' } },
  { name: 'MySQL', kind: { ar: 'قاعدة بيانات', en: 'Database' } },
  { name: 'C# .NET', kind: { ar: 'منصة تطوير', en: 'Development platform' } },
  { name: 'SQL Server', kind: { ar: 'قاعدة بيانات', en: 'Database' } },
  { name: 'Angular', kind: { ar: 'إطار واجهات', en: 'Front-end framework' } },
  { name: 'HTML', kind: { ar: 'لغة ترميز', en: 'Markup language' } },
  { name: 'CSS', kind: { ar: 'لغة تنسيق', en: 'Style language' } },
  { name: 'JavaScript', kind: { ar: 'لغة برمجة', en: 'Programming language' } },
];
