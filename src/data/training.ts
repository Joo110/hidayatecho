import type { InfoItem, TrainingProgram } from '../types';

export const trainingPrograms: TrainingProgram[] = [
  {
    slug: 'technical-training',
    icon: 'graduation',
    image: 'photos/training-room',
    title: { ar: 'البرامج التدريبية التقنية', en: 'Technical training programmes' },
    summary: {
      ar: 'برامج تأسيسية ومتقدمة في تقنية المعلومات تبني قاعدة مهارات مشتركة لدى الفريق.',
      en: 'Foundation and advanced IT programmes that build a shared base of skills across a team.',
    },
    description: {
      ar: [
        'برامج تغطي أساسيات تقنية المعلومات ومجالاتها التطبيقية، وتُرتَّب مستوياتها وفق ما يعرفه الفريق وما يحتاج إليه في عمله.',
        'يتضمن كل برنامج تمارين عملية وتقييمًا في نهايته يبيّن ما اكتسبه المتدرب وما يحتاج إلى تعزيز.',
      ],
      en: [
        'Programmes covering the fundamentals of information technology and its applied fields, with levels arranged according to what the team knows and what it needs for its work.',
        'Each programme includes practical exercises and a closing assessment showing what the trainee has gained and what needs reinforcing.',
      ],
    },
    audience: {
      ar: 'موظفو الإدارات التقنية والفرق التي تتعامل يوميًا مع الأنظمة.',
      en: 'Staff in technical departments and teams who work with systems every day.',
    },
    topics: {
      ar: ['أساسيات الأنظمة والخوادم', 'قواعد البيانات واستعلاماتها', 'أمن المعلومات في بيئة العمل', 'إدارة الحسابات والصلاحيات', 'التوثيق الفني وإجراءات التشغيل'],
      en: ['Fundamentals of systems and servers', 'Databases and queries', 'Information security in the workplace', 'Account and permission management', 'Technical documentation and operating procedures'],
    },
    format: {
      ar: 'حضوري أو عن بُعد، ويُحدَّد عدد الجلسات ومدتها مع الجهة.',
      en: 'On site or remote; the number and length of sessions are agreed with the organisation.',
    },
    outcomes: {
      ar: ['قاعدة مهارات مشتركة لدى الفريق', 'قدرة على التعامل مع المهام التشغيلية اليومية', 'تقييم لمستوى كل متدرب'],
      en: ['A shared base of skills across the team', 'The ability to handle day-to-day operational tasks', 'An assessment of each trainee’s level'],
    },
  },
  {
    slug: 'software-development-training',
    icon: 'code',
    image: 'photos/code-python',
    title: { ar: 'تدريب تطوير البرمجيات', en: 'Software development training' },
    summary: {
      ar: 'تدريب عملي على بناء تطبيقات الويب بالتقنيات التي يعمل بها المركز.',
      en: 'Hands-on training in building web applications with the technologies the center works with.',
    },
    description: {
      ar: [
        'يبني المتدربون تطبيقًا كاملًا خلال البرنامج، من قاعدة البيانات إلى الواجهة، بتقنيات مثل Laravel وMySQL و‎C# .NET وSQL Server وAngular.',
        'يركّز البرنامج على الممارسات التي تجعل الشيفرة قابلة للصيانة: التنظيم، والمراجعة، والاختبار، وإدارة الإصدارات.',
      ],
      en: [
        'Trainees build a complete application during the programme, from the database to the interface, with technologies such as Laravel, MySQL, C# .NET, SQL Server and Angular.',
        'The programme concentrates on the practices that make code maintainable: structure, review, testing and version control.',
      ],
    },
    audience: {
      ar: 'المطورون المبتدئون ومتوسطو الخبرة، وفرق التطوير داخل الجهات.',
      en: 'Junior and mid-level developers, and in-house development teams.',
    },
    topics: {
      ar: ['بناء الواجهات بـ HTML وCSS وJavaScript وAngular', 'تطوير الخدمات الخلفية بـ Laravel أو ‎.NET', 'تصميم قواعد البيانات واستعلاماتها', 'الواجهات البرمجية (APIs) والتكامل', 'الاختبار ومراجعة الشيفرة وإدارة الإصدارات'],
      en: ['Building interfaces with HTML, CSS, JavaScript and Angular', 'Back-end development with Laravel or .NET', 'Database design and queries', 'APIs and integration', 'Testing, code review and version control'],
    },
    format: {
      ar: 'ورش عملية على مشروع تطبيقي، حضوريًا أو عن بُعد.',
      en: 'Practical workshops built around a working project, on site or remote.',
    },
    outcomes: {
      ar: ['تطبيق عامل ينجزه المتدربون', 'ممارسات تطوير قابلة للتطبيق في مشاريع الجهة', 'مراجعة فردية لشيفرة كل متدرب'],
      en: ['A working application built by the trainees', 'Development practices that can be applied to the organisation’s projects', 'An individual review of each trainee’s code'],
    },
  },
  {
    slug: 'networking-training',
    icon: 'network',
    image: 'photos/patch-panel',
    title: { ar: 'تدريب الشبكات', en: 'Networking training' },
    summary: {
      ar: 'تدريب على تصميم الشبكات وتهيئتها وتشغيلها ومعالجة أعطالها.',
      en: 'Training in designing, configuring and operating networks and resolving their faults.',
    },
    description: {
      ar: [
        'يتناول البرنامج الشبكة كما يتعامل معها مشغّلها: العنونة والتوجيه والتبديل، والشبكات اللاسلكية، والمراقبة.',
        'يتدرّب المشاركون على تشخيص الأعطال الشائعة بمنهجية مرتبة، وعلى توثيق الشبكة وتغييراتها.',
      ],
      en: [
        'The programme treats the network as its operator does: addressing, routing and switching, wireless networks and monitoring.',
        'Participants practise diagnosing common faults methodically, and documenting the network and its changes.',
      ],
    },
    audience: {
      ar: 'مسؤولو الشبكات وفرق الدعم الفني.',
      en: 'Network administrators and technical support teams.',
    },
    topics: {
      ar: ['العنونة والتقسيم ودعم IPv6', 'التبديل والتوجيه', 'الشبكات اللاسلكية', 'مراقبة الشبكة وتشخيص الأعطال', 'أمن الشبكة وضبط الوصول'],
      en: ['Addressing, subnetting and IPv6', 'Switching and routing', 'Wireless networks', 'Network monitoring and fault diagnosis', 'Network security and access control'],
    },
    format: {
      ar: 'تدريب عملي على تجهيزات أو بيئات محاكاة، حضوريًا.',
      en: 'Hands-on training on equipment or simulated environments, on site.',
    },
    outcomes: {
      ar: ['قدرة على تهيئة الشبكة وتشغيلها', 'منهجية واضحة لتشخيص الأعطال', 'توثيق محدَّث للشبكة'],
      en: ['The ability to configure and operate the network', 'A clear method for diagnosing faults', 'Up-to-date network documentation'],
    },
  },
  {
    slug: 'professional-development',
    icon: 'trending-up',
    image: 'photos/seminar-room',
    title: { ar: 'التطوير المهني', en: 'Professional development' },
    summary: {
      ar: 'مهارات مهنية ترافق العمل التقني: إدارة المشاريع، وكتابة المتطلبات، والتواصل مع أصحاب المصلحة.',
      en: 'Professional skills that accompany technical work: project management, writing requirements and communicating with stakeholders.',
    },
    description: {
      ar: [
        'يحتاج المختص التقني إلى أكثر من المهارة الفنية. يتناول البرنامج تخطيط العمل ومتابعته، وصياغة المتطلبات، وعرض الحلول على غير المختصين.',
        'يُبنى المحتوى على حالات من مشاريع فعلية، ويطبّقه المشاركون على مهام من عملهم.',
      ],
      en: [
        'A technical specialist needs more than technical skill. The programme covers planning and following up work, framing requirements and presenting solutions to non-specialists.',
        'The content is built on cases from real projects, and participants apply it to tasks from their own work.',
      ],
    },
    audience: {
      ar: 'قادة الفرق التقنية ومديرو المشاريع ومحللو الأعمال.',
      en: 'Technical team leaders, project managers and business analysts.',
    },
    topics: {
      ar: ['تخطيط المشاريع التقنية ومتابعتها', 'صياغة المتطلبات ووثائق النطاق', 'إدارة المخاطر والتغيير', 'العرض والتواصل مع أصحاب المصلحة', 'التوثيق وكتابة التقارير الفنية'],
      en: ['Planning and following up technology projects', 'Writing requirements and scope documents', 'Risk and change management', 'Presenting and communicating with stakeholders', 'Documentation and technical report writing'],
    },
    format: {
      ar: 'جلسات تفاعلية وحالات عملية، حضوريًا أو عن بُعد.',
      en: 'Interactive sessions and case work, on site or remote.',
    },
    outcomes: {
      ar: ['خطط ومتطلبات أوضح', 'تواصل أفضل بين الفريق التقني والإدارة', 'قوالب عمل جاهزة للاستخدام'],
      en: ['Clearer plans and requirements', 'Better communication between the technical team and management', 'Working templates ready to use'],
    },
  },
  {
    slug: 'specialized-workshops',
    icon: 'presentation',
    image: 'photos/test-bench',
    title: { ar: 'ورش العمل المتخصصة', en: 'Specialised workshops' },
    summary: {
      ar: 'ورش قصيرة مركّزة في موضوع تقني واحد تحدده الجهة.',
      en: 'Short, focused workshops on a single technical topic chosen by the organisation.',
    },
    description: {
      ar: [
        'ورشة تعالج موضوعًا محددًا بعمق: تقنية بعينها، أو مشكلة متكررة، أو أداة جديدة تدخل بيئة العمل.',
        'تُعَدّ الورشة بعد تحديد الموضوع ومستوى المشاركين، وتنتهي بتطبيق مباشر على حالة من عمل الجهة.',
      ],
      en: [
        'A workshop that treats one topic in depth: a particular technology, a recurring problem or a new tool entering the workplace.',
        'It is prepared once the topic and the participants’ level are known, and ends with direct application to a case from the organisation’s work.',
      ],
    },
    audience: {
      ar: 'فرق متخصصة تحتاج إلى التعمق في موضوع محدد.',
      en: 'Specialist teams that need depth in a particular topic.',
    },
    topics: {
      ar: ['أمن تطبيقات الويب', 'تصميم الواجهات البرمجية (APIs)', 'النشر بالحاويات وDocker', 'تحسين أداء قواعد البيانات', 'موضوعات تُحدَّد وفق طلب الجهة'],
      en: ['Web application security', 'API design', 'Deployment with containers and Docker', 'Database performance tuning', 'Topics set at the organisation’s request'],
    },
    format: {
      ar: 'ورشة مركّزة حضوريًا أو عن بُعد.',
      en: 'A focused workshop, on site or remote.',
    },
    outcomes: {
      ar: ['معرفة عميقة بموضوع الورشة', 'حل مطبَّق على حالة من عمل الجهة', 'مراجع وأدلة للمتابعة'],
      en: ['In-depth knowledge of the workshop topic', 'A solution applied to a case from the organisation’s work', 'References and guides for follow-up'],
    },
  },
  {
    slug: 'technology-knowledge-transfer',
    icon: 'book-open',
    image: 'photos/whiteboard',
    title: { ar: 'نقل المعرفة التقنية', en: 'Technology knowledge transfer' },
    summary: {
      ar: 'برنامج يرافق تسليم الأنظمة، يمكّن فريق الجهة من تشغيلها وصيانتها وتطويرها.',
      en: 'A programme that accompanies system handover and enables the organisation’s team to operate, maintain and develop what was delivered.',
    },
    description: {
      ar: [
        'نقل المعرفة جزء من التسليم لدينا. نشرح بنية النظام وقراراته التصميمية، وندرّب الفريق على تشغيله وإدارته ومعالجة أعطاله.',
        'يعمل فريق الجهة إلى جانب فريقنا في مرحلة التشغيل الأولى، حتى يتولى المهام تدريجيًا.',
      ],
      en: [
        'Knowledge transfer is part of our handover. We explain the architecture of the system and its design decisions, and train the team to operate and manage it and to resolve its faults.',
        'The organisation’s team works alongside ours during the first period of operation, taking over the tasks gradually.',
      ],
    },
    audience: {
      ar: 'الفرق التي ستتسلّم الأنظمة وتشغّلها بعد انتهاء المشروع.',
      en: 'Teams that will take over and run the systems once the project ends.',
    },
    topics: {
      ar: ['بنية النظام ومكوناته', 'إجراءات التشغيل والإدارة', 'النسخ الاحتياطي والاستعادة', 'معالجة الأعطال الشائعة', 'تطوير النظام وتوسعته'],
      en: ['System architecture and components', 'Operating and administration procedures', 'Backup and recovery', 'Resolving common faults', 'Developing and extending the system'],
    },
    format: {
      ar: 'جلسات شرح وتطبيق مع مرافقة عملية في مرحلة التشغيل.',
      en: 'Explanation and practice sessions with working alongside during the operating period.',
    },
    outcomes: {
      ar: ['فريق قادر على تشغيل النظام باستقلال', 'وثائق تشغيل وإدارة كاملة', 'خطة تسلّم تدريجي للمهام'],
      en: ['A team able to run the system independently', 'Complete operating and administration documentation', 'A plan for gradually taking over the tasks'],
    },
  },
  {
    slug: 'technical-competency-development',
    icon: 'target',
    image: 'photos/pcb-assembly',
    title: { ar: 'تنمية الكفاءات التقنية', en: 'Technical competency development' },
    summary: {
      ar: 'مسارات تطوير طويلة المدى تبدأ بتقييم الكفاءات وتنتهي بخطة فردية لكل مختص.',
      en: 'Longer-term development paths that begin with a competency assessment and end with an individual plan for each specialist.',
    },
    description: {
      ar: [
        'نقيّم الكفاءات التقنية الحالية للفريق مقابل ما تتطلبه أدواره، ونحدد الفجوات.',
        'ثم نضع لكل مختص مسارًا يجمع التدريب والتطبيق على مهام فعلية والمتابعة الدورية.',
      ],
      en: [
        'We assess the team’s current technical competencies against what their roles require, and identify the gaps.',
        'We then set a path for each specialist that combines training, application to real tasks and regular follow-up.',
      ],
    },
    audience: {
      ar: 'الجهات التي تبني فريقًا تقنيًا داخليًا أو تطوّر فريقًا قائمًا.',
      en: 'Organisations building an in-house technical team or developing an existing one.',
    },
    topics: {
      ar: ['تقييم الكفاءات وتحديد الفجوات', 'تصميم مسارات التطوير الفردية', 'التدريب المرتبط بالأدوار', 'التطبيق على مهام فعلية', 'المتابعة وقياس التقدم'],
      en: ['Assessing competencies and identifying gaps', 'Designing individual development paths', 'Role-based training', 'Application to real tasks', 'Follow-up and measuring progress'],
    },
    format: {
      ar: 'مسار ممتد يجمع التدريب والمتابعة الدورية.',
      en: 'An extended path combining training and regular follow-up.',
    },
    outcomes: {
      ar: ['خريطة كفاءات للفريق', 'خطة تطوير لكل مختص', 'تقارير تقدم دورية'],
      en: ['A competency map for the team', 'A development plan for each specialist', 'Regular progress reports'],
    },
  },
  {
    slug: 'practical-training',
    icon: 'terminal',
    image: 'photos/training-room-wide',
    title: { ar: 'البرامج التدريبية العملية', en: 'Practical training programmes' },
    summary: {
      ar: 'تدريب يقوم على العمل في بيئة حقيقية أو محاكية، بإشراف مختصين من المركز.',
      en: 'Training built on working in a real or simulated environment, supervised by the center’s specialists.',
    },
    description: {
      ar: [
        'يقضي المتدرب معظم وقت البرنامج في التنفيذ: يهيّئ خادمًا، أو ينشر تطبيقًا، أو يعالج عطلًا، ثم يراجع عمله مع المشرف.',
        'يناسب هذا البرنامج حديثي التخرج والمنتقلين إلى العمل التقني ممن يحتاجون إلى خبرة عملية منظمة.',
      ],
      en: [
        'The trainee spends most of the programme doing: configuring a server, deploying an application or resolving a fault, then reviewing the work with the supervisor.',
        'It suits recent graduates and people moving into technical work who need structured practical experience.',
      ],
    },
    audience: {
      ar: 'حديثو التخرج والمنتقلون إلى العمل التقني.',
      en: 'Recent graduates and people moving into technical work.',
    },
    topics: {
      ar: ['تهيئة الخوادم وبيئات التشغيل', 'نشر التطبيقات وإدارتها', 'النسخ الاحتياطي والاستعادة', 'معالجة الأعطال', 'توثيق العمل المنجز'],
      en: ['Configuring servers and runtime environments', 'Deploying and managing applications', 'Backup and recovery', 'Fault resolution', 'Documenting completed work'],
    },
    format: {
      ar: 'تطبيق عملي بإشراف مباشر.',
      en: 'Practical work under direct supervision.',
    },
    outcomes: {
      ar: ['خبرة عملية موثقة', 'ملف أعمال للمتدرب', 'تقييم من المشرف'],
      en: ['Documented practical experience', 'A portfolio of the trainee’s work', 'An assessment by the supervisor'],
    },
  },
  {
    slug: 'organizational-training',
    icon: 'building',
    image: 'photos/meeting-room',
    title: { ar: 'الحلول التدريبية للجهات', en: 'Organisational training solutions' },
    summary: {
      ar: 'خطة تدريب متكاملة للجهة: تحديد الاحتياج، وتصميم البرامج، وتنفيذها، وقياس أثرها.',
      en: 'A complete training plan for an organisation: identifying needs, designing programmes, delivering them and measuring their effect.',
    },
    description: {
      ar: [
        'نضع للجهة خطة تدريب تقني تربط البرامج بأهدافها التشغيلية وبمشاريعها التقنية القائمة والمقبلة.',
        'ننفّذ الخطة على مراحل، ونقيس أثر كل برنامج في أداء الفريق، ونعدّل الخطة وفق النتائج.',
      ],
      en: [
        'We set a technical training plan for the organisation that ties the programmes to its operating goals and to its current and coming technology projects.',
        'We deliver the plan in phases, measure the effect of each programme on the team’s performance, and adjust the plan in the light of the results.',
      ],
    },
    audience: {
      ar: 'الجهات التي تحتاج إلى خطة تدريب تقني شاملة لعدة فرق.',
      en: 'Organisations that need a comprehensive technical training plan for several teams.',
    },
    topics: {
      ar: ['تحليل الاحتياج التدريبي', 'تصميم خطة التدريب السنوية', 'تنفيذ البرامج وإدارتها', 'قياس الأثر والعائد', 'تحديث الخطة دوريًا'],
      en: ['Training needs analysis', 'Designing the annual training plan', 'Delivering and managing programmes', 'Measuring effect and return', 'Updating the plan regularly'],
    },
    format: {
      ar: 'خطة ممتدة تُنفَّذ على مراحل متفق عليها.',
      en: 'An extended plan delivered in agreed phases.',
    },
    outcomes: {
      ar: ['خطة تدريب مرتبطة بأهداف الجهة', 'برامج منفّذة وفق الخطة', 'تقرير أثر لكل مرحلة'],
      en: ['A training plan tied to the organisation’s goals', 'Programmes delivered according to the plan', 'An effect report for each phase'],
    },
  },
];

export const trainingApproach: InfoItem[] = [
  {
    id: 'need',
    icon: 'clipboard-list',
    title: { ar: 'نبدأ بتحديد الاحتياج', en: 'We start with the need' },
    description: {
      ar: 'نحدد مع الجهة المهارات المطلوبة ومستوى الفريق قبل اقتراح أي برنامج.',
      en: 'We establish the skills required and the level of the team with the organisation before proposing any programme.',
    },
  },
  {
    id: 'practice',
    icon: 'terminal',
    title: { ar: 'نتدرّب على حالات حقيقية', en: 'We train on real cases' },
    description: {
      ar: 'التمارين مأخوذة من بيئة عمل الجهة وأنظمتها، لا من أمثلة عامة.',
      en: 'The exercises are taken from the organisation’s own environment and systems, not from generic examples.',
    },
  },
  {
    id: 'measure',
    icon: 'trending-up',
    title: { ar: 'نقيس الأثر', en: 'We measure the effect' },
    description: {
      ar: 'نقيّم المتدربين في نهاية البرنامج، ونوصي بما يلي من خطوات.',
      en: 'We assess trainees at the end of the programme and recommend the next steps.',
    },
  },
];

export function findTrainingProgram(slug: string | undefined): TrainingProgram | undefined {
  return trainingPrograms.find((item) => item.slug === slug);
}
