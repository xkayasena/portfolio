// Proje detay sayfası içerikleri (slug → detay). Slug'lar site.js içindeki projects listesiyle aynı olmalı.
// date: isteğe bağlı, 'YYYY-MM' (sayfada "Ekim 2024" / "October 2024" olarak gösterilir). Eklemezseniz Tarih alanı gizlenir.
// img: görsel sayısı → public/projects/<slug>-1.webp, <slug>-2.webp ... (.gif / .jpg / .png da olur)
// status: 'live' | 'personal' | 'live-personal' | null
// highlights: (isteğe bağlı) "Öne çıkanlar" listesi
// links: (isteğe bağlı) detay sayfasındaki dış bağlantı butonları
// note: (isteğe bağlı) açıklamanın altında küçük not

export const statusLabels = {
  tr: { live: 'Yayında', personal: 'Kişisel proje', 'live-personal': 'Yayında · Kişisel proje' },
  en: { live: 'Live', personal: 'Personal project', 'live-personal': 'Live · Personal project' },
}

export const details = {
  'artline-trafik': {
    img: 5, status: 'live',
    stack: ['Laravel', 'PHP', 'MySQL', 'JavaScript', 'PDF / Excel', 'WebP', 'SEO'],
    summary: {
      tr: 'Kurumsal web sitesi ve teklif süreçlerini uçtan uca yöneten Laravel tabanlı yönetim paneli.',
      en: 'A corporate website and a Laravel-based admin panel that manages the quotation process end to end.',
    },
    about: {
      tr: 'Artline Trafik için kurumsal web sitesini ve teklif süreçlerini yöneten yönetim panelini sıfırdan geliştirdim. Laravel tabanlı panel üzerinden teklifler hazırlanıp takip edilebiliyor ve PDF ile Excel formatlarında dışa aktarılabiliyor. Web sitesinin içerikleri de aynı panelin yönetim araçlarıyla güncellenebiliyor. Görsel optimizasyonu, WebP dönüşümü ve teknik SEO çalışmalarıyla sitenin hızını ve arama motoru görünürlüğünü iyileştirdim. Web sitesi ve teklif yönetim paneli yayında.',
      en: 'I built the corporate website for Artline Trafik from scratch, along with an admin panel for its quotation process. Through the Laravel-based panel, quotes can be prepared, tracked and exported as PDF or Excel. Website content is managed with the same panel’s tools. With image optimization, WebP conversion and technical SEO, I improved the site’s speed and search visibility. Both the website and the quotation panel are live.',
    },
    highlights: {
      tr: ['Laravel tabanlı teklif yönetim paneli, sıfırdan geliştirildi', 'Tekliflerin PDF ve Excel formatlarında dışa aktarımı', 'Web sitesi içeriği için yönetim araçları', 'WebP dönüşümü ve teknik SEO ile performans iyileştirmesi'],
      en: ['Laravel-based quotation management panel, built from scratch', 'Quote export in PDF and Excel formats', 'Management tools for website content', 'Performance gains through WebP conversion and technical SEO'],
    },
    links: [
      { label: 'artlinetrafik.com', url: 'https://artlinetrafik.com/' },
      { label: { tr: 'Teklif yönetim paneli', en: 'Quotation panel' }, url: 'https://panel.artlinetrafik.com/' },
    ],
    note: { tr: 'Görsellerdeki marka adları, logolar ve veriler örnek amaçlıdır.', en: 'Brand names, logos and data shown in the images are for illustration only.' },
  },

  'pilates-platform': {
    img: 3, status: 'live',
    stack: ['Laravel', 'PHP', 'MySQL', 'REST API', 'JavaScript', 'Responsive Design'],
    summary: {
      tr: 'Web sitesi, yönetim paneli ve mobil uygulama API’lerinden oluşan uçtan uca rezervasyon platformu.',
      en: 'An end-to-end booking platform made up of a website, an admin panel and mobile app APIs.',
    },
    about: {
      tr: 'Bir pilates stüdyosu için arka uç, ön yüz, yönetim paneli ve mobil API’leri kapsayan uçtan uca bir rezervasyon platformu geliştirdim. Laravel ile ölçeklenebilir REST API’ler oluşturdum, veritabanı mimarisini tasarladım ve rezervasyon ile ödeme gibi karmaşık iş akışlarının iş mantığını kurguladım. Kullanıcıları, içerikleri ve rezervasyon operasyonlarını yönetmek için özel bir yönetim paneli ve duyarlı bir web arayüzü hazırladım; mobil uygulamanın backend ile iletişimini sağlayan RESTful API’leri tasarladım. Sistem tasarımından yayına kadar geliştirme sürecinin tamamını üstlendim.',
      en: 'I built an end-to-end booking platform for a pilates studio, covering the backend, the frontend, an admin panel and mobile APIs. I created scalable REST APIs with Laravel, designed the database architecture and implemented the business logic for complex flows such as bookings and payments. I built a custom admin panel to manage users, content and booking operations, a responsive web interface, and the RESTful APIs that connect the mobile app to the backend. I owned the full development lifecycle, from system design to deployment.',
    },
    highlights: {
      tr: ['Laravel ile ölçeklenebilir REST API’ler ve veritabanı mimarisi', 'Mobil rezervasyonları ve operasyonları yöneten özel yönetim paneli', 'Mobil uygulama ile backend arasında RESTful iletişim', 'Ödeme ve rezervasyon iş akışlarının entegrasyonu'],
      en: ['Scalable REST APIs and database architecture with Laravel', 'Custom admin panel for mobile bookings and operations', 'RESTful communication between the mobile app and the backend', 'Integrated payment and booking workflows'],
    },
    note: { tr: 'Görsellerdeki logolar örnek amaçlıdır, resmi değildir.', en: 'Logos shown in the images are for illustration only and are not official.' },
  },

  'food-ordering': {
    img: 2, status: 'live',
    stack: ['Laravel', 'PHP', 'MySQL', 'REST API', 'JavaScript'],
    summary: {
      tr: 'Gerçek zamanlı sipariş takibi sunan yönetim paneli ve mobil uygulamaya hizmet veren REST API altyapısı.',
      en: 'An admin panel with real-time order tracking and the REST API infrastructure behind the mobile app.',
    },
    about: {
      tr: 'Bir restoranın mobil sipariş uygulaması için yönetim panelini, arka uç API’lerini ve gerçek zamanlı sipariş yönetimini kapsayan eksiksiz bir sipariş altyapısı geliştirdim. Laravel ile RESTful API’ler oluşturdum ve uygulamadan gelen siparişlerin yönetim paneline anında yansımasını sağladım. Yeni sipariş geldiğinde ekranı otomatik güncelleyen ve sesli bildirim veren bir sipariş takip arayüzü tasarladım. Sipariş, ürün ve kullanıcı yönetimi ile raporlama modüllerini geliştirdim.',
      en: 'I built a complete ordering backbone for a restaurant’s mobile ordering app, covering the admin panel, backend APIs and real-time order management. I created RESTful APIs with Laravel and made incoming orders appear in the admin panel instantly. I designed an order tracking screen that refreshes automatically and plays a sound alert when a new order arrives. I also built modules for order, product and user management, plus reporting.',
    },
    highlights: {
      tr: ['Laravel ile RESTful sipariş API’leri', 'Yeni siparişlerin yönetim paneline anında yansıması', 'Otomatik güncellenen, sesli bildirimli sipariş takip ekranı', 'Sipariş, ürün, kullanıcı yönetimi ve raporlama modülleri'],
      en: ['RESTful ordering APIs with Laravel', 'New orders appear in the admin panel instantly', 'Auto-refreshing order screen with sound alerts', 'Order, product and user management plus reporting modules'],
    },
    note: { tr: 'Görsellerdeki marka adları, logolar ve veriler örnek amaçlıdır.', en: 'Brand names, logos and data shown in the images are for illustration only.' },
  },

  'software-company-website': {
    img: 1, status: 'live',
    stack: ['Laravel', 'PHP', 'MySQL', 'JavaScript', 'i18n', 'Responsive Design', 'SEO'],
    summary: {
      tr: 'Kurumsal web, yapay zekâ ve mobil çözümler sunan bir yazılım şirketi için çok dilli kurumsal web sitesi ve yönetim paneli.',
      en: 'A multilingual corporate website and admin panel for a software company offering web, AI and mobile solutions.',
    },
    about: {
      tr: 'Kurumsal web çözümleri, yapay zekâ uygulamaları ve mobil uygulama geliştirme alanlarında hizmet veren bir yazılım şirketi için çok dilli kurumsal web sitesini ve yönetim panelini geliştirdim. Site, şirketin hizmetlerini ve uzmanlık alanlarını farklı dillerdeki ziyaretçilere aynı tutarlılıkla sunacak şekilde kurgulandı. Yönetim paneli sayesinde sayfa ve hizmet içerikleri her dil için ayrı ayrı, yazılım bilgisi gerektirmeden güncellenebiliyor. Duyarlı arayüz, performans ve teknik SEO çalışmalarıyla sitenin tüm cihazlarda hızlı ve arama motorlarında görünür olmasını sağladım. Site ve panel yayında.',
      en: 'I built a multilingual corporate website and admin panel for a software company that offers corporate web solutions, AI applications and mobile app development. The site presents the company’s services and areas of expertise consistently to visitors in different languages. With the admin panel, page and service content can be updated separately for each language, with no coding knowledge required. Through a responsive interface, performance work and technical SEO, I made sure the site is fast on every device and visible in search engines. Both the site and the panel are live.',
    },
    highlights: {
      tr: ['Çok dilli içerik yapısı', 'Her dil için ayrı yönetilebilen sayfa ve hizmet içerikleri', 'Yazılım bilgisi gerektirmeyen yönetim paneli', 'Duyarlı arayüz, performans ve teknik SEO'],
      en: ['Multilingual content structure', 'Page and service content managed per language', 'Admin panel that requires no coding knowledge', 'Responsive interface, performance and technical SEO'],
    },
    note: { tr: 'Görsellerdeki marka adları, logolar ve veriler örnek amaçlıdır.', en: 'Brand names, logos and data shown in the images are for illustration only.' },
  },

  'ai-solutions-website': {
    img: 3, status: 'live',
    stack: ['Laravel', 'PHP', 'MySQL', 'JavaScript', 'i18n', 'Responsive Design', 'SEO'],
    summary: {
      tr: 'Yapay zekâ çözümleri sunan bir marka için çok dilli kurumsal web sitesi ve kapsamlı içerik yönetim paneli.',
      en: 'A multilingual corporate website and a comprehensive content management panel for a brand offering AI solutions.',
    },
    about: {
      tr: 'İşletmelere chatbot, veri analitiği, görüntü işleme ve süreç otomasyonu gibi yapay zekâ çözümleri sunan bir marka için çok dilli kurumsal web sitesini ve yönetim panelini geliştirdim. Sitede slider’lı karşılama alanı, öne çıkan çözümler, referanslar, blog, SSS ve haber bülteni aboneliği yer alıyor. Yönetim paneli; çözüm vitrini, hakkımızda, slider, blog, hizmet, SSS, referans, abone, iletişim formu, dil ve politika sayfalarının yanı sıra web ve genel sistem ayarlarını tek yerden yönetmeyi sağlıyor. Panelin ana sayfasındaki sayaçlar tekil ve çoğul ziyaretçi, abone, blog ve hizmet sayılarını gösteriyor; sistem giriş kayıtları ise yazdırılabiliyor, Excel ve PDF olarak dışa aktarılabiliyor. Site ve panel yayında.',
      en: 'I built a multilingual corporate website and admin panel for a brand that offers businesses AI solutions such as chatbots, data analytics, image processing and process automation. The site features a hero slider, highlighted solutions, client references, a blog, FAQ and newsletter sign-up. The admin panel manages the solutions showcase, about page, slider, blog, services, FAQ, references, subscribers, contact form submissions, languages and policy pages, plus web and general system settings, all in one place. Counters on the panel dashboard show unique and total visitors, subscribers, blog posts and services, and system login records can be printed or exported to Excel and PDF. Both the site and the panel are live.',
    },
    highlights: {
      tr: ['Çok dilli içerik yapısı ve panelden dil yönetimi', 'Slider, blog, hizmet, SSS ve referans modülleri', 'Haber bülteni aboneliği ve iletişim formu yönetimi', 'Tekil ve çoğul ziyaretçi sayaçlarıyla analiz paneli', 'Giriş kayıtlarının yazdırılması, Excel ve PDF dışa aktarımı', 'Politika sayfaları ile web ve genel sistem ayarları'],
      en: ['Multilingual content with language management in the panel', 'Slider, blog, services, FAQ and references modules', 'Newsletter subscription and contact form management', 'Analytics dashboard with unique and total visitor counters', 'Login records with print, Excel and PDF export', 'Policy pages plus web and general system settings'],
    },
    note: { tr: 'Görsellerdeki marka adları, logolar ve veriler örnek amaçlıdır.', en: 'Brand names, logos and data shown in the images are for illustration only.' },
  },
  'whatsapp-platform': {
    img: 2, status: null,
    stack: ['Laravel', 'PHP', 'MySQL', 'REST API', 'Messaging API', 'JavaScript'],
    summary: {
      tr: 'İşletmelerin WhatsApp hesaplarını QR kodla bağlayıp kendi sistemlerinden API üzerinden mesajlaşabildiği SaaS platformu.',
      en: 'A SaaS platform where businesses link their WhatsApp accounts with a QR code and send messages from their own systems via API.',
    },
    about: {
      tr: 'WhatsApp mesajlaşma entegrasyonu üzerine Laravel tabanlı bir SaaS platformu geliştirdim. İşletmeler müşteri panelinden telefon ekleyip WhatsApp’ın bağlı cihaz özelliğiyle QR kodu okutarak hesaplarını platforma bağlıyor, ardından test mesajı göndererek kurulumu doğrulayabiliyor. Messaging API entegrasyonu, işletmelerin kendi uygulamaları ile mesajlaşma servisi arasındaki iletişimi sağlıyor; geliştiriciler bölümü sayesinde API, farklı programlama dillerinden kolayca kullanılabiliyor. Panelde abonelik yönetimi, plana göre telefon limiti, adım adım bağlantı rehberi ve özellik talebi bölümleri de yer alıyor. Çok dilli tanıtım sitesi ise fiyatlandırma, deneme süresi, SSS ve blog sayfalarıyla platformu ziyaretçilere tanıtıyor.',
      en: 'I built a Laravel-based SaaS platform focused on WhatsApp messaging integration. From the customer panel, businesses add a phone and link their account by scanning a QR code with WhatsApp’s linked devices feature, then verify the setup by sending a test message. The Messaging API integration handles communication between the businesses’ own applications and the messaging service, and the developers section makes the API easy to use from different programming languages. The panel also includes subscription management, per-plan phone limits, a step-by-step connection guide and a feature request section. A multilingual marketing site presents the platform with pricing, a free trial, FAQ and blog pages.',
    },
    highlights: {
      tr: ['WhatsApp hesabını QR kodla bağlama (bağlı cihaz yöntemi)', 'Laravel tabanlı Messaging API entegrasyonu', 'Geliştiriciler için REST API ve farklı dillerde kullanım desteği', 'Test mesajıyla bağlantı doğrulama', 'Abonelik yönetimi ve plana göre telefon limiti', 'Fiyatlandırma, SSS ve blog içeren çok dilli tanıtım sitesi'],
      en: ['Link a WhatsApp account with a QR code (linked devices)', 'Laravel-based Messaging API integration', 'REST API for developers with support for multiple languages', 'Connection check with a test message', 'Subscription management and per-plan phone limits', 'Multilingual marketing site with pricing, FAQ and blog'],
    },
    note: { tr: 'Görsellerdeki marka adı, logo ve veriler örnek amaçlıdır.', en: 'The brand name, logo and data shown in the images are for illustration only.' },
  },

  'technical-service': {
    img: 1, status: 'live-personal',
    stack: ['Laravel', 'PHP', 'MySQL', 'REST API', 'C# / .NET 8', 'WMI'],
    summary: {
      tr: 'Bilgisayar ve laptop teknik servis süreçlerini tek panelde toplayan web uygulaması ve Windows donanım agent’ı.',
      en: 'A web application that brings computer and laptop repair operations into a single panel, plus a Windows hardware agent.',
    },
    about: {
      tr: 'Bilgisayar ve laptop teknik servis süreçlerinin dijital ortamda yönetilmesi için Laravel ile bir web uygulaması geliştirdim. Müşteri kayıtlarından cihaz takibine, servis işlemlerinden ödeme yönetimine kadar temel operasyonlar tek bir panelde toplanıyor. Sisteme ek olarak .NET 8 ile bir Windows agent’ı yazdım: servise gelen cihaza kurulan agent; bilgisayar adı, üretici, model ve BIOS seri numarası gibi donanım bilgilerini ve destekleyen cihazlarda işlemci sıcaklığını WMI üzerinden okuyor. Toplanan veriler 10 dakikada bir, API anahtarıyla doğrulanan bir uç nokta üzerinden panele iletiliyor; böylece cihaz bilgileri elle girilmeden kayda geçiyor. Kendimi geliştirmek amacıyla başlattığım proje servis.senakaya.tr adresinde yayında.',
      en: 'I built a Laravel web application for managing computer and laptop repair operations digitally. Core operations, from customer records and device tracking to service work and payments, are gathered in a single panel. On top of it, I wrote a Windows agent in .NET 8: installed on a device that comes in for repair, it reads hardware details such as computer name, manufacturer, model and BIOS serial number, plus CPU temperature on supported machines, through WMI. Every 10 minutes the data is sent to the panel through an endpoint secured with an API key, so device details are recorded without manual entry. I started the project to sharpen my skills, and it is live at servis.senakaya.tr.',
    },
    highlights: {
      tr: ['Müşteri yönetimi ve servis kayıtları', 'Cihaz marka, model ve seri numarası takibi', 'Parça ve stok hareketleri', 'İşçilik ve indirim hesaplamaları, ödeme durumu kontrolü', '.NET 8 ile donanım ve sıcaklık verisi toplayan Windows agent’ı', 'API anahtarıyla doğrulanan agent bağlantısı'],
      en: ['Customer management and service records', 'Device brand, model and serial number tracking', 'Parts and stock movements', 'Labor and discount calculations, payment status tracking', 'Windows agent in .NET 8 that collects hardware and temperature data', 'Agent connection secured with an API key'],
    },
    links: [
      { label: 'servis.senakaya.tr', url: 'https://servis.senakaya.tr/' },
    ],
  },

  'photography-portfolio': {
    img: 2, status: 'live',
    stack: ['Laravel', 'PHP', 'MySQL', 'JavaScript', 'Responsive Design'],
    summary: {
      tr: 'Bir fotoğrafçı için galeri odaklı kişisel web sitesi ve içerik yönetim paneli.',
      en: 'A gallery-focused personal website and content management panel for a photographer.',
    },
    about: {
      tr: 'Bir fotoğrafçı için Laravel ile kişisel web sitesi ve yönetim paneli geliştirdim. Web sitesi, fotoğraf çalışmalarını farklı kategoriler altında sergileyen bir galeri yapısıyla tasarlandı. Yönetim paneli üzerinden slider, kategoriler, fotoğraf koleksiyonları, ekipmanlar ve site ayarları yönetilebiliyor. Proje, ziyaretçilere sade ve görsel odaklı bir deneyim sunarken içerik yönetimini de kolaylaştırmayı hedefliyor. Site yayında.',
      en: 'I built a personal website and admin panel for a photographer with Laravel. The website is designed around a gallery that showcases the work under different categories. From the admin panel, the slider, categories, photo collections, equipment and site settings can all be managed. The project aims to give visitors a clean, image-first experience while keeping content management simple. The site is live.',
    },
    highlights: {
      tr: ['Kategorilere ayrılmış galeri yapısı', 'Panelden slider, kategori ve koleksiyon yönetimi', 'Ekipman ve site ayarlarının yönetimi', 'Sade, görsel odaklı ve duyarlı arayüz'],
      en: ['Gallery organized by category', 'Slider, category and collection management from the panel', 'Equipment and site settings management', 'Clean, image-first and responsive interface'],
    },
  },

  'image-optimizer': {
    img: 1, status: null,
    stack: ['Python', 'PySide6', 'Pillow'],
    summary: {
      tr: 'Görsel kalitesini koruyarak dosya boyutunu azaltan Python masaüstü uygulaması.',
      en: 'A Python desktop app that reduces image file size while preserving quality.',
    },
    about: {
      tr: 'Python, PySide6 ve Pillow kullanarak bir masaüstü görsel optimizasyon uygulaması geliştirdim. Uygulama, görsel kalitesini korurken dosya boyutlarını azaltan işleme ve optimizasyon özellikleri sunuyor. PySide6 ile hazırlanan arayüz sayesinde görseller teknik bilgi gerektirmeden hızlıca optimize edilebiliyor.',
      en: 'I built a desktop image optimization app with Python, PySide6 and Pillow. It offers processing and optimization features that reduce file size while preserving image quality. Thanks to its PySide6 interface, images can be optimized quickly without any technical knowledge.',
    },
    highlights: {
      tr: ['PySide6 ile masaüstü arayüz', 'Pillow ile görsel işleme ve optimizasyon', 'Kaliteyi koruyarak dosya boyutunu azaltma'],
      en: ['Desktop interface built with PySide6', 'Image processing and optimization with Pillow', 'Smaller file sizes with preserved quality'],
    },
  },
}
