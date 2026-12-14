export const projects = [
  {
    slug: "creatokite",
    title: "CreatoKite",
    badge: "Live Production Platform",
    category: "Full-Stack & Production Web",
    year: "2026",
    summary: "Production-grade brand & influencer marketing platform built for a digital agency, featuring creator onboarding, campaign showcases, and automated client inquiry workflows.",
    status: "live",
    liveUrl: "https://creatokite.in/",
    bannerUrl: "/creatokite-banner.png",
    role: "Full-Stack Engineer & Core Developer",
    featured: true,
    highlight: "Deployed client-facing web application with real-world users and brand inquiries",
    techStack: ["React.js", "Node.js", "Express.js", "Tailwind CSS", "MongoDB", "AI Workflows", "REST APIs"],
    problem: "The client, a high-growth brand & influencer marketing agency, needed an authoritative, high-conversion web presence that eliminated manual email exchanges for creator onboarding, presented a curated campaign portfolio, and funneled enterprise client inquiries with zero drop-off.",
    solution: "Architected a custom MERN stack platform engineered with modular React component design, optimized responsive UI, automated client inquiry handling via custom REST APIs, and structured campaign portfolios with dynamic content delivery.",
    personalContributions: [
      "Engineered and deployed the production web application using MongoDB, Express.js, React.js, and Node.js at creatokite.in.",
      "Architected reusable, modular UI components in React and Tailwind CSS ensuring seamless responsiveness across mobile, tablet, and ultra-wide displays.",
      "Constructed RESTful backend endpoints for inquiry captures and creator applications with input sanitization and structured payload validation.",
      "Integrated AI-assisted development workflows to accelerate feature implementation, reduce boilerplate, and adhere to strict code quality standards.",
      "Optimized page-load speed, semantic SEO structure, and metadata for higher search discoverability and cross-browser resilience."
    ],
    features: [
      "Dynamic Campaign Portfolio & Case Study Showcase",
      "Streamlined Creator Onboarding & Vetting Form",
      "Automated Client Inquiry Funnel with Notification Pipelines",
      "Mobile-First Responsive Layout with Dark/Light Contrast",
      "Fast Client-Side Routing and Optimized Asset Delivery"
    ],
    technicalDecisions: [
      {
        decision: "Modular Component Architecture",
        reason: "Separated agency showcase sections into atomic UI modules to allow marketing teammates to update campaign case studies without modifying global layout logic."
      },
      {
        decision: "REST API Decoupling",
        reason: "Kept data ingestion pipelines separate from frontend presentation, allowing future integration with external CRM or WhatsApp notification webhooks."
      }
    ],
    challengesAndLearnings: "Designing for real clients required balancing aesthetic branding with crisp technical performance and rapid loading times on cellular connections. Implementing strict input validation stopped spam inquiries before hitting database persistence."
  },
  {
    slug: "nirogyasathi",
    title: "NirogyaSathi",
    badge: "AI Healthcare Prototype",
    category: "AI/ML & Healthcare",
    year: "2026",
    summary: "AI-assisted diagnostic and care-discovery system predicting probable health conditions from reported symptoms and filtering nearby healthcare facilities with low query latency.",
    status: "prototype",
    bannerUrl: "/nirogyasathi-banner.jpg",
    role: "Lead Full-Stack & AI Systems Architect",
    featured: true,
    highlight: "Symptom-based inference pipeline coupled with geospatial healthcare provider discovery",
    techStack: ["Python", "Machine Learning", "Node.js", "Express.js", "React.js", "REST APIs"],
    disclaimer: "Educational & Engineering Prototype: Diagnostic predictions are for research, triage demonstration, and preliminary orientation only, not verified medical advice.",
    problem: "Patients experiencing non-emergency symptoms often face cognitive overload, medical misinformation online, and friction in quickly locating specialized nearby medical facilities tailored to their immediate condition.",
    solution: "Designed a two-tier architectural platform: an ML inference engine predicting probable conditions based on multi-symptom inputs, backed by a Node.js microservice delivering low-latency, location-ranked discovery of nearby doctors, hospitals, and diagnostic labs.",
    personalContributions: [
      "Architected the full-stack system with a Python machine learning inference pipeline integrated with a Node/Express backend.",
      "Engineered a scalable RESTful API with modular routing, strict payload validation, and asynchronous error boundaries to handle complex clinical symptom combinations.",
      "Implemented a location-aware recommendation ranking algorithm filtering nearby clinics and doctors based on relevance and distance metrics.",
      "Built an intuitive triage UI in React with clear medical disclaimers, symptom taggers, and interactive facility maps."
    ],
    features: [
      "Multi-Symptom Natural Input & Probable Condition Inference",
      "Location-Aware Healthcare Facility & Doctor Filtering",
      "Confidence Range Display with Medical Advisory Disclaimers",
      "Low-Latency Geospatial Distance Calculations",
      "Clean Asynchronous Error Recovery and Fallback Recommendations"
    ],
    technicalDecisions: [
      {
        decision: "Asynchronous Inference Architecture",
        reason: "Isolated the machine learning prediction task into an independent processing flow so user interface queries remain snappy and non-blocking."
      },
      {
        decision: "Location Proximity Filtering",
        reason: "Applied bounding-box pre-filtering before calculating Haversine distance calculations to maintain sub-100ms response times on search queries."
      }
    ],
    challengesAndLearnings: "Designing health tech applications requires responsible UX: ensuring users never confuse an AI probability score with a doctor's diagnosis, requiring contextual disclaimer banners and actionable next steps."
  },
  // {
  //   slug: "ecommerce-inventory",
  //   title: "VendorHub — Multi-Vendor E-Commerce & Inventory Suite",
  //   badge: "Enterprise Full-Stack Architecture",
  //   category: "Full-Stack & Systems",
  //   year: "2026",
  //   summary: "Robust full-stack multi-vendor commerce engine applying strict Object-Oriented Programming (OOP) service layers, 1-click checkout flow with payment nodes, role-based access control, and atomic inventory reconciliations.",
  //   status: "live",
  //   liveUrl: "https://vendor-hub-lemon.vercel.app/",
  //   bannerUrl: "/vendorhub-banner.png",
  //   role: "Full-Stack Developer",
  //   featured: true,
  //   highlight: "Strict OOP service classes for cart state, order workflows, and real-time stock sync",
  //   techStack: ["Node.js", "Express.js", "React.js", "MongoDB", "OOP Principles", "JWT Auth", "RESTful APIs"],
  //   problem: "Standard tutorial e-commerce apps tightly couple business logic inside route controllers, causing race conditions in stock decrementing, unmaintainable monolithic files, and redundant database round-trips.",
  //   solution: "Engineered an enterprise-grade backend separating routing, controller, and OOP service classes for Authentication, Cart, and Inventory Management, complemented by an administrative inventory dashboard and optimized MongoDB aggregation pipelines.",
  //   personalContributions: [
  //     "Applied OOP principles to architect reusable service classes (AuthService, CartService, OrderProcessingService, InventoryManager) decoupling business logic from transport controllers.",
  //     "Implemented secure role-based access control (Admin, Vendor, Customer) with JWT token rotation and session management.",
  //     "Formulated atomic MongoDB update queries preventing stock overselling during concurrent checkout transactions.",
  //     "Optimized query projections and API payload structures, eliminating redundant field transfers and improving client rendering performance."
  //   ],
  //   features: [
  //     "Role-Based Authentication (Customer vs Store Admin)",
  //     "Atomic Inventory Stock Decrements & Low-Stock Alerts",
  //     "Full Product Lifecycle CRUD with Category & Tag Filtering",
  //     "Persistent Cart State Management & Checkout Workflows",
  //     "Clean RESTful API Architecture with Comprehensive Error Handlers"
  //   ],
  //   technicalDecisions: [
  //     {
  //       decision: "OOP Service-Oriented Architecture",
  //       reason: "Allowed business operations such as 'applyCoupon' and 'reconcileInventory' to be unit-tested in isolation without mocking HTTP request/response objects."
  //     },
  //     {
  //       decision: "Atomic Inventory Updates",
  //       reason: "Utilized MongoDB $inc operators with conditional operators ($gte) to ensure stock can never dip below zero even under simultaneous clicks."
  //     }
  //   ],
  //   challengesAndLearnings: "Learned the critical difference between quick scripting and real software architecture: utilizing OOP encapsulation made adding order status transitions trivial without breaking cart calculations."
  // }
];
