import type { SiteLanguage } from '../i18n/types'
import type { HomepageView, StatisticView } from '../v2/content/model'

export type ProfileSource = { edition: '2027'; pages: number[] }
const source = (...pages: number[]): ProfileSource => ({ edition: '2027', pages })
const bilingual = (en: string, ar: string) => ({ en, ar })
export const PROFILE_ASSETS = '/contracting/v3/profile/'

// Source pages refer to both supplied profiles unless a reconciliation note says otherwise.
// These are factual profile records, not CMS publication state or news announcements.
export const companyProfile = {
  brand: { heading: bilingual('A Vision That Shapes Reality', 'رؤية تصنع واقعًا'), source: source(1, 2, 7) },
  about: {
    title: bilingual('Built on understanding.', 'نبني على فهم رؤيتك.'),
    summary: bilingual('FBS Contracting provides construction services with a focus on quality, innovation and client satisfaction. Integrity, professionalism and collaboration guide an approach tailored to each project.', 'تقدم FBS للمقاولات خدمات البناء مع التركيز على الجودة والابتكار ورضا العملاء. وتستند إلى النزاهة والكفاءة المهنية والتعاون في نهج يراعي خصوصية كل مشروع.'),
    paragraphs: [
      bilingual('Safety is a priority for our teams, clients and the communities around our projects. We apply safety protocols as part of the way we work.', 'السلامة أولوية لفرقنا وعملائنا والمجتمعات المحيطة بمشاريعنا، ونطبق بروتوكولات السلامة ضمن أسلوب عملنا.'),
      bilingual('Our team works closely with clients throughout the project, bringing together the expertise and resources needed to turn their vision into reality.', 'يعمل فريقنا عن قرب مع العملاء عبر مراحل المشروع، ويجمع الخبرات والموارد اللازمة لتحويل رؤيتهم إلى واقع.'),
    ], source: source(3),
  },
  messages: [
    { id: 'chairman', name: bilingual('Faisal Bin Saedan', 'فيصل بن سعيدان'), role: bilingual('Chairman', 'رئيس مجلس الإدارة'), image: 'management/faisal-bin-saedan.webp',
      summary: bilingual('Our success is measured by the quality of our work, the reliability of our commitments and long-term relationships with clients. We continue to develop our capabilities and invest in our people, contributing to Saudi Arabia’s growth with a commitment to quality, excellence and safety.', 'نقيس نجاحنا بجودة أعمالنا وموثوقية التزاماتنا وعلاقاتنا طويلة الأمد مع العملاء. ونواصل تطوير قدراتنا والاستثمار في كوادرنا، للمساهمة في نمو المملكة مع الالتزام بالجودة والتميز والسلامة.'), source: source(4) },
    { id: 'ceo', name: bilingual('Nawaf Binshuail', 'نواف بن شعيل'), role: bilingual('Chief Executive Officer', 'الرئيس التنفيذي'), image: 'management/nawaf-binshuail.webp',
      summary: bilingual('A clear vision for the future guides improvements in performance and the search for new opportunities in line with Saudi Vision 2030. We bring together engineers, consultants and contractors to serve clients with quality and a commitment to project delivery dates.', 'ترشدنا رؤية واضحة للمستقبل إلى تحسين الأداء والبحث عن فرص جديدة بما يتوافق مع رؤية السعودية 2030. ونجمع المهندسين والاستشاريين والمقاولين لخدمة عملائنا بالجودة والالتزام بمواعيد تسليم المشاريع.'), source: source(5) },
  ],
  // Executive management on p.10 is deliberately not presented as Board membership.
  executives: [
    { id: 'nawaf', name: bilingual('Nawaf Binshuail', 'نواف بن شعيل'), role: bilingual('Chief Executive Officer', 'الرئيس التنفيذي'), image: 'management/nawaf-binshuail.webp' },
    { id: 'wael', name: bilingual('Dr. Wael Darkazanli', 'د. وائل دركزنلي'), role: bilingual('Chief Operating Officer', 'مدير العمليات'), image: 'management/wael-darkazanli.webp' },
    { id: 'ahmed', name: bilingual('Ahmed Talat', 'أحمد طلعت'), role: bilingual('Chief Financial Officer', 'المدير المالي'), image: 'management/ahmed-talat.webp' },
    { id: 'mashael', name: bilingual('Mashael Alraqaib', 'مشعل الرقيب'), role: bilingual('Business Development Manager', 'مدير تطوير الأعمال'), image: 'management/mashael-alraqaib.webp' },
    { id: 'nasser', name: bilingual('Nasser Yaseen', 'ناصر ياسين'), role: bilingual('Internal Audit', 'مدير المراجعة الداخلية'), image: 'management/nasser-yaseen.webp' },
    { id: 'khaled', name: bilingual('Khaled Mansour', 'خالد منصور'), role: bilingual('Legal Affairs Advisor', 'الشؤون القانونية'), image: 'management/khaled-mansour.webp' },
  ].map(person => ({ ...person, source: source(10) })),
  differentiators: [
    { id: 'experience', title: bilingual('Experience & expertise', 'التجارب والخبرات'), summary: bilingual('Experience across projects of varying complexity informs the way we address construction challenges.', 'تستند معالجة تحديات البناء إلى خبرات في مشاريع متفاوتة التعقيد.') },
    { id: 'quality', title: bilingual('Commitment to quality', 'الالتزام بالجودة'), summary: bilingual('Quality control, attention to detail and craftsmanship guide project delivery.', 'توجه مراقبة الجودة والعناية بالتفاصيل والحرفية تنفيذ المشاريع.') },
    { id: 'clients', title: bilingual('Client-centred approach', 'النهج المرتكز على العميل'), summary: bilingual('Collaboration, trust and open communication keep clients at the centre of our work.', 'يبقى العميل محور عملنا من خلال التعاون والثقة والتواصل الواضح.') },
    { id: 'safety', title: bilingual('Safety first', 'السلامة أولًا'), summary: bilingual('Regular safety training helps mitigate risks and support a safer working environment.', 'يسهم التدريب المنتظم على السلامة في الحد من المخاطر ودعم بيئة عمل أكثر أمانًا.') },
    { id: 'innovation', title: bilingual('Innovative solutions', 'الحلول المبتكرة'), summary: bilingual('Technology, sustainable practices and modern construction methods support efficiency and reduced environmental impact.', 'تدعم التقنيات والممارسات المستدامة وأساليب البناء الحديثة الكفاءة وتقليل الأثر البيئي.') },
    { id: 'partners', title: bilingual('Supplier & partner network', 'شبكة الموردين والشركاء'), summary: bilingual('Relationships with suppliers and specialist partners support access to materials, resources and expertise.', 'تدعم العلاقات مع الموردين والشركاء المتخصصين الوصول إلى المواد والموارد والخبرات.') },
  ].map(item => ({ ...item, source: source(6) })),
  vision: { title: bilingual('Vision', 'الرؤية'), summary: bilingual('To be among the leading construction companies, recognised for quality and innovation, supporting our employees and clients as their first-choice contractor.', 'أن نكون من شركات البناء الرائدة والمعروفة بالجودة والابتكار، وأن ندعم موظفينا وعملاءنا لنكون خيارهم الأول في المقاولات.'), source: source(7) },
  mission: { title: bilingual('Mission', 'الرسالة'), summary: bilingual('Providing safe and sustainable projects and services that support our core values and achieve our clients’ goals.', 'تقديم مشاريع وخدمات آمنة ومستدامة تدعم قيمنا الأساسية وتحقق أهداف عملائنا.'), source: source(7) },
  objectives: [bilingual('Establish and maintain standard construction practices.', 'إنشاء أساليب الممارسة القياسية في البناء والحفاظ عليها.'), bilingual('Maintain a progressive and competitive construction industry.', 'دعم صناعة بناء تقدمية وتنافسية.'), bilingual('Facilitate harmonious industry–consumer relationships.', 'تسهيل العلاقات المتناغمة بين الصناعة والمستهلك.')],
  values: [bilingual('Community', 'المجتمع'), bilingual('Innovation', 'الابتكار'), bilingual('Excellence', 'التميز'), bilingual('Sustainability', 'الاستدامة'), bilingual('Customer', 'العميل'), bilingual('Integrity', 'النزاهة')],
  valuesSource: source(8),
  vision2030: { title: bilingual('Commitment to Saudi Vision 2030', 'الالتزام برؤية السعودية 2030'), summary: bilingual('We aim to contribute to Saudi Arabia’s sustainable development by supporting the goals of Vision 2030.', 'نهدف إلى المساهمة في التنمية المستدامة للمملكة العربية السعودية من خلال دعم مستهدفات رؤية 2030.'), points: [bilingual('Economic diversification', 'دعم التنوع الاقتصادي'), bilingual('Local employment and skills development', 'تعزيز العمالة المحلية وتنمية المهارات'), bilingual('Innovation and technology', 'احتضان الابتكار والتكنولوجيا'), bilingual('Sustainable practices', 'اعتماد الممارسات المستدامة')], source: source(9) },
  regions: [bilingual('Riyadh', 'الرياض'), bilingual('Jeddah', 'جدة'), bilingual('Madinah', 'المدينة المنورة'), bilingual('Taif', 'الطائف'), bilingual('Tabuk', 'تبوك')],
  regionsSource: source(11),
  // Built-up area is intentionally omitted: AR p.12 says 82K+, EN p.12 says 820K+.
  statistics: [
    { id: 'profile-projects', label: bilingual('Projects', 'المشاريع'), value: 30 },
    { id: 'profile-units', label: bilingual('Units', 'الوحدات'), value: 3100 },
    { id: 'profile-team', label: bilingual('Team members', 'الموظفون'), value: 150 },
  ].map(item => ({ ...item, source: source(12) })),
  sectors: [
    { id: 'residential', title: bilingual('Residential', 'السكني'), image: 'sectors/residential.webp' },
    { id: 'commercial', title: bilingual('Commercial', 'التجاري'), image: 'sectors/commercial.webp' },
    { id: 'industrial', title: bilingual('Industrial', 'الصناعي'), image: 'sectors/industrial.webp' },
    { id: 'education', title: bilingual('Education', 'التعليمي'), image: 'sectors/education.webp' },
    { id: 'healthcare', title: bilingual('Healthcare', 'الصحي'), image: 'sectors/healthcare.webp' },
    { id: 'entertainment', title: bilingual('Entertainment', 'الترفيهي'), image: 'sectors/entertainment.webp' },
  ].map(item => ({ ...item, mediaKind: 'illustrative' as const, source: source(16) })),
  servicesIntro: bilingual('An integrated approach throughout the project lifecycle, from feasibility study and concept design to final design and construction. Partnerships across disciplines support coordination and execution through a single source for project requirements.', 'نهج متكامل عبر دورة حياة المشروع، من دراسة الجدوى والتصميم المبدئي إلى التصميم النهائي وأعمال الإنشاء، بدعم من شراكات متعددة التخصصات لتنسيق متطلبات المشروع وتنفيذه.'),
  servicesShort: bilingual('Partnerships across disciplines support coordinated project planning and execution.', 'تدعم الشراكات متعددة التخصصات التخطيط المتكامل للمشاريع وتنفيذها.'),
  services: [
    { id: 'feasibility', title: bilingual('Feasibility Study', 'دراسة الجدوى'), summary: bilingual('The initial feasibility stage of the integrated project lifecycle.', 'مرحلة دراسة الجدوى في بداية دورة حياة المشروع المتكاملة.') },
    { id: 'land-development', title: bilingual('Land Development', 'تطوير الأراضي'), summary: bilingual('Land development as part of coordinated project planning and execution.', 'تطوير الأراضي ضمن التخطيط المتكامل للمشروع وتنفيذه.') },
    { id: 'design-management', title: bilingual('Design Management', 'إدارة التصميم'), summary: bilingual('Coordination of design from the initial concept to final design.', 'تنسيق التصميم من الفكرة الأولية إلى التصميم النهائي.') },
    { id: 'construction', title: bilingual('Construction Works', 'أعمال البناء'), summary: bilingual('Construction works supported by an integrated, multidisciplinary approach.', 'أعمال البناء بدعم من نهج متكامل وشراكات متعددة التخصصات.') },
    { id: 'maintenance', title: bilingual('Maintenance & Operations', 'الصيانة والتشغيل'), summary: bilingual('Maintenance and operations within the company’s service offering.', 'خدمات الصيانة والتشغيل ضمن نطاق خدمات الشركة.') },
  ].map(item => ({ ...item, source: source(17) })),
  policies: [
    { id: 'quality', title: bilingual('Quality policy', 'سياسة الجودة'), summary: bilingual('Deliver products and services that meet customer needs and applicable requirements, supported by a quality management system and continual improvement.', 'تقديم منتجات وخدمات تلبي احتياجات العملاء والمتطلبات المطبقة، بدعم من نظام لإدارة الجودة والتحسين المستمر.'), points: [bilingual('Customer focus and responsiveness to feedback', 'التركيز على العميل والاستجابة للملاحظات'), bilingual('Leadership accountability and engagement of competent people', 'مسؤولية القيادة وإشراك الكفاءات'), bilingual('Process approach and evidence-based decisions', 'منهج العمليات واتخاذ القرارات بناءً على الأدلة'), bilingual('Continuous improvement and relationship management', 'التحسين المستمر وإدارة العلاقات')], source: source(18) },
    { id: 'safety', title: bilingual('Occupational health & safety policy', 'سياسة الصحة والسلامة المهنية'), summary: bilingual('Provide a safe and healthy workplace for employees, contractors and visitors, prevent work-related injury and ill health, and improve occupational health and safety performance.', 'توفير بيئة عمل آمنة وصحية للموظفين والمقاولين والزوار، والوقاية من إصابات العمل واعتلال الصحة، وتحسين أداء الصحة والسلامة المهنية.'), points: [bilingual('Safe and healthy working conditions', 'ظروف عمل آمنة وصحية'), bilingual('Applicable legal and other requirements', 'الالتزام بالمتطلبات القانونية وغيرها من المتطلبات المطبقة'), bilingual('Hazard elimination and risk reduction', 'إزالة الأخطار وتقليل المخاطر'), bilingual('Continual improvement and worker participation', 'التحسين المستمر ومشاركة العاملين')], source: source(19) },
    { id: 'sustainability', title: bilingual('Environmental policy', 'السياسة البيئية'), summary: bilingual('Protect the environment through sustainable practices, pollution prevention, reduced waste and resource conservation, with continual improvement of the environmental management system.', 'حماية البيئة من خلال الممارسات المستدامة ومنع التلوث وتقليل النفايات والحفاظ على الموارد، والتحسين المستمر لنظام الإدارة البيئية.'), points: [bilingual('Environmental protection and compliance', 'حماية البيئة والامتثال للمتطلبات'), bilingual('Sustainable resource use and energy efficiency', 'الاستخدام المستدام للموارد وكفاءة الطاقة'), bilingual('Continual improvement through objectives and audits', 'التحسين المستمر من خلال الأهداف والتدقيق'), bilingual('Biodiversity and ecosystem protection', 'حماية التنوع البيولوجي والنظم البيئية')], source: source(20) },
    { id: 'continuity', title: bilingual('Business continuity policy', 'سياسة استمرارية الأعمال'), summary: bilingual('Maintain a resilient business continuity management system to support continued delivery during and after disruption, through preparedness, risk mitigation, business impact analysis and recovery strategies.', 'الحفاظ على نظام مرن لإدارة استمرارية الأعمال لدعم تقديم الخدمات أثناء الاضطرابات وبعدها، من خلال الاستعداد وتخفيف المخاطر وتحليل أثر الأعمال واستراتيجيات التعافي.'), points: [bilingual('Resilience, preparedness and recovery', 'المرونة والاستعداد والتعافي'), bilingual('Compliance obligations', 'التزامات الامتثال'), bilingual('Continual improvement and audits', 'التحسين المستمر والتدقيق'), bilingual('Resources and stakeholder engagement', 'توفير الموارد وإشراك أصحاب المصلحة')], source: source(21) },
  ],
  certificates: ['ISO 9001:2015', 'ISO 14001:2015', 'ISO 45001:2018'].map((title, i) => ({ title, image: ['certificates/iso-9001.webp', 'certificates/iso-14001.webp', 'certificates/iso-45001.webp'][i], source: source(13) })),
  partners: [bilingual('Faisal Bin Saedan', 'فيصل بن سعيدان'), bilingual('Bin Saedan Endowments', 'أوقاف بن سعيدان'), bilingual('Taraa Real Estate', 'تراء العقارية'), bilingual('Distinguished Experts for AE Consultancy', 'الخبراء المميزون للاستشارات الهندسية')],
  partnersSource: source(22),
  clients: ['NHC', 'EMLAK KONUT', 'Othaim Markets', 'Panda', 'Starbucks', 'Nahdi'], clientsSource: source(23),
  contact: { email: 'info.cont@fbs.com.sa', phone: '920024010', address: bilingual('Al-Taawun District, Riyadh, Saudi Arabia', 'حي التعاون، الرياض، المملكة العربية السعودية'), source: source(42) },
}

export function profileStatistics(language: SiteLanguage): StatisticView[] {
  return companyProfile.statistics.map(stat => ({ id: stat.id, label: stat.label[language], value: stat.value, unit: null, qualifier: 'plus', divisor: 1, referenceDate: null }))
}

export function applyProfileContent(data: HomepageView, language: SiteLanguage): HomepageView {
  return { ...data,
    company: { title: companyProfile.about.title[language], summary: companyProfile.about.summary[language] },
    expertise: { title: language === 'ar' ? 'خدماتنا' : 'Our services', summary: companyProfile.servicesIntro[language] },
    services: companyProfile.services.map(service => ({ id: service.id, title: service.title[language], summary: service.summary[language] })),
    statistics: profileStatistics(language),
    sustainability: { title: companyProfile.policies[2].title[language], summary: companyProfile.policies[2].summary[language] },
    vision: { title: companyProfile.vision2030.title[language], summary: companyProfile.vision2030.summary[language] },
    contact: { ...data.contact, email: companyProfile.contact.email, phone: companyProfile.contact.phone },
  }
}
