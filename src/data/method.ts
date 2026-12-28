import type { InfoItem, ProcessStage } from '../types';

export const whyUs: InfoItem[] = [
  {
    id: 'expertise',
    icon: 'badge-check',
    title: { ar: 'خبرة تقنية', en: 'Technical expertise' },
    description: {
      ar: 'فريق متخصص في تقنية المعلومات وحلولها، يعمل على أنظمة ومنصات متنوعة.',
      en: 'A team specialising in information technology and its solutions, working on a range of systems and platforms.',
    },
  },
  {
    id: 'integrated',
    icon: 'layers',
    title: { ar: 'حلول متكاملة', en: 'Integrated solutions' },
    description: {
      ar: 'البرمجيات والشبكات والبنية التحتية في حل واحد بمسؤولية تنفيذ موحّدة.',
      en: 'Software, networks and infrastructure in one solution under a single delivery responsibility.',
    },
  },
  {
    id: 'engineering',
    icon: 'drafting',
    title: { ar: 'قدرات هندسية', en: 'Engineering capabilities' },
    description: {
      ar: 'تصميم موثق، وتنفيذ وفق مخططات معتمدة، واختبار قبل التسليم.',
      en: 'Documented design, delivery to approved drawings and testing before handover.',
    },
  },
  {
    id: 'innovation',
    icon: 'lightbulb',
    title: { ar: 'تطوير يقوده الابتكار', en: 'Innovation-driven development' },
    description: {
      ar: 'نختبر الأفكار الجديدة بنماذج أولية قبل الالتزام ببنائها.',
      en: 'We test new ideas with prototypes before committing to build them.',
    },
  },
  {
    id: 'custom',
    icon: 'puzzle',
    title: { ar: 'حلول مخصصة', en: 'Customised solutions' },
    description: {
      ar: 'نبني الحل على طريقة عمل الجهة، لا العكس.',
      en: 'We build the solution around the way the organisation works, not the other way round.',
    },
  },
  {
    id: 'delivery',
    icon: 'clipboard-check',
    title: { ar: 'تنفيذ احترافي للمشاريع', en: 'Professional project delivery' },
    description: {
      ar: 'مراحل واضحة، ومخرجات محددة لكل مرحلة، وتقارير متابعة منتظمة.',
      en: 'Clear stages, defined outputs for each stage and regular progress reports.',
    },
  },
  {
    id: 'knowledge',
    icon: 'book-open',
    title: { ar: 'نقل المعرفة', en: 'Knowledge transfer' },
    description: {
      ar: 'التدريب والتوثيق جزء من كل تسليم.',
      en: 'Training and documentation are part of every handover.',
    },
  },
  {
    id: 'scalable',
    icon: 'trending-up',
    title: { ar: 'تقنيات قابلة للتوسع', en: 'Scalable technology' },
    description: {
      ar: 'بنى تتحمل نمو المستخدمين والبيانات دون إعادة بناء.',
      en: 'Architectures that absorb growth in users and data without being rebuilt.',
    },
  },
  {
    id: 'quality',
    icon: 'shield-check',
    title: { ar: 'إجراءات تركّز على الجودة', en: 'Quality-focused processes' },
    description: {
      ar: 'مراجعة واختبار في كل مرحلة، ومعايير قبول متفق عليها مسبقًا.',
      en: 'Review and testing at every stage, with acceptance criteria agreed in advance.',
    },
  },
  {
    id: 'partnership',
    icon: 'handshake',
    title: { ar: 'شراكات طويلة الأمد', en: 'Long-term partnerships' },
    description: {
      ar: 'علاقة تستمر بعد التسليم بالدعم والصيانة والتحسين.',
      en: 'A relationship that continues after handover through support, maintenance and improvement.',
    },
  },
];

export const methodology: ProcessStage[] = [
  {
    id: 'discovery',
    icon: 'messages',
    title: { ar: 'الاستكشاف والاستشارة', en: 'Discovery and consultation' },
    description: {
      ar: 'نستمع إلى الاحتياج ونفهم سياق العمل وأصحاب المصلحة.',
      en: 'We listen to the need and understand the working context and the stakeholders.',
    },
    outputs: { ar: ['محضر الاستكشاف'], en: ['Discovery record'] },
  },
  {
    id: 'requirements',
    icon: 'clipboard-list',
    title: { ar: 'تحليل المتطلبات', en: 'Requirements analysis' },
    description: {
      ar: 'نحوّل الاحتياج إلى متطلبات وظيفية وفنية قابلة للقياس.',
      en: 'We turn the need into measurable functional and technical requirements.',
    },
    outputs: { ar: ['وثيقة المتطلبات'], en: ['Requirements document'] },
  },
  {
    id: 'planning',
    icon: 'map',
    title: { ar: 'التخطيط الاستراتيجي', en: 'Strategic planning' },
    description: {
      ar: 'نحدد النطاق والمراحل والجدول الزمني والمخاطر.',
      en: 'We define the scope, phases, timetable and risks.',
    },
    outputs: { ar: ['خطة المشروع'], en: ['Project plan'] },
  },
  {
    id: 'design',
    icon: 'pen-tool',
    title: { ar: 'تصميم الحل', en: 'Solution design' },
    description: {
      ar: 'نصمّم البنية والواجهات ونعتمدها مع العميل قبل البناء.',
      en: 'We design the architecture and interfaces and agree them with the client before building.',
    },
    outputs: { ar: ['وثيقة التصميم', 'النماذج التوضيحية'], en: ['Design document', 'Mock-ups'] },
  },
  {
    id: 'development',
    icon: 'code',
    title: { ar: 'التطوير والتنفيذ', en: 'Development and implementation' },
    description: {
      ar: 'نبني الحل على مراحل قصيرة تُعرض نتائجها أولًا بأول.',
      en: 'We build the solution in short stages and show the results as they come.',
    },
    outputs: { ar: ['إصدارات مرحلية'], en: ['Interim releases'] },
  },
  {
    id: 'testing',
    icon: 'clipboard-check',
    title: { ar: 'الاختبار وضمان الجودة', en: 'Testing and quality assurance' },
    description: {
      ar: 'نختبر الوظائف والأداء والأمن وفق معايير القبول المتفق عليها.',
      en: 'We test functions, performance and security against the agreed acceptance criteria.',
    },
    outputs: { ar: ['تقرير الاختبار'], en: ['Test report'] },
  },
  {
    id: 'deployment',
    icon: 'package-check',
    title: { ar: 'النشر والتسليم', en: 'Deployment and delivery' },
    description: {
      ar: 'ننشر الحل في بيئة التشغيل ونسلّمه مع وثائقه.',
      en: 'We deploy the solution to the operating environment and hand it over with its documentation.',
    },
    outputs: { ar: ['محضر التسليم', 'الوثائق الفنية'], en: ['Handover record', 'Technical documentation'] },
  },
  {
    id: 'training',
    icon: 'graduation',
    title: { ar: 'التدريب ونقل المعرفة', en: 'Training and knowledge transfer' },
    description: {
      ar: 'ندرّب المستخدمين والمشرفين حتى يتولوا التشغيل باقتدار.',
      en: 'We train users and administrators until they can run the solution with confidence.',
    },
    outputs: { ar: ['أدلة الاستخدام', 'جلسات التدريب'], en: ['User guides', 'Training sessions'] },
  },
  {
    id: 'support',
    icon: 'headset',
    title: { ar: 'الصيانة والدعم', en: 'Maintenance and support' },
    description: {
      ar: 'نتابع الحل بعد التشغيل: معالجة البلاغات والصيانة الوقائية.',
      en: 'We look after the solution once it is running: incident handling and preventive maintenance.',
    },
    outputs: { ar: ['تقارير الدعم الدورية'], en: ['Regular support reports'] },
  },
  {
    id: 'improvement',
    icon: 'refresh',
    title: { ar: 'التحسين المستمر', en: 'Continuous improvement' },
    description: {
      ar: 'نراجع الأداء والاستخدام ونقترح تحسينات للإصدارات التالية.',
      en: 'We review performance and use, and propose improvements for the next releases.',
    },
    outputs: { ar: ['خطة التحسين'], en: ['Improvement plan'] },
  },
];
