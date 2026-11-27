// Tüm site içeriği burada. Metinleri düzenlemek için sadece bu dosyayı (ve proje detayları için details.js'i) değiştirmeniz yeterli.
// Proje görselleri: public/projects/<slug>-1.webp, -2.webp ... (.gif / .jpg / .png da olur; yoksa renkli yer tutucu çıkar)
// Profil fotoğrafı: public/images/profile.jpg  |  CV: public/cv/

export const profile = {
  name: 'Sena Kaya',
  email: 'sena@senakaya.tr',
  photo: import.meta.env.BASE_URL + 'images/profile.jpg',
  cv: {
    tr: import.meta.env.BASE_URL + 'cv/Sena-Kaya-CV-TR.pdf',
    en: import.meta.env.BASE_URL + 'cv/Sena-Kaya-CV-EN.pdf',
  },
  // Projeler bölümündeki kod kartında görünen teknolojiler
  stack: ['Laravel', 'PHP', 'MySQL'],
  socials: [
    { key: 'github', label: 'GitHub', url: 'https://github.com/xkayasena' },
    { key: 'linkedin', label: 'LinkedIn', url: 'https://www.linkedin.com/in/xkayasena' },
    { key: 'upwork', label: 'Upwork', url: 'https://www.upwork.com/freelancers/~014b646ad9b3213ae9' },
  ],
}

export const ui = {
  tr: {
    skip: 'İçeriğe geç',
    cta: 'İletişime geç',
    viewProject: 'Projeyi incele',
    detail: { back: 'Tüm projeler', date: 'Tarih', type: 'Tür', stack: 'Teknolojiler', status: 'Durum', about: 'Proje hakkında', highlights: 'Öne çıkanlar', next: 'Sonraki proje' },
    featuredBadge: 'Öne çıkan',
    roleChip: 'Full Stack Geliştirici',
    nav: { work: 'Projeler', about: 'Hakkımda', contact: 'İletişim' },
    available: 'Yeni projelere açık',
    headline: ['Fikirden projeye,', 'uçtan uca yazılım.'],
    role: 'Full Stack Geliştirici',
    location: 'İstanbul, Türkiye',
    seeWork: 'Projeleri gör',
    downloadCv: "CV'yi indir",
    // Sadece deneyim yılı elle yazılır; diğer üçü projects listesinden otomatik sayılır.
    stats: () => [
      { value: '3,5+', label: 'yıl deneyim' },
      { value: String(projects.length), label: 'proje' },
      { value: String(countTag('live')), label: 'yayında proje' },
      { value: String(countTag('admin')), label: 'yönetim paneli' },
    ],
    allProjects: 'Tüm projeler',
    projectsIntro: (n) => `Kurumsal web sitelerinden yönetim panellerine, REST API'lerden masaüstü araçlara kadar uçtan uca geliştirdiğim ${n} proje.`,
    // İstemiyorsanız bu satırı silin. Ortadaki parça gradient renkli görünür.
    projectsNote: ['Projelerin çoğu', 'gerçek işletmeler için', 'geliştirildi.'],
    filters: { all: 'Tümü', web: 'Web Sitesi', admin: 'Yönetim Paneli', api: 'REST API', desktop: 'Masaüstü' },
    about: 'Hakkımda',
    experience: 'Deneyim',
    education: 'Eğitim',
    publications: 'Kazanımlar',
    skills: 'Yetenekler',
    contactEyebrow: 'İletişim',
    contactTitle: ['Bir fikrin mi var?', 'Konuşalım.'],
    contactText: 'Yeni projelere ve iş birliklerine açığım. Kısa bir e-posta yeterli, en kısa sürede dönüş yaparım.',
    copy: 'Kopyala',
    copied: 'Kopyalandı!',
    backToTop: 'Yukarı dön',
    build: 'Derleme başarılı',
  },
  en: {
    skip: 'Skip to content',
    cta: 'Get in touch',
    viewProject: 'View project',
    detail: { back: 'All projects', date: 'Date', type: 'Type', stack: 'Stack', status: 'Status', about: 'About the project', highlights: 'Highlights', next: 'Next project' },
    featuredBadge: 'Featured',
    roleChip: 'Full Stack Developer',
    nav: { work: 'Work', about: 'About', contact: 'Contact' },
    available: 'Available for new projects',
    headline: ['From idea to product,', 'software end to end.'],
    role: 'Full Stack Developer',
    location: 'İstanbul, Türkiye',
    seeWork: 'See my work',
    downloadCv: 'Download CV',
    stats: () => [
      { value: '3.5+', label: 'years of experience' },
      { value: String(projects.length), label: 'projects' },
      { value: String(countTag('live')), label: 'live projects' },
      { value: String(countTag('admin')), label: 'admin panels' },
    ],
    allProjects: 'All projects',
    projectsIntro: (n) => `From corporate websites to admin panels, from REST APIs to desktop tools: ${n} projects I built end to end.`,
    projectsNote: ['Most of these projects were built', 'for real businesses', '.'],
    filters: { all: 'All', web: 'Website', admin: 'Admin Panel', api: 'REST API', desktop: 'Desktop' },
    about: 'About',
    experience: 'Experience',
    education: 'Education',
    publications: 'Achievements',
    skills: 'Skills',
    contactEyebrow: 'Contact',
    contactTitle: ['Got an idea?', "Let's talk."],
    contactText: "I'm open to new projects and collaborations. A short email is enough, I'll get back to you soon.",
    copy: 'Copy',
    copied: 'Copied!',
    backToTop: 'Back to top',
    build: 'Build successful',
  },
}

// Ana sayfadaki büyük "Öne çıkan" kart
export const featured = {
  slug: 'artline-trafik',
  title: 'Artline Trafik',
  tags: ['live'],
  live: 'https://artlinetrafik.com/',
  panel: 'https://panel.artlinetrafik.com/', // yoksa silin, panel butonu gizlenir
  desc: {
    tr: 'Artline Trafik için kurumsal web sitesini ve teklif süreçlerini uçtan uca yöneten Laravel tabanlı yönetim panelini sıfırdan geliştirdim. Teklifler panelden hazırlanıp PDF ve Excel olarak dışa aktarılabiliyor; web sitesi ve panel yayında.',
    en: 'I built the corporate website for Artline Trafik from scratch, together with a Laravel-based admin panel that manages the entire quotation process. Quotes are prepared in the panel and exported as PDF or Excel; both the website and the panel are live.',
  },
}

// Filtre butonları (sırasıyla). Etiket adları ui.filters ve tagLabels içinde.
export const filterKeys = ['all', 'web', 'admin', 'api', 'desktop']

// tags: web | admin | api | desktop | live | personal
// year: isteğe bağlı, eklerseniz kartta ve detay sayfasında görünür (örn. year: 2024)
export const projects = [
  { slug: 'artline-trafik', tags: ['web', 'admin', 'live'], title: { tr: 'Artline Trafik', en: 'Artline Trafik' }, desc: { tr: 'Kurumsal web sitesi ve teklif yönetim paneli.', en: 'Corporate website and quotation management panel.' } },
  { slug: 'pilates-platform', tags: ['web', 'admin', 'api', 'live'], title: { tr: 'Pilates Rezervasyon Platformu', en: 'Pilates Booking Platform' }, desc: { tr: 'Web sitesi, yönetim paneli ve mobil uygulama API’leri.', en: 'Website, admin panel and mobile app APIs.' } },
  { slug: 'food-ordering', tags: ['admin', 'api', 'live'], title: { tr: 'Yemek Sipariş Sistemi', en: 'Food Ordering System' }, desc: { tr: 'Gerçek zamanlı sipariş takibi sunan panel ve REST API’ler.', en: 'Admin panel and REST APIs with real-time order tracking.' } },
  { slug: 'software-company-website', tags: ['web', 'admin', 'live'], title: { tr: 'Yazılım Şirketi Kurumsal Sitesi', en: 'Software Company Website' }, desc: { tr: 'Çok dilli kurumsal web sitesi ve içerik yönetim paneli.', en: 'Multilingual corporate website with a content management panel.' } },
  { slug: 'ai-solutions-website', tags: ['web', 'admin', 'live'], title: { tr: 'Yapay Zekâ Çözümleri Sitesi', en: 'AI Solutions Website' }, desc: { tr: 'Yapay zekâ hizmetleri için çok dilli tanıtım sitesi ve panel.', en: 'Multilingual showcase site and panel for AI services.' } },
  { slug: 'whatsapp-platform', tags: ['web', 'admin', 'api'], title: { tr: 'WhatsApp Mesajlaşma Platformu', en: 'WhatsApp Messaging Platform' }, desc: { tr: 'QR ile bağlanan WhatsApp hesapları için API tabanlı SaaS.', en: 'API-based SaaS for WhatsApp accounts linked via QR code.' } },
  { slug: 'technical-service', tags: ['admin', 'api', 'desktop', 'live', 'personal'], title: { tr: 'Teknik Servis Yönetim Sistemi', en: 'Technical Service Management' }, desc: { tr: 'Servis süreçleri için web paneli ve Windows donanım agent’ı.', en: 'Web panel for service operations plus a Windows hardware agent.' } },
  { slug: 'photography-portfolio', tags: ['web', 'admin', 'live'], title: { tr: 'Fotoğrafçı Portfolyo Sitesi', en: 'Photographer Portfolio' }, desc: { tr: 'Galeri odaklı kişisel web sitesi ve içerik yönetim paneli.', en: 'Gallery-focused personal website with a content panel.' } },
  { slug: 'image-optimizer', tags: ['desktop'], title: { tr: 'Image Optimizer', en: 'Image Optimizer' }, desc: { tr: 'Kaliteyi koruyarak görsel boyutunu azaltan masaüstü uygulaması.', en: 'Desktop app that shrinks images while preserving quality.' } },
]

// Belirli bir etikete sahip proje sayısı (istatistik kartı için)
export const countTag = (tag) => projects.filter((p) => p.tags.includes(tag)).length

export const tagLabels = {
  tr: { web: 'Web Sitesi', admin: 'Yönetim Paneli', api: 'REST API', desktop: 'Masaüstü', live: 'Yayında', personal: 'Kişisel' },
  en: { web: 'Website', admin: 'Admin Panel', api: 'REST API', desktop: 'Desktop', live: 'Live', personal: 'Personal' },
}

export const about = {
  title: { tr: 'Neler yaptım?', en: 'What have I done?' },
  lead: {
    tr: 'PHP, Laravel, JavaScript, MySQL ve Python alanlarında 3,5 yılı aşkın deneyime sahip bir Full Stack Geliştiriciyim.',
    en: 'I’m a Full Stack Developer with more than 3.5 years of experience in PHP, Laravel, JavaScript, MySQL and Python.',
  },
  body: {
    tr: 'Web uygulamaları, yönetim panelleri, REST API entegrasyonları, e-ticaret sistemleri ve sipariş yönetimi akışları geliştiriyorum. Veritabanı yönetimi ve SQL sorgu optimizasyonundan ödeme ve pazaryeri entegrasyonlarına, iş akışı otomasyonundan cPanel, teknik SEO ve performans iyileştirmelerine kadar projeleri gereksinimden yayına kadar uçtan uca üstleniyorum.',
    en: 'I build web applications, admin panels, REST API integrations, e-commerce systems and order management flows. From database management and SQL query optimization to payment and marketplace integrations, and from workflow automation to cPanel, technical SEO and performance tuning, I take projects end to end, from requirements to release.',
  },
}

export const experience = [
  {
    period: { tr: '2026 — Bugün', en: '2026 — Present' },
    title: { tr: 'Full Stack Geliştirici', en: 'Full Stack Developer' },
    org: { tr: 'Freelance', en: 'Freelance' },
    desc: {
      tr: 'İşletmeler için kurumsal web siteleri ve yönetim panelleri geliştiriyorum. Artline Trafik için kurumsal web sitesini ve teklifleri PDF ile Excel olarak dışa aktaran Laravel tabanlı teklif yönetim panelini sıfırdan geliştirip yayına aldım. Bilgisayar ve laptop servisleri için müşteri, cihaz, parça-stok ve ödeme süreçlerini tek panelde toplayan Teknik Servis Yönetim Sistemi’ni ve cihazlardan donanım ile sıcaklık verisi toplayan .NET 8 Windows agent’ını geliştirdim. Projeleri gereksinim analizinden yayına ve bakıma kadar uçtan uca üstleniyorum.',
      en: 'I build corporate websites and admin panels for businesses. For Artline Trafik, I built and launched the corporate website and a Laravel-based quotation panel that exports quotes as PDF and Excel. I developed a Technical Service Management System that brings customers, devices, parts and stock, and payments for computer repair shops into one panel, along with a .NET 8 Windows agent that collects hardware and temperature data from devices. I take projects end to end, from requirements analysis to release and maintenance.',
    },
  },
  {
    period: { tr: '2023 — 2026', en: '2023 — 2026' },
    title: { tr: 'Full Stack Geliştirici', en: 'Full Stack Developer' },
    org: { tr: 'Alone Software Teknoloji · Kartal, İstanbul', en: 'Alone Software Teknoloji · Kartal, İstanbul' },
    desc: {
      tr: 'PHP, Laravel, JavaScript ve MySQL ile web uygulamaları, e-ticaret sistemleri ve kullanıcı, ürün, sipariş ve rezervasyon süreçlerini yöneten yönetim panelleri geliştirdim. PayTR ve kredi kartı ödeme altyapılarını REST API’lerle entegre ettim; sipariş işleme süreçlerini otomatikleştirerek manuel işlem süresini %30 azalttım. SQL sorgularını optimize ettim, web sitelerinin yayına alınmasını, bakımını, teknik SEO ve performans iyileştirmelerini üstlendim.',
      en: 'Built web applications, e-commerce systems and admin panels for managing users, products, orders and bookings with PHP, Laravel, JavaScript and MySQL. Integrated PayTR and credit card payment infrastructure via REST APIs, and automated order processing to cut manual handling time by 30%. Optimized SQL queries and owned website deployment, maintenance, technical SEO and performance improvements.',
    },
  },
  {
    period: { tr: '2022', en: '2022' },
    title: { tr: 'Yazılım Geliştirici', en: 'Software Developer' },
    org: { tr: 'Ticimax E-Ticaret Hizmetleri · Ataşehir, İstanbul', en: 'Ticimax E-Ticaret Hizmetleri · Ataşehir, İstanbul' },
    desc: {
      tr: 'Sipariş takibi için kargo entegrasyon modülleri ve özel API’ler geliştirdim. Frontend ve backend bileşenlerini test ederek farklı katmanlardaki sorunları tespit ettim; Agile/Scrum ile çalışan ekiplerde test ve hata ayıklama süreçlerine destek verdim.',
      en: 'Developed shipping integration modules and custom APIs for order tracking. Tested frontend and backend components to pinpoint issues across layers, and supported testing and debugging in teams working with Agile/Scrum.',
    },
  },
]

export const education = [
  { period: '2020 — 2022', title: { tr: 'Önlisans, Bilgisayar Programcılığı', en: 'Associate Degree, Computer Programming' }, org: { tr: 'Sakarya Uygulamalı Bilimler Üniversitesi', en: 'Sakarya University of Applied Sciences' } },
]

// "Kazanımlar" kartı: year = soldaki hap, venue = alt satır
export const publications = [
  { year: '%30', venue: { tr: 'Alone Software Teknoloji', en: 'Alone Software Teknoloji' }, title: { tr: 'Sipariş süreçlerinde manuel işlem süresini %30 azalttım', en: 'Cut manual order processing time by 30%' } },
  { year: 'PayTR', venue: { tr: 'REST API entegrasyonu', en: 'REST API integration' }, title: { tr: 'PayTR ve kredi kartı ödeme altyapılarını entegre ettim', en: 'Integrated PayTR and credit card payment infrastructure' } },
  { year: 'SEO', venue: { tr: 'Web siteleri', en: 'Websites' }, title: { tr: 'WebP dönüşümü ve teknik SEO ile site performansını iyileştirdim', en: 'Improved site performance with WebP conversion and technical SEO' } },
  { year: 'Kargo', venue: { tr: 'Ticimax E-Ticaret Hizmetleri', en: 'Ticimax E-Ticaret Hizmetleri' }, title: { tr: 'Sipariş takibi için kargo entegrasyon modülleri geliştirdim', en: 'Built shipping integration modules for order tracking' } },
]

export const skills = [
  {
    title: { tr: 'Backend ve mimari', en: 'Backend & architecture' },
    items: {
      tr: ['PHP', 'Laravel', 'REST API tasarımı', 'Backend mimarisi', 'SaaS mimarisi', 'API güvenliği', 'Kimlik doğrulama', 'Yetkilendirme', 'Python', 'Pydantic'],
      en: ['PHP', 'Laravel', 'REST API design', 'Backend architecture', 'SaaS architecture', 'API security', 'Authentication', 'Authorization', 'Python', 'Pydantic'],
    },
  },
  {
    title: { tr: 'Veritabanı ve entegrasyon', en: 'Database & integrations' },
    items: {
      tr: ['MySQL', 'PostgreSQL', 'SQL', 'phpMyAdmin', 'RESTful API', 'JSON', 'XML', 'PayTR', 'Kredi kartı ödeme'],
      en: ['MySQL', 'PostgreSQL', 'SQL', 'phpMyAdmin', 'RESTful API', 'JSON', 'XML', 'PayTR', 'Card payments'],
    },
  },
  {
    title: { tr: 'Frontend', en: 'Frontend' },
    items: {
      tr: ['JavaScript', 'jQuery', 'HTML5', 'CSS3', 'AJAX', 'async/await', 'Responsive Design', 'Cross-browser'],
      en: ['JavaScript', 'jQuery', 'HTML5', 'CSS3', 'AJAX', 'async/await', 'Responsive Design', 'Cross-browser'],
    },
  },
  {
    title: { tr: 'Araçlar ve operasyon', en: 'Tools & operations' },
    items: {
      tr: ['Git', 'Docker', 'Agile/Scrum', 'Test ve hata ayıklama', 'API testi', 'cPanel', 'Hosting yönetimi', 'Yayına alma', 'Teknik SEO'],
      en: ['Git', 'Docker', 'Agile/Scrum', 'Testing & debugging', 'API testing', 'cPanel', 'Hosting management', 'Deployment', 'Technical SEO'],
    },
  },
]
