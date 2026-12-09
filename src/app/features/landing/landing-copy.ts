import type { SupportedLang } from '../../core/i18n/i18n';

/** Languages the public landing page is written in (export markets of Turkish machine builders). */
export const LANDING_LANGS = ['tr', 'en', 'de', 'fr', 'es', 'it', 'ar'] as const;
export type LandingLang = (typeof LANDING_LANGS)[number];

export function isLandingLang(value: unknown): value is LandingLang {
  return typeof value === 'string' && (LANDING_LANGS as readonly string[]).includes(value);
}

/** Number locale per language; Arabic keeps Latin digits so prices stay comparable. */
export const LANDING_NUMBER_LOCALE: Record<LandingLang, string> = {
  tr: 'tr-TR',
  en: 'en-GB',
  de: 'de-DE',
  fr: 'fr-FR',
  es: 'es-ES',
  it: 'it-IT',
  ar: 'ar-u-nu-latn',
};

/** Best landing language for a browser locale such as `de-AT`; null when none fits. */
export function landingLangFromLocale(locale: string | undefined | null): LandingLang | null {
  const base = (locale ?? '').toLowerCase().split('-')[0];
  return isLandingLang(base) ? base : null;
}

export type PlanKey = 'starter' | 'pro' | 'enterprise';

interface TitledText {
  readonly title: string;
  readonly text: string;
}

export interface LandingCopy {
  readonly seo: { readonly title: string; readonly description: string };
  readonly skip: string;
  readonly platform: string;
  readonly language: string;
  readonly nav: {
    readonly label: string;
    readonly modules: string;
    readonly matrix: string;
    readonly pricing: string;
    readonly how: string;
    readonly faq: string;
  };
  readonly login: string;
  readonly register: string;
  readonly goPanel: string;
  readonly themeLight: string;
  readonly themeDark: string;
  readonly hero: {
    readonly badge: string;
    readonly titleA: string;
    readonly titleB: string;
    readonly lead: string;
    readonly ctaTrial: string;
    readonly ctaPanel: string;
    readonly ctaPlans: string;
    readonly bullets: readonly string[];
    readonly stats: readonly { readonly value: string; readonly label: string }[];
  };
  readonly mock: {
    readonly aria: string;
    readonly live: string;
    readonly ceReady: string;
    readonly fullChain: string;
    readonly machines: string;
    readonly allCurrent: string;
    readonly doc: string;
    readonly signed: string;
    readonly riskTitle: string;
    readonly verified: string;
    readonly rows: readonly string[];
    readonly audit: string;
    readonly version: string;
  };
  readonly highlights: readonly TitledText[];
  readonly modules: {
    readonly eyebrow: string;
    readonly title: string;
    readonly lead: string;
    readonly items: readonly { readonly title: string; readonly text: string; readonly points: readonly string[] }[];
  };
  readonly pricing: {
    readonly eyebrow: string;
    readonly title: string;
    readonly lead: string;
    readonly monthly: string;
    readonly yearly: string;
    readonly save: string;
    readonly popular: string;
    readonly perMonth: string;
    readonly perYear: string;
    readonly vat: string;
    readonly monthlyEquivalent: string;
    readonly onRequest: string;
    readonly choose: string;
    readonly start: string;
    readonly trust: readonly string[];
    readonly plans: Record<PlanKey, { readonly name: string; readonly text: string; readonly features: readonly string[] }>;
  };
  readonly steps: { readonly eyebrow: string; readonly title: string; readonly items: readonly TitledText[] };
  readonly faq: {
    readonly eyebrow: string;
    readonly title: string;
    readonly items: readonly { readonly q: string; readonly a: string }[];
  };
  readonly cta: { readonly title: string; readonly lead: string; readonly register: string; readonly login: string };
  readonly footer: { readonly tagline: string; readonly version: string; readonly terms: string; readonly privacy: string };
}

const TR: LandingCopy = {
  seo: {
    title: 'Odivon MachineCE | Makine Emniyeti ve CE Uygunluk Platformu',
    description:
      '2006/42/EC ve AB 2023/1230 kapsamında makine envanteri, EN ISO 12100 risk değerlendirmesi, harmonize standart matrisi, teknik dosya ve AT uygunluk beyanlarını tek platformda yönetin.',
  },
  skip: 'İçeriğe geç',
  platform: '2006/42/EC & AB 2023/1230 Platformu',
  language: 'Dil',
  nav: {
    label: 'Sayfa bölümleri',
    modules: 'CE Modülleri',
    matrix: 'EN ISO 12100 Matrisi',
    pricing: 'Paketler & Fiyatlar',
    how: 'Nasıl Çalışır?',
    faq: 'SSS',
  },
  login: 'Giriş Yap',
  register: 'Üye Ol',
  goPanel: 'Operasyon Paneline Git',
  themeLight: 'Açık temaya geç',
  themeDark: 'Koyu temaya geç',
  hero: {
    badge: '2006/42/EC · AB 2023/1230 Makine Emniyeti & CE Uygunluk Bulutu',
    titleA: 'Risk analizinden AT uygunluk beyanına,',
    titleB: 'tek kanıt zinciri.',
    lead: 'Makine envanteri, EN ISO 12100 risk değerlendirme matrisi, harmonize standart eşleştirmesi, sürüm kontrollü teknik dosya ve AT uygunluk beyanlarını denetime hazır tek merkezden yönetin.',
    ctaTrial: '14 Gün Ücretsiz Deneyin',
    ctaPanel: 'Operasyon Merkezine Git',
    ctaPlans: 'Paketleri İncele',
    bullets: [
      'Kredi kartı gerekmez',
      'EN ISO 12100 otomatik risk skoru',
      'Değişmez denetim izi (Audit Trail)',
      '7 dilde tanıtım, ihracat uyumlu',
    ],
    stats: [
      { value: '6', label: 'CE modülü' },
      { value: '14', label: 'gün ücretsiz deneme' },
      { value: '7', label: 'dil desteği' },
    ],
  },
  mock: {
    aria: 'Odivon MachineCE canlı panel önizlemesi',
    live: 'CANLI TELEMETRİ',
    ceReady: 'CE Hazırlık',
    fullChain: 'Tam kanıt zinciri',
    machines: 'Makine & Hat',
    allCurrent: 'Tümü güncel',
    doc: 'AT Beyanı',
    signed: 'Dijital onaylı',
    riskTitle: 'EN ISO 12100 Risk Azaltım & Standart Uyumu',
    verified: 'PL d/e Doğrulandı',
    rows: [
      'EN ISO 12100 · Tehlike & Risk Analizi',
      'EN 60204-1 · Makine Elektrik Donanımı',
      'EN ISO 13849-1 · Emniyetle İlgili Kontrol Sistemleri',
    ],
    audit: 'CNC Abkant Pres #2 · Teknik Dosya Paketi İndirildi',
    version: 'Sürüm v4',
  },
  highlights: [
    { title: '2006/42/EC & 2023/1230', text: 'AB ve TR mevzuatına tam uyum' },
    { title: 'EN ISO 12100 Matrisi', text: 'Otomatik Şiddet × Olasılık skoru' },
    { title: 'Tek Tıkla Teknik Dosya', text: 'Denetime hazır kanıt paketi çıktısı' },
    { title: 'Rol Tabanlı Yetki (RBAC)', text: 'Mühendis, onaycı ve denetçi rolleri' },
  ],
  modules: {
    eyebrow: '6 TEMEL OPERASYON MODÜLÜ',
    title: 'Makine emniyeti yaşam döngüsünün tamamı tek platformda',
    lead: 'Dağınık Excel dosyalarına son verin; makine sicilinden AT uygunluk beyanına kadar her adımı sürüm kontrolüyle birbirine bağlayın.',
    items: [
      {
        title: 'Makine ve Hat Envanteri',
        text: 'Üretilen veya sahada işletilen tüm makineleri seri numarası, model, imalat yılı ve direktif kapsamıyla kayıt altına alın.',
        points: [
          '2006/42/EC ve AB 2023/1230 kapsam takibi',
          'Tesis, hol ve üretim hattı bazlı sicil',
          'Sürüm kontrollü revizyon geçmişi',
        ],
      },
      {
        title: 'EN ISO 12100 Risk Değerlendirmesi',
        text: 'Tehlikeleri tanımlayın, Şiddet (1–5) × Olasılık (1–5) matrisiyle risk skorunu otomatik hesaplayın ve koruyucu tedbirleri belgeleyin.',
        points: [
          'Otomatik Risk Skoru (Düşük / Orta / Yüksek)',
          '3 aşamalı koruyucu tedbir ve LOTO kaydı',
          'Artık (kalan) risk ve piktogram bildirimi',
        ],
      },
      {
        title: 'Harmonize Standart Matrisi',
        text: 'Makinenize uygulanan A, B ve C tipi harmonize standartları eşleştirin ve standart güncellemelerini kaçırmayın.',
        points: [
          'EN ISO 12100, EN 60204-1, EN ISO 13849-1',
          'Madde bazlı uygunluk doğrulaması',
          'Çoklu direktif (EMC, LVD, ATEX) eşleşmesi',
        ],
      },
      {
        title: 'Teknik Dosya Yönetimi',
        text: 'Devre şemaları, mukavemet hesapları, elektriksel test raporları ve kullanım kılavuzu referanslarını tek merkezde tutun.',
        points: [
          'Çizim (DWG) ve test raporu referansları',
          'Sürüm kontrollü teknik belge zinciri',
          'Eksik belge uyarı mekanizması',
        ],
      },
      {
        title: 'AT Uygunluk Beyanı (DoC) & PDF Motoru',
        text: 'Zorunlu onay alanları doğrulandığında resmî 2006/42/EC ve AB 2023/1230 AT Uygunluk Beyanı PDF çıktısını ve denetim paketini tek tıkla üretin.',
        points: [
          'Tek tıkla resmî A4 AT Uygunluk Beyanı PDF',
          'Teknik dosya şema/belge ekleri (PDF, DWG, Test)',
          'Excel / CSV toplu envanter içe ve dışa aktarımı',
        ],
      },
      {
        title: 'AI CE Mühendislik & Denetim Asistanı',
        text: 'Makine adını yazın; yapay zekâ C-tipi harmonize standartları, EN ISO 12100 tehlike analizini, PL seviyesini ve koruyucu tedbirleri otomatik üretsin.',
        points: [
          'Tek tıkla AI EN ISO 12100 risk & standart sihirbazı',
          'Fabrika portföyü AI denetim boşluk analizi',
          'AB 2023/1230 geçiş ve mevzuat soru-cevap danışmanı',
        ],
      },
    ],
  },
  pricing: {
    eyebrow: 'SAAS ABONELİK PAKETLERİ',
    title: 'Üretim ölçeğinize uygun şeffaf paketler',
    lead: 'Her paket 14 gün ücretsiz deneme ile başlar; kredi kartı gerekmez. Yıllık ödemede daha avantajlı fiyatlar.',
    monthly: 'Aylık',
    yearly: 'Yıllık',
    save: 'En fazla {pct} tasarruf',
    popular: 'En çok tercih edilen',
    perMonth: '/ ay',
    perYear: '/ yıl',
    vat: '+ KDV',
    monthlyEquivalent: 'Aylık {price} karşılığı',
    onRequest: 'Teklif alın',
    choose: 'Abonelik Panelinden Seç',
    start: '14 Gün Ücretsiz Başla',
    trust: ['Kredi kartı gerekmez', 'İstediğiniz zaman iptal', 'Güvenli ödeme altyapısı'],
    plans: {
      starter: {
        name: 'Başlangıç',
        text: 'Tek üretim tesisli KOBİ ve makine üreticileri için temel CE uyumu.',
        features: [
          '100 CE / Makine kaydı kapasitesi',
          '3 mühendis / kullanıcı hesabı',
          'EN ISO 12100 risk skoru hesaplama',
          'Standart matrisi ve teknik dosya',
          'Temel denetim raporu çıktısı',
        ],
      },
      pro: {
        name: 'Profesyonel',
        text: 'Çok tesisli fabrikalar, EN ISO 12100 risk matrisi ve gelişmiş CE raporlama.',
        features: [
          '1.500 CE / Makine kaydı kapasitesi',
          '15 mühendis / kullanıcı hesabı',
          'Gelişmiş CE teknik dosya kanıt paketi',
          'Rol tabanlı yetkilendirme (RBAC)',
          'Değişmez denetim izi (Audit Trail)',
        ],
      },
      enterprise: {
        name: 'Kurumsal',
        text: 'Kurumsal ölçekte sınırsız makine envanteri, denetim paketi ve öncelikli destek.',
        features: [
          'Sınırsız CE / Makine kaydı',
          'Sınırsız mühendis & denetçi kullanıcısı',
          'Tüm tesislerde çoklu dil ve RTL desteği',
          'Gelişmiş uyumluluk ve denetim paketi',
          'Öncelikli kurumsal mühendislik desteği',
        ],
      },
    },
  },
  steps: {
    eyebrow: 'NASIL ÇALIŞIR?',
    title: '3 adımda denetime hazır CE kanıt zinciri',
    items: [
      {
        title: 'Ücretsiz Hesabınızı Açın',
        text: '"Üye Ol" düğmesiyle 1 dakikada kuruluşunuzu ve üretim tesisinizi tanımlayın; 14 günlük deneme anında başlasın.',
      },
      {
        title: 'Makine ve Risk Analizini Girin',
        text: 'İlk makinenizi ekleyin, EN ISO 12100 tehlike matrisini ve uygulanan harmonize standartları kaydedin.',
      },
      {
        title: 'Teknik Dosya ve CE Beyanını Onaylayın',
        text: 'Kanıt belgelerini bağlayın, yetkili mühendis onayıyla AT uygunluk beyanını ve denetim paketini tek tıkla indirin.',
      },
    ],
  },
  faq: {
    eyebrow: 'SIKÇA SORULAN SORULAR',
    title: 'Merak edilenler',
    items: [
      {
        q: '14 günlük ücretsiz deneme nasıl işliyor?',
        a: 'Üye olduğunuzda kredi kartı bilgisi girmeden Profesyonel paket özellikleriyle 14 gün boyunca tüm modülleri kullanabilirsiniz.',
      },
      {
        q: 'Abonelik paketleri ve online ödeme hazır mı?',
        a: 'Evet. Çalışma alanı içindeki "Plan ve Abonelik" sayfasından Başlangıç, Profesyonel veya Kurumsal paketi aylık/yıllık seçerek güvenli ödeme altyapısıyla aboneliğinizi başlatabilirsiniz.',
      },
      {
        q: 'Ekibime farklı roller ve izinler tanımlayabilir miyim?',
        a: 'Evet. CE Baş Mühendisi, Risk Uzmanı, Kalite Onay Yöneticisi ve Denetçi (Salt Okunur) şablonlarını kullanabilir veya özel izin matrisi oluşturabilirsiniz.',
      },
      {
        q: 'Kayıtlarımız resmi denetimler için izlenebilir mi?',
        a: 'Evet. Her kayıt oluşturma, güncelleme, onaylama ve arşivleme işlemi sürüm numarası ve kullanıcı kimliğiyle değişmez denetim izine (Audit Trail) kaydedilir.',
      },
    ],
  },
  cta: {
    title: 'Makine CE ve teknik dosya süreçlerinizi bugün dijitalleştirin',
    lead: '14 gün boyunca tüm modülleri kredi kartı gerekmeden ücretsiz deneyin.',
    register: 'Hemen Ücretsiz Üye Ol',
    login: 'Giriş Yap',
  },
  footer: {
    tagline: 'Makine emniyeti, risk analizi ve CE teknik dosya platformu.',
    version: 'Sürüm',
    terms: 'Kullanım Koşulları',
    privacy: 'Gizlilik ve KVKK',
  },
};

const EN: LandingCopy = {
  seo: {
    title: 'Odivon MachineCE | Machine Safety & CE Conformity Platform',
    description:
      'Manage machine inventory, EN ISO 12100 risk assessments, harmonised standards, technical files and EC declarations of conformity under 2006/42/EC and EU 2023/1230 on one platform.',
  },
  skip: 'Skip to content',
  platform: '2006/42/EC & EU 2023/1230 Platform',
  language: 'Language',
  nav: {
    label: 'Page sections',
    modules: 'CE Modules',
    matrix: 'EN ISO 12100 Matrix',
    pricing: 'Plans & Pricing',
    how: 'How It Works',
    faq: 'FAQ',
  },
  login: 'Sign In',
  register: 'Sign Up',
  goPanel: 'Open Operations Panel',
  themeLight: 'Switch to light theme',
  themeDark: 'Switch to dark theme',
  hero: {
    badge: '2006/42/EC · EU 2023/1230 Machine Safety & CE Conformity Cloud',
    titleA: 'From risk assessment to EC declaration,',
    titleB: 'one chain of evidence.',
    lead: 'Manage your machine inventory, EN ISO 12100 risk matrix, harmonised standards mapping, version-controlled technical file and EC declarations of conformity from a single audit-ready hub.',
    ctaTrial: 'Start 14-Day Free Trial',
    ctaPanel: 'Open Operations Center',
    ctaPlans: 'View Plans',
    bullets: [
      'No credit card required',
      'Automatic EN ISO 12100 risk score',
      'Immutable audit trail',
      'Available in 7 languages, export-ready',
    ],
    stats: [
      { value: '6', label: 'CE modules' },
      { value: '14', label: 'day free trial' },
      { value: '7', label: 'languages' },
    ],
  },
  mock: {
    aria: 'Odivon MachineCE live dashboard preview',
    live: 'LIVE TELEMETRY',
    ceReady: 'CE Readiness',
    fullChain: 'Complete evidence chain',
    machines: 'Machines & Lines',
    allCurrent: 'All up to date',
    doc: 'EC Declarations',
    signed: 'Digitally approved',
    riskTitle: 'EN ISO 12100 Risk Reduction & Standards Compliance',
    verified: 'PL d/e Verified',
    rows: [
      'EN ISO 12100 · Hazard & Risk Analysis',
      'EN 60204-1 · Electrical Equipment of Machines',
      'EN ISO 13849-1 · Safety-Related Control Systems',
    ],
    audit: 'CNC Press Brake #2 · Technical File Package Downloaded',
    version: 'Version v4',
  },
  highlights: [
    { title: '2006/42/EC & 2023/1230', text: 'Full alignment with EU and Turkish law' },
    { title: 'EN ISO 12100 Matrix', text: 'Automatic severity × probability score' },
    { title: 'One-Click Technical File', text: 'Audit-ready evidence package export' },
    { title: 'Role-Based Access (RBAC)', text: 'Engineer, approver and auditor roles' },
  ],
  modules: {
    eyebrow: '6 CORE OPERATING MODULES',
    title: 'The entire machine safety lifecycle on one platform',
    lead: 'Leave scattered spreadsheets behind and link every step, from machine register to EC declaration, with full version control.',
    items: [
      {
        title: 'Machine & Line Inventory',
        text: 'Register every machine you build or operate with serial number, model, year of manufacture and directive scope.',
        points: [
          '2006/42/EC and EU 2023/1230 scope tracking',
          'Register by site, hall and production line',
          'Version-controlled revision history',
        ],
      },
      {
        title: 'EN ISO 12100 Risk Assessment',
        text: 'Identify hazards, calculate the risk score automatically with a severity (1–5) × probability (1–5) matrix and document protective measures.',
        points: [
          'Automatic risk score (Low / Medium / High)',
          '3-step protective measures and LOTO records',
          'Residual risk and pictogram notices',
        ],
      },
      {
        title: 'Harmonised Standards Matrix',
        text: 'Map the type A, B and C harmonised standards applied to your machine and never miss a standard update.',
        points: [
          'EN ISO 12100, EN 60204-1, EN ISO 13849-1',
          'Clause-by-clause conformity checks',
          'Multi-directive mapping (EMC, LVD, ATEX)',
        ],
      },
      {
        title: 'Technical File Management',
        text: 'Keep circuit diagrams, strength calculations, electrical test reports and instruction manual references in one place.',
        points: [
          'Drawing (DWG) and test report references',
          'Version-controlled document chain',
          'Missing document alerts',
        ],
      },
      {
        title: 'EC Declaration of Conformity & PDF Engine',
        text: 'Once mandatory approval fields are verified, generate the official 2006/42/EC and EU 2023/1230 declaration PDF and audit package in one click.',
        points: [
          'One-click official A4 EC declaration PDF',
          'Technical file attachments (PDF, DWG, test)',
          'Bulk Excel / CSV inventory import and export',
        ],
      },
      {
        title: 'AI CE Engineering & Audit Assistant',
        text: 'Type the machine name and let AI suggest type C harmonised standards, an EN ISO 12100 hazard analysis, the PL level and protective measures.',
        points: [
          'One-click AI risk & standards wizard',
          'AI audit gap analysis across your plant',
          'EU 2023/1230 transition and regulation Q&A',
        ],
      },
    ],
  },
  pricing: {
    eyebrow: 'SAAS SUBSCRIPTION PLANS',
    title: 'Transparent plans that fit your production scale',
    lead: 'Every plan starts with a 14-day free trial, no credit card required. Pay yearly and save more.',
    monthly: 'Monthly',
    yearly: 'Yearly',
    save: 'Save up to {pct}',
    popular: 'Most popular',
    perMonth: '/ month',
    perYear: '/ year',
    vat: '+ VAT',
    monthlyEquivalent: 'Equals {price} per month',
    onRequest: 'Contact us',
    choose: 'Choose in Billing',
    start: 'Start 14-Day Free Trial',
    trust: ['No credit card required', 'Cancel anytime', 'Secure payments'],
    plans: {
      starter: {
        name: 'Starter',
        text: 'Essential CE compliance for SMEs and machine builders with a single plant.',
        features: [
          'Up to 100 CE / machine records',
          '3 engineer / user accounts',
          'EN ISO 12100 risk scoring',
          'Standards matrix and technical file',
          'Basic audit report export',
        ],
      },
      pro: {
        name: 'Professional',
        text: 'Multi-site factories, EN ISO 12100 risk matrix and advanced CE reporting.',
        features: [
          'Up to 1,500 CE / machine records',
          '15 engineer / user accounts',
          'Advanced CE technical file evidence pack',
          'Role-based access control (RBAC)',
          'Immutable audit trail',
        ],
      },
      enterprise: {
        name: 'Enterprise',
        text: 'Unlimited machine inventory, audit package and priority support at enterprise scale.',
        features: [
          'Unlimited CE / machine records',
          'Unlimited engineers & auditors',
          'Multilingual and RTL support across all sites',
          'Advanced compliance and audit package',
          'Priority enterprise engineering support',
        ],
      },
    },
  },
  steps: {
    eyebrow: 'HOW IT WORKS',
    title: 'An audit-ready CE evidence chain in 3 steps',
    items: [
      {
        title: 'Create Your Free Account',
        text: 'Use "Sign Up" to set up your company and plant in one minute; your 14-day trial starts instantly.',
      },
      {
        title: 'Add Machines and Risk Assessments',
        text: 'Add your first machine, record the EN ISO 12100 hazard matrix and the harmonised standards you apply.',
      },
      {
        title: 'Approve the Technical File and CE Declaration',
        text: 'Link your evidence, get the authorised engineer’s approval and download the EC declaration and audit package in one click.',
      },
    ],
  },
  faq: {
    eyebrow: 'FREQUENTLY ASKED QUESTIONS',
    title: 'Good to know',
    items: [
      {
        q: 'How does the 14-day free trial work?',
        a: 'After signing up you can use every module with Professional plan features for 14 days, without entering any card details.',
      },
      {
        q: 'Are subscriptions and online payment available?',
        a: 'Yes. From the "Plan & Billing" page in your workspace you can pick Starter, Professional or Enterprise, monthly or yearly, and subscribe through our secure payment provider.',
      },
      {
        q: 'Can I give my team different roles and permissions?',
        a: 'Yes. Use the CE Lead Engineer, Risk Specialist, Quality Approver and Auditor (read-only) templates, or build your own permission matrix.',
      },
      {
        q: 'Are our records traceable for official audits?',
        a: 'Yes. Every create, update, approval and archive action is written to an immutable audit trail with a version number and user identity.',
      },
    ],
  },
  cta: {
    title: 'Digitise your machine CE and technical file processes today',
    lead: 'Try every module free for 14 days, no credit card required.',
    register: 'Sign Up Free',
    login: 'Sign In',
  },
  footer: {
    tagline: 'Machine safety, risk assessment and CE technical file platform.',
    version: 'Version',
    terms: 'Terms of Use',
    privacy: 'Privacy Policy',
  },
};

const DE: LandingCopy = {
  seo: {
    title: 'Odivon MachineCE | Plattform für Maschinensicherheit und CE-Konformität',
    description:
      'Maschineninventar, Risikobeurteilung nach EN ISO 12100, harmonisierte Normen, technische Unterlagen und EG-Konformitätserklärungen nach 2006/42/EG und EU 2023/1230 auf einer Plattform.',
  },
  skip: 'Zum Inhalt springen',
  platform: 'Plattform für 2006/42/EG & EU 2023/1230',
  language: 'Sprache',
  nav: {
    label: 'Seitenbereiche',
    modules: 'CE-Module',
    matrix: 'EN ISO 12100 Matrix',
    pricing: 'Pakete & Preise',
    how: 'So funktioniert’s',
    faq: 'FAQ',
  },
  login: 'Anmelden',
  register: 'Registrieren',
  goPanel: 'Zum Betriebs-Dashboard',
  themeLight: 'Helles Design',
  themeDark: 'Dunkles Design',
  hero: {
    badge: '2006/42/EG · EU 2023/1230 Cloud für Maschinensicherheit & CE-Konformität',
    titleA: 'Von der Risikobeurteilung bis zur EG-Konformitätserklärung,',
    titleB: 'eine lückenlose Nachweiskette.',
    lead: 'Verwalten Sie Maschineninventar, Risikomatrix nach EN ISO 12100, Zuordnung harmonisierter Normen, versionierte technische Unterlagen und EG-Konformitätserklärungen in einer auditfähigen Zentrale.',
    ctaTrial: '14 Tage kostenlos testen',
    ctaPanel: 'Zum Betriebszentrum',
    ctaPlans: 'Pakete ansehen',
    bullets: [
      'Keine Kreditkarte nötig',
      'Automatischer Risikoscore nach EN ISO 12100',
      'Unveränderlicher Prüfpfad',
      'In 7 Sprachen, exportbereit',
    ],
    stats: [
      { value: '6', label: 'CE-Module' },
      { value: '14', label: 'Tage gratis testen' },
      { value: '7', label: 'Sprachen' },
    ],
  },
  mock: {
    aria: 'Live-Vorschau des Odivon MachineCE Dashboards',
    live: 'LIVE-TELEMETRIE',
    ceReady: 'CE-Bereitschaft',
    fullChain: 'Vollständige Nachweiskette',
    machines: 'Maschinen & Linien',
    allCurrent: 'Alle aktuell',
    doc: 'EG-Erklärungen',
    signed: 'Digital freigegeben',
    riskTitle: 'Risikominderung nach EN ISO 12100 & Normenkonformität',
    verified: 'PL d/e verifiziert',
    rows: [
      'EN ISO 12100 · Gefährdungs- & Risikoanalyse',
      'EN 60204-1 · Elektrische Ausrüstung von Maschinen',
      'EN ISO 13849-1 · Sicherheitsbezogene Steuerungen',
    ],
    audit: 'CNC-Abkantpresse #2 · Technische Unterlagen heruntergeladen',
    version: 'Version v4',
  },
  highlights: [
    { title: '2006/42/EG & 2023/1230', text: 'Volle Übereinstimmung mit EU-Recht' },
    { title: 'EN ISO 12100 Matrix', text: 'Automatischer Score Schwere × Wahrscheinlichkeit' },
    { title: 'Technische Unterlagen per Klick', text: 'Auditfähiges Nachweispaket' },
    { title: 'Rollenbasierte Rechte (RBAC)', text: 'Ingenieur-, Freigabe- und Prüferrollen' },
  ],
  modules: {
    eyebrow: '6 KERNMODULE',
    title: 'Der gesamte Lebenszyklus der Maschinensicherheit auf einer Plattform',
    lead: 'Schluss mit verstreuten Excel-Dateien: Verknüpfen Sie jeden Schritt vom Maschinenregister bis zur EG-Erklärung mit Versionskontrolle.',
    items: [
      {
        title: 'Maschinen- & Linieninventar',
        text: 'Erfassen Sie alle gebauten oder betriebenen Maschinen mit Seriennummer, Modell, Baujahr und Richtlinienbezug.',
        points: [
          'Geltungsbereich 2006/42/EG und EU 2023/1230',
          'Register nach Werk, Halle und Fertigungslinie',
          'Versionierte Änderungshistorie',
        ],
      },
      {
        title: 'Risikobeurteilung nach EN ISO 12100',
        text: 'Gefährdungen erfassen, Risikoscore mit der Matrix Schwere (1–5) × Wahrscheinlichkeit (1–5) automatisch berechnen und Schutzmaßnahmen dokumentieren.',
        points: [
          'Automatischer Risikoscore (Niedrig / Mittel / Hoch)',
          '3-stufige Schutzmaßnahmen und LOTO-Protokoll',
          'Restrisiko und Piktogramm-Hinweise',
        ],
      },
      {
        title: 'Matrix harmonisierter Normen',
        text: 'Ordnen Sie die angewandten Typ-A-, B- und C-Normen Ihrer Maschine zu und verpassen Sie keine Normaktualisierung.',
        points: [
          'EN ISO 12100, EN 60204-1, EN ISO 13849-1',
          'Konformitätsprüfung je Abschnitt',
          'Mehrere Richtlinien (EMV, NSR, ATEX)',
        ],
      },
      {
        title: 'Technische Unterlagen',
        text: 'Schaltpläne, Festigkeitsberechnungen, elektrische Prüfberichte und Betriebsanleitungen zentral verwalten.',
        points: [
          'Zeichnungs- (DWG) und Prüfberichtsverweise',
          'Versionierte Dokumentenkette',
          'Warnung bei fehlenden Dokumenten',
        ],
      },
      {
        title: 'EG-Konformitätserklärung & PDF-Engine',
        text: 'Sobald die Pflichtfelder freigegeben sind, erzeugen Sie die offizielle Erklärung nach 2006/42/EG und EU 2023/1230 samt Auditpaket mit einem Klick.',
        points: [
          'Offizielle A4-EG-Erklärung als PDF per Klick',
          'Anhänge zur technischen Dokumentation (PDF, DWG, Prüfung)',
          'Inventar-Import und -Export per Excel / CSV',
        ],
      },
      {
        title: 'KI-Assistent für CE-Engineering & Audits',
        text: 'Maschinennamen eingeben: Die KI schlägt C-Normen, Gefährdungsanalyse nach EN ISO 12100, PL-Stufe und Schutzmaßnahmen vor.',
        points: [
          'KI-Assistent für Risiko & Normen per Klick',
          'KI-Lückenanalyse für Ihr gesamtes Werk',
          'Fragen & Antworten zum Übergang auf EU 2023/1230',
        ],
      },
    ],
  },
  pricing: {
    eyebrow: 'SAAS-ABONNEMENTS',
    title: 'Transparente Pakete passend zu Ihrer Fertigung',
    lead: 'Jedes Paket startet mit 14 Tagen kostenlosem Test, ohne Kreditkarte. Bei jährlicher Zahlung sparen Sie zusätzlich.',
    monthly: 'Monatlich',
    yearly: 'Jährlich',
    save: 'Bis zu {pct} sparen',
    popular: 'Am beliebtesten',
    perMonth: '/ Monat',
    perYear: '/ Jahr',
    vat: 'zzgl. MwSt.',
    monthlyEquivalent: 'Entspricht {price} pro Monat',
    onRequest: 'Auf Anfrage',
    choose: 'Im Abo-Bereich wählen',
    start: '14 Tage gratis starten',
    trust: ['Keine Kreditkarte nötig', 'Jederzeit kündbar', 'Sichere Zahlung'],
    plans: {
      starter: {
        name: 'Starter',
        text: 'CE-Grundkonformität für KMU und Maschinenbauer mit einem Werk.',
        features: [
          'Bis zu 100 CE-/Maschinendatensätze',
          '3 Ingenieur-/Benutzerkonten',
          'Risikoscore nach EN ISO 12100',
          'Normenmatrix und technische Unterlagen',
          'Einfacher Auditbericht',
        ],
      },
      pro: {
        name: 'Professional',
        text: 'Für Werke an mehreren Standorten, mit Risikomatrix und erweitertem CE-Reporting.',
        features: [
          'Bis zu 1.500 CE-/Maschinendatensätze',
          '15 Ingenieur-/Benutzerkonten',
          'Erweitertes CE-Nachweispaket',
          'Rollenbasierte Rechte (RBAC)',
          'Unveränderlicher Prüfpfad',
        ],
      },
      enterprise: {
        name: 'Enterprise',
        text: 'Unbegrenztes Maschineninventar, Auditpaket und priorisierter Support für Konzerne.',
        features: [
          'Unbegrenzte CE-/Maschinendatensätze',
          'Unbegrenzte Ingenieure & Prüfer',
          'Mehrsprachig mit RTL an allen Standorten',
          'Erweitertes Compliance- und Auditpaket',
          'Priorisierter Engineering-Support',
        ],
      },
    },
  },
  steps: {
    eyebrow: 'SO FUNKTIONIERT’S',
    title: 'In 3 Schritten zur auditfähigen CE-Nachweiskette',
    items: [
      {
        title: 'Kostenloses Konto anlegen',
        text: 'Über „Registrieren“ legen Sie Unternehmen und Werk in einer Minute an; der 14-tägige Test startet sofort.',
      },
      {
        title: 'Maschinen und Risiken erfassen',
        text: 'Erste Maschine anlegen, Gefährdungsmatrix nach EN ISO 12100 und angewandte Normen dokumentieren.',
      },
      {
        title: 'Unterlagen und CE-Erklärung freigeben',
        text: 'Nachweise verknüpfen, vom befugten Ingenieur freigeben lassen und EG-Erklärung samt Auditpaket herunterladen.',
      },
    ],
  },
  faq: {
    eyebrow: 'HÄUFIGE FRAGEN',
    title: 'Gut zu wissen',
    items: [
      {
        q: 'Wie funktioniert der 14-tägige kostenlose Test?',
        a: 'Nach der Registrierung nutzen Sie 14 Tage lang alle Module mit dem Funktionsumfang des Professional-Pakets, ganz ohne Kartendaten.',
      },
      {
        q: 'Sind Abonnements und Online-Zahlung verfügbar?',
        a: 'Ja. Auf der Seite „Abonnement“ im Arbeitsbereich wählen Sie Starter, Professional oder Enterprise, monatlich oder jährlich, und zahlen über unseren sicheren Zahlungsanbieter.',
      },
      {
        q: 'Kann ich meinem Team Rollen und Rechte zuweisen?',
        a: 'Ja. Nutzen Sie die Vorlagen CE-Leitingenieur, Risikospezialist, Qualitätsfreigabe und Prüfer (nur Lesen) oder eine eigene Rechtematrix.',
      },
      {
        q: 'Sind unsere Daten für Behördenaudits nachvollziehbar?',
        a: 'Ja. Jede Anlage, Änderung, Freigabe und Archivierung wird mit Versionsnummer und Benutzerkennung im unveränderlichen Prüfpfad gespeichert.',
      },
    ],
  },
  cta: {
    title: 'Digitalisieren Sie Ihre CE- und Dokumentationsprozesse noch heute',
    lead: 'Testen Sie alle Module 14 Tage kostenlos, ohne Kreditkarte.',
    register: 'Jetzt kostenlos registrieren',
    login: 'Anmelden',
  },
  footer: {
    tagline: 'Plattform für Maschinensicherheit, Risikobeurteilung und technische CE-Unterlagen.',
    version: 'Version',
    terms: 'Nutzungsbedingungen',
    privacy: 'Datenschutz',
  },
};

const FR: LandingCopy = {
  seo: {
    title: 'Odivon MachineCE | Plateforme de sécurité machines et de conformité CE',
    description:
      'Gérez inventaire machines, appréciation des risques EN ISO 12100, normes harmonisées, dossiers techniques et déclarations CE de conformité selon 2006/42/CE et UE 2023/1230 sur une seule plateforme.',
  },
  skip: 'Aller au contenu',
  platform: 'Plateforme 2006/42/CE & UE 2023/1230',
  language: 'Langue',
  nav: {
    label: 'Sections de la page',
    modules: 'Modules CE',
    matrix: 'Matrice EN ISO 12100',
    pricing: 'Offres & Tarifs',
    how: 'Fonctionnement',
    faq: 'FAQ',
  },
  login: 'Connexion',
  register: 'Inscription',
  goPanel: 'Ouvrir le tableau de bord',
  themeLight: 'Passer au thème clair',
  themeDark: 'Passer au thème sombre',
  hero: {
    badge: '2006/42/CE · UE 2023/1230 Cloud sécurité machines & conformité CE',
    titleA: 'De l’appréciation des risques à la déclaration CE,',
    titleB: 'une seule chaîne de preuves.',
    lead: 'Gérez l’inventaire machines, la matrice de risques EN ISO 12100, la correspondance des normes harmonisées, le dossier technique versionné et les déclarations CE de conformité depuis un hub prêt pour l’audit.',
    ctaTrial: 'Essai gratuit de 14 jours',
    ctaPanel: 'Ouvrir le centre d’opérations',
    ctaPlans: 'Voir les offres',
    bullets: [
      'Sans carte bancaire',
      'Score de risque EN ISO 12100 automatique',
      'Piste d’audit infalsifiable',
      'Disponible en 7 langues, prêt pour l’export',
    ],
    stats: [
      { value: '6', label: 'modules CE' },
      { value: '14', label: 'jours d’essai gratuit' },
      { value: '7', label: 'langues' },
    ],
  },
  mock: {
    aria: 'Aperçu en direct du tableau de bord Odivon MachineCE',
    live: 'TÉLÉMÉTRIE EN DIRECT',
    ceReady: 'Préparation CE',
    fullChain: 'Chaîne de preuves complète',
    machines: 'Machines & lignes',
    allCurrent: 'Tout est à jour',
    doc: 'Déclarations CE',
    signed: 'Approuvées numériquement',
    riskTitle: 'Réduction des risques EN ISO 12100 & conformité aux normes',
    verified: 'PL d/e vérifié',
    rows: [
      'EN ISO 12100 · Analyse des phénomènes dangereux',
      'EN 60204-1 · Équipement électrique des machines',
      'EN ISO 13849-1 · Parties des systèmes de commande relatives à la sécurité',
    ],
    audit: 'Presse plieuse CNC #2 · Dossier technique téléchargé',
    version: 'Version v4',
  },
  highlights: [
    { title: '2006/42/CE & 2023/1230', text: 'Pleine conformité à la réglementation UE' },
    { title: 'Matrice EN ISO 12100', text: 'Score gravité × probabilité automatique' },
    { title: 'Dossier technique en un clic', text: 'Pack de preuves prêt pour l’audit' },
    { title: 'Accès par rôles (RBAC)', text: 'Rôles ingénieur, approbateur et auditeur' },
  ],
  modules: {
    eyebrow: '6 MODULES ESSENTIELS',
    title: 'Tout le cycle de vie de la sécurité machines sur une seule plateforme',
    lead: 'Fini les fichiers Excel dispersés : reliez chaque étape, du registre machines à la déclaration CE, avec un contrôle de version complet.',
    items: [
      {
        title: 'Inventaire machines & lignes',
        text: 'Enregistrez chaque machine fabriquée ou exploitée avec numéro de série, modèle, année de fabrication et champ d’application.',
        points: [
          'Suivi du périmètre 2006/42/CE et UE 2023/1230',
          'Registre par site, atelier et ligne de production',
          'Historique des révisions versionné',
        ],
      },
      {
        title: 'Appréciation des risques EN ISO 12100',
        text: 'Identifiez les phénomènes dangereux, calculez automatiquement le score avec la matrice gravité (1–5) × probabilité (1–5) et documentez les mesures de protection.',
        points: [
          'Score de risque automatique (faible / moyen / élevé)',
          'Mesures de protection en 3 étapes et consignation LOTO',
          'Risques résiduels et pictogrammes',
        ],
      },
      {
        title: 'Matrice des normes harmonisées',
        text: 'Associez les normes de type A, B et C appliquées à votre machine et ne manquez aucune mise à jour.',
        points: [
          'EN ISO 12100, EN 60204-1, EN ISO 13849-1',
          'Vérification de conformité article par article',
          'Correspondance multi-directives (CEM, DBT, ATEX)',
        ],
      },
      {
        title: 'Gestion du dossier technique',
        text: 'Centralisez schémas électriques, calculs de résistance, rapports d’essais et références des notices d’instructions.',
        points: [
          'Références de plans (DWG) et rapports d’essais',
          'Chaîne documentaire versionnée',
          'Alertes de documents manquants',
        ],
      },
      {
        title: 'Déclaration CE de conformité & moteur PDF',
        text: 'Une fois les champs d’approbation validés, générez en un clic la déclaration officielle 2006/42/CE et UE 2023/1230 et le pack d’audit.',
        points: [
          'Déclaration CE officielle A4 en PDF en un clic',
          'Pièces jointes du dossier (PDF, DWG, essais)',
          'Import et export d’inventaire Excel / CSV',
        ],
      },
      {
        title: 'Assistant IA ingénierie CE & audit',
        text: 'Saisissez le nom de la machine : l’IA propose les normes de type C, l’analyse EN ISO 12100, le niveau PL et les mesures de protection.',
        points: [
          'Assistant IA risques & normes en un clic',
          'Analyse IA des écarts d’audit de l’usine',
          'Questions-réponses sur la transition UE 2023/1230',
        ],
      },
    ],
  },
  pricing: {
    eyebrow: 'ABONNEMENTS SAAS',
    title: 'Des offres transparentes adaptées à votre production',
    lead: 'Chaque offre commence par 14 jours d’essai gratuit, sans carte bancaire. Le paiement annuel est plus avantageux.',
    monthly: 'Mensuel',
    yearly: 'Annuel',
    save: 'Jusqu’à {pct} d’économie',
    popular: 'Le plus choisi',
    perMonth: '/ mois',
    perYear: '/ an',
    vat: 'HT',
    monthlyEquivalent: 'Soit {price} par mois',
    onRequest: 'Sur devis',
    choose: 'Choisir dans l’abonnement',
    start: 'Essai gratuit de 14 jours',
    trust: ['Sans carte bancaire', 'Résiliable à tout moment', 'Paiement sécurisé'],
    plans: {
      starter: {
        name: 'Essentiel',
        text: 'Conformité CE de base pour PME et constructeurs disposant d’un seul site.',
        features: [
          'Jusqu’à 100 fiches CE / machines',
          '3 comptes ingénieur / utilisateur',
          'Score de risque EN ISO 12100',
          'Matrice des normes et dossier technique',
          'Rapport d’audit de base',
        ],
      },
      pro: {
        name: 'Professionnel',
        text: 'Usines multi-sites, matrice de risques EN ISO 12100 et reporting CE avancé.',
        features: [
          'Jusqu’à 1 500 fiches CE / machines',
          '15 comptes ingénieur / utilisateur',
          'Pack de preuves CE avancé',
          'Contrôle d’accès par rôles (RBAC)',
          'Piste d’audit infalsifiable',
        ],
      },
      enterprise: {
        name: 'Entreprise',
        text: 'Inventaire illimité, pack d’audit et support prioritaire à l’échelle du groupe.',
        features: [
          'Fiches CE / machines illimitées',
          'Ingénieurs & auditeurs illimités',
          'Multilingue et RTL sur tous les sites',
          'Pack conformité et audit avancé',
          'Support ingénierie prioritaire',
        ],
      },
    },
  },
  steps: {
    eyebrow: 'FONCTIONNEMENT',
    title: 'Une chaîne de preuves CE prête pour l’audit en 3 étapes',
    items: [
      {
        title: 'Créez votre compte gratuit',
        text: 'Avec « Inscription », déclarez votre entreprise et votre site en une minute ; l’essai de 14 jours démarre aussitôt.',
      },
      {
        title: 'Ajoutez machines et analyses de risques',
        text: 'Ajoutez votre première machine, saisissez la matrice EN ISO 12100 et les normes harmonisées appliquées.',
      },
      {
        title: 'Validez dossier technique et déclaration CE',
        text: 'Reliez les preuves, obtenez l’approbation de l’ingénieur habilité et téléchargez la déclaration CE et le pack d’audit.',
      },
    ],
  },
  faq: {
    eyebrow: 'QUESTIONS FRÉQUENTES',
    title: 'Bon à savoir',
    items: [
      {
        q: 'Comment fonctionne l’essai gratuit de 14 jours ?',
        a: 'Après inscription, vous utilisez tous les modules avec les fonctions de l’offre Professionnel pendant 14 jours, sans saisir de carte.',
      },
      {
        q: 'Les abonnements et le paiement en ligne sont-ils disponibles ?',
        a: 'Oui. Depuis la page « Abonnement » de votre espace, choisissez Essentiel, Professionnel ou Entreprise, au mois ou à l’année, avec un paiement sécurisé.',
      },
      {
        q: 'Puis-je attribuer des rôles et droits à mon équipe ?',
        a: 'Oui. Utilisez les modèles Ingénieur CE principal, Spécialiste risques, Approbateur qualité et Auditeur (lecture seule), ou créez votre propre matrice de droits.',
      },
      {
        q: 'Nos enregistrements sont-ils traçables pour les audits officiels ?',
        a: 'Oui. Chaque création, modification, approbation et archivage est inscrit dans une piste d’audit infalsifiable avec numéro de version et identité de l’utilisateur.',
      },
    ],
  },
  cta: {
    title: 'Digitalisez dès aujourd’hui vos processus CE et dossiers techniques',
    lead: 'Essayez tous les modules gratuitement pendant 14 jours, sans carte bancaire.',
    register: 'Inscription gratuite',
    login: 'Connexion',
  },
  footer: {
    tagline: 'Plateforme de sécurité machines, d’appréciation des risques et de dossiers techniques CE.',
    version: 'Version',
    terms: 'Conditions d’utilisation',
    privacy: 'Confidentialité',
  },
};

const ES: LandingCopy = {
  seo: {
    title: 'Odivon MachineCE | Plataforma de seguridad de máquinas y conformidad CE',
    description:
      'Gestione inventario de máquinas, evaluación de riesgos EN ISO 12100, normas armonizadas, expedientes técnicos y declaraciones CE de conformidad según 2006/42/CE y UE 2023/1230 en una sola plataforma.',
  },
  skip: 'Ir al contenido',
  platform: 'Plataforma 2006/42/CE y UE 2023/1230',
  language: 'Idioma',
  nav: {
    label: 'Secciones de la página',
    modules: 'Módulos CE',
    matrix: 'Matriz EN ISO 12100',
    pricing: 'Planes y precios',
    how: 'Cómo funciona',
    faq: 'FAQ',
  },
  login: 'Iniciar sesión',
  register: 'Registrarse',
  goPanel: 'Ir al panel de operaciones',
  themeLight: 'Cambiar a tema claro',
  themeDark: 'Cambiar a tema oscuro',
  hero: {
    badge: '2006/42/CE · UE 2023/1230 Nube de seguridad de máquinas y conformidad CE',
    titleA: 'De la evaluación de riesgos a la declaración CE,',
    titleB: 'una única cadena de evidencias.',
    lead: 'Gestione el inventario de máquinas, la matriz de riesgos EN ISO 12100, las normas armonizadas, el expediente técnico con control de versiones y las declaraciones CE desde un centro listo para auditorías.',
    ctaTrial: 'Prueba gratis 14 días',
    ctaPanel: 'Ir al centro de operaciones',
    ctaPlans: 'Ver planes',
    bullets: [
      'Sin tarjeta de crédito',
      'Puntuación de riesgo EN ISO 12100 automática',
      'Registro de auditoría inalterable',
      'En 7 idiomas, listo para exportar',
    ],
    stats: [
      { value: '6', label: 'módulos CE' },
      { value: '14', label: 'días de prueba gratis' },
      { value: '7', label: 'idiomas' },
    ],
  },
  mock: {
    aria: 'Vista previa en vivo del panel de Odivon MachineCE',
    live: 'TELEMETRÍA EN VIVO',
    ceReady: 'Preparación CE',
    fullChain: 'Cadena de evidencias completa',
    machines: 'Máquinas y líneas',
    allCurrent: 'Todo al día',
    doc: 'Declaraciones CE',
    signed: 'Aprobadas digitalmente',
    riskTitle: 'Reducción de riesgos EN ISO 12100 y conformidad con normas',
    verified: 'PL d/e verificado',
    rows: [
      'EN ISO 12100 · Análisis de peligros y riesgos',
      'EN 60204-1 · Equipo eléctrico de las máquinas',
      'EN ISO 13849-1 · Sistemas de mando relativos a la seguridad',
    ],
    audit: 'Plegadora CNC #2 · Expediente técnico descargado',
    version: 'Versión v4',
  },
  highlights: [
    { title: '2006/42/CE y 2023/1230', text: 'Plena conformidad con la normativa UE' },
    { title: 'Matriz EN ISO 12100', text: 'Puntuación gravedad × probabilidad automática' },
    { title: 'Expediente técnico en un clic', text: 'Paquete de evidencias listo para auditoría' },
    { title: 'Acceso por roles (RBAC)', text: 'Roles de ingeniero, aprobador y auditor' },
  ],
  modules: {
    eyebrow: '6 MÓDULOS PRINCIPALES',
    title: 'Todo el ciclo de vida de la seguridad de máquinas en una plataforma',
    lead: 'Olvídese de las hojas de cálculo dispersas y conecte cada paso, del registro de máquinas a la declaración CE, con control de versiones.',
    items: [
      {
        title: 'Inventario de máquinas y líneas',
        text: 'Registre cada máquina fabricada u operada con número de serie, modelo, año de fabricación y alcance de la directiva.',
        points: [
          'Seguimiento del alcance 2006/42/CE y UE 2023/1230',
          'Registro por planta, nave y línea de producción',
          'Historial de revisiones versionado',
        ],
      },
      {
        title: 'Evaluación de riesgos EN ISO 12100',
        text: 'Identifique peligros, calcule automáticamente el riesgo con la matriz gravedad (1–5) × probabilidad (1–5) y documente las medidas de protección.',
        points: [
          'Puntuación automática (bajo / medio / alto)',
          'Medidas de protección en 3 pasos y registro LOTO',
          'Riesgo residual y pictogramas',
        ],
      },
      {
        title: 'Matriz de normas armonizadas',
        text: 'Asocie las normas armonizadas de tipo A, B y C aplicadas a su máquina y no se pierda ninguna actualización.',
        points: [
          'EN ISO 12100, EN 60204-1, EN ISO 13849-1',
          'Verificación de conformidad por apartado',
          'Varias directivas (CEM, BT, ATEX)',
        ],
      },
      {
        title: 'Gestión del expediente técnico',
        text: 'Centralice esquemas eléctricos, cálculos de resistencia, informes de ensayos eléctricos y referencias del manual de instrucciones.',
        points: [
          'Referencias de planos (DWG) e informes de ensayo',
          'Cadena documental con control de versiones',
          'Avisos de documentos faltantes',
        ],
      },
      {
        title: 'Declaración CE de conformidad y motor PDF',
        text: 'Al validar los campos de aprobación obligatorios, genere en un clic la declaración oficial 2006/42/CE y UE 2023/1230 y el paquete de auditoría.',
        points: [
          'Declaración CE oficial A4 en PDF en un clic',
          'Anexos del expediente (PDF, DWG, ensayos)',
          'Importación y exportación masiva Excel / CSV',
        ],
      },
      {
        title: 'Asistente IA de ingeniería CE y auditoría',
        text: 'Escriba el nombre de la máquina y la IA propondrá normas de tipo C, el análisis EN ISO 12100, el nivel PL y las medidas de protección.',
        points: [
          'Asistente IA de riesgos y normas en un clic',
          'Análisis IA de brechas de auditoría en planta',
          'Preguntas y respuestas sobre la transición a UE 2023/1230',
        ],
      },
    ],
  },
  pricing: {
    eyebrow: 'PLANES DE SUSCRIPCIÓN SAAS',
    title: 'Planes transparentes a la medida de su producción',
    lead: 'Todos los planes empiezan con 14 días de prueba gratis, sin tarjeta. El pago anual es más ventajoso.',
    monthly: 'Mensual',
    yearly: 'Anual',
    save: 'Ahorre hasta un {pct}',
    popular: 'El más elegido',
    perMonth: '/ mes',
    perYear: '/ año',
    vat: '+ IVA',
    monthlyEquivalent: 'Equivale a {price} al mes',
    onRequest: 'Consúltenos',
    choose: 'Elegir en suscripción',
    start: 'Empezar prueba de 14 días',
    trust: ['Sin tarjeta de crédito', 'Cancele cuando quiera', 'Pago seguro'],
    plans: {
      starter: {
        name: 'Inicial',
        text: 'Conformidad CE básica para pymes y fabricantes de máquinas con una sola planta.',
        features: [
          'Hasta 100 registros CE / máquinas',
          '3 cuentas de ingeniero / usuario',
          'Puntuación de riesgo EN ISO 12100',
          'Matriz de normas y expediente técnico',
          'Informe de auditoría básico',
        ],
      },
      pro: {
        name: 'Profesional',
        text: 'Fábricas con varias plantas, matriz de riesgos EN ISO 12100 e informes CE avanzados.',
        features: [
          'Hasta 1.500 registros CE / máquinas',
          '15 cuentas de ingeniero / usuario',
          'Paquete avanzado de evidencias CE',
          'Control de acceso por roles (RBAC)',
          'Registro de auditoría inalterable',
        ],
      },
      enterprise: {
        name: 'Empresa',
        text: 'Inventario ilimitado, paquete de auditoría y soporte prioritario a escala corporativa.',
        features: [
          'Registros CE / máquinas ilimitados',
          'Ingenieros y auditores ilimitados',
          'Multilingüe y RTL en todas las plantas',
          'Paquete avanzado de cumplimiento y auditoría',
          'Soporte de ingeniería prioritario',
        ],
      },
    },
  },
  steps: {
    eyebrow: 'CÓMO FUNCIONA',
    title: 'Una cadena de evidencias CE lista para auditoría en 3 pasos',
    items: [
      {
        title: 'Cree su cuenta gratuita',
        text: 'Con «Registrarse» defina su empresa y su planta en un minuto; la prueba de 14 días empieza al instante.',
      },
      {
        title: 'Añada máquinas y evaluaciones de riesgo',
        text: 'Añada su primera máquina y registre la matriz de peligros EN ISO 12100 y las normas armonizadas aplicadas.',
      },
      {
        title: 'Apruebe el expediente y la declaración CE',
        text: 'Vincule las evidencias, obtenga la aprobación del ingeniero autorizado y descargue la declaración CE y el paquete de auditoría.',
      },
    ],
  },
  faq: {
    eyebrow: 'PREGUNTAS FRECUENTES',
    title: 'Lo que conviene saber',
    items: [
      {
        q: '¿Cómo funciona la prueba gratuita de 14 días?',
        a: 'Tras registrarse puede usar todos los módulos con las funciones del plan Profesional durante 14 días, sin introducir ninguna tarjeta.',
      },
      {
        q: '¿Están disponibles las suscripciones y el pago en línea?',
        a: 'Sí. En la página «Suscripción» de su espacio de trabajo elija Inicial, Profesional o Empresa, mensual o anual, con pago seguro.',
      },
      {
        q: '¿Puedo asignar roles y permisos a mi equipo?',
        a: 'Sí. Use las plantillas Ingeniero jefe CE, Especialista en riesgos, Aprobador de calidad y Auditor (solo lectura) o cree su propia matriz de permisos.',
      },
      {
        q: '¿Nuestros registros son trazables para auditorías oficiales?',
        a: 'Sí. Cada alta, modificación, aprobación y archivado queda en un registro de auditoría inalterable con número de versión e identidad del usuario.',
      },
    ],
  },
  cta: {
    title: 'Digitalice hoy sus procesos CE y de expediente técnico',
    lead: 'Pruebe todos los módulos gratis durante 14 días, sin tarjeta de crédito.',
    register: 'Regístrese gratis',
    login: 'Iniciar sesión',
  },
  footer: {
    tagline: 'Plataforma de seguridad de máquinas, evaluación de riesgos y expedientes técnicos CE.',
    version: 'Versión',
    terms: 'Condiciones de uso',
    privacy: 'Privacidad',
  },
};

const IT: LandingCopy = {
  seo: {
    title: 'Odivon MachineCE | Piattaforma per sicurezza macchine e conformità CE',
    description:
      'Gestisci inventario macchine, valutazione dei rischi EN ISO 12100, norme armonizzate, fascicoli tecnici e dichiarazioni CE di conformità secondo 2006/42/CE e UE 2023/1230 in un’unica piattaforma.',
  },
  skip: 'Vai al contenuto',
  platform: 'Piattaforma 2006/42/CE e UE 2023/1230',
  language: 'Lingua',
  nav: {
    label: 'Sezioni della pagina',
    modules: 'Moduli CE',
    matrix: 'Matrice EN ISO 12100',
    pricing: 'Piani e prezzi',
    how: 'Come funziona',
    faq: 'FAQ',
  },
  login: 'Accedi',
  register: 'Registrati',
  goPanel: 'Vai al pannello operativo',
  themeLight: 'Passa al tema chiaro',
  themeDark: 'Passa al tema scuro',
  hero: {
    badge: '2006/42/CE · UE 2023/1230 Cloud per sicurezza macchine e conformità CE',
    titleA: 'Dalla valutazione dei rischi alla dichiarazione CE,',
    titleB: 'un’unica catena di evidenze.',
    lead: 'Gestisci inventario macchine, matrice dei rischi EN ISO 12100, associazione delle norme armonizzate, fascicolo tecnico versionato e dichiarazioni CE da un unico centro pronto per gli audit.',
    ctaTrial: 'Prova gratis per 14 giorni',
    ctaPanel: 'Vai al centro operativo',
    ctaPlans: 'Scopri i piani',
    bullets: [
      'Nessuna carta di credito',
      'Punteggio di rischio EN ISO 12100 automatico',
      'Audit trail immutabile',
      'Disponibile in 7 lingue, pronto per l’export',
    ],
    stats: [
      { value: '6', label: 'moduli CE' },
      { value: '14', label: 'giorni di prova gratis' },
      { value: '7', label: 'lingue' },
    ],
  },
  mock: {
    aria: 'Anteprima live del pannello Odivon MachineCE',
    live: 'TELEMETRIA LIVE',
    ceReady: 'Prontezza CE',
    fullChain: 'Catena di evidenze completa',
    machines: 'Macchine e linee',
    allCurrent: 'Tutto aggiornato',
    doc: 'Dichiarazioni CE',
    signed: 'Approvate digitalmente',
    riskTitle: 'Riduzione dei rischi EN ISO 12100 e conformità alle norme',
    verified: 'PL d/e verificato',
    rows: [
      'EN ISO 12100 · Analisi di pericoli e rischi',
      'EN 60204-1 · Equipaggiamento elettrico delle macchine',
      'EN ISO 13849-1 · Parti dei sistemi di comando legate alla sicurezza',
    ],
    audit: 'Pressa piegatrice CNC #2 · Fascicolo tecnico scaricato',
    version: 'Versione v4',
  },
  highlights: [
    { title: '2006/42/CE e 2023/1230', text: 'Piena conformità alla normativa UE' },
    { title: 'Matrice EN ISO 12100', text: 'Punteggio gravità × probabilità automatico' },
    { title: 'Fascicolo tecnico in un clic', text: 'Pacchetto di evidenze pronto per l’audit' },
    { title: 'Accesso per ruoli (RBAC)', text: 'Ruoli ingegnere, approvatore e auditor' },
  ],
  modules: {
    eyebrow: '6 MODULI PRINCIPALI',
    title: 'L’intero ciclo di vita della sicurezza macchine in un’unica piattaforma',
    lead: 'Basta file Excel sparsi: collega ogni passaggio, dal registro macchine alla dichiarazione CE, con controllo delle versioni.',
    items: [
      {
        title: 'Inventario macchine e linee',
        text: 'Registra ogni macchina prodotta o utilizzata con numero di serie, modello, anno di fabbricazione e ambito della direttiva.',
        points: [
          'Monitoraggio ambito 2006/42/CE e UE 2023/1230',
          'Registro per stabilimento, reparto e linea',
          'Storico delle revisioni versionato',
        ],
      },
      {
        title: 'Valutazione dei rischi EN ISO 12100',
        text: 'Identifica i pericoli, calcola automaticamente il rischio con la matrice gravità (1–5) × probabilità (1–5) e documenta le misure di protezione.',
        points: [
          'Punteggio automatico (basso / medio / alto)',
          'Misure di protezione in 3 fasi e registro LOTO',
          'Rischio residuo e pittogrammi',
        ],
      },
      {
        title: 'Matrice delle norme armonizzate',
        text: 'Associa le norme armonizzate di tipo A, B e C applicate alla tua macchina e non perdere alcun aggiornamento.',
        points: [
          'EN ISO 12100, EN 60204-1, EN ISO 13849-1',
          'Verifica di conformità punto per punto',
          'Più direttive (EMC, BT, ATEX)',
        ],
      },
      {
        title: 'Gestione del fascicolo tecnico',
        text: 'Centralizza schemi elettrici, calcoli di resistenza, rapporti di prova elettrica e riferimenti al manuale d’istruzioni.',
        points: [
          'Riferimenti a disegni (DWG) e rapporti di prova',
          'Catena documentale versionata',
          'Avvisi per documenti mancanti',
        ],
      },
      {
        title: 'Dichiarazione CE di conformità e motore PDF',
        text: 'Convalidati i campi di approvazione obbligatori, genera in un clic la dichiarazione ufficiale 2006/42/CE e UE 2023/1230 e il pacchetto audit.',
        points: [
          'Dichiarazione CE ufficiale A4 in PDF in un clic',
          'Allegati del fascicolo (PDF, DWG, prove)',
          'Import ed export inventario Excel / CSV',
        ],
      },
      {
        title: 'Assistente IA per ingegneria CE e audit',
        text: 'Scrivi il nome della macchina: l’IA propone norme di tipo C, analisi EN ISO 12100, livello PL e misure di protezione.',
        points: [
          'Procedura guidata IA rischi e norme in un clic',
          'Analisi IA delle lacune di audit dello stabilimento',
          'Domande e risposte sulla transizione UE 2023/1230',
        ],
      },
    ],
  },
  pricing: {
    eyebrow: 'PIANI IN ABBONAMENTO SAAS',
    title: 'Piani trasparenti per ogni scala produttiva',
    lead: 'Ogni piano inizia con 14 giorni di prova gratuita, senza carta di credito. Il pagamento annuale è più conveniente.',
    monthly: 'Mensile',
    yearly: 'Annuale',
    save: 'Risparmi fino al {pct}',
    popular: 'Il più scelto',
    perMonth: '/ mese',
    perYear: '/ anno',
    vat: '+ IVA',
    monthlyEquivalent: 'Pari a {price} al mese',
    onRequest: 'Su richiesta',
    choose: 'Scegli in abbonamento',
    start: 'Inizia la prova di 14 giorni',
    trust: ['Nessuna carta di credito', 'Disdici quando vuoi', 'Pagamenti sicuri'],
    plans: {
      starter: {
        name: 'Base',
        text: 'Conformità CE essenziale per PMI e costruttori di macchine con un solo stabilimento.',
        features: [
          'Fino a 100 schede CE / macchine',
          '3 account ingegnere / utente',
          'Punteggio di rischio EN ISO 12100',
          'Matrice delle norme e fascicolo tecnico',
          'Report di audit di base',
        ],
      },
      pro: {
        name: 'Professional',
        text: 'Stabilimenti multipli, matrice dei rischi EN ISO 12100 e reportistica CE avanzata.',
        features: [
          'Fino a 1.500 schede CE / macchine',
          '15 account ingegnere / utente',
          'Pacchetto avanzato di evidenze CE',
          'Controllo accessi per ruoli (RBAC)',
          'Audit trail immutabile',
        ],
      },
      enterprise: {
        name: 'Enterprise',
        text: 'Inventario illimitato, pacchetto audit e supporto prioritario su scala aziendale.',
        features: [
          'Schede CE / macchine illimitate',
          'Ingegneri e auditor illimitati',
          'Multilingua e RTL in tutti gli stabilimenti',
          'Pacchetto avanzato conformità e audit',
          'Supporto ingegneristico prioritario',
        ],
      },
    },
  },
  steps: {
    eyebrow: 'COME FUNZIONA',
    title: 'Una catena di evidenze CE pronta per l’audit in 3 passi',
    items: [
      {
        title: 'Crea il tuo account gratuito',
        text: 'Con «Registrati» definisci azienda e stabilimento in un minuto; la prova di 14 giorni parte subito.',
      },
      {
        title: 'Inserisci macchine e valutazioni dei rischi',
        text: 'Aggiungi la prima macchina e registra la matrice dei pericoli EN ISO 12100 e le norme armonizzate applicate.',
      },
      {
        title: 'Approva fascicolo tecnico e dichiarazione CE',
        text: 'Collega le evidenze, ottieni l’approvazione dell’ingegnere autorizzato e scarica dichiarazione CE e pacchetto audit.',
      },
    ],
  },
  faq: {
    eyebrow: 'DOMANDE FREQUENTI',
    title: 'Da sapere',
    items: [
      {
        q: 'Come funziona la prova gratuita di 14 giorni?',
        a: 'Dopo la registrazione puoi usare tutti i moduli con le funzioni del piano Professional per 14 giorni, senza inserire alcuna carta.',
      },
      {
        q: 'Abbonamenti e pagamento online sono disponibili?',
        a: 'Sì. Dalla pagina «Abbonamento» del tuo spazio di lavoro scegli Base, Professional o Enterprise, mensile o annuale, con pagamento sicuro.',
      },
      {
        q: 'Posso assegnare ruoli e permessi al mio team?',
        a: 'Sì. Usa i modelli Ingegnere CE capo, Specialista rischi, Approvatore qualità e Auditor (sola lettura) oppure crea la tua matrice dei permessi.',
      },
      {
        q: 'I nostri dati sono tracciabili per gli audit ufficiali?',
        a: 'Sì. Ogni creazione, modifica, approvazione e archiviazione viene registrata in un audit trail immutabile con numero di versione e identità dell’utente.',
      },
    ],
  },
  cta: {
    title: 'Digitalizza oggi i tuoi processi CE e di fascicolo tecnico',
    lead: 'Prova gratis tutti i moduli per 14 giorni, senza carta di credito.',
    register: 'Registrati gratis',
    login: 'Accedi',
  },
  footer: {
    tagline: 'Piattaforma per sicurezza macchine, valutazione dei rischi e fascicoli tecnici CE.',
    version: 'Versione',
    terms: 'Condizioni d’uso',
    privacy: 'Privacy',
  },
};

const AR: LandingCopy = {
  seo: {
    title: 'Odivon MachineCE | منصة سلامة الآلات والمطابقة CE',
    description:
      'أدر جرد الآلات وتقييم المخاطر وفق EN ISO 12100 والمعايير المنسقة والملفات التقنية وإعلانات المطابقة CE وفق 2006/42/EC و EU 2023/1230 من منصة واحدة.',
  },
  skip: 'انتقل إلى المحتوى',
  platform: 'منصة 2006/42/EC و EU 2023/1230',
  language: 'اللغة',
  nav: {
    label: 'أقسام الصفحة',
    modules: 'وحدات CE',
    matrix: 'مصفوفة EN ISO 12100',
    pricing: 'الباقات والأسعار',
    how: 'كيف يعمل',
    faq: 'الأسئلة الشائعة',
  },
  login: 'تسجيل الدخول',
  register: 'إنشاء حساب',
  goPanel: 'الانتقال إلى لوحة العمليات',
  themeLight: 'التبديل إلى الوضع الفاتح',
  themeDark: 'التبديل إلى الوضع الداكن',
  hero: {
    badge: 'سحابة سلامة الآلات والمطابقة CE وفق 2006/42/EC · EU 2023/1230',
    titleA: 'من تقييم المخاطر إلى إعلان المطابقة،',
    titleB: 'سلسلة أدلة واحدة.',
    lead: 'أدر جرد الآلات ومصفوفة المخاطر وفق EN ISO 12100 وربط المعايير المنسقة والملف التقني بإصدارات موثقة وإعلانات المطابقة CE من مركز واحد جاهز للتدقيق.',
    ctaTrial: 'جرّب مجانًا لمدة 14 يومًا',
    ctaPanel: 'الانتقال إلى مركز العمليات',
    ctaPlans: 'استعرض الباقات',
    bullets: [
      'لا حاجة لبطاقة ائتمان',
      'درجة مخاطر تلقائية وفق EN ISO 12100',
      'سجل تدقيق غير قابل للتعديل',
      'متاح بـ 7 لغات وجاهز للتصدير',
    ],
    stats: [
      { value: '6', label: 'وحدات CE' },
      { value: '14', label: 'يومًا تجربة مجانية' },
      { value: '7', label: 'لغات' },
    ],
  },
  mock: {
    aria: 'معاينة مباشرة للوحة Odivon MachineCE',
    live: 'بيانات مباشرة',
    ceReady: 'جاهزية CE',
    fullChain: 'سلسلة أدلة كاملة',
    machines: 'الآلات والخطوط',
    allCurrent: 'كلها محدثة',
    doc: 'إعلانات المطابقة',
    signed: 'معتمدة رقميًا',
    riskTitle: 'خفض المخاطر وفق EN ISO 12100 والمطابقة للمعايير',
    verified: 'تم التحقق من PL d/e',
    rows: [
      'EN ISO 12100 · تحليل المخاطر والأخطار',
      'EN 60204-1 · المعدات الكهربائية للآلات',
      'EN ISO 13849-1 · أنظمة التحكم المتعلقة بالسلامة',
    ],
    audit: 'مكبس ثني CNC رقم 2 · تم تنزيل حزمة الملف التقني',
    version: 'الإصدار v4',
  },
  highlights: [
    { title: '2006/42/EC و 2023/1230', text: 'توافق كامل مع تشريعات الاتحاد الأوروبي' },
    { title: 'مصفوفة EN ISO 12100', text: 'درجة تلقائية للشدة × الاحتمال' },
    { title: 'ملف تقني بنقرة واحدة', text: 'حزمة أدلة جاهزة للتدقيق' },
    { title: 'صلاحيات حسب الدور (RBAC)', text: 'أدوار المهندس والمعتمِد والمدقق' },
  ],
  modules: {
    eyebrow: '6 وحدات تشغيل أساسية',
    title: 'دورة حياة سلامة الآلات كاملة في منصة واحدة',
    lead: 'تخلّص من ملفات Excel المتفرقة واربط كل خطوة، من سجل الآلات حتى إعلان المطابقة، مع تتبع كامل للإصدارات.',
    items: [
      {
        title: 'جرد الآلات وخطوط الإنتاج',
        text: 'سجّل كل آلة تصنعها أو تشغلها مع الرقم التسلسلي والطراز وسنة الصنع ونطاق التوجيه.',
        points: [
          'تتبع نطاق 2006/42/EC و EU 2023/1230',
          'سجل حسب المصنع والقاعة وخط الإنتاج',
          'سجل مراجعات بإصدارات موثقة',
        ],
      },
      {
        title: 'تقييم المخاطر وفق EN ISO 12100',
        text: 'حدد الأخطار واحسب درجة المخاطر تلقائيًا بمصفوفة الشدة (1–5) × الاحتمال (1–5) ووثّق تدابير الحماية.',
        points: [
          'درجة مخاطر تلقائية (منخفضة / متوسطة / عالية)',
          'تدابير حماية من 3 مراحل وسجل LOTO',
          'المخاطر المتبقية والرموز التحذيرية',
        ],
      },
      {
        title: 'مصفوفة المعايير المنسقة',
        text: 'اربط المعايير المنسقة من النوع A و B و C المطبقة على آلتك ولا تفوّت أي تحديث.',
        points: [
          'EN ISO 12100 و EN 60204-1 و EN ISO 13849-1',
          'تحقق من المطابقة بندًا ببند',
          'ربط عدة توجيهات (EMC و LVD و ATEX)',
        ],
      },
      {
        title: 'إدارة الملف التقني',
        text: 'احفظ المخططات الكهربائية وحسابات المتانة وتقارير الاختبارات ومراجع دليل الاستخدام في مكان واحد.',
        points: [
          'مراجع الرسومات (DWG) وتقارير الاختبار',
          'سلسلة وثائق بإصدارات موثقة',
          'تنبيهات الوثائق الناقصة',
        ],
      },
      {
        title: 'إعلان المطابقة CE ومحرك PDF',
        text: 'بعد التحقق من حقول الاعتماد الإلزامية، أنشئ إعلان المطابقة الرسمي وفق 2006/42/EC و EU 2023/1230 وحزمة التدقيق بنقرة واحدة.',
        points: [
          'إعلان مطابقة رسمي بصيغة PDF مقاس A4 بنقرة',
          'مرفقات الملف التقني (PDF و DWG والاختبارات)',
          'استيراد وتصدير الجرد عبر Excel / CSV',
        ],
      },
      {
        title: 'مساعد ذكاء اصطناعي لهندسة CE والتدقيق',
        text: 'اكتب اسم الآلة ليقترح الذكاء الاصطناعي معايير النوع C وتحليل EN ISO 12100 ومستوى PL وتدابير الحماية.',
        points: [
          'معالج ذكي للمخاطر والمعايير بنقرة واحدة',
          'تحليل فجوات التدقيق في المصنع بالذكاء الاصطناعي',
          'أسئلة وأجوبة حول الانتقال إلى EU 2023/1230',
        ],
      },
    ],
  },
  pricing: {
    eyebrow: 'باقات الاشتراك SaaS',
    title: 'باقات واضحة تناسب حجم إنتاجك',
    lead: 'تبدأ كل باقة بتجربة مجانية لمدة 14 يومًا دون بطاقة ائتمان. والدفع السنوي أوفر.',
    monthly: 'شهري',
    yearly: 'سنوي',
    save: 'وفّر حتى {pct}',
    popular: 'الأكثر اختيارًا',
    perMonth: '/ شهر',
    perYear: '/ سنة',
    vat: '+ الضريبة',
    monthlyEquivalent: 'ما يعادل {price} شهريًا',
    onRequest: 'تواصل معنا',
    choose: 'اختر من صفحة الاشتراك',
    start: 'ابدأ تجربة 14 يومًا مجانًا',
    trust: ['لا حاجة لبطاقة ائتمان', 'إلغاء في أي وقت', 'دفع آمن'],
    plans: {
      starter: {
        name: 'المبتدئة',
        text: 'مطابقة CE أساسية للشركات الصغيرة والمتوسطة ومصنعي الآلات ذوي المصنع الواحد.',
        features: [
          'حتى 100 سجل CE / آلة',
          '3 حسابات مهندس / مستخدم',
          'حساب درجة المخاطر وفق EN ISO 12100',
          'مصفوفة المعايير والملف التقني',
          'تقرير تدقيق أساسي',
        ],
      },
      pro: {
        name: 'الاحترافية',
        text: 'للمصانع متعددة المواقع مع مصفوفة مخاطر EN ISO 12100 وتقارير CE متقدمة.',
        features: [
          'حتى 1,500 سجل CE / آلة',
          '15 حساب مهندس / مستخدم',
          'حزمة أدلة CE متقدمة للملف التقني',
          'صلاحيات حسب الدور (RBAC)',
          'سجل تدقيق غير قابل للتعديل',
        ],
      },
      enterprise: {
        name: 'المؤسسات',
        text: 'جرد آلات غير محدود وحزمة تدقيق ودعم ذو أولوية على مستوى المؤسسة.',
        features: [
          'سجلات CE / آلات غير محدودة',
          'مهندسون ومدققون بلا حدود',
          'تعدد اللغات ودعم RTL في جميع المواقع',
          'حزمة امتثال وتدقيق متقدمة',
          'دعم هندسي مؤسسي ذو أولوية',
        ],
      },
    },
  },
  steps: {
    eyebrow: 'كيف يعمل',
    title: 'سلسلة أدلة CE جاهزة للتدقيق في 3 خطوات',
    items: [
      {
        title: 'أنشئ حسابك المجاني',
        text: 'عرّف شركتك ومصنعك خلال دقيقة عبر زر «إنشاء حساب»، وتبدأ التجربة لمدة 14 يومًا فورًا.',
      },
      {
        title: 'أدخل الآلات وتقييم المخاطر',
        text: 'أضف آلتك الأولى وسجّل مصفوفة الأخطار وفق EN ISO 12100 والمعايير المنسقة المطبقة.',
      },
      {
        title: 'اعتمد الملف التقني وإعلان CE',
        text: 'اربط الأدلة واحصل على اعتماد المهندس المخوّل ونزّل إعلان المطابقة وحزمة التدقيق بنقرة واحدة.',
      },
    ],
  },
  faq: {
    eyebrow: 'الأسئلة الشائعة',
    title: 'ما يهمك معرفته',
    items: [
      {
        q: 'كيف تعمل التجربة المجانية لمدة 14 يومًا؟',
        a: 'بعد التسجيل يمكنك استخدام جميع الوحدات بمزايا الباقة الاحترافية لمدة 14 يومًا دون إدخال بيانات أي بطاقة.',
      },
      {
        q: 'هل الاشتراكات والدفع الإلكتروني متاحة؟',
        a: 'نعم. من صفحة «الاشتراك والفوترة» في مساحة العمل اختر الباقة المبتدئة أو الاحترافية أو المؤسسات، شهريًا أو سنويًا، وادفع عبر بوابة دفع آمنة.',
      },
      {
        q: 'هل يمكنني منح فريقي أدوارًا وصلاحيات مختلفة؟',
        a: 'نعم. استخدم قوالب كبير مهندسي CE وأخصائي المخاطر ومعتمِد الجودة والمدقق (قراءة فقط)، أو أنشئ مصفوفة صلاحيات خاصة بك.',
      },
      {
        q: 'هل سجلاتنا قابلة للتتبع في عمليات التدقيق الرسمية؟',
        a: 'نعم. تُسجَّل كل عملية إنشاء وتحديث واعتماد وأرشفة في سجل تدقيق غير قابل للتعديل مع رقم الإصدار وهوية المستخدم.',
      },
    ],
  },
  cta: {
    title: 'حوّل عمليات CE والملفات التقنية لآلاتك إلى رقمية اليوم',
    lead: 'جرّب جميع الوحدات مجانًا لمدة 14 يومًا دون بطاقة ائتمان.',
    register: 'أنشئ حسابًا مجانيًا الآن',
    login: 'تسجيل الدخول',
  },
  footer: {
    tagline: 'منصة سلامة الآلات وتقييم المخاطر والملفات التقنية CE.',
    version: 'الإصدار',
    terms: 'شروط الاستخدام',
    privacy: 'الخصوصية',
  },
};

export const LANDING_COPY: Record<LandingLang, LandingCopy> = {
  tr: TR,
  en: EN,
  de: DE,
  fr: FR,
  es: ES,
  it: IT,
  ar: AR,
};

/** Landing language for the app-wide preference: unsupported ones (e.g. Dutch) read English. */
export function landingLangFor(lang: SupportedLang): LandingLang {
  return isLandingLang(lang) ? lang : 'en';
}
