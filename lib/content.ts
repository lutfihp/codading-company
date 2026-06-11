export type Locale = 'en' | 'id'

const en: Record<string, string> = {
  // nav
  'nav.about': 'About',
  'nav.services': 'Services',
  'nav.portfolio': 'Portfolio',
  'nav.blog': 'Insights',
  'nav.contact': 'Contact',
  'nav.cta': 'Contact Us',

  // hero
  'hero.eyebrow': 'Software house · Indonesia',
  'hero.title': 'Websites & software, built one‑on‑one.',
  'hero.subtitle': 'Codading is a small software house helping local businesses, schools, and early-stage startups launch web products they can rely on — working ',
  'hero.subtitle.strong': 'directly with our team',
  'hero.subtitle.after': ', no middlemen, no agency markup.',
  'hero.cta1': 'See Our Work',
  'hero.cta2': 'Start a Project',
  'hero.trust': 'Clear communication · Fair pricing · On-time delivery',

  // about
  'about.eyebrow': 'About',
  'about.title': "We build your project. Hands-on, start to finish.",
  'about.lead': "Codading isn't an agency with layers of account managers. It's ",
  'about.lead.strong': 'a small, dedicated team',
  'about.lead.after': ' who designs, builds, and ships your product — and stays accountable for it.',
  'about.body': "That means when you have a question, you talk to the people actually building it. No telephone game, no hidden subcontractors. Just honest, hands-on work and software that's built to last.",
  'about.pillar1.title': 'Quality Work',
  'about.pillar1.desc': 'Clean, maintainable code and thoughtful design — built to professional standards, not cut corners.',
  'about.pillar2.title': 'Honest Communication',
  'about.pillar2.desc': 'Straight answers, realistic timelines, and regular updates. You always know where your project stands.',
  'about.pillar3.title': 'On-Time Delivery',
  'about.pillar3.desc': 'Clear milestones and dependable delivery. We respect your launch dates and your budget.',

  // services
  'services.eyebrow': 'Services',
  'services.title': 'What we can build for you',
  'services.subtitle': 'From a simple company profile to a full software product — everything tailored to your business and your budget.',
  'svc1.title': 'Web Development',
  'svc1.desc': 'Company profiles, landing pages, and business websites that load fast, look great, and bring in customers.',
  'svc2.title': 'SaaS & Product Development',
  'svc2.desc': 'Turning your idea into real software — MVPs, internal tools, and products built from the ground up, ready to launch.',
  'svc3.title': 'UI/UX & Web Design',
  'svc3.desc': 'Wireframes, prototypes, and design systems — then pixel-perfect implementation from Figma to code.',
  'svc4.title': 'Website Redesign',
  'svc4.desc': 'Refresh an outdated site with modern design, better performance, and a structure built to grow with you.',

  // portfolio
  'portfolio.eyebrow': 'Portfolio',
  'portfolio.title': 'Selected work',
  'portfolio.subtitle': 'A mix of personal builds and concept projects that show what Codading can do.',
  'badge.personal': 'Personal Project',
  'badge.concept': 'Concept',
  'badge.conceptNote': 'Concept project to showcase capability',
  'portfolio.stackLabel': 'Tech stack',
  'proj1.title': 'Online Tutoring Platform',
  'proj1.desc': 'A bilingual platform connecting students with local tutors — class scheduling, live video sessions, progress tracking, and integrated payments.',
  'proj1.live': 'Visit Live',
  'proj2.title': 'TokoKita — POS & Inventory',
  'proj2.desc': 'A lightweight point-of-sale and stock manager for warung and small retail shops — offline-friendly, with simple daily sales reports.',
  'proj3.title': 'SekolahKu — School Profile & Admissions',
  'proj3.desc': 'A modern school website with online admissions, announcements, and a parent portal — easy for non-technical staff to keep updated.',

  // blog / insights
  'blog.eyebrow': 'Insights',
  'blog.title': 'Notes from the workshop',
  'blog.byline': 'Written by the founder',
  'blog.readmore': 'Read on Medium',
  'post1.title': 'Why your small business needs a website in 2026',
  'post1.excerpt': "It's not about looking fancy — it's about being found, building trust, and not losing customers to competitors who are easier to reach online.",
  'post2.title': 'MVP first: launching a product without overspending',
  'post2.excerpt': 'How to validate your software idea with a focused first version — and avoid the most common (and most expensive) early mistakes.',
  'post3.title': 'Figma to code: keeping designs pixel-perfect',
  'post3.excerpt': 'My workflow for turning a polished design into clean, responsive code that matches the mockup exactly — down to the spacing.',
  'post.meta': 'Placeholder · 5 min read',

  // contact
  'contact.eyebrow': 'Contact',
  'contact.title': "Let's build something",
  'contact.body': 'Have a project in mind, or just want to ask a question? Reach out directly — no long forms, no sales pitch. Just a real conversation about what you need.',
  'contact.whatsapp': 'Chat on WhatsApp',
  'contact.email': 'Send an Email',
  'contact.reply': 'Usually replies within 1 business day',

  // footer
  'footer.tagline': 'Software, built one-on-one.',
  'footer.navTitle': 'Navigate',
  'footer.connectTitle': 'Get in touch',
  'footer.rights': '© 2026 Codading. All rights reserved.',
  'footer.madein': 'Built with care in Indonesia',
}

const id: Record<string, string> = {
  // nav
  'nav.about': 'Tentang',
  'nav.services': 'Layanan',
  'nav.portfolio': 'Portofolio',
  'nav.blog': 'Artikel',
  'nav.contact': 'Kontak',
  'nav.cta': 'Hubungi Kami',

  // hero
  'hero.eyebrow': 'Software house · Indonesia',
  'hero.title': 'Website & software, dibuat langsung bersama Anda.',
  'hero.subtitle': 'Codading adalah software house kecil yang membantu bisnis lokal, sekolah, dan startup tahap awal meluncurkan produk web yang andal — bekerja ',
  'hero.subtitle.strong': 'langsung dengan tim kami',
  'hero.subtitle.after': ', tanpa perantara, tanpa biaya agensi.',
  'hero.cta1': 'Lihat Portofolio',
  'hero.cta2': 'Mulai Proyek',
  'hero.trust': 'Komunikasi jelas · Harga wajar · Tepat waktu',

  // about
  'about.eyebrow': 'Tentang',
  'about.title': 'Kami membangun proyek Anda. Langsung, dari awal hingga akhir.',
  'about.lead': 'Codading bukan agensi dengan banyak lapisan manajer. Hanya ',
  'about.lead.strong': 'tim kecil yang berdedikasi',
  'about.lead.after': ' yang merancang, membangun, dan merilis produk Anda — serta bertanggung jawab penuh atasnya.',
  'about.body': 'Artinya, saat Anda punya pertanyaan, Anda berbicara langsung dengan orang yang benar-benar membangunnya. Tanpa miskomunikasi, tanpa subkontraktor tersembunyi. Hanya kerja yang jujur, langsung, dan software yang dibuat untuk bertahan lama.',
  'about.pillar1.title': 'Kerja Berkualitas',
  'about.pillar1.desc': 'Kode yang rapi dan mudah dirawat serta desain yang matang — dibuat dengan standar profesional, bukan asal jadi.',
  'about.pillar2.title': 'Komunikasi Jujur',
  'about.pillar2.desc': 'Jawaban yang lugas, jadwal yang realistis, dan kabar berkala. Anda selalu tahu posisi proyek Anda.',
  'about.pillar3.title': 'Tepat Waktu',
  'about.pillar3.desc': 'Tahapan yang jelas dan pengerjaan yang dapat diandalkan. Kami menghormati tenggat dan anggaran Anda.',

  // services
  'services.eyebrow': 'Layanan',
  'services.title': 'Yang bisa kami bangun untuk Anda',
  'services.subtitle': 'Dari profil perusahaan sederhana hingga produk software lengkap — semuanya disesuaikan dengan bisnis dan anggaran Anda.',
  'svc1.title': 'Pengembangan Web',
  'svc1.desc': 'Profil perusahaan, landing page, dan website bisnis yang cepat, tampil menarik, dan mendatangkan pelanggan.',
  'svc2.title': 'Pengembangan Produk & SaaS',
  'svc2.desc': 'Mewujudkan ide Anda menjadi software nyata — MVP, alat internal, dan produk yang dibangun dari nol hingga siap diluncurkan.',
  'svc3.title': 'Desain UI/UX & Web',
  'svc3.desc': 'Wireframe, prototipe, dan design system — lalu implementasi presisi dari Figma ke kode.',
  'svc4.title': 'Desain Ulang Website',
  'svc4.desc': 'Menyegarkan situs lama dengan desain modern, performa lebih baik, dan struktur yang siap tumbuh bersama Anda.',

  // portfolio
  'portfolio.eyebrow': 'Portofolio',
  'portfolio.title': 'Karya pilihan',
  'portfolio.subtitle': 'Perpaduan proyek pribadi dan proyek konsep yang menunjukkan kemampuan Codading.',
  'badge.personal': 'Proyek Pribadi',
  'badge.concept': 'Konsep',
  'badge.conceptNote': 'Proyek konsep untuk menunjukkan kemampuan',
  'portfolio.stackLabel': 'Teknologi',
  'proj1.title': 'Platform Les Online',
  'proj1.desc': 'Platform dwibahasa yang menghubungkan siswa dengan tutor lokal — penjadwalan kelas, sesi video langsung, pemantauan progres, dan pembayaran terintegrasi.',
  'proj1.live': 'Kunjungi',
  'proj2.title': 'TokoKita — POS & Inventaris',
  'proj2.desc': 'Kasir dan pengelola stok ringan untuk warung dan toko ritel kecil — bisa offline, dengan laporan penjualan harian yang sederhana.',
  'proj3.title': 'SekolahKu — Profil & Penerimaan Siswa',
  'proj3.desc': 'Website sekolah modern dengan penerimaan siswa online, pengumuman, dan portal orang tua — mudah diperbarui oleh staf non-teknis.',

  // blog / insights
  'blog.eyebrow': 'Artikel',
  'blog.title': 'Catatan dari ruang kerja',
  'blog.byline': 'Ditulis oleh founder',
  'blog.readmore': 'Baca di Medium',
  'post1.title': 'Mengapa bisnis kecil Anda butuh website di 2026',
  'post1.excerpt': 'Bukan soal tampil mewah — tapi soal ditemukan, membangun kepercayaan, dan tidak kehilangan pelanggan ke pesaing yang lebih mudah dijangkau online.',
  'post2.title': 'MVP dulu: meluncurkan produk tanpa boros biaya',
  'post2.excerpt': 'Cara memvalidasi ide software Anda dengan versi pertama yang fokus — dan menghindari kesalahan awal yang paling umum (dan paling mahal).',
  'post3.title': 'Dari Figma ke kode: menjaga desain tetap presisi',
  'post3.excerpt': 'Alur kerja saya mengubah desain yang matang menjadi kode rapi dan responsif yang sama persis dengan mockup — hingga ke detail spasinya.',
  'post.meta': 'Placeholder · 5 menit baca',

  // contact
  'contact.eyebrow': 'Kontak',
  'contact.title': 'Ayo mulai sesuatu',
  'contact.body': 'Punya proyek dalam pikiran, atau sekadar ingin bertanya? Hubungi langsung — tanpa formulir panjang, tanpa rayuan penjualan. Cukup percakapan nyata tentang kebutuhan Anda.',
  'contact.whatsapp': 'Chat via WhatsApp',
  'contact.email': 'Kirim Email',
  'contact.reply': 'Biasanya membalas dalam 1 hari kerja',

  // footer
  'footer.tagline': 'Software, dibuat langsung bersama Anda.',
  'footer.navTitle': 'Navigasi',
  'footer.connectTitle': 'Hubungi',
  'footer.rights': '© 2026 Codading. Hak cipta dilindungi.',
  'footer.madein': 'Dibuat dengan sepenuh hati di Indonesia',
}

export const content: Record<Locale, Record<string, string>> = { en, id }
