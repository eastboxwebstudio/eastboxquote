
export type Language = 'en' | 'ms';

export const translations = {
  en: {
    nav: {
      services: "Services",
      process: "Process",
      getQuote: "Get Quote",
      instantQuote: "Get Instant Quote"
    },
    hero: {
      available: "Available for New Projects",
      headline: "We Build Websites That",
      headlineHighlight: "Drive Results.",
      subhead: "Eastbox Web Studio blends premium design with smart technology. Get a professional quotation for your custom website in seconds, not days.",
      ctaPrimary: "Get Free Quote",
      ctaSecondary: "Contact Sales",
      trust: "Trusted by Malaysian SMEs & Startups. No hidden fees."
    },
    features: {
      title: "Why Choose Eastbox?",
      subtitle: "We don't just write code; we engineer digital solutions that help your business grow.",
      items: [
        { title: "Custom Design", desc: "No templates. We design unique digital experiences tailored to your brand identity." },
        { title: "Mobile First", desc: "Responsive by nature. Your website will look stunning on every device, from phone to desktop." },
        { title: "Modern Tech Stack", desc: "Built with React, Next.js, and clean code for lightning-fast performance and SEO ranking." }
      ]
    },
    process: {
        title: "How It Works",
        steps: [
            { title: "Describe Idea", step: "01" },
            { title: "Get Free Quote", step: "02" },
            { title: "Start Build", step: "03" }
        ]
    },
    footer: {
        privacy: "Privacy Policy",
        terms: "Terms of Service",
        whatsapp: "WhatsApp Us",
        staffAccess: "Staff Access"
    },
    chat: {
        headerTitle: "Eastbox AI Estimator",
        online: "Online",
        analyzing: "Analyzing requirements...",
        quotationReady: "Quotation Ready",
        inputPlaceholder: "Describe your project (e.g., 'I need a 5-page corporate site for my law firm')...",
        disclaimer: "Eastbox AI provides estimates only. Final pricing subject to detailed review.",
        startNew: "Start New Estimation",
        sendBtn: "Send",
        needsInfoTitle: "Things I need to know:",
        welcomeMessage: "Hi! Welcome to Eastbox Web Studio. I'm your Web Developer. Tell me about the website you need (e.g., Corporate website, E-commerce, Landing page), and I'll generate a custom quotation for you instantly.",
        errorMessage: "Sorry, I encountered a temporary error connecting to the estimation engine. Please try again."
    },
    quote: {
        title: "Official Estimation",
        ref: "Reference No.",
        timeline: "Estimated Timeline",
        desc: "Description",
        amount: "Amount (RM)",
        total: "Total Estimate",
        whatsapp: "Send to WhatsApp",
        whatsappNote: "Send this directly to the designer (012-2211478) to start the project."
    },
    leadForm: {
      title: "Unlock Your Quotation",
      subtitle: "Please provide your contact details to view the full cost breakdown.",
      nameLabel: "Your Name",
      phoneLabel: "WhatsApp Number",
      submitBtn: "View Quotation",
      privacyNote: "We respect your privacy. Your details are only used for this project."
    },
    admin: {
      title: "Order Dashboard",
      subtitle: "Manage incoming quotations and leads",
      totalLeads: "Leads",
      searchPlaceholder: "Search by name, phone or project...",
      colDate: "Date",
      colCustomer: "Customer",
      colProject: "Project",
      colAmount: "Amount",
      colStatus: "Status",
      colAction: "Action",
      noLeads: "No leads found yet.",
      loginTitle: "Staff Access",
      loginSubtitle: "Enter your 6-digit access code",
      accessCodeLabel: "Access Code",
      loginBtn: "Authenticate",
      invalidCode: "Invalid Access Code"
    }
  },
  ms: {
    nav: {
      services: "Servis",
      process: "Proses",
      getQuote: "Dapatkan Sebut Harga",
      instantQuote: "Sebut Harga Segera"
    },
    hero: {
      available: "Dibuka untuk Projek Baru",
      headline: "Kami Bina Laman Web Yang",
      headlineHighlight: "Membawa Hasil.",
      subhead: "Eastbox Web Studio menggabungkan reka bentuk premium dengan teknologi pintar. Dapatkan sebut harga profesional untuk laman web anda dalam beberapa saat.",
      ctaPrimary: "Dapatkan Sebut Harga Percuma",
      ctaSecondary: "Hubungi Jualan",
      trust: "Dipercayai oleh PKS & Startup Malaysia. Tiada caj tersembunyi."
    },
    features: {
      title: "Kenapa Pilih Eastbox?",
      subtitle: "Kami bukan sekadar menulis kod; kami membina solusi digital yang membantu perniagaan anda berkembang.",
      items: [
        { title: "Reka Bentuk Khas", desc: "Tiada templat. Kami mereka pengalaman digital unik yang disesuaikan dengan identiti jenama anda." },
        { title: "Mesra Mudah Alih", desc: "Responsif secara semula jadi. Laman web anda akan kelihatan menakjubkan pada setiap peranti." },
        { title: "Teknologi Moden", desc: "Dibina dengan React, Next.js, dan kod bersih untuk prestasi pantas dan ranking SEO." }
      ]
    },
    process: {
        title: "Bagaimana Ia Berfungsi",
        steps: [
            { title: "Ceritakan Idea", step: "01" },
            { title: "Dapat Sebut Harga Percuma", step: "02" },
            { title: "Mula Bina", step: "03" }
        ]
    },
    footer: {
        privacy: "Polisi Privasi",
        terms: "Terma Perkhidmatan",
        whatsapp: "WhatsApp Kami",
        staffAccess: "Akses Staf"
    },
    chat: {
        headerTitle: "Penganggar AI Eastbox",
        online: "Dalam Talian",
        analyzing: "Menganalisis keperluan...",
        quotationReady: "Sebut Harga Sedia",
        inputPlaceholder: "Terangkan projek anda (cth., 'Saya perlukan laman web korporat 5 halaman')...",
        disclaimer: "AI Eastbox hanya memberikan anggaran. Harga muktamad tertakluk kepada semakan terperinci.",
        startNew: "Mulakan Anggaran Baru",
        sendBtn: "Hantar",
        needsInfoTitle: "Perkara yang saya perlu tahu:",
        welcomeMessage: "Hai! Selamat datang ke Eastbox Web Studio. Saya Pembangun Web anda. Beritahu saya tentang laman web yang anda perlukan (cth., Laman korporat, E-dagang), dan saya akan sediakan sebut harga khas untuk anda.",
        errorMessage: "Maaf, saya menghadapi ralat sementara semasa menyambung ke enjin anggaran. Sila cuba lagi."
    },
    quote: {
        title: "Anggaran Rasmi",
        ref: "No. Rujukan",
        timeline: "Anggaran Masa",
        desc: "Deskripsi",
        amount: "Jumlah (RM)",
        total: "Jumlah Anggaran",
        whatsapp: "Hantar ke WhatsApp",
        whatsappNote: "Hantar terus kepada pereka (012-2211478) untuk memulakan projek."
    },
    leadForm: {
      title: "Buka Sebut Harga Anda",
      subtitle: "Sila berikan butiran hubungi anda untuk melihat kos penuh.",
      nameLabel: "Nama Anda",
      phoneLabel: "Nombor WhatsApp",
      submitBtn: "Lihat Sebut Harga",
      privacyNote: "Kami menghormati privasi anda. Butiran hanya digunakan untuk projek ini."
    },
    admin: {
      title: "Papan Pemuka Tempahan",
      subtitle: "Urus sebut harga dan pelanggan masuk",
      totalLeads: "Pelanggan",
      searchPlaceholder: "Cari nama, tel atau projek...",
      colDate: "Tarikh",
      colCustomer: "Pelanggan",
      colProject: "Projek",
      colAmount: "Jumlah",
      colStatus: "Status",
      colAction: "Tindakan",
      noLeads: "Tiada pelanggan setakat ini.",
      loginTitle: "Akses Staf",
      loginSubtitle: "Masukkan kod akses 6-digit",
      accessCodeLabel: "Kod Akses",
      loginBtn: "Sahkan",
      invalidCode: "Kod Akses Tidak Sah"
    }
  }
};
    