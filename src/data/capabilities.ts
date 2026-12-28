import type { Capability, CapabilityGroup } from '../types';

export const capabilityGroups: CapabilityGroup[] = [
  {
    id: 'software',
    icon: 'code',
    image: 'photos/code-ide',
    title: { ar: 'البرمجيات والمنصات', en: 'Software and platforms' },
    description: {
      ar: 'تطبيقات وأنظمة ومنصات تُبنى وفق طريقة عمل الجهة.',
      en: 'Applications, systems and platforms built around the way an organisation works.',
    },
  },
  {
    id: 'hardware',
    icon: 'microchip',
    image: 'photos/processor-pins',
    title: { ar: 'العتاد والإلكترونيات', en: 'Hardware and electronics' },
    description: {
      ar: 'الأجهزة واللوحات والنماذج الأولية والمنتجات، من المواصفة إلى الوحدة المختبَرة.',
      en: 'Devices, boards, prototypes and products, from specification to tested unit.',
    },
  },
  {
    id: 'infrastructure',
    icon: 'network',
    image: 'photos/server-racks',
    title: { ar: 'البنية التحتية والشبكات', en: 'Infrastructure and networks' },
    description: {
      ar: 'الخوادم والتخزين والشبكات التي تقوم عليها الأنظمة.',
      en: 'The servers, storage and networks that systems run on.',
    },
  },
  {
    id: 'transformation',
    icon: 'workflow',
    image: 'photos/fibre-strands',
    title: { ar: 'التحول والتكامل', en: 'Transformation and integration' },
    description: {
      ar: 'ربط الأنظمة ببعضها ونقل الإجراءات إلى خدمات رقمية.',
      en: 'Connecting systems to one another and moving procedures into digital services.',
    },
  },
  {
    id: 'knowledge',
    icon: 'flask',
    image: 'photos/microscope-objective',
    title: { ar: 'المعرفة والابتكار', en: 'Knowledge and innovation' },
    description: {
      ar: 'البحث والاستشارة والتدريب التي تصنع القرار وتبني الكفاءة.',
      en: 'The research, consulting and training that inform decisions and build competence.',
    },
  },
];

export const capabilities: Capability[] = [
  {
    slug: 'software-development',
    group: 'software',
    icon: 'code',
    image: 'photos/code-ide',
    title: { ar: 'تطوير البرمجيات', en: 'Software development' },
    summary: {
      ar: 'تطوير تطبيقات الويب والأنظمة المخصصة وفق طريقة عمل الجهة، من تحليل المتطلبات إلى التشغيل والدعم.',
      en: 'Custom web applications and systems built around how an organisation works, from requirements analysis to operation and support.',
    },
    description: {
      ar: [
        'ميزة البرمجيات المخصصة أنها تُبنى على طريقة عمل الجهة نفسها. نطوّر تطبيقات الويب من الأساس، وننقل الأنظمة الخلفية القديمة إلى بنى حديثة، ونعيد تنظيم الواجهات القائمة لتصبح أبسط وأسرع، بكفاءة وتكلفة مدروسة.',
        'نعمل بتقنيات Laravel وMySQL و‎C# .NET وSQL Server وAngular، ونعتمد واجهات برمجية (APIs) واضحة تسهّل التكامل مع الأنظمة الأخرى. ونساند الشركات الناشئة بنموذج عمل يقلّل المخاطر ويختصر زمن الوصول إلى السوق ويحفظ حقوق الملكية الفكرية للشيفرة.',
      ],
      en: [
        'The advantage of custom software is that it is built around the way the organisation itself works. We build web applications from scratch, migrate legacy back ends to modern architectures, and streamline existing front ends so they become simpler and faster, efficiently and at a considered cost.',
        'We work with Laravel, MySQL, C# .NET, SQL Server and Angular, and rely on clear APIs that make integration with other systems straightforward. We support startups with an engagement model that lowers risk, shortens time to market and protects the intellectual property of the code.',
      ],
    },
    scope: {
      ar: [
        'تحليل المتطلبات وتصميم الحل',
        'تطوير تطبيقات الويب المخصصة',
        'تطوير الواجهات البرمجية (APIs) والتكامل',
        'تحديث الأنظمة القديمة وترحيل بياناتها',
        'برمجيات الشركات الناشئة والنماذج الأولية',
        'الاختبار وضمان الجودة والتوثيق',
        'الصيانة والدعم بعد الإطلاق',
      ],
      en: [
        'Requirements analysis and solution design',
        'Custom web application development',
        'API development and integration',
        'Modernising legacy systems and migrating their data',
        'Software for startups and prototypes',
        'Testing, quality assurance and documentation',
        'Maintenance and support after launch',
      ],
    },
    outcomes: {
      ar: [
        'نظام مختبَر جاهز للتشغيل',
        'شيفرة مصدرية موثقة تُحفظ للعميل حقوق ملكيتها الفكرية',
        'وثائق فنية وأدلة استخدام',
        'خطة صيانة ودعم واضحة',
      ],
      en: [
        'A tested system that is ready to operate',
        'Documented source code whose intellectual property is protected for the client',
        'Technical documentation and user guides',
        'A clear maintenance and support plan',
      ],
    },
    related: ['digital-platforms', 'enterprise-management-systems', 'technology-product-development'],
  },
  {
    slug: 'enterprise-software-solutions',
    group: 'software',
    icon: 'blocks',
    image: 'photos/dashboard-screen',
    title: { ar: 'حلول البرمجيات المؤسسية', en: 'Enterprise software solutions' },
    summary: {
      ar: 'حلول برمجية للجهات تجمع أنظمة متعددة: البوابات وسير العمل والتكامل والتقارير على أساس واحد.',
      en: 'Software solutions for organisations that bring several systems together: portals, workflows, integration and reporting on one foundation.',
    },
    description: {
      ar: [
        'قلّما تحتاج الجهات الكبيرة إلى تطبيق واحد؛ حاجتها أن تعمل تطبيقاتها كأنها تطبيق واحد. يربط الحل البرمجي المؤسسي الأنظمة التي تدير العمليات وتخدم المستخدمين وترفع التقارير إلى الإدارة، بهويات وبيانات وقواعد مشتركة.',
        'نصمّم الحل وفق إجراءات الجهة وهيكل صلاحياتها، ونبني ما يلزم بناؤه خصيصًا، ونكامل ما هو قائم، ونخطط للترحيل بحيث يستمر العمل أثناء التغيير. وعملنا بتقنيات Laravel و‎.NET وSQL Server وAngular يمنح الحل أساسًا يستطيع فريق الجهة نفسه صيانته.',
      ],
      en: [
        'Large organisations rarely need one application; they need their applications to work as one. An enterprise software solution joins the systems that run operations, serve users and report to management, with shared identities, data and rules.',
        'We design the solution around the organisation’s procedures and authority structure, build what has to be custom, integrate what already exists, and plan the migration so that work continues while the change takes place. Our work with Laravel, .NET, SQL Server and Angular gives the solution a foundation that the organisation’s own team can maintain.',
      ],
    },
    scope: {
      ar: [
        'تحليل الإجراءات وهياكل الصلاحيات',
        'تصميم الحل عبر أنظمة متعددة',
        'بوابات للموظفين والعملاء والشركاء',
        'أتمتة سير العمل والاعتمادات',
        'التكامل مع الأنظمة والبيانات القائمة',
        'لوحات المعلومات والتقارير الإدارية',
        'الترحيل والإطلاق والدعم التشغيلي',
      ],
      en: [
        'Analysis of procedures and authority structures',
        'Solution design across several systems',
        'Portals for staff, clients and partners',
        'Workflow and approval automation',
        'Integration with existing systems and data',
        'Dashboards and management reporting',
        'Migration, rollout and operational support',
      ],
    },
    outcomes: {
      ar: [
        'حل متكامل قيد التشغيل',
        'بيانات وهويات مستخدمين موحَّدة',
        'تقارير تدعم قرارات الإدارة',
        'وثائق وتدريب لفريق الجهة',
      ],
      en: [
        'An integrated solution in operation',
        'Unified data and user identities',
        'Reports that support management decisions',
        'Documentation and training for the organisation’s team',
      ],
    },
    related: ['enterprise-management-systems', 'software-development', 'technology-integration'],
  },
  {
    slug: 'digital-platforms',
    group: 'software',
    icon: 'app-window',
    image: 'photos/code-markup',
    title: { ar: 'المنصات الرقمية', en: 'Digital platforms' },
    summary: {
      ar: 'منصات رقمية وبوابات إلكترونية متعددة المستخدمين، تخدم المستفيدين وتتحمل التوسع.',
      en: 'Multi-user digital platforms and portals that serve their audiences and scale with them.',
    },
    description: {
      ar: [
        'نبني منصات تجمع المحتوى والخدمات والمستخدمين في مكان واحد: بوابات مؤسسية، ومنصات عضويات وخدمات، ومواقع إخبارية ومعرفية.',
        'نصمّمها ثنائية اللغة، متجاوبة مع مختلف الأجهزة، وقابلة للتوسع مع نمو أعداد المستخدمين. ومن أعمالنا المنشورة منصة Football Family وموقع الاتحاد الدولي لتاريخ وإحصاءات كرة القدم (IFFHS).',
      ],
      en: [
        'We build platforms that bring content, services and users together in one place: corporate portals, membership and service platforms, and news and knowledge websites.',
        'We design them to be bilingual, responsive on every device and able to grow with the number of users. Our published work includes the Football Family platform and the website of the International Federation of Football History & Statistics (IFFHS).',
      ],
    },
    scope: {
      ar: [
        'تصميم تجربة المستخدم وواجهاته',
        'البوابات المؤسسية والمواقع الرسمية',
        'منصات العضويات والخدمات',
        'إدارة المحتوى ثنائي اللغة',
        'التسجيل والدخول وإدارة الصلاحيات',
        'الاستضافة والتشغيل والتوسع',
      ],
      en: [
        'User experience and interface design',
        'Corporate portals and official websites',
        'Membership and service platforms',
        'Bilingual content management',
        'Registration, sign-in and permission management',
        'Hosting, operation and scaling',
      ],
    },
    outcomes: {
      ar: [
        'منصة متجاوبة ثنائية اللغة',
        'لوحة تحكم لإدارة المحتوى والمستخدمين',
        'بنية قابلة للتوسع',
        'دعم تشغيلي بعد الإطلاق',
      ],
      en: [
        'A responsive, bilingual platform',
        'A control panel for managing content and users',
        'An architecture that can scale',
        'Operational support after launch',
      ],
    },
    related: ['software-development', 'enterprise-management-systems', 'digital-transformation'],
  },
  {
    slug: 'enterprise-management-systems',
    group: 'software',
    icon: 'building',
    image: 'photos/analytics-dashboard',
    title: { ar: 'أنظمة إدارة المنشآت', en: 'Enterprise management systems' },
    summary: {
      ar: 'أنظمة لإدارة أعمال المنشآت: الموارد والإجراءات والمعاملات والتقارير، تُكيَّف وفق هيكل الجهة.',
      en: 'Systems for running an organisation: resources, procedures, transactions and reporting, adapted to its structure.',
    },
    description: {
      ar: [
        'نطوّر أنظمة إدارية تُبنى على هيكل الجهة وإجراءاتها: إدارة المعاملات والمهام، والموارد والشؤون الإدارية، وخدمة العملاء.',
        'نربط هذه الأنظمة ببعضها وبالأنظمة القائمة، ونوفّر لوحات مؤشرات تعطي الإدارة صورة آنية عن سير العمل.',
      ],
      en: [
        'We develop management systems built on the organisation’s structure and procedures: transaction and task management, resources and administration, and customer service.',
        'We connect these systems to one another and to existing systems, and provide dashboards that give management a current picture of how work is progressing.',
      ],
    },
    scope: {
      ar: [
        'تحليل الإجراءات الإدارية',
        'أنظمة إدارة المعاملات والمهام',
        'أنظمة الموارد والشؤون الإدارية',
        'أنظمة خدمة العملاء وتذاكر الدعم',
        'لوحات المؤشرات والتقارير',
        'الصلاحيات وسجلات التدقيق',
      ],
      en: [
        'Analysis of administrative procedures',
        'Transaction and task management systems',
        'Resource and administration systems',
        'Customer service and support ticket systems',
        'Dashboards and reports',
        'Permissions and audit logs',
      ],
    },
    outcomes: {
      ar: [
        'نظام مكيَّف مع إجراءات الجهة',
        'أدوار وصلاحيات مضبوطة',
        'تقارير ومؤشرات آنية',
        'تدريب للمستخدمين والمشرفين',
      ],
      en: [
        'A system adapted to the organisation’s procedures',
        'Controlled roles and permissions',
        'Current reports and indicators',
        'Training for users and administrators',
      ],
    },
    related: ['software-development', 'digital-platforms', 'digital-transformation'],
  },
  {
    slug: 'hardware-engineering',
    group: 'hardware',
    icon: 'microchip',
    image: 'photos/processor-pins',
    title: { ar: 'هندسة العتاد', en: 'Hardware engineering' },
    summary: {
      ar: 'هندسة عتاد الحوسبة والتحكم: تحديد المواصفات، وتصميم الأجهزة والوحدات المخصصة لمهمة محددة، وتجميعها واختبارها.',
      en: 'Engineering of computing and control hardware: specifying, designing, assembling and testing devices and units built for a defined task.',
    },
    description: {
      ar: [
        'بعض المتطلبات لا تكفي لتلبيتها الأجهزة الجاهزة وحدها. تبدأ هندسة العتاد من المهمة التي يؤديها الجهاز وظروف تشغيله، ثم تحوّلها إلى مواصفات: المعالجة والواجهات والتغذية الكهربائية والهيكل والاتصال.',
        'نختار المكوّنات والمنصات وفق تلك المواصفات، وندمج اللوحات والوحدات والملحقات في وحدة عاملة، ونختبرها وفق المعايير المتفق عليها. وتُسلَّم كل وحدة مع مخططاتها وقائمة موادها وسجل اختبارها، ليسهل صيانتها وتكرارها وتطويرها.',
      ],
      en: [
        'Some requirements cannot be met with off-the-shelf equipment alone. Hardware engineering starts from the task the device has to perform and the conditions it will work in, then turns them into a specification: processing, interfaces, power, enclosure and connectivity.',
        'We select components and platforms against that specification, integrate boards, modules and peripherals into a working unit, and test it against the agreed criteria. Every unit is delivered with its drawings, bill of materials and test record, so that it can be maintained, repeated or developed further.',
      ],
    },
    scope: {
      ar: [
        'تحليل المتطلبات وإعداد مواصفات العتاد',
        'اختيار منصات الحوسبة والوحدات والمكوّنات',
        'تصميم معمارية النظام وتحديد الواجهات',
        'دمج اللوحات والملحقات والهياكل',
        'تشغيل البرمجيات الثابتة والمشغّلات مع فريق البرمجيات',
        'الاختبار الوظيفي والبيئي واختبار التحمّل',
        'التوثيق الفني وقائمة المواد',
      ],
      en: [
        'Requirements analysis and hardware specification',
        'Selection of computing platforms, modules and components',
        'System architecture and interface definition',
        'Integration of boards, peripherals and enclosures',
        'Firmware and driver bring-up with the software team',
        'Functional, environmental and endurance testing',
        'Technical documentation and bill of materials',
      ],
    },
    outcomes: {
      ar: [
        'مواصفات عتاد معتمدة مع العميل',
        'وحدة أو جهاز مجمَّع ومختبَر',
        'مخططات وقائمة مواد وسجلات اختبار',
        'دليل للصيانة والتطوير',
      ],
      en: [
        'A hardware specification agreed with the client',
        'An assembled and tested unit or device',
        'Drawings, bill of materials and test records',
        'A maintenance and development guide',
      ],
    },
    related: ['electronics-engineering', 'prototyping-and-product-engineering', 'technology-product-development'],
  },
  {
    slug: 'electronics-engineering',
    group: 'hardware',
    icon: 'circuit',
    image: 'photos/pcb-macro',
    title: { ar: 'هندسة الإلكترونيات', en: 'Electronics engineering' },
    summary: {
      ar: 'تصميم الدوائر واللوحات الإلكترونية وتطويرها: المخططات، وتصميم اللوحات المطبوعة، وبرمجة الأنظمة المدمجة، والاختبار.',
      en: 'Design and development of electronic circuits and boards: schematics, printed circuit board layout, embedded programming and testing.',
    },
    description: {
      ar: [
        'تحوّل هندسة الإلكترونيات الوظيفة المطلوبة إلى دائرة تؤديها بموثوقية. ننطلق من المتطلبات الكهربائية إلى المخطط، ونختار المكوّنات مع مراعاة توافرها وعمرها، ونصمّم اللوحة المطبوعة مع العناية بسلامة الإشارة والتغذية والحرارة.',
        'يلي التصميمَ تجميعُ اللوحات الأولى وتشغيلها وقياسها، وبرمجة المتحكم الدقيق أو المعالج المدمج. وما نتعلمه على طاولة الاختبار يعود إلى التصميم حتى تستوفي اللوحة مواصفاتها وتصبح جاهزة للإنتاج المتكرر.',
      ],
      en: [
        'Electronics engineering turns a function into a circuit that performs it reliably. We work from the electrical requirements to the schematic, choose components with attention to availability and lifetime, and lay out the printed circuit board with signal integrity, power and heat in mind.',
        'Design is followed by assembly of the first boards, bring-up and measurement, and programming of the microcontroller or embedded processor. What we learn at the bench goes back into the design until the board meets its specification and is ready for repeat production.',
      ],
    },
    scope: {
      ar: [
        'تصميم الدوائر وإعداد المخططات',
        'تصميم اللوحات المطبوعة (PCB)',
        'اختيار المكوّنات وإعداد قائمة المواد',
        'الأنظمة المدمجة وبرمجة المتحكمات الدقيقة',
        'واجهات الحساسات والتغذية والاتصال',
        'تجميع اللوحات وتشغيلها وقياسها',
        'مراجعة التصميم والاختبار والتوثيق',
      ],
      en: [
        'Circuit design and schematic capture',
        'Printed circuit board (PCB) layout',
        'Component selection and bill of materials',
        'Embedded systems and microcontroller programming',
        'Sensor, power and communication interfaces',
        'Board assembly, bring-up and measurement',
        'Design review, testing and documentation',
      ],
    },
    outcomes: {
      ar: [
        'مخططات وملفات تصميم اللوحات',
        'لوحات مجمَّعة ومختبَرة',
        'برمجيات مدمجة مع شيفرتها المصدرية',
        'تقارير اختبار ووثائق التصنيع',
      ],
      en: [
        'Schematics and board design files',
        'Assembled and tested boards',
        'Embedded software with its source code',
        'Test reports and manufacturing documentation',
      ],
    },
    related: ['hardware-engineering', 'prototyping-and-product-engineering', 'research-and-development'],
  },
  {
    slug: 'prototyping-and-product-engineering',
    group: 'hardware',
    icon: 'pencil-ruler',
    image: 'photos/bracket-drawings',
    title: { ar: 'النماذج الأولية وهندسة المنتجات', en: 'Prototyping and product engineering' },
    summary: {
      ar: 'بناء نماذج أولية تثبت صلاحية الفكرة، ثم هندستها إلى منتج قابل للإنتاج والتشغيل والدعم.',
      en: 'Building prototypes that prove an idea works, then engineering them into a product that can be produced, operated and supported.',
    },
    description: {
      ar: [
        'النموذج الأولي يجيب عن سؤال محدد: هل تعمل الفكرة، وفي أي ظروف؟ نبني النماذج على مراحل، من إثبات المفهوم الذي يختبر المبدأ إلى نموذج وظيفي يمكن عرضه على المستخدمين.',
        'تبدأ هندسة المنتج حيث ينتهي النموذج الأولي. نراجع التصميم من حيث الموثوقية والتكلفة وسهولة الإنتاج، ونحدد طريقة اختبار كل وحدة، ونعدّ الوثائق التي يحتاجها المنتج ليُنتَج ويُدعَم طوال عمره.',
      ],
      en: [
        'A prototype answers a specific question: does the idea work, and under what conditions? We build prototypes in stages, from a proof of concept that tests the principle to a functional model that can be put in front of users.',
        'Product engineering begins where the prototype ends. We revise the design for reliability, cost and ease of production, define how each unit is tested, and prepare the documentation the product needs to be produced and supported over its life.',
      ],
    },
    scope: {
      ar: [
        'نماذج إثبات المفهوم ودراسة الجدوى',
        'نماذج وظيفية للعتاد والبرمجيات',
        'التصميم الميكانيكي وتصميم الهياكل',
        'الاختبار المتكرر مع المستخدمين والمشغّلين',
        'التصميم الملائم للإنتاج وللاختبار',
        'الدفعات التجريبية والتجارب الميدانية',
        'وثائق المنتج والتسليم',
      ],
      en: [
        'Proof of concept and feasibility models',
        'Functional prototypes of hardware and software',
        'Mechanical and enclosure design',
        'Iterative testing with users and operators',
        'Design for production and for testing',
        'Pilot batches and field trials',
        'Product documentation and handover',
      ],
    },
    outcomes: {
      ar: [
        'نموذج أولي عامل مع نتائج اختباره',
        'تصميم منتج جاهز للإنتاج',
        'خطة اختبار لكل وحدة',
        'مجموعة وثائق المنتج كاملة',
      ],
      en: [
        'A working prototype with its test results',
        'A product design ready for production',
        'A test plan for every unit',
        'A complete product documentation set',
      ],
    },
    related: ['technology-product-development', 'inventions-and-innovations', 'electronics-engineering'],
  },
  {
    slug: 'technology-product-development',
    group: 'hardware',
    icon: 'cpu',
    image: 'photos/machined-parts',
    title: { ar: 'تطوير المنتجات التقنية', en: 'Technology product development' },
    summary: {
      ar: 'تطوير منتجات تقنية من الفكرة إلى الإصدار: تحديد المنتج، وبناؤه، واختباره، وإطلاقه.',
      en: 'Technology products taken from idea to release: defining the product, building it, testing it and launching it.',
    },
    description: {
      ar: [
        'نطوّر المنتج على مراحل قصيرة تُقاس نتائجها: نبدأ بنسخة أولى تثبت القيمة، ثم نوسّعها وفق ما تُظهره التجربة.',
        'ونعتني بما يجعل المنتج قابلًا للاستمرار: بنية قابلة للصيانة، واختبارات آلية، وتوثيق، وخطة إصدارات واضحة.',
      ],
      en: [
        'We develop the product in short stages with measurable results: we start with a first version that proves the value, then extend it according to what experience shows.',
        'We look after what makes a product sustainable: a maintainable architecture, automated tests, documentation and a clear release plan.',
      ],
    },
    scope: {
      ar: [
        'تعريف المنتج وخارطة طريقه',
        'تصميم تجربة المستخدم',
        'بناء النسخة الأولى (MVP)',
        'التطوير التكراري والاختبار',
        'تجهيز المنتج للتشغيل والإصدار',
        'خطط الإصدارات والتحسين',
      ],
      en: [
        'Product definition and roadmap',
        'User experience design',
        'Building the first version (MVP)',
        'Iterative development and testing',
        'Preparing the product for operation and release',
        'Release and improvement plans',
      ],
    },
    outcomes: {
      ar: [
        'منتج عامل بإصدار موثق',
        'خارطة طريق للإصدارات التالية',
        'شيفرة قابلة للصيانة والاختبار',
        'وثائق المنتج والتشغيل',
      ],
      en: [
        'A working product with a documented release',
        'A roadmap for the next releases',
        'Maintainable, testable code',
        'Product and operations documentation',
      ],
    },
    related: ['software-development', 'inventions-and-innovations', 'research-and-development'],
  },

  {
    slug: 'engineering-and-technical-services',
    group: 'hardware',
    icon: 'drafting',
    image: 'photos/plans-desk',
    title: { ar: 'الخدمات الهندسية والفنية', en: 'Engineering and technical services' },
    summary: {
      ar: 'خدمات هندسية وفنية ميدانية: التركيب والتشغيل والصيانة والفحص للأنظمة والتجهيزات التقنية.',
      en: 'Engineering and technical field services: installing, commissioning, maintaining and inspecting technical systems and equipment.',
    },
    description: {
      ar: [
        'نساند المشاريع التقنية بخدمات هندسية وفنية تغطي التركيب والتهيئة والتشغيل والصيانة، ينفّذها مختصون وفق إجراءات موثقة.',
        'نوثق كل عمل ميداني بمحاضر تركيب وفحص وتسليم، ونضع برامج صيانة وقائية تحافظ على جاهزية الأنظمة.',
      ],
      en: [
        'We support technology projects with engineering and technical services covering installation, configuration, commissioning and maintenance, carried out by specialists to documented procedures.',
        'We document every piece of field work with installation, inspection and handover records, and set preventive maintenance programmes that keep systems ready.',
      ],
    },
    scope: {
      ar: [
        'التركيب والتهيئة والتشغيل',
        'الفحص والاختبار والقبول',
        'الصيانة الوقائية والتصحيحية',
        'الدراسات والمخططات الفنية',
        'إدارة المواقع والإشراف الفني',
        'توثيق الأعمال والتسليم',
      ],
      en: [
        'Installation, configuration and commissioning',
        'Inspection, testing and acceptance',
        'Preventive and corrective maintenance',
        'Technical studies and drawings',
        'Site management and technical supervision',
        'Work documentation and handover',
      ],
    },
    outcomes: {
      ar: [
        'أعمال منفّذة وفق مخططات معتمدة',
        'محاضر فحص وتسليم موثقة',
        'برنامج صيانة وقائية',
        'سجل أصول محدَّث',
      ],
      en: [
        'Work carried out to approved drawings',
        'Documented inspection and handover records',
        'A preventive maintenance programme',
        'An up-to-date asset register',
      ],
    },
    related: ['network-infrastructure', 'technology-infrastructure', 'integrated-technology-solutions'],
  },

  {
    slug: 'information-technology',
    group: 'infrastructure',
    icon: 'server-cog',
    image: 'photos/server-bays',
    title: { ar: 'تقنية المعلومات', en: 'Information technology' },
    summary: {
      ar: 'إدارة بيئات تقنية المعلومات وتشغيلها في المنشآت: الخوادم والأنظمة والاستضافة والدعم الفني، بما يضمن استمرارية العمل.',
      en: 'Managing and operating IT environments: servers, systems, hosting and technical support that keep work running.',
    },
    description: {
      ar: [
        'نتولى تجهيز بيئة تقنية المعلومات وتشغيلها، من الخوادم وأنظمة التشغيل والاستضافة السحابية إلى حسابات المستخدمين والنسخ الاحتياطي والدعم اليومي.',
        'نبدأ بتقييم الوضع القائم، ثم نضع خطة تشغيل تحدد المسؤوليات ومستويات الخدمة وإجراءات التعامل مع الأعطال، ليبقى فريق الجهة متفرغًا لمهامه الأساسية.',
      ],
      en: [
        'We set up and operate the IT environment, from servers, operating systems and cloud hosting to user accounts, backups and day-to-day support.',
        'We begin by assessing the current state, then set an operating plan that defines responsibilities, service levels and fault-handling procedures, so that the organisation’s team can stay focused on its core work.',
      ],
    },
    scope: {
      ar: [
        'تجهيز الخوادم وأنظمة التشغيل وإدارتها',
        'الاستضافة والخوادم السحابية ووحدات التخزين',
        'النسخ الاحتياطي واستعادة البيانات',
        'إدارة حسابات المستخدمين والصلاحيات والبريد الإلكتروني',
        'المراقبة والصيانة الوقائية',
        'الدعم الفني ومعالجة البلاغات',
      ],
      en: [
        'Setting up and managing servers and operating systems',
        'Hosting, cloud servers and storage volumes',
        'Backup and data recovery',
        'Managing user accounts, permissions and email',
        'Monitoring and preventive maintenance',
        'Technical support and incident handling',
      ],
    },
    outcomes: {
      ar: [
        'بيئة تشغيل موثقة وواضحة المسؤوليات',
        'خطة نسخ احتياطي واستعادة مجرَّبة',
        'قناة دعم فني محددة الإجراءات',
        'تقارير دورية عن حالة الأنظمة',
      ],
      en: [
        'A documented operating environment with clear responsibilities',
        'A tested backup and recovery plan',
        'A support channel with defined procedures',
        'Regular reports on the state of the systems',
      ],
    },
    related: ['technology-infrastructure', 'network-infrastructure', 'integrated-technology-solutions'],
  },
  {
    slug: 'network-infrastructure',
    group: 'infrastructure',
    icon: 'cable',
    image: 'photos/fibre-switch',
    title: { ar: 'البنية التحتية للشبكات', en: 'Network infrastructure' },
    summary: {
      ar: 'تصميم البنية التحتية للشبكات وتنفيذها: التمديدات والتجهيزات النشطة وغرف الاتصالات وربط المواقع.',
      en: 'Designing and building network infrastructure: cabling, active equipment, communications rooms and site links.',
    },
    description: {
      ar: [
        'نصمّم البنية التحتية للشبكة على أساس احتياج التشغيل الفعلي: عدد المستخدمين والمواقع، وطبيعة التطبيقات، ومتطلبات التوافر والأمن.',
        'ننفّذ التمديدات والتجهيزات وفق مخططات معتمدة، ونوثق كل نقطة ومسار، ونسلّم الشبكة بعد اختبارات أداء وقبول.',
      ],
      en: [
        'We design network infrastructure around real operating needs: the number of users and sites, the nature of the applications, and the availability and security requirements.',
        'We install cabling and equipment to approved drawings, document every point and route, and hand the network over after performance and acceptance tests.',
      ],
    },
    scope: {
      ar: [
        'دراسة الموقع وتصميم الشبكة',
        'التمديدات الهيكلية النحاسية والضوئية',
        'تجهيز غرف الاتصالات والخزائن',
        'تركيب المبدّلات والموجّهات ونقاط الوصول اللاسلكي',
        'ربط الفروع والمواقع',
        'الاختبار والتوثيق والتسليم',
      ],
      en: [
        'Site survey and network design',
        'Structured copper and fibre cabling',
        'Fitting out communications rooms and cabinets',
        'Installing switches, routers and wireless access points',
        'Linking branches and sites',
        'Testing, documentation and handover',
      ],
    },
    outcomes: {
      ar: [
        'مخططات شبكة معتمدة وموثقة',
        'شبكة مختبَرة وفق معايير القبول',
        'سجل كامل للنقاط والمسارات والعناوين',
        'خطة صيانة وتوسعة',
      ],
      en: [
        'Approved, documented network drawings',
        'A network tested against acceptance criteria',
        'A complete record of points, routes and addresses',
        'A maintenance and expansion plan',
      ],
    },
    related: ['network-solutions', 'technology-infrastructure', 'engineering-and-technical-services'],
  },
  {
    slug: 'network-solutions',
    group: 'infrastructure',
    icon: 'network',
    image: 'photos/patch-panel',
    title: { ar: 'حلول الشبكات', en: 'Network solutions' },
    summary: {
      ar: 'حلول شبكات المؤسسات: الاتصال الآمن بين المواقع، والشبكات اللاسلكية، وإدارة الشبكة ومراقبتها.',
      en: 'Enterprise network solutions: secure connectivity between sites, wireless networks, and network management and monitoring.',
    },
    description: {
      ar: [
        'نبني شبكات المؤسسات على بنية متينة تُنشأ وتُدار وتؤتمت، وتشمل نظام أسماء النطاقات (DNS)، وعناوين بديلة للتعافي من الأعطال، وشبكات خاصة، ودعم بروتوكول الإنترنت الإصدار السادس (IPv6).',
        'ونكمل ذلك بأدوات مراقبة وإدارة مركزية تُظهر حالة الشبكة لحظيًا، وتنبّه قبل أن يتحول الخلل إلى انقطاع.',
      ],
      en: [
        'We build enterprise networks on a robust infrastructure that is created, managed and automated, including DNS, floating addresses for failover, private networking and IPv6.',
        'We complete this with central monitoring and management tools that show the state of the network in real time and raise an alert before a fault becomes an outage.',
      ],
    },
    scope: {
      ar: [
        'شبكات المؤسسات السلكية واللاسلكية',
        'الشبكات الخاصة وربط المواقع',
        'نظام أسماء النطاقات والعنونة ودعم IPv6',
        'التوافر العالي والتعافي من الأعطال',
        'مراقبة الشبكة وإدارتها مركزيًا',
        'أمن الشبكات وضبط الوصول',
      ],
      en: [
        'Wired and wireless enterprise networks',
        'Private networks and site-to-site links',
        'DNS, addressing and IPv6 support',
        'High availability and failover',
        'Central network monitoring and management',
        'Network security and access control',
      ],
    },
    outcomes: {
      ar: [
        'اتصال مستقر بين المواقع والفروع',
        'رؤية مركزية لحالة الشبكة',
        'سياسات وصول وأمن موثقة',
        'إجراءات واضحة للتعافي من الأعطال',
      ],
      en: [
        'Stable connectivity between sites and branches',
        'A central view of the state of the network',
        'Documented access and security policies',
        'Clear procedures for recovering from faults',
      ],
    },
    related: ['network-infrastructure', 'technology-integration', 'information-technology'],
  },
  {
    slug: 'technology-infrastructure',
    group: 'infrastructure',
    icon: 'database',
    image: 'photos/data-centre-floor',
    title: { ar: 'البنية التحتية التقنية', en: 'Technology infrastructure' },
    summary: {
      ar: 'بنية تحتية للخوادم والتخزين والحوسبة السحابية ومراكز البيانات، مصممة للتوافر والتوسع.',
      en: 'Infrastructure for servers, storage, cloud computing and data centers, designed for availability and growth.',
    },
    description: {
      ar: [
        'تتيح الحوسبة السحابية الوصول إلى مجموعة من الموارد، كالشبكات والتخزين، والتوسع بسرعة مع زيادة عدد المستخدمين. نبني حلولًا سحابية قابلة للتوسع، مهيأة للأداء، وآمنة.',
        'ونوفّر وحدات تخزين دائمة عالية التوافر تُضاف إلى الخوادم عند الحاجة، مع نسخ احتياطي وخطط استعادة، وبيئات جاهزة لنشر التطبيقات على منصات مثل Node.js وRails وRedis وMongoDB وCassandra وDocker.',
      ],
      en: [
        'Cloud computing gives access to a pool of resources, such as networking and storage, and allows rapid scaling as the number of users grows. We build cloud solutions that are scalable, tuned for performance and secure.',
        'We provide persistent, highly available storage volumes that can be attached to servers as needed, with backups and recovery plans, and ready-made environments for deploying applications on platforms such as Node.js, Rails, Redis, MongoDB, Cassandra and Docker.',
      ],
    },
    scope: {
      ar: [
        'الخوادم السحابية والبيئات الافتراضية',
        'وحدات التخزين عالية التوافر',
        'تجهيز مراكز البيانات وغرف الخوادم',
        'بيئات جاهزة لنشر التطبيقات',
        'النسخ الاحتياطي والتعافي من الكوارث',
        'المراقبة وإدارة السعة',
      ],
      en: [
        'Cloud servers and virtual environments',
        'Highly available storage volumes',
        'Fitting out data centers and server rooms',
        'Ready-made environments for deploying applications',
        'Backup and disaster recovery',
        'Monitoring and capacity management',
      ],
    },
    outcomes: {
      ar: [
        'بنية قابلة للتوسع مع نمو الاستخدام',
        'بيانات محمية بنسخ احتياطي مجرَّب',
        'بيئات نشر جاهزة للتطبيقات',
        'تقارير دورية عن الأداء والسعة',
      ],
      en: [
        'Infrastructure that scales as usage grows',
        'Data protected by tested backups',
        'Deployment environments ready for applications',
        'Regular performance and capacity reports',
      ],
    },
    related: ['information-technology', 'network-infrastructure', 'technology-integration'],
  },

  {
    slug: 'digital-transformation',
    group: 'transformation',
    icon: 'workflow',
    image: 'photos/fibre-strands',
    title: { ar: 'التحول الرقمي', en: 'Digital transformation' },
    summary: {
      ar: 'نقل إجراءات العمل من الورق والأنظمة المتفرقة إلى خدمات رقمية مترابطة، وفق خارطة طريق قابلة للقياس.',
      en: 'Moving procedures from paper and scattered systems to connected digital services, along a measurable roadmap.',
    },
    description: {
      ar: [
        'التحول الرقمي عندنا يبدأ من الإجراء لا من التقنية: نفهم كيف يُنجَز العمل اليوم، ونحدد ما يستحق الأتمتة، ثم نختار الأدوات المناسبة.',
        'نرافق الجهة في مراحل التحول كلها: تقييم الجاهزية، ووضع خارطة الطريق، وتنفيذ الأنظمة والتكامل بينها، ثم تدريب الفرق وقياس الأثر.',
      ],
      en: [
        'For us, digital transformation starts with the procedure, not the technology: we understand how the work is done today, identify what is worth automating, then choose the right tools.',
        'We accompany the organisation through every stage of the change: assessing readiness, setting the roadmap, implementing and integrating systems, then training teams and measuring the effect.',
      ],
    },
    scope: {
      ar: [
        'تقييم الجاهزية الرقمية',
        'إعادة تصميم الإجراءات وأتمتتها',
        'خارطة طريق التحول وأولوياته',
        'الخدمات الإلكترونية وبوابات المستفيدين',
        'تكامل الأنظمة وتبادل البيانات',
        'إدارة التغيير وتدريب الفرق',
        'مؤشرات قياس الأثر',
      ],
      en: [
        'Digital readiness assessment',
        'Redesigning and automating procedures',
        'Transformation roadmap and priorities',
        'Electronic services and beneficiary portals',
        'System integration and data exchange',
        'Change management and team training',
        'Indicators for measuring effect',
      ],
    },
    outcomes: {
      ar: [
        'خارطة طريق بمراحل وأولويات واضحة',
        'إجراءات مؤتمتة موثقة',
        'خدمات رقمية قابلة للتوسع',
        'لوحة مؤشرات لمتابعة التقدم',
      ],
      en: [
        'A roadmap with clear phases and priorities',
        'Documented, automated procedures',
        'Digital services that can scale',
        'A dashboard for tracking progress',
      ],
    },
    related: ['enterprise-management-systems', 'digital-platforms', 'professional-consulting'],
  },
  {
    slug: 'integrated-technology-solutions',
    group: 'transformation',
    icon: 'layers',
    image: 'photos/server-racks',
    title: { ar: 'الحلول التقنية المتكاملة', en: 'Integrated technology solutions' },
    summary: {
      ar: 'حل واحد متكامل يجمع البرمجيات والبنية التحتية والشبكات والتشغيل، بمسؤولية تنفيذ موحّدة.',
      en: 'One complete solution that brings software, infrastructure, networks and operation together under a single delivery responsibility.',
    },
    description: {
      ar: [
        'كثير من المشاريع يتعثر عند حدود التخصصات. نتولى الحل كاملًا: تصميمه، وتوريد مكوناته، وتنفيذه، وتشغيله، بجهة مسؤولة واحدة.',
        'نرتّب مكونات الحل في بنية واضحة، ونحدد نقاط التكامل بينها، ونسلّم منظومة تعمل كوحدة واحدة.',
      ],
      en: [
        'Many projects stall at the boundaries between disciplines. We take on the whole solution: designing it, supplying its components, implementing it and operating it, with one accountable party.',
        'We arrange the components of the solution in a clear architecture, define the integration points between them, and hand over a system that works as a single unit.',
      ],
    },
    scope: {
      ar: [
        'تصميم الحل الشامل وبنيته',
        'توريد المكونات وتجهيزها',
        'تنفيذ البرمجيات والبنية التحتية معًا',
        'التكامل بين المكونات',
        'التشغيل التجريبي والتسليم',
        'الدعم والصيانة الموحدة',
      ],
      en: [
        'Designing the complete solution and its architecture',
        'Supplying and preparing components',
        'Implementing software and infrastructure together',
        'Integration between components',
        'Pilot operation and handover',
        'Unified support and maintenance',
      ],
    },
    outcomes: {
      ar: [
        'حل يعمل كمنظومة واحدة',
        'جهة مسؤولة واحدة عن التنفيذ',
        'وثائق بنية وتشغيل شاملة',
        'دعم وصيانة موحّدان',
      ],
      en: [
        'A solution that works as one system',
        'A single party accountable for delivery',
        'Complete architecture and operations documentation',
        'Unified support and maintenance',
      ],
    },
    related: ['technology-integration', 'information-technology', 'digital-transformation'],
  },
  {
    slug: 'technology-integration',
    group: 'transformation',
    icon: 'puzzle',
    image: 'photos/fibre-patch',
    title: { ar: 'التكامل التقني', en: 'Technology integration' },
    summary: {
      ar: 'ربط الأنظمة والتطبيقات والأجهزة المختلفة لتتبادل البيانات وتعمل معًا دون ازدواج.',
      en: 'Connecting different systems, applications and devices so that they exchange data and work together without duplication.',
    },
    description: {
      ar: [
        'نربط الأنظمة القائمة بالجديدة عبر واجهات برمجية وقنوات تبادل بيانات موثقة، فتُدخَل المعلومة مرة واحدة وتصل إلى كل من يحتاجها.',
        'نحدد مصادر البيانات المرجعية، ونعالج اختلاف الصيغ بين الأنظمة، ونراقب قنوات التكامل لضمان سلامة البيانات.',
      ],
      en: [
        'We connect existing systems to new ones through documented APIs and data exchange channels, so that information is entered once and reaches everyone who needs it.',
        'We identify the reference sources of data, resolve format differences between systems, and monitor the integration channels to keep data sound.',
      ],
    },
    scope: {
      ar: [
        'تحليل الأنظمة ونقاط التكامل',
        'تصميم الواجهات البرمجية (APIs)',
        'ربط الأنظمة الداخلية والخارجية',
        'ترحيل البيانات وتوحيدها',
        'تكامل الأجهزة والأنظمة التشغيلية',
        'مراقبة قنوات التكامل',
      ],
      en: [
        'Analysing systems and integration points',
        'Designing APIs',
        'Connecting internal and external systems',
        'Migrating and unifying data',
        'Integrating devices and operational systems',
        'Monitoring integration channels',
      ],
    },
    outcomes: {
      ar: [
        'أنظمة تتبادل البيانات آليًا',
        'واجهات برمجية موثقة',
        'بيانات موحدة المصدر',
        'مراقبة مستمرة لقنوات التكامل',
      ],
      en: [
        'Systems that exchange data automatically',
        'Documented APIs',
        'Data with a single source',
        'Continuous monitoring of integration channels',
      ],
    },
    related: ['integrated-technology-solutions', 'software-development', 'network-solutions'],
  },
  {
    slug: 'technology-consulting',
    group: 'transformation',
    icon: 'compass',
    image: 'photos/meeting-room',
    title: { ar: 'الاستشارات التقنية', en: 'Technology consulting' },
    summary: {
      ar: 'مشورة تقنية مستقلة في المعمارية واختيار التقنيات وخرائط الطريق، تستند إلى ما يمكن بناؤه وتشغيله فعلًا.',
      en: 'Independent technical advice on architecture, technology choices and roadmaps, grounded in what can actually be built and operated.',
    },
    description: {
      ar: [
        'القرارات التقنية مكلفة عند التراجع عنها. نساعد الجهات على اتخاذها بناءً على الأدلة: ندرس الأنظمة القائمة والأهداف التي يجب أن تخدمها، ونقارن بين الخيارات الواقعية، ونبيّن تكلفة بناء كل منها وتشغيله وتغييره.',
        'ولأن الفرق نفسها تصمّم الأنظمة وتبنيها وتشغّلها، فإن توصياتنا مختبَرة بالممارسة. والنتيجة قرار تستطيع الجهة الدفاع عنه: معمارية مستهدفة، وخريطة طريق مرحلية، ومواصفات واضحة تكفي للطرح أو للتنفيذ.',
      ],
      en: [
        'Technology decisions are costly to reverse. We help organisations take them on evidence: we study the existing systems and the goals they must serve, compare the realistic options, and set out what each would cost to build, run and change.',
        'Because the same teams design, build and operate systems, our recommendations are tested against practice. The result is a decision the organisation can defend: a target architecture, a phased roadmap and specifications clear enough to tender or to build from.',
      ],
    },
    scope: {
      ar: [
        'تقييم الأنظمة والبنية التحتية القائمة',
        'معمارية الحلول والمعمارية المؤسسية',
        'اختيار التقنيات والمقارنة بين الخيارات',
        'خرائط طريق تقنية مرحلية',
        'المواصفات الفنية ووثائق الطرح',
        'المراجعة الفنية للعروض والمخرجات',
        'المشورة في التشغيل والأمن والاستمرارية',
      ],
      en: [
        'Assessment of existing systems and infrastructure',
        'Solution and enterprise architecture',
        'Technology selection and comparison of options',
        'Phased technology roadmaps',
        'Technical specifications and tender documents',
        'Technical review of proposals and deliverables',
        'Advice on operation, security and continuity',
      ],
    },
    outcomes: {
      ar: [
        'تقرير تقييم بنتائج واضحة',
        'معمارية مستهدفة وخريطة طريق',
        'مواصفات جاهزة للطرح أو للتنفيذ',
        'مبررات موثقة لكل توصية',
      ],
      en: [
        'An assessment report with clear findings',
        'A target architecture and roadmap',
        'Specifications ready for tender or delivery',
        'Documented reasons for each recommendation',
      ],
    },
    related: ['professional-consulting', 'digital-transformation', 'integrated-technology-solutions'],
  },
  {
    slug: 'research-and-development',
    group: 'knowledge',
    icon: 'flask',
    image: 'photos/microscope-objective',
    title: { ar: 'البحث والتطوير', en: 'Research and development' },
    summary: {
      ar: 'بحث تطبيقي يختبر الأفكار التقنية بنماذج أولية قبل تحويلها إلى حلول.',
      en: 'Applied research that tests technical ideas with prototypes before they become solutions.',
    },
    description: {
      ar: [
        'نبدأ البحث من مشكلة عملية محددة، وندرس الحلول القائمة وحدودها، ثم نصوغ فرضيات قابلة للاختبار.',
        'نختبر الفرضيات بنماذج أولية ودراسات جدوى تقنية، ونوثق النتائج، ما نجح منها وما لم ينجح، لتُبنى عليها القرارات التالية.',
      ],
      en: [
        'We start research from a defined practical problem, study the existing solutions and their limits, then frame hypotheses that can be tested.',
        'We test the hypotheses with prototypes and technical feasibility studies, and document the results, whether they succeeded or not, so that the next decisions can be built on them.',
      ],
    },
    scope: {
      ar: [
        'دراسة المشكلات التقنية وتحليلها',
        'مراجعة الحلول والتقنيات القائمة',
        'دراسات الجدوى التقنية',
        'بناء النماذج الأولية واختبارها',
        'تقييم التقنيات الناشئة',
        'توثيق النتائج والتوصيات',
      ],
      en: [
        'Studying and analysing technical problems',
        'Reviewing existing solutions and technologies',
        'Technical feasibility studies',
        'Building and testing prototypes',
        'Assessing emerging technologies',
        'Documenting results and recommendations',
      ],
    },
    outcomes: {
      ar: [
        'تقرير بحثي بنتائج موثقة',
        'نموذج أولي قابل للعرض',
        'توصية واضحة بالمضي أو التعديل أو التوقف',
        'خطة تطوير للمرحلة التالية',
      ],
      en: [
        'A research report with documented results',
        'A prototype that can be demonstrated',
        'A clear recommendation to proceed, adjust or stop',
        'A development plan for the next phase',
      ],
    },
    related: ['inventions-and-innovations', 'technology-product-development', 'professional-consulting'],
  },
  {
    slug: 'inventions-and-innovations',
    group: 'knowledge',
    icon: 'lightbulb',
    image: 'photos/wafer-gold',
    title: { ar: 'الاختراعات والابتكارات', en: 'Inventions and innovations' },
    summary: {
      ar: 'تحويل الأفكار الأصيلة إلى نماذج ومنتجات، مع توثيقها وحماية ملكيتها الفكرية.',
      en: 'Turning original ideas into prototypes and products, documenting them and protecting their intellectual property.',
    },
    description: {
      ar: [
        'نعمل على تطوير أفكار تقنية أصيلة تنشأ من احتياجات المشاريع الفعلية، ونرعاها من المفهوم إلى النموذج العملي.',
        'ونحرص في كل مرحلة على توثيق الفكرة وتاريخ تطويرها، تمهيدًا لحماية الملكية الفكرية وفق الأنظمة المعمول بها.',
      ],
      en: [
        'We develop original technical ideas that arise from the needs of real projects, and carry them from concept to working prototype.',
        'At every stage we document the idea and the history of its development, in preparation for protecting the intellectual property under the applicable regulations.',
      ],
    },
    scope: {
      ar: [
        'توليد الأفكار وتقييمها',
        'تطوير المفاهيم التقنية المبتكرة',
        'بناء النماذج الأولية للتقنيات',
        'توثيق الابتكارات وسجلاتها',
        'دعم إجراءات حماية الملكية الفكرية',
        'تحويل الابتكار إلى منتج',
      ],
      en: [
        'Generating and assessing ideas',
        'Developing innovative technology concepts',
        'Building technology prototypes',
        'Documenting innovations and keeping their records',
        'Supporting intellectual property protection procedures',
        'Turning an innovation into a product',
      ],
    },
    outcomes: {
      ar: [
        'مفهوم موثق قابل للتقييم',
        'نموذج أولي يثبت الفكرة',
        'ملف توثيق يدعم حماية الملكية الفكرية',
        'مسار واضح نحو المنتج',
      ],
      en: [
        'A documented concept that can be assessed',
        'A prototype that proves the idea',
        'A documentation file supporting intellectual property protection',
        'A clear path towards a product',
      ],
    },
    related: ['research-and-development', 'technology-product-development', 'engineering-and-technical-services'],
  },
  {
    slug: 'technical-training',
    group: 'knowledge',
    icon: 'graduation',
    image: 'photos/training-room',
    title: { ar: 'التدريب التقني', en: 'Technical training' },
    summary: {
      ar: 'برامج تدريب تقني عملية في البرمجيات والشبكات والأنظمة، تُصمَّم وفق مستوى الفريق واحتياج الجهة.',
      en: 'Practical technical training in software, networks and systems, designed around the team’s level and the organisation’s needs.',
    },
    description: {
      ar: [
        'نقدّم تدريبًا يقوم على التطبيق: يعمل المتدربون على حالات وتمارين مأخوذة من بيئة عملهم.',
        'نحدد مع الجهة المهارات المطلوبة ومستوى الفريق، ثم نبني البرنامج ومحاوره وأسلوب تنفيذه، حضوريًا أو عن بُعد.',
      ],
      en: [
        'Our training is built on practice: trainees work on cases and exercises taken from their own working environment.',
        'We establish the skills required and the level of the team with the organisation, then build the programme, its topics and its delivery method, on site or remotely.',
      ],
    },
    scope: {
      ar: [
        'تحديد الاحتياج التدريبي',
        'تدريب تطوير البرمجيات',
        'تدريب الشبكات والبنية التحتية',
        'ورش عمل متخصصة',
        'التدريب على الأنظمة المسلَّمة',
        'قياس أثر التدريب',
      ],
      en: [
        'Identifying training needs',
        'Software development training',
        'Networks and infrastructure training',
        'Specialised workshops',
        'Training on delivered systems',
        'Measuring the effect of training',
      ],
    },
    outcomes: {
      ar: [
        'برنامج تدريبي مصمم للجهة',
        'مواد تدريبية وتمارين عملية',
        'تقييم لمستوى المتدربين',
        'توصيات لمسار التطوير التالي',
      ],
      en: [
        'A training programme designed for the organisation',
        'Training materials and practical exercises',
        'An assessment of the trainees’ level',
        'Recommendations for the next stage of development',
      ],
    },
    related: ['professional-consulting', 'software-development', 'network-solutions'],
  },
  {
    slug: 'knowledge-transfer',
    group: 'knowledge',
    icon: 'book-open',
    image: 'photos/whiteboard',
    title: { ar: 'نقل المعرفة', en: 'Knowledge transfer' },
    summary: {
      ar: 'نقل منظَّم للمعرفة التقنية إلى فريق العميل، ليتمكن من تشغيل ما سُلِّم إليه وصيانته وتطويره.',
      en: 'Structured transfer of technical knowledge to the client’s team, so that it can operate, maintain and develop what has been delivered.',
    },
    description: {
      ar: [
        'لا يكتمل تسليم الحل حتى يفهمه من سيشغّله. يُخطَّط لنقل المعرفة منذ بداية المشروع: ما الذي يحتاج فريق العميل إلى معرفته، ومن يحتاج إليه، وكيف تُسلَّم هذه المعرفة.',
        'نجمع بين التوثيق وجلسات العمل إلى جانب مهندسينا والتشغيل تحت الإشراف، ونقيس النتيجة بما يستطيع الفريق إنجازه منفردًا في النهاية. والغاية قدرة تقنية دائمة داخل الجهة، بما ينسجم مع التوجه الوطني لتوطين التقنية.',
      ],
      en: [
        'A solution is not fully delivered until the people who will run it understand it. Knowledge transfer is planned from the start of the project: what the client’s team needs to know, who needs to know it, and how that knowledge will be handed over.',
        'We combine documentation, working sessions alongside our engineers and supervised operation, and we measure the result by what the team can do unaided at the end. The aim is lasting technical capability inside the organisation, in line with the national direction of localising technology.',
      ],
    },
    scope: {
      ar: [
        'خطة نقل معرفة لكل مشروع',
        'الوثائق الفنية والتشغيلية',
        'جلسات عمل إلى جانب فريق التنفيذ',
        'التشغيل تحت الإشراف وتسليم المسؤوليات',
        'شرح الشيفرة المصدرية والتصاميم',
        'تقييم جاهزية الفريق',
        'دعم المتابعة بعد التسليم',
      ],
      en: [
        'Knowledge transfer plan for each project',
        'Technical and operating documentation',
        'Working sessions alongside the delivery team',
        'Supervised operation and handover of responsibilities',
        'Source code and design walkthroughs',
        'Assessment of the team’s readiness',
        'Follow-up support after handover',
      ],
    },
    outcomes: {
      ar: [
        'فريق قادر على تشغيل الحل وصيانته',
        'وثائق مكتملة ومحدَّثة',
        'سجل بالمهارات المنقولة',
        'خطة للتطوير المستمر',
      ],
      en: [
        'A team able to operate and maintain the solution',
        'Complete, up-to-date documentation',
        'A record of the skills transferred',
        'A plan for continued development',
      ],
    },
    related: ['technical-training', 'professional-consulting', 'research-and-development'],
  },
  {
    slug: 'professional-consulting',
    group: 'knowledge',
    icon: 'briefcase',
    image: 'photos/boardroom-chairs',
    title: { ar: 'الاستشارات المهنية', en: 'Professional consulting' },
    summary: {
      ar: 'استشارات تقنية تساعد على اتخاذ القرار: تقييم الوضع القائم، واختيار الحلول، وإعداد المواصفات.',
      en: 'Technology consulting that supports decisions: assessing the current state, choosing solutions and preparing specifications.',
    },
    description: {
      ar: [
        'نقدّم رأيًا تقنيًا مبنيًا على دراسة: نقيّم الأنظمة والبنية القائمة، ونقارن البدائل، ونوضّح أثر كل خيار في التكلفة والتشغيل.',
        'ونساند الجهات في إعداد وثائق المتطلبات والمواصفات الفنية ومتابعة التنفيذ، ليكون القرار التقني واضح الأساس.',
      ],
      en: [
        'We give a technical opinion grounded in study: we assess existing systems and infrastructure, compare the alternatives, and set out the effect of each option on cost and operation.',
        'We support organisations in preparing requirements and technical specifications and in following up delivery, so that the technical decision rests on a clear basis.',
      ],
    },
    scope: {
      ar: [
        'تقييم الوضع التقني القائم',
        'دراسات الجدوى واختيار الحلول',
        'إعداد المتطلبات والمواصفات الفنية',
        'تخطيط المشاريع التقنية وحوكمتها',
        'مراجعة البنية والأمن',
        'الإشراف الفني على التنفيذ',
      ],
      en: [
        'Assessing the current technical state',
        'Feasibility studies and solution selection',
        'Preparing requirements and technical specifications',
        'Planning and governing technology projects',
        'Architecture and security review',
        'Technical supervision of delivery',
      ],
    },
    outcomes: {
      ar: [
        'تقرير تقييم بتوصيات مرتبة بحسب الأولوية',
        'وثيقة متطلبات ومواصفات جاهزة للتنفيذ',
        'خارطة طريق تقنية',
        'معايير واضحة لقبول الأعمال',
      ],
      en: [
        'An assessment report with prioritised recommendations',
        'A requirements and specifications document ready for delivery',
        'A technology roadmap',
        'Clear criteria for accepting work',
      ],
    },
    related: ['digital-transformation', 'research-and-development', 'integrated-technology-solutions'],
  },
];

export function findCapability(slug: string | undefined): Capability | undefined {
  return capabilities.find((item) => item.slug === slug);
}

export function capabilitiesInGroup(group: CapabilityGroup['id']): Capability[] {
  return capabilities.filter((item) => item.group === group);
}
