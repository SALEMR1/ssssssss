export interface PlanDefinition {
  id: string;
  icon: 'Rocket' | 'RefreshCw' | 'TrendingUp' | 'Handshake';
  tag: string;
  tag_en: string;
  name: string;
  name_en: string;
  message: string;
  message_en: string;
  for: string;
  for_en: string;
  values: string[];
  values_en: string[];
  highlight?: boolean;
  cta: string;
  cta_en: string;
}

export const plans: PlanDefinition[] = [
  {
    id: 'launch',
    icon: 'Rocket',
    tag: 'باقة التأسيس',
    tag_en: 'Launch Plan',
    name: 'Launch',
    name_en: 'Launch',
    message: 'مشروعك يستحق بداية تليق بيه. خلينا نبني حضورك الرقمي من الصفر.',
    message_en: 'Your project deserves a strong start. Let us build your digital presence from scratch.',
    for: 'للأنشطة التي لا تمتلك حضوراً رقمياً بعد',
    for_en: 'For businesses with no digital presence yet',
    values: [
      'بناء هوية بصرية (لوجو + بانر)',
      'إنشاء صفحات السوشيال ميديا وتحسينها',
      'تصميم محتوى يعكس شخصية علامتك',
      'خطة محتوى لبداية قوية',
      'تحديد الجمهور المستهدف والاستراتيجية',
      'الانطلاق بأسلوب احترافي من اليوم الأول',
    ],
    values_en: [
      'Visual identity (logo + banner)',
      'Social media pages setup & optimization',
      'Content design reflecting your brand personality',
      'Content plan for a strong launch',
      'Target audience & strategy definition',
      'Professional launch from day one',
    ],
    cta: 'ابدأ رحلتك مع سعي',
    cta_en: 'Start Your Journey with Saey',
  },
  {
    id: 'restart',
    icon: 'RefreshCw',
    tag: 'باقة إعادة الانطلاق',
    tag_en: 'Restart Plan',
    name: 'Restart',
    name_en: 'Restart',
    message: 'وجودك على السوشيال ميديا مش كفاية — المهم يكون ليك حضور يلفت الانتباه ويحقق قيمة.',
    message_en: 'Being on social media is not enough — what matters is a presence that stands out and delivers value.',
    for: 'للأنشطة التي تمتلك صفحات لكنها غير نشطة أو لا تحقق نتائج',
    for_en: 'For businesses with inactive pages or no real results',
    values: [
      'تحليل الحضور الرقمي الحالي وتشخيصه',
      'إعادة بناء استراتيجية المحتوى',
      'تطوير الهوية البصرية وتجديدها',
      'إعادة تفعيل الصفحات وتحسين ملفاتها',
      'محتوى إبداعي يستهدف جمهورك الحقيقي',
      'خطة تعافٍ وانطلاق جديد',
    ],
    values_en: [
      'Digital presence audit & diagnosis',
      'Content strategy rebuild',
      'Visual identity development & refresh',
      'Pages reactivation & profile optimization',
      'Creative content targeting your real audience',
      'Recovery & relaunch plan',
    ],
    cta: 'ابدأ من جديد مع سعي',
    cta_en: 'Restart with Saey',
  },
  {
    id: 'growth',
    icon: 'TrendingUp',
    tag: 'باقة النمو المستمر',
    tag_en: 'Growth Plan',
    name: 'Growth',
    name_en: 'Growth',
    message: 'إنت ركز في إدارة مشروعك، وإحنا نشتغل معاك على تطوير حضورك ونمو علامتك التجارية.',
    message_en: 'You focus on running your business — we work on growing your brand and digital presence.',
    for: 'للأنشطة التي تريد تسويقاً مستمراً وشريكاً يتولى التطوير الشهري',
    for_en: 'For businesses that want continuous marketing and monthly development',
    values: [
      'إدارة كاملة للحضور الرقمي شهرياً',
      'صناعة محتوى إبداعي متجدد باستمرار',
      'إعلانات ميتا مموّلة وحملات موجّهة',
      'تقارير أداء دورية وتحليل مستمر',
      'استراتيجية نمو متطورة شهر بشهر',
      'متابعة ومراجعة وتحسين مستمر',
    ],
    values_en: [
      'Full monthly digital presence management',
      'Continuously renewed creative content',
      'Meta Ads & targeted campaigns',
      'Periodic performance reports & analysis',
      'Advanced monthly growth strategy',
      'Ongoing monitoring, review & improvement',
    ],
    highlight: true,
    cta: 'انضم لعملاء سعي',
    cta_en: 'Join Saey Clients',
  },
  {
    id: 'partnership',
    icon: 'Handshake',
    tag: 'باقة الشراكة',
    tag_en: 'Partnership Plan',
    name: 'Partnership',
    name_en: 'Partnership',
    message: 'مش مجرد مقدم خدمة — إحنا شريك في رحلتك نحو نمو أكبر.',
    message_en: 'Not just a service provider — we are a partner in your journey toward greater growth.',
    for: 'للشركات والأنشطة التي تبحث عن شريك تسويقي طويل الأمد',
    for_en: 'For companies seeking a long-term marketing partner',
    values: [
      'شراكة استراتيجية تسويقية متكاملة',
      'تطوير الهوية والعلامة التجارية بشكل مستمر',
      'حلول رقمية متكاملة (تصميم + تطوير + تسويق)',
      'بناء حضور رقمي متعدد القنوات',
      'استشارات استراتيجية دورية',
      'مدير حساب مخصص وأولوية مطلقة',
    ],
    values_en: [
      'Integrated strategic marketing partnership',
      'Continuous brand & identity development',
      'Full digital solutions (design + dev + marketing)',
      'Multi-channel digital presence building',
      'Periodic strategic consultations',
      'Dedicated account manager & absolute priority',
    ],
    cta: 'ابدأ شراكتك مع سعي',
    cta_en: 'Start Your Partnership',
  },
];
