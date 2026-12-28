import type { InfoItem, ProcessStage } from '../types';

export const networkServices: InfoItem[] = [
  {
    id: 'design',
    icon: 'drafting',
    title: { ar: 'تصميم البنية التحتية للشبكات', en: 'Network infrastructure design' },
    description: {
      ar: 'مخططات منطقية وفيزيائية تُبنى على عدد المستخدمين والمواقع ومتطلبات التوافر والأمن.',
      en: 'Logical and physical designs based on the number of users and sites and on availability and security requirements.',
    },
  },
  {
    id: 'enterprise',
    icon: 'network',
    title: { ar: 'حلول شبكات المؤسسات', en: 'Enterprise network solutions' },
    description: {
      ar: 'شبكات سلكية ولاسلكية للمقار والفروع، بسياسات وصول موحدة وإدارة مركزية.',
      en: 'Wired and wireless networks for head offices and branches, with unified access policies and central management.',
    },
  },
  {
    id: 'installation',
    icon: 'cable',
    title: { ar: 'تركيب الشبكات وتكاملها', en: 'Network installation and integration' },
    description: {
      ar: 'تمديد وتركيب وتهيئة، ثم ربط الشبكة بالأنظمة والخدمات القائمة واختبارها قبل التسليم.',
      en: 'Cabling, installation and configuration, then connecting the network to existing systems and services and testing it before handover.',
    },
  },
  {
    id: 'modernization',
    icon: 'refresh',
    title: { ar: 'تحديث البنية التحتية', en: 'Infrastructure modernisation' },
    description: {
      ar: 'ترقية الشبكات والتجهيزات القائمة على مراحل، دون تعطيل العمل اليومي.',
      en: 'Upgrading existing networks and equipment in phases, without interrupting daily work.',
    },
  },
  {
    id: 'data-centers',
    icon: 'server',
    title: { ar: 'حلول مراكز البيانات', en: 'Data center solutions' },
    description: {
      ar: 'تجهيز غرف الخوادم ومراكز البيانات: الخزائن والربط والتخزين والنسخ الاحتياطي.',
      en: 'Fitting out server rooms and data centers: cabinets, connectivity, storage and backup.',
    },
  },
  {
    id: 'connectivity',
    icon: 'waypoints',
    title: { ar: 'حلول الاتصال', en: 'Connectivity solutions' },
    description: {
      ar: 'ربط المواقع والفروع بقنوات اتصال آمنة، مع مسارات بديلة تحافظ على استمرار الخدمة.',
      en: 'Linking sites and branches over secure channels, with alternative routes that keep the service running.',
    },
  },
  {
    id: 'management',
    icon: 'gauge',
    title: { ar: 'خدمات إدارة الشبكات', en: 'Network management services' },
    description: {
      ar: 'مراقبة مستمرة لأداء الشبكة، وإدارة التغييرات والعناوين والتحديثات، وتقارير دورية.',
      en: 'Continuous monitoring of network performance, management of changes, addressing and updates, and regular reports.',
    },
  },
  {
    id: 'support',
    icon: 'headset',
    title: { ar: 'الدعم الفني', en: 'Technical support' },
    description: {
      ar: 'استقبال البلاغات ومعالجتها وفق أولويات محددة، مع متابعة كل بلاغ حتى إغلاقه.',
      en: 'Receiving and resolving incidents according to defined priorities, following each one through to closure.',
    },
  },
  {
    id: 'enterprise-projects',
    icon: 'building',
    title: { ar: 'مشاريع البنية التحتية للمؤسسات', en: 'Enterprise infrastructure projects' },
    description: {
      ar: 'تنفيذ مشاريع البنية التحتية كاملة: من الدراسة والتوريد إلى التشغيل والتسليم والتوثيق.',
      en: 'Delivering complete infrastructure projects: from study and supply to commissioning, handover and documentation.',
    },
  },
];

export const networkApproach: ProcessStage[] = [
  {
    id: 'survey',
    icon: 'map',
    title: { ar: 'الدراسة والمسح', en: 'Study and survey' },
    description: {
      ar: 'نمسح الموقع وندرس الشبكة القائمة ونحصر متطلبات التشغيل والأمن.',
      en: 'We survey the site, study the existing network and record the operating and security requirements.',
    },
  },
  {
    id: 'design',
    icon: 'drafting',
    title: { ar: 'التصميم', en: 'Design' },
    description: {
      ar: 'نضع المخططات وجدول الكميات وخطة التنفيذ على مراحل، ونعتمدها مع العميل.',
      en: 'We prepare the drawings, the bill of quantities and a phased delivery plan, and agree them with the client.',
    },
  },
  {
    id: 'build',
    icon: 'cable',
    title: { ar: 'التنفيذ والاختبار', en: 'Build and test' },
    description: {
      ar: 'نركّب ونهيّئ وفق المخططات، ثم نختبر الأداء والتغطية والتعافي من الأعطال.',
      en: 'We install and configure to the drawings, then test performance, coverage and failover.',
    },
  },
  {
    id: 'operate',
    icon: 'gauge',
    title: { ar: 'التشغيل والدعم', en: 'Operate and support' },
    description: {
      ar: 'نسلّم الشبكة موثقة، وندرّب الفريق، ونتابعها بالمراقبة والصيانة والدعم.',
      en: 'We hand over a documented network, train the team, and follow up with monitoring, maintenance and support.',
    },
  },
];
