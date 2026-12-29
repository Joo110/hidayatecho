import type { InfoItem, Invention, ProcessStage, ShowcaseCategory, ShowcaseEntry } from '../types';

export const innovationAreas: InfoItem[] = [
  {
    id: 'research-development',
    icon: 'flask',
    title: { ar: 'البحث والتطوير', en: 'Research and development' },
    description: {
      ar: 'دراسة المشكلات التقنية واختبار حلولها قبل الالتزام ببنائها.',
      en: 'Studying technical problems and testing their solutions before committing to build them.',
    },
  },
  {
    id: 'innovative-concepts',
    icon: 'lightbulb',
    title: { ar: 'المفاهيم التقنية المبتكرة', en: 'Innovative technology concepts' },
    description: {
      ar: 'صياغة أفكار جديدة في وصف واضح يمكن تقييمه ومناقشته.',
      en: 'Framing new ideas in a clear description that can be assessed and discussed.',
    },
  },
  {
    id: 'inventions-ip',
    icon: 'badge-check',
    title: { ar: 'الاختراعات والملكية الفكرية', en: 'Inventions and intellectual property' },
    description: {
      ar: 'توثيق الأفكار الأصيلة وتاريخ تطويرها تمهيدًا لحمايتها نظاميًا.',
      en: 'Documenting original ideas and the history of their development in preparation for legal protection.',
    },
  },
  {
    id: 'prototypes',
    icon: 'boxes',
    title: { ar: 'النماذج الأولية للتقنيات', en: 'Technology prototypes' },
    description: {
      ar: 'بناء نماذج عاملة تثبت الفكرة وتكشف صعوبات تنفيذها مبكرًا.',
      en: 'Building working models that prove an idea and reveal its implementation difficulties early.',
    },
  },
  {
    id: 'product-innovation',
    icon: 'package-check',
    title: { ar: 'ابتكار المنتجات', en: 'Product innovation' },
    description: {
      ar: 'تحويل النموذج الناجح إلى منتج له مستخدم محدد وخطة إصدارات.',
      en: 'Turning a successful prototype into a product with a defined user and a release plan.',
    },
  },
  {
    id: 'applied-research',
    icon: 'microscope',
    title: { ar: 'البحث التطبيقي', en: 'Applied research' },
    description: {
      ar: 'بحث ينطلق من احتياج فعلي في مشروع أو قطاع، ويُقاس بنفعه العملي.',
      en: 'Research that starts from a real need in a project or sector and is measured by its practical value.',
    },
  },
  {
    id: 'emerging-technologies',
    icon: 'compass',
    title: { ar: 'التقنيات الناشئة', en: 'Emerging technologies' },
    description: {
      ar: 'متابعة التقنيات الجديدة وتقييم نضجها وملاءمتها قبل اعتمادها.',
      en: 'Following new technologies and assessing their maturity and suitability before adopting them.',
    },
  },
  {
    id: 'engineering-innovation',
    icon: 'drafting',
    title: { ar: 'الابتكار الهندسي', en: 'Engineering innovation' },
    description: {
      ar: 'تحسين طرق التصميم والتنفيذ والتشغيل في المشاريع التقنية.',
      en: 'Improving the methods of design, delivery and operation in technology projects.',
    },
  },
  {
    id: 'lifecycle',
    icon: 'refresh',
    title: { ar: 'دورة تطوير التقنية', en: 'Technology development lifecycle' },
    description: {
      ar: 'مسار موثق المراحل ينقل الفكرة من المشكلة إلى المنتج.',
      en: 'A path with documented stages that carries an idea from problem to product.',
    },
  },
];

export const developmentLifecycle: ProcessStage[] = [
  {
    id: 'problem',
    icon: 'target',
    title: { ar: 'تحديد المشكلة', en: 'Define the problem' },
    description: {
      ar: 'وصف دقيق للمشكلة، ولمن تعنيه، ولمعيار نجاح الحل.',
      en: 'A precise description of the problem, who it affects and how a solution will be judged.',
    },
    outputs: { ar: ['وثيقة تعريف المشكلة'], en: ['Problem statement'] },
  },
  {
    id: 'research',
    icon: 'microscope',
    title: { ar: 'البحث والاستقصاء', en: 'Research' },
    description: {
      ar: 'مراجعة الحلول والتقنيات القائمة وحدودها.',
      en: 'A review of existing solutions and technologies and their limits.',
    },
    outputs: { ar: ['تقرير مراجعة الحلول القائمة'], en: ['Review of existing solutions'] },
  },
  {
    id: 'concept',
    icon: 'lightbulb',
    title: { ar: 'صياغة المفهوم', en: 'Shape the concept' },
    description: {
      ar: 'تحويل الفكرة إلى مفهوم محدد المكونات والفرضيات.',
      en: 'Turning the idea into a concept with defined components and hypotheses.',
    },
    outputs: { ar: ['وثيقة المفهوم والفرضيات'], en: ['Concept and hypotheses document'] },
  },
  {
    id: 'prototype',
    icon: 'boxes',
    title: { ar: 'النموذج الأولي', en: 'Prototype' },
    description: {
      ar: 'بناء نموذج عامل يكفي لاختبار الفرضيات الأساسية.',
      en: 'Building a working model sufficient to test the main hypotheses.',
    },
    outputs: { ar: ['نموذج أولي عامل'], en: ['Working prototype'] },
  },
  {
    id: 'validation',
    icon: 'clipboard-check',
    title: { ar: 'الاختبار والتحقق', en: 'Test and validate' },
    description: {
      ar: 'اختبار النموذج في ظروف قريبة من الاستخدام الفعلي وقياس نتائجه.',
      en: 'Testing the prototype in conditions close to real use and measuring the results.',
    },
    outputs: { ar: ['تقرير الاختبار وقرار المضي'], en: ['Test report and decision to proceed'] },
  },
  {
    id: 'productization',
    icon: 'package-check',
    title: { ar: 'التحويل إلى منتج', en: 'Productise' },
    description: {
      ar: 'هندسة النموذج ليصبح منتجًا قابلًا للتشغيل والصيانة، وتوثيقه وحماية ملكيته.',
      en: 'Engineering the prototype into a product that can be operated and maintained, documenting it and protecting its ownership.',
    },
    outputs: { ar: ['الإصدار الأول', 'ملف التوثيق والملكية الفكرية'], en: ['First release', 'Documentation and intellectual property file'] },
  },
  {
    id: 'launch',
    icon: 'package-check',
    title: { ar: 'الإطلاق والتحسين', en: 'Launch and improve' },
    description: {
      ar: 'إطلاق المنتج ومتابعة استخدامه وتحسينه في إصدارات متتابعة.',
      en: 'Launching the product, following its use and improving it in successive releases.',
    },
    outputs: { ar: ['خطة الإصدارات والتحسين'], en: ['Release and improvement plan'] },
  },
];

export const inventions: Invention[] = [];

export const showcaseCategories: ShowcaseCategory[] = [
  {
    id: 'inventions',
    icon: 'lightbulb',
    image: 'photos/wafer-gold',
    title: { ar: 'الاختراعات', en: 'Inventions' },
    description: {
      ar: 'حلول تقنية أصيلة يطوّرها المركز وتُوثَّق تمهيدًا لحماية ملكيتها الفكرية.',
      en: 'Original technical solutions developed at the center and documented for intellectual property protection.',
    },
    to: '/capabilities/inventions-and-innovations',
  },
  {
    id: 'research-projects',
    icon: 'microscope',
    image: 'photos/microscope-objective',
    title: { ar: 'المشاريع البحثية', en: 'Research projects' },
    description: {
      ar: 'دراسات تطبيقية تجيب عن سؤال تقني محدد بالقياس والدليل العملي.',
      en: 'Applied studies that answer a defined technical question with measurements and working evidence.',
    },
    to: '/capabilities/research-and-development',
  },
  {
    id: 'prototypes',
    icon: 'circuit',
    image: 'photos/test-bench',
    title: { ar: 'النماذج التقنية الأولية', en: 'Technology prototypes' },
    description: {
      ar: 'نماذج عاملة تُبنى لاختبار الفكرة قبل أي قرار بالاستثمار فيها.',
      en: 'Working models built to test an idea before any decision to invest in it.',
    },
    to: '/capabilities/prototyping-and-product-engineering',
  },
  {
    id: 'innovative-products',
    icon: 'package-check',
    image: 'photos/pcb-navy',
    title: { ar: 'المنتجات المبتكرة', en: 'Innovative products' },
    description: {
      ar: 'منتجات نشأت من أعمال التطوير في المركز ووصلت إلى المستخدمين.',
      en: 'Products that grew out of the center’s own development work and reached users.',
    },
    to: '/products',
  },
  {
    id: 'engineering-solutions',
    icon: 'drafting',
    image: 'photos/machined-parts',
    title: { ar: 'الحلول الهندسية', en: 'Engineering solutions' },
    description: {
      ar: 'حلول مهندَسة لمشكلة تشغيلية بعينها، بالبرمجيات والأنظمة التقنية المناسبة لها.',
      en: 'Solutions engineered for a particular operating problem, using the software and technical systems it calls for.',
    },
    to: '/capabilities/integrated-technology-solutions',
  },
  {
    id: 'product-development',
    icon: 'pencil-ruler',
    image: 'photos/bracket-drawings',
    title: { ar: 'تطوير المنتجات', en: 'Product development' },
    description: {
      ar: 'أعمال جارية لتحويل النماذج التي ثبتت جدواها إلى منتجات قابلة للإنتاج والدعم.',
      en: 'Work in progress on turning proven prototypes into products that can be produced and supported.',
    },
    to: '/capabilities/technology-product-development',
  },
  {
    id: 'innovation-lifecycle',
    icon: 'refresh',
    image: 'photos/plans-desk',
    title: { ar: 'دورة حياة الابتكار', en: 'Innovation lifecycle' },
    description: {
      ar: 'المراحل التي تمر بها كل فكرة في المركز، من تحديد المشكلة إلى الإطلاق والتحسين.',
      en: 'The stages every idea passes through at the center, from defining the problem to launch and improvement.',
    },
    to: '/innovation#lifecycle',
  },
  {
    id: 'demonstrations',
    icon: 'presentation',
    image: 'photos/pcb-assembly',
    title: { ar: 'العروض التقنية', en: 'Technology demonstrations' },
    description: {
      ar: 'عروض تُظهر التقنية وهي تعمل في ظروف قريبة من التشغيل الفعلي.',
      en: 'Demonstrations that show a technology at work in conditions close to real operation.',
    },
    to: '/contact',
  },
];

export const showcase: ShowcaseEntry[] = [];

export function showcaseIn(category: ShowcaseCategory['id']): ShowcaseEntry[] {
  return showcase.filter((entry) => entry.category === category);
}