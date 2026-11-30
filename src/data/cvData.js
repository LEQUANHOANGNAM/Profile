export const PROFILE_META = {
  name: 'Le Quan Hoang Nam',
  shortName: 'Hoang Nam',
  initials: 'LN',
  email: 'lenam.160304@gmail.com',
  phone: '0941358133',
  phoneHref: 'tel:+84941358133',
  githubUrl: 'https://github.com/LEQUANHOANGNAM',
  githubHandle: 'github.com/LEQUANHOANGNAM',
  gitlabUrl: 'https://gitlab.com/hoangnam160304',
  gitlabHandle: 'gitlab.com/hoangnam160304',
  // Automatically uses your GitHub avatar (falls back cleanly to "LN" initials if offline).
  // To use a local portrait photo instead, save it to public/avatar.jpg and put './avatar.jpg' first.
  avatarSources: ['https://github.com/LEQUANHOANGNAM.png'],
};

export const CV_CONTENT = {
  en: {
    nav: {
      overview: 'Overview',
      experience: 'Experience',
      projects: 'Projects',
      skills: 'Skills',
      education: 'Education',
      printPdf: 'Export PDF',
      copied: 'Copied to clipboard',
    },
    hero: {
      availability: 'Open to Junior Full-Stack / Backend Roles',
      role: 'Full-Stack Developer',
      stackLine: 'Laravel · ReactJS · RESTful APIs · E-Commerce & AI Integrations',
      location: 'Long Binh Ward, Ho Chi Minh City, Vietnam',
      summary:
        'Full-Stack Developer (Laravel, ReactJS) with 1+ year of experience building, shipping and maintaining production e-commerce platforms. Delivered core backend features across three products (BuddhaZon, FashionUp, OpenGate): secure authentication, order management with order splitting, PayOS/VNPay payment and GHTK shipping integrations, a Gemini-powered AI chatbot, real-time seller–user chat over WebSockets, and a TikTok Shop integration (OAuth 2.0, asynchronous product sync with queues, review-status tracking). Also built responsive React interfaces for VibeToBox, an AI-powered apparel design platform. Strong in RESTful API design, third-party API integration, MySQL, Docker, Jenkins CI/CD, Linux and Agile/Scrum teamwork.',
      ctaEmail: 'Copy Email',
      ctaContact: 'Send Email',
      ctaPrint: 'Print / Save PDF',
      highlights: [
        {
          value: '1+ yr',
          label: 'Production Experience',
          detail: 'Shipping & maintaining live e-commerce platforms',
        },
        {
          value: '4',
          label: 'Live Commercial Products',
          detail: 'BuddhaZon · FashionUp · OpenGate · VibeToBox',
        },
        {
          value: '12',
          label: 'TikTok Shop REST APIs',
          detail: 'OAuth 2.0, atomic queue sync (1–100 items/batch)',
        },
        {
          value: '3.2 / 4.0',
          label: 'B.Sc. IT GPA',
          detail: 'University of Transport Ho Chi Minh City',
        },
      ],
    },
    sections: {
      experience: {
        eyebrow: 'CAREER HISTORY',
        title: 'Professional Experience',
        subtitle:
          'Production backend architecture, third-party commerce integrations, real-time messaging, and responsive React interfaces.',
        engineeringPractices: 'Engineering Practices',
        liveSite: 'Live site',
        expandAll: 'Expand all projects',
        collapseAll: 'Compact view',
      },
      projects: {
        eyebrow: 'SELECTED WORK',
        title: 'Featured Systems & Projects',
        subtitle:
          'Filter by engineering domain to inspect production platforms, third-party API pipelines, and graduation research.',
        filters: [
          { id: 'all', label: 'All Projects' },
          { id: 'fullstack', label: 'Full-Stack' },
          { id: 'backend', label: 'Backend & APIs' },
          { id: 'frontend', label: 'Frontend & AI' },
        ],
        visitLive: 'Visit live platform',
        viewDetails: 'Architecture details',
        hideDetails: 'Hide details',
      },
      skills: {
        eyebrow: 'TECHNICAL STACK',
        title: 'Skills & Integrations',
        subtitle:
          'Core technologies, payment/shipping ecosystems, AI APIs, and DevOps workflows used in daily production work.',
      },
      education: {
        eyebrow: 'ACADEMICS & LANGUAGES',
        title: 'Education & Languages',
        subtitle: 'Formal computer science foundation and working language proficiency.',
        gpaLabel: 'GPA',
        languagesTitle: 'Languages',
      },
      contact: {
        eyebrow: 'LET’S CONNECT',
        title: 'Ready to contribute to your engineering team',
        subtitle:
          'Seeking a Junior Full-Stack or Backend Developer role in Ho Chi Minh City or Remote. Feel free to reach out directly via email or phone.',
        copyEmail: 'Copy email',
        copyPhone: 'Copy phone',
        downloadPdf: 'Print / Save PDF',
      },
    },
    experience: [
      {
        id: 'tien-phong-cds',
        role: 'Software Developer (Laravel / React)',
        company: 'Tien Phong CDS Joint Stock Company',
        period: '10/2025 – Present',
        location: 'Ho Chi Minh City, Vietnam',
        badge: 'Current',
        summary:
          'Delivered core backend systems, payment/shipping gateways, WebSocket chat, Gemini AI chatbots, and a full TikTok Shop Open API pipeline across three production e-commerce products.',
        projects: [
          {
            id: 'opengate',
            name: 'Project 3 — OpenGate',
            url: 'https://opg.com.vn/',
            urlLabel: 'opg.com.vn',
            status: 'Production · Multi-Brand Marketplace',
            description:
              'A multi-brand Vietnamese fashion marketplace extended from the BuddhaZon and FashionUp codebase, featuring end-to-end TikTok Shop Open API integration.',
            tags: [
              'Laravel',
              'TikTok Shop API v202309',
              'OAuth 2.0',
              'Laravel Queues',
              'REST API (12 endpoints)',
              'MySQL',
            ],
            bullets: [
              'Extended the proven Laravel foundation from BuddhaZon and FashionUp (authentication, order splitting, PayOS/VNPay payment, GHTK shipping, AI chatbot, real-time chat) for the multi-brand marketplace, shortening delivery time.',
              'Integrated the TikTok Shop Open API (v202309): implemented OAuth 2.0 shop authorization (state-based CSRF protection, code-to-token exchange, shop cipher retrieval) with automatic access-token refresh, and role-based access for company-wide and per-store shops.',
              'Built the product sync pipeline that pushes 1–100 products per batch to TikTok Shop (image upload, listing-eligibility check, product creation submitted for review) and pulls back review status (PENDING_REVIEW / ACTIVE / REJECTED) without duplicate listings; designed a category-mapping module for TikTok categories, brands, attributes, warehouses and package defaults.',
              'Implemented asynchronous processing with Laravel queue jobs and a per-minute scheduled fallback for environments without a queue worker, using atomic job claiming to prevent duplicates and tracking each item from QUEUED to ACTIVE / REJECTED / FAILED with clear error messages.',
              'Delivered 12 REST endpoints (batch sync, status polling, cached category / attribute / brand / warehouse lookups), authored the integration guide for the frontend team, and resolved production issues (stuck sync jobs, a PHP 8 static-call error in TikTok order creation).',
            ],
          },
          {
            id: 'buddhazon',
            name: 'Project 1 — BuddhaZon',
            url: 'https://buddhazon.newweb.vn/vi',
            urlLabel: 'buddhazon.newweb.vn',
            status: 'Live Platform · Global E-Commerce',
            description:
              'A global e-commerce platform for Buddhist and feng shui products with online payments, shipping, custom merit modules, Gemini AI chatbot, and WebSocket chat.',
            tags: ['Laravel', 'PayOS', 'VNPay', 'GHTK', 'Gemini AI', 'WebSockets (Soketi/Pusher)'],
            bullets: [
              'Engineered core Laravel backend modules on the live platform: user authentication (login/logout), the end-to-end order flow and order-splitting logic.',
              'Integrated PayOS and VNPay online payments (alongside cash payment) and GHTK shipping; fixed and hardened payment and authentication flows to improve checkout reliability.',
              'Designed and built the Merit Certificate (Chứng nhận Phát tâm), Merit Donation (Phát tâm) and Karma Points modules from scratch, covering data model, business logic and user-facing pages.',
              'Delivered a Google Gemini-powered AI chatbot to assist visitors, and a real-time seller–user chat using WebSockets (Soketi, Pusher protocol).',
              'Triaged bug reports across multiple modules and shipped fixes and hotfixes to the production system.',
            ],
          },
          {
            id: 'fashionup',
            name: 'Project 2 — FashionUp',
            url: 'https://fashionup.newweb.vn/vi',
            urlLabel: 'fashionup.newweb.vn',
            status: 'In Development · Fashion E-Commerce',
            description:
              'A fashion e-commerce platform owning core Laravel backend architecture, reusable commerce integrations, AI/WebSocket communication, and responsive frontend pages.',
            tags: ['Laravel', 'ReactJS', 'PayOS / VNPay', 'GHTK', 'Gemini AI', 'WebSockets'],
            bullets: [
              'Owned most of the core Laravel backend: designed data models, business logic and API endpoints for the platform’s main e-commerce features.',
              'Reused and adapted the payment (PayOS/VNPay), shipping (GHTK) and order flows already proven on BuddhaZon, accelerating delivery.',
              'Implemented the Gemini-powered AI chatbot and the real-time seller–user chat (WebSockets) on this platform.',
              'Built responsive interfaces for the main pages (Home, Product listing, Product detail) and connected frontend and backend end to end.',
            ],
          },
        ],
        practices: [
          'Built and deployed in an environment using Docker, Jenkins CI/CD and Linux servers; contributed ReactJS UI features on selected projects.',
          'Worked in Agile sprints: handled bug reports, participated in code reviews and delivered hotfixes through Git workflows.',
        ],
      },
      {
        id: 'nang-phan-rang-ai',
        role: 'Frontend Developer (Remote)',
        company: 'Nang Phan Rang Artificial Intelligence',
        period: '02/2026 – Present',
        location: 'Remote, Vietnam',
        badge: 'Current · Remote',
        summary:
          'Building responsive ReactJS interfaces and reusable component libraries for VibeToBox, an AI-powered custom apparel design platform.',
        projects: [
          {
            id: 'vibetobox',
            name: 'Project — VibeToBox',
            url: 'https://vibetobox.com',
            urlLabel: 'vibetobox.com',
            status: 'Live Platform · AI Apparel Design',
            description:
              'An AI-powered custom apparel design platform where users generate artwork from text prompts or photos and order custom-printed products.',
            tags: ['ReactJS', 'Responsive UI', 'Reusable Components', 'TikTok Pixel', 'Git Workflow'],
            bullets: [
              'Developed responsive ReactJS interfaces for most pages, including the Home page and the AI Design Tool, where users generate artwork from text prompts or photos and order custom-printed products.',
              'Built reusable React components to keep the UI consistent and speed up delivery of new pages.',
              'Integrated TikTok Pixel event tracking to measure visitor traffic and support ad campaign performance.',
              'Delivered pages and fixes on schedule while working independently in a fully remote setup using Git workflows.',
            ],
          },
        ],
      },
      {
        id: 'alta-software',
        role: 'Backend Developer Intern (C# / .NET)',
        company: 'Alta Software',
        period: '05/2025 – 08/2025',
        location: 'Ho Chi Minh City, Vietnam',
        badge: 'Internship',
        summary:
          'Hands-on enterprise backend internship contributing to the Vietjet Air web project with C# and .NET under mentor guidance.',
        projects: [
          {
            id: 'vietjet-air',
            name: 'Vietjet Air Web Project',
            status: 'Enterprise Backend',
            description:
              'Enterprise web backend built on C# / .NET following layered architecture, API conventions, and strict code review practices.',
            tags: ['C#', '.NET', 'RESTful API', 'Layered Architecture', 'Git & Code Review'],
            bullets: [
              'Contributed to the Vietjet Air web project, gaining hands-on enterprise backend experience with C# and .NET under mentor guidance.',
              'Followed the team’s Git workflow, code review process and API standards, and applied mentor feedback to improve code quality.',
              'Strengthened fundamentals in object-oriented programming, layered architecture and RESTful API design.',
            ],
          },
        ],
      },
    ],
    featuredProjects: [
      {
        id: 'fp-opengate',
        title: 'OpenGate — Multi-Brand Marketplace & TikTok Shop Sync',
        period: 'Tien Phong CDS',
        categories: ['fullstack', 'backend'],
        url: 'https://opg.com.vn/',
        urlLabel: 'opg.com.vn',
        role: 'Backend & Integration Engineer',
        summary:
          'Multi-brand Vietnamese fashion marketplace featuring TikTok Shop Open API v202309 OAuth 2.0, atomic queue-based batch product sync (1–100 products/batch), and 12 REST endpoints.',
        highlights: [
          'OAuth 2.0 shop auth with state CSRF protection, cipher retrieval, and automatic token refresh',
          'Laravel Queue + per-minute scheduled fallback with atomic job claiming (zero duplicate listings)',
          'Category, brand, attribute, and warehouse mapping + cached lookup REST endpoints',
        ],
        stack: ['Laravel', 'TikTok Shop API', 'OAuth 2.0', 'Queues', 'MySQL', 'Docker'],
      },
      {
        id: 'fp-buddhazon',
        title: 'BuddhaZon — Global E-Commerce Platform',
        period: 'Tien Phong CDS',
        categories: ['fullstack', 'backend'],
        url: 'https://buddhazon.newweb.vn/vi',
        urlLabel: 'buddhazon.newweb.vn',
        role: 'Core Backend Developer',
        summary:
          'Live global Buddhist & feng shui commerce platform with order-splitting, PayOS/VNPay & GHTK integrations, custom Merit/Karma modules, Gemini AI chatbot, and WebSocket chat.',
        highlights: [
          'End-to-end order flow, order-splitting logic, hardened PayOS / VNPay checkout & GHTK shipping',
          'Built Merit Certificate (Chứng nhận Phát tâm), Merit Donation & Karma Points modules from scratch',
          'Google Gemini AI visitor assistant + real-time seller–user chat via Soketi / Pusher WebSockets',
        ],
        stack: ['Laravel', 'PayOS', 'VNPay', 'GHTK', 'Gemini API', 'Soketi WebSockets'],
      },
      {
        id: 'fp-vibetobox',
        title: 'VibeToBox — AI Custom Apparel Design Platform',
        period: '02/2026 – Present · Remote',
        categories: ['frontend'],
        url: 'https://vibetobox.com',
        urlLabel: 'vibetobox.com',
        role: 'Frontend Developer (ReactJS)',
        summary:
          'AI-powered apparel customization platform where users generate artwork from text prompts or photos and order custom-printed products.',
        highlights: [
          'Built responsive ReactJS pages including Home and the interactive AI Design Tool',
          'Created reusable React component system for visual consistency and rapid page delivery',
          'Integrated TikTok Pixel conversion & traffic event tracking for ad campaigns',
        ],
        stack: ['ReactJS', 'JavaScript ES6+', 'Responsive CSS', 'TikTok Pixel'],
      },
      {
        id: 'fp-fashionup',
        title: 'FashionUp — Fashion E-Commerce Platform',
        period: 'Tien Phong CDS',
        categories: ['fullstack', 'backend', 'frontend'],
        url: 'https://fashionup.newweb.vn/vi',
        urlLabel: 'fashionup.newweb.vn',
        role: 'Full-Stack Developer',
        summary:
          'Fashion e-commerce platform built end-to-end with core Laravel data models & APIs, adapted payment/shipping pipelines, Gemini AI assistant, and responsive storefront pages.',
        highlights: [
          'Owned core Laravel backend data models, business logic, and e-commerce REST APIs',
          'Implemented Gemini AI chatbot and WebSocket seller–user real-time chat',
          'Built responsive Home, Product Listing, and Product Detail pages wired end to end',
        ],
        stack: ['Laravel', 'ReactJS', 'MySQL', 'PayOS/VNPay', 'GHTK', 'Gemini AI'],
      },
      {
        id: 'fp-boarding-house',
        title: 'Boarding House Management System with AI Chatbot',
        period: '12/2025 – 04/2026 · Graduation Project',
        categories: ['fullstack', 'frontend', 'backend'],
        role: 'Full-Stack Developer (Graduation Thesis)',
        summary:
          'Full-stack property management web application for rooms, tenants, and rent payment tracking with an embedded natural-language AI chatbot.',
        highlights: [
          'Built ReactJS frontend, Node.js (Express) REST API, and MongoDB database from scratch',
          'Designed data models & API endpoints for room inventory, tenant records, and rent tracking',
          'Integrated a natural-language chatbot answering user queries about platform features and data',
        ],
        stack: ['ReactJS', 'Node.js', 'Express', 'MongoDB', 'AI Chatbot'],
      },
    ],
    skills: [
      {
        id: 'backend',
        title: 'Backend Engineering',
        items: [
          'PHP (Laravel)',
          'Eloquent ORM & MVC',
          'Queues & Scheduled Jobs',
          'Node.js (Express)',
          'C# (.NET)',
          'RESTful API Design',
          'JWT & OAuth 2.0',
          'Caching',
        ],
      },
      {
        id: 'frontend',
        title: 'Frontend Development',
        items: [
          'ReactJS',
          'JavaScript (ES6+)',
          'HTML5 & CSS3',
          'Responsive UI',
          'Reusable Components',
          'REST API Integration',
        ],
      },
      {
        id: 'integrations',
        title: 'Third-Party & AI Integrations',
        items: [
          'TikTok Shop Open API (OAuth 2.0, Sync)',
          'PayOS & VNPay Payments',
          'GHTK Shipping API',
          'Google Gemini AI Chatbot',
          'WebSockets (Soketi / Pusher)',
          'TikTok Pixel',
        ],
      },
      {
        id: 'database',
        title: 'Databases',
        items: ['MySQL', 'MongoDB', 'Schema Design', 'Query Optimization'],
      },
      {
        id: 'devops',
        title: 'DevOps & Cloud Tools',
        items: [
          'Git / GitHub / GitLab',
          'Docker',
          'Jenkins CI/CD',
          'Linux Servers',
          'AWS Fundamentals',
        ],
      },
      {
        id: 'practices',
        title: 'Engineering Practices',
        items: [
          'Agile / Scrum',
          'Code Review',
          'Production Debugging & Hotfixes',
          'API Documentation',
          'Python Scripting (Automation & GitHub Tooling)',
        ],
      },
    ],
    education: {
      degree: 'Bachelor of Information Technology',
      school: 'University of Transport Ho Chi Minh City',
      period: '2022 – 2026',
      location: 'Ho Chi Minh City',
      gpa: '3.2 / 4.0',
      languages: [
        {
          name: 'Vietnamese',
          level: 'Native',
          detail: 'Native speaker',
        },
        {
          name: 'English',
          level: 'B1',
          detail: 'Able to read technical documentation and write work emails',
        },
      ],
    },
  },
  vi: {
    nav: {
      overview: 'Tổng quan',
      experience: 'Kinh nghiệm',
      projects: 'Dự án',
      skills: 'Kỹ năng',
      education: 'Học vấn',
      printPdf: 'Xuất PDF',
      copied: 'Đã sao chép',
    },
    hero: {
      availability: 'Sẵn sàng cho vị trí Junior Full-Stack / Backend',
      role: 'Lập trình viên Full-Stack',
      stackLine: 'Laravel · ReactJS · RESTful API · E-Commerce & Tích hợp AI',
      location: 'Phường Long Bình, TP. Hồ Chí Minh',
      summary:
        'Lập trình viên Full-Stack (Laravel, ReactJS) với hơn 1 năm kinh nghiệm xây dựng, triển khai và vận hành các nền tảng thương mại điện tử thực tế. Đã phát triển các module backend cốt lõi cho 3 sản phẩm (BuddhaZon, FashionUp, OpenGate): xác thực bảo mật, quản lý & tách đơn hàng, tích hợp thanh toán PayOS/VNPay và vận chuyển GHTK, chatbot AI dùng Google Gemini, chat thời gian thực qua WebSockets, và tích hợp TikTok Shop (OAuth 2.0, đồng bộ sản phẩm bất đồng bộ bằng queue, theo dõi trạng thái duyệt). Đồng thời phát triển giao diện React responsive cho VibeToBox — nền tảng thiết kế thời trang tích hợp AI.',
      ctaEmail: 'Copy Email',
      ctaContact: 'Gửi Email',
      ctaPrint: 'In / Lưu PDF',
      highlights: [
        {
          value: '1+ năm',
          label: 'Kinh nghiệm Production',
          detail: 'Xây dựng & vận hành hệ thống TMĐT thực tế',
        },
        {
          value: '4',
          label: 'Sản phẩm Thương mại',
          detail: 'BuddhaZon · FashionUp · OpenGate · VibeToBox',
        },
        {
          value: '12',
          label: 'REST API TikTok Shop',
          detail: 'OAuth 2.0, đồng bộ queue (1–100 SP/lô)',
        },
        {
          value: '3.2 / 4.0',
          label: 'GPA Đại học CNTT',
          detail: 'ĐH Giao thông Vận tải TP.HCM (UTH)',
        },
      ],
    },
    sections: {
      experience: {
        eyebrow: 'KINH NGHIỆM LÀM VIỆC',
        title: 'Kinh nghiệm Chuyên môn',
        subtitle:
          'Thiết kế kiến trúc backend, tích hợp cổng thanh toán/vận chuyển/TikTok Shop, chat WebSockets và phát triển giao diện ReactJS.',
        engineeringPractices: 'Quy trình & Thực hành Kỹ thuật',
        liveSite: 'Xem trang web',
        expandAll: 'Mở rộng tất cả',
        collapseAll: 'Thu gọn',
      },
      projects: {
        eyebrow: 'SẢN PHẨM TIÊU BIỂU',
        title: 'Dự án & Hệ thống Nổi bật',
        subtitle:
          'Lọc theo mảng chuyên môn để xem chi tiết các nền tảng thương mại điện tử, pipeline tích hợp API và đồ án tốt nghiệp.',
        filters: [
          { id: 'all', label: 'Tất cả' },
          { id: 'fullstack', label: 'Full-Stack' },
          { id: 'backend', label: 'Backend & API' },
          { id: 'frontend', label: 'Frontend & AI' },
        ],
        visitLive: 'Mở sản phẩm thực tế',
        viewDetails: 'Xem chi tiết kỹ thuật',
        hideDetails: 'Ẩn chi tiết',
      },
      skills: {
        eyebrow: 'NĂNG LỰC KỸ THUẬT',
        title: 'Kỹ năng & Tích hợp',
        subtitle:
          'Công nghệ cốt lõi, hệ sinh thái thanh toán/vận chuyển, AI API và quy trình DevOps áp dụng trực tiếp trên môi trường production.',
      },
      education: {
        eyebrow: 'HỌC VẤN & NGOẠI NGỮ',
        title: 'Học vấn & Ngôn ngữ',
        subtitle: 'Nền tảng Công nghệ Thông tin và khả năng ngoại ngữ phục vụ công việc.',
        gpaLabel: 'GPA',
        languagesTitle: 'Ngôn ngữ',
      },
      contact: {
        eyebrow: 'LIÊN HỆ',
        title: 'Sẵn sàng đồng hành cùng đội ngũ kỹ thuật của bạn',
        subtitle:
          'Đang tìm kiếm cơ hội ở vị trí Junior Full-Stack hoặc Backend Developer tại TP.HCM hoặc Remote. Rất vui được trao đổi trực tiếp qua email hoặc điện thoại.',
        copyEmail: 'Copy email',
        copyPhone: 'Copy SĐT',
        downloadPdf: 'In / Lưu PDF',
      },
    },
    experience: [
      {
        id: 'tien-phong-cds',
        role: 'Lập trình viên Phần mềm (Laravel / React)',
        company: 'Công ty Cổ phần Tien Phong CDS',
        period: '10/2025 – Hiện tại',
        location: 'TP. Hồ Chí Minh, Việt Nam',
        badge: 'Hiện tại',
        summary:
          'Phát triển hệ thống backend cốt lõi, cổng thanh toán/vận chuyển, chat WebSocket, chatbot Gemini AI và pipeline TikTok Shop Open API cho 3 nền tảng thương mại điện tử.',
        projects: [
          {
            id: 'opengate',
            name: 'Dự án 3 — OpenGate',
            url: 'https://opg.com.vn/',
            urlLabel: 'opg.com.vn',
            status: 'Production · Sàn Thời trang Đa thương hiệu',
            description:
              'Sàn thương mại điện tử thời trang đa thương hiệu Việt Nam mở rộng từ nền tảng BuddhaZon & FashionUp, tích hợp sâu TikTok Shop Open API.',
            tags: [
              'Laravel',
              'TikTok Shop API v202309',
              'OAuth 2.0',
              'Laravel Queues',
              '12 REST APIs',
              'MySQL',
            ],
            bullets: [
              'Kế thừa và mở rộng nền tảng Laravel từ BuddhaZon và FashionUp (xác thực, tách đơn hàng, thanh toán PayOS/VNPay, vận chuyển GHTK, AI chatbot, chat thời gian thực) giúp rút ngắn đáng kể thời gian bàn giao.',
              'Tích hợp TikTok Shop Open API (v202309): xây dựng luồng ủy quyền OAuth 2.0 (bảo vệ CSRF bằng state, đổi code lấy token, lấy shop cipher) kèm tự động làm mới access token và phân quyền theo toàn công ty / từng cửa hàng.',
              'Xây dựng pipeline đồng bộ 1–100 sản phẩm/lô lên TikTok Shop (tải ảnh, kiểm tra điều kiện đăng bán, gửi duyệt) và kéo trạng thái duyệt (PENDING_REVIEW / ACTIVE / REJECTED) chống trùng lặp; thiết kế module ánh xạ danh mục, thương hiệu, thuộc tính, kho và quy cách đóng gói.',
              'Triển khai xử lý bất đồng bộ với Laravel queue jobs kết hợp cron fallback mỗi phút cho môi trường không có queue worker, dùng cơ chế atomic job claiming chống xử lý trùng và theo dõi vòng đời từng sản phẩm từ QUEUED đến ACTIVE / REJECTED / FAILED.',
              'Hoàn thiện 12 REST endpoints (đồng bộ theo lô, polling trạng thái, tra cứu danh mục/thuộc tính/thương hiệu/kho có caching), viết tài liệu tích hợp cho team frontend và xử lý các lỗi production (kẹt sync job, lỗi PHP 8 static-call khi tạo đơn TikTok).',
            ],
          },
          {
            id: 'buddhazon',
            name: 'Dự án 1 — BuddhaZon',
            url: 'https://buddhazon.newweb.vn/vi',
            urlLabel: 'buddhazon.newweb.vn',
            status: 'Đang vận hành · TMĐT Toàn cầu',
            description:
              'Nền tảng thương mại điện tử toàn cầu về vật phẩm Phật giáo và phong thủy với thanh toán trực tuyến, vận chuyển, module Phát tâm, AI chatbot và chat thời gian thực.',
            tags: ['Laravel', 'PayOS', 'VNPay', 'GHTK', 'Gemini AI', 'WebSockets (Soketi/Pusher)'],
            bullets: [
              'Phát triển các module backend Laravel cốt lõi trên hệ thống live: xác thực người dùng (đăng nhập/đăng xuất), luồng đặt hàng hoàn chỉnh và nghiệp vụ tách đơn hàng.',
              'Tích hợp thanh toán trực tuyến PayOS, VNPay (song song tiền mặt) và vận chuyển GHTK; sửa lỗi và gia cố luồng thanh toán/xác thực giúp tăng độ ổn định khi checkout.',
              'Thiết kế và xây dựng từ đầu các module Chứng nhận Phát tâm, Quyên góp Phát tâm và Điểm Công đức (Karma Points) từ cơ sở dữ liệu, nghiệp vụ đến giao diện người dùng.',
              'Triển khai chatbot AI dùng Google Gemini hỗ trợ khách truy cập và tính năng chat thời gian thực giữa người mua – người bán bằng WebSockets (Soketi, giao thức Pusher).',
              'Phân tích báo lỗi trên nhiều module và triển khai bản vá / hotfix lên hệ thống production.',
            ],
          },
          {
            id: 'fashionup',
            name: 'Dự án 2 — FashionUp',
            url: 'https://fashionup.newweb.vn/vi',
            urlLabel: 'fashionup.newweb.vn',
            status: 'Đang phát triển · TMĐT Thời trang',
            description:
              'Nền tảng thương mại điện tử thời trang phụ trách phần lớn backend Laravel cốt lõi, tái sử dụng hạ tầng thanh toán/vận chuyển, AI chatbot và giao diện trang chính.',
            tags: ['Laravel', 'ReactJS', 'PayOS / VNPay', 'GHTK', 'Gemini AI', 'WebSockets'],
            bullets: [
              'Phụ trách phần lớn backend Laravel cốt lõi: thiết kế mô hình dữ liệu, xử lý nghiệp vụ và API endpoints cho các tính năng TMĐT chính.',
              'Tái sử dụng và tùy biến luồng thanh toán (PayOS/VNPay), vận chuyển (GHTK) và xử lý đơn hàng đã kiểm chứng từ BuddhaZon để tăng tốc tiến độ.',
              'Triển khai chatbot AI dùng Gemini và hệ thống chat thời gian thực (WebSockets) trên nền tảng.',
              'Xây dựng giao diện responsive cho các trang chính (Trang chủ, Danh sách sản phẩm, Chi tiết sản phẩm) và kết nối end-to-end với backend.',
            ],
          },
        ],
        practices: [
          'Phát triển và triển khai trên môi trường Docker, Jenkins CI/CD và Linux server; tham gia xây dựng giao diện ReactJS ở một số dự án.',
          'Làm việc theo quy trình Agile/Scrum: xử lý bug report, tham gia code review và bàn giao hotfix qua Git workflow.',
        ],
      },
      {
        id: 'nang-phan-rang-ai',
        role: 'Lập trình viên Frontend (Remote)',
        company: 'Nang Phan Rang Artificial Intelligence',
        period: '02/2026 – Hiện tại',
        location: 'Làm việc từ xa, Việt Nam',
        badge: 'Hiện tại · Remote',
        summary:
          'Xây dựng giao diện ReactJS responsive và hệ thống component tái sử dụng cho VibeToBox — nền tảng thiết kế thời trang theo yêu cầu bằng AI.',
        projects: [
          {
            id: 'vibetobox',
            name: 'Dự án — VibeToBox',
            url: 'https://vibetobox.com',
            urlLabel: 'vibetobox.com',
            status: 'Đang vận hành · Thiết kế Thời trang AI',
            description:
              'Nền tảng thiết kế thời trang tích hợp AI cho phép người dùng tạo hình minh họa từ văn bản hoặc ảnh và đặt in sản phẩm theo yêu cầu.',
            tags: ['ReactJS', 'Responsive UI', 'Reusable Components', 'TikTok Pixel', 'Git Workflow'],
            bullets: [
              'Phát triển giao diện ReactJS responsive cho hầu hết các trang, bao gồm Trang chủ và Công cụ Thiết kế AI (AI Design Tool).',
              'Xây dựng bộ React components tái sử dụng giúp đồng nhất giao diện và đẩy nhanh tốc độ ra mắt trang mới.',
              'Tích hợp theo dõi sự kiện TikTok Pixel nhằm đo lường lưu lượng truy cập và tối ưu chiến dịch quảng cáo.',
              'Hoàn thành đúng tiến độ và chủ động xử lý lỗi trong môi trường làm việc hoàn toàn từ xa theo quy trình Git.',
            ],
          },
        ],
      },
      {
        id: 'alta-software',
        role: 'Thực tập sinh Backend (C# / .NET)',
        company: 'Alta Software',
        period: '05/2025 – 08/2025',
        location: 'TP. Hồ Chí Minh, Việt Nam',
        badge: 'Thực tập',
        summary:
          'Thực tập backend doanh nghiệp tham gia dự án web Vietjet Air với C# và .NET dưới sự hướng dẫn của mentor.',
        projects: [
          {
            id: 'vietjet-air',
            name: 'Dự án Web Vietjet Air',
            status: 'Enterprise Backend',
            description:
              'Hệ thống web backend doanh nghiệp xây dựng trên C# / .NET theo kiến trúc phân tầng và tiêu chuẩn code review nghiêm ngặt.',
            tags: ['C#', '.NET', 'RESTful API', 'Layered Architecture', 'Git & Code Review'],
            bullets: [
              'Tham gia đóng góp cho dự án web Vietjet Air, tích lũy kinh nghiệm thực tế về backend doanh nghiệp với C# và .NET dưới sự hướng dẫn của mentor.',
              'Tuân thủ quy trình Git, code review và tiêu chuẩn API của đội ngũ; tiếp thu phản hồi từ mentor để nâng cao chất lượng mã nguồn.',
              'Củng cố nền tảng lập trình hướng đối tượng (OOP), kiến trúc phân tầng và thiết kế RESTful API.',
            ],
          },
        ],
      },
    ],
    featuredProjects: [
      {
        id: 'fp-opengate',
        title: 'OpenGate — Sàn TMĐT & Đồng bộ TikTok Shop',
        period: 'Tien Phong CDS',
        categories: ['fullstack', 'backend'],
        url: 'https://opg.com.vn/',
        urlLabel: 'opg.com.vn',
        role: 'Kỹ sư Backend & Tích hợp',
        summary:
          'Sàn thời trang đa thương hiệu tích hợp TikTok Shop Open API v202309 (OAuth 2.0), đồng bộ sản phẩm theo lô bằng queue (1–100 SP/lô) và 12 REST API endpoints.',
        highlights: [
          'Ủy quyền OAuth 2.0 bảo vệ CSRF bằng state, lấy shop cipher và tự động refresh token',
          'Laravel Queue + cron fallback mỗi phút với cơ chế atomic job claiming chống trùng lặp',
          'Ánh xạ danh mục, thương hiệu, thuộc tính, kho hàng & API tra cứu có caching',
        ],
        stack: ['Laravel', 'TikTok Shop API', 'OAuth 2.0', 'Queues', 'MySQL', 'Docker'],
      },
      {
        id: 'fp-buddhazon',
        title: 'BuddhaZon — Nền tảng TMĐT Toàn cầu',
        period: 'Tien Phong CDS',
        categories: ['fullstack', 'backend'],
        url: 'https://buddhazon.newweb.vn/vi',
        urlLabel: 'buddhazon.newweb.vn',
        role: 'Lập trình viên Backend Cốt lõi',
        summary:
          'Nền tảng thương mại điện tử toàn cầu với tách đơn hàng, thanh toán PayOS/VNPay, vận chuyển GHTK, module Chứng nhận Phát tâm, chatbot AI Gemini và chat WebSockets.',
        highlights: [
          'Luồng đặt hàng, tách đơn, gia cố thanh toán PayOS / VNPay và tích hợp GHTK',
          'Xây dựng trọn vẹn module Chứng nhận Phát tâm, Quyên góp Phát tâm và Điểm Công đức',
          'Chatbot AI Google Gemini + chat thời gian thực người mua/người bán qua Soketi WebSockets',
        ],
        stack: ['Laravel', 'PayOS', 'VNPay', 'GHTK', 'Gemini API', 'Soketi WebSockets'],
      },
      {
        id: 'fp-vibetobox',
        title: 'VibeToBox — Thiết kế Thời trang bằng AI',
        period: '02/2026 – Hiện tại · Remote',
        categories: ['frontend'],
        url: 'https://vibetobox.com',
        urlLabel: 'vibetobox.com',
        role: 'Lập trình viên Frontend (ReactJS)',
        summary:
          'Nền tảng thiết kế trang phục bằng AI cho phép tạo hình từ prompt hoặc ảnh và đặt in sản phẩm theo yêu cầu.',
        highlights: [
          'Phát triển giao diện ReactJS responsive cho Trang chủ và Công cụ Thiết kế AI',
          'Xây dựng thư viện React components tái sử dụng đồng bộ thiết kế',
          'Tích hợp sự kiện TikTok Pixel phục vụ đo lường hiệu quả quảng cáo',
        ],
        stack: ['ReactJS', 'JavaScript ES6+', 'Responsive CSS', 'TikTok Pixel'],
      },
      {
        id: 'fp-fashionup',
        title: 'FashionUp — Nền tảng TMĐT Thời trang',
        period: 'Tien Phong CDS',
        categories: ['fullstack', 'backend', 'frontend'],
        url: 'https://fashionup.newweb.vn/vi',
        urlLabel: 'fashionup.newweb.vn',
        role: 'Lập trình viên Full-Stack',
        summary:
          'Nền tảng TMĐT thời trang phụ trách thiết kế CSDL & API Laravel cốt lõi, tích hợp thanh toán/vận chuyển, chatbot Gemini AI và các trang giao diện chính.',
        highlights: [
          'Phụ trách thiết kế data model, nghiệp vụ và REST API cốt lõi bằng Laravel',
          'Tích hợp chatbot Gemini AI và chat thời gian thực WebSockets',
          'Xây dựng Trang chủ, Danh sách sản phẩm và Chi tiết sản phẩm kết nối end-to-end',
        ],
        stack: ['Laravel', 'ReactJS', 'MySQL', 'PayOS/VNPay', 'GHTK', 'Gemini AI'],
      },
      {
        id: 'fp-boarding-house',
        title: 'Hệ thống Quản lý Nhà trọ tích hợp AI Chatbot',
        period: '12/2025 – 04/2026 · Đồ án Tốt nghiệp',
        categories: ['fullstack', 'frontend', 'backend'],
        role: 'Lập trình viên Full-Stack (Đồ án Tốt nghiệp)',
        summary:
          'Ứng dụng web full-stack quản lý phòng trọ, người thuê và thanh toán tiền thuê kèm chatbot ngôn ngữ tự nhiên hỗ trợ tra cứu dữ liệu.',
        highlights: [
          'Xây dựng đầy đủ ReactJS frontend, Node.js (Express) REST API và cơ sở dữ liệu MongoDB',
          'Thiết kế data model & API endpoints quản lý phòng, hợp đồng khách thuê và công nợ tiền trọ',
          'Tích hợp chatbot ngôn ngữ tự nhiên giải đáp tính năng và truy vấn dữ liệu hệ thống',
        ],
        stack: ['ReactJS', 'Node.js', 'Express', 'MongoDB', 'AI Chatbot'],
      },
    ],
    skills: [
      {
        id: 'backend',
        title: 'Phát triển Backend',
        items: [
          'PHP (Laravel)',
          'Eloquent ORM & MVC',
          'Queues & Scheduled Jobs',
          'Node.js (Express)',
          'C# (.NET)',
          'Thiết kế RESTful API',
          'JWT & OAuth 2.0',
          'Caching',
        ],
      },
      {
        id: 'frontend',
        title: 'Phát triển Frontend',
        items: [
          'ReactJS',
          'JavaScript (ES6+)',
          'HTML5 & CSS3',
          'Giao diện Responsive',
          'Component tái sử dụng',
          'Tích hợp REST API',
        ],
      },
      {
        id: 'integrations',
        title: 'Tích hợp Hệ thống & AI',
        items: [
          'TikTok Shop Open API (OAuth 2.0, Sync)',
          'Thanh toán PayOS & VNPay',
          'Vận chuyển GHTK',
          'Google Gemini AI Chatbot',
          'Chat WebSockets (Soketi / Pusher)',
          'TikTok Pixel',
        ],
      },
      {
        id: 'database',
        title: 'Cơ sở dữ liệu',
        items: ['MySQL', 'MongoDB', 'Thiết kế Schema', 'Viết & Tối ưu Query'],
      },
      {
        id: 'devops',
        title: 'DevOps & Công cụ',
        items: [
          'Git / GitHub / GitLab',
          'Docker',
          'Jenkins CI/CD',
          'Linux Server',
          'Kiến thức nền tảng AWS',
        ],
      },
      {
        id: 'practices',
        title: 'Quy trình & Thực hành',
        items: [
          'Agile / Scrum',
          'Code Review',
          'Debug & Hotfix Production',
          'Viết tài liệu API',
          'Python Scripting (Automation & GitHub Tooling)',
        ],
      },
    ],
    education: {
      degree: 'Cử nhân Công nghệ Thông tin',
      school: 'Đại học Giao thông Vận tải TP. Hồ Chí Minh',
      period: '2022 – 2026',
      location: 'TP. Hồ Chí Minh',
      gpa: '3.2 / 4.0',
      languages: [
        {
          name: 'Tiếng Việt',
          level: 'Bản ngữ',
          detail: 'Ngôn ngữ mẹ đẻ',
        },
        {
          name: 'Tiếng Anh',
          level: 'B1',
          detail: 'Đọc hiểu tài liệu kỹ thuật và viết email công việc',
        },
      ],
    },
  },
};
