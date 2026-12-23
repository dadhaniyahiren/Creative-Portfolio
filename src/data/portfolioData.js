export const SITE_META = {
  logoImage: "/images/logo.webp",
  brandName: "Hiren Dadhaniya",
  heroLines: ["Hiren", "Studio"],
  heroRoles: [
    "Creative Dev",
    "Design Engineer",
    "WebGL Artist",
    "Systems Builder",
  ],
  heroDescription:
    "I craft interactive web experiences, real-time 3D worlds, and kinetic design systems — turning complex engineering into effortless motion.",
  heroVideo: null,
  heroImage: "/images/Profile-picture/hero-portrait.webp",
  heroPoster: "/images/Profile-picture/hero-portrait.webp",
  email: "dadhaniyahiren25@gmail.com",
  tagline: "Engineered in React & crafted with motion.",
  copyright: "© 2026 Hiren. All rights reserved.",
};

export const NAV_LINKS = [
  { href: "#story", label: "About", route: "/" },
  { href: "/work", label: "Work", route: "/work" },
  { href: "/resume", label: "Resume", route: "/resume" },
  { href: "#voices", label: "Voices", route: "/" },
  { href: "/contact", label: "Contact", route: "/contact" },
];

export const MARQUEE_ITEMS = [
  "Creative Code",
  "60fps Always",
  "Shader Craft",
  "Spring Physics",
  "Ship With Soul",
];

export const STORY_PRINCIPLES = [
  {
    num: "01",
    title: "Motion carries meaning",
    copy: "Animation isn't decoration at the end of a sprint. Spring physics, spatial hierarchy, and micro-interactions guide attention and make interfaces legible.",
  },
  {
    num: "02",
    title: "60fps is non-negotiable",
    copy: "Visual ambition means nothing if frames drop. I profile GPU compositing, geometry instancing, and bundle budgets from the very first commit.",
  },
  {
    num: "03",
    title: "Systems over one-offs",
    copy: "Bespoke creative work still deserves clean primitives. I architect modular React hooks, shader uniforms, and token systems built to scale.",
  },
  {
    num: "04",
    title: "Sweat every single state",
    copy: "Hover curves, focus rings, reduced motion fallbacks, and sub-pixel typography splits — the polish nobody consciously notices is what separates good from unforgettable.",
  },
];

export const PROJECTS = [
  {
    id: "drift-car-gsap",
    featured: true,
    name: "Drift Car — GSAP",
    blurb:
      "Full-stack car drifting show & ticket booking platform with scroll-driven GSAP frame sequences, Customer/Driver/Admin roles, and Razorpay payments.",
    year: "2026",
    outcome: "Full-Stack · GSAP + Razorpay",
    category: "Full-Stack Web App",
    image: "/images/Projects/Drift-car-using-GSAP/frame_0030.webp",
    gallery: [
      "/images/Projects/Drift-car-using-GSAP/frame_0030.webp",
      "/images/Projects/Drift-car-using-GSAP/frame_0015.webp",
      "/images/Projects/Drift-car-using-GSAP/frame_0001.webp",
    ],
    stack: ["React 19", "GSAP", "Node.js", "MongoDB", "Razorpay"],
    highlights: [
      "Scroll-linked 33-frame automotive motion sequence engineered with GSAP and React Router.",
      "Dedicated Customer, Driver, and Admin portals powered by Express, Mongoose, and JWT authentication.",
      "End-to-end event ticket booking and payment verification integrated with Razorpay.",
    ],
    liveUrl: null,
    repoUrl: "https://github.com/dadhaniyahiren/Drift-car-using-GSAP",
  },
  {
    id: "daredevil-reveal",
    featured: true,
    name: "Daredevil — Organic Reveal",
    blurb:
      "Interactive dual-identity character reveal experience featuring physics-based cursor masking, spring choreography, and atmospheric dark HUD design.",
    year: "2026",
    outcome: "Interactive Reveal · Vercel",
    category: "Interactive Experience",
    image: "/images/Projects/Orignal reaveal/Screenshot 2026-08-15 194311.webp",
    gallery: [
      "/images/Projects/Orignal reaveal/Screenshot 2026-08-15 194311.webp",
      "/images/Projects/Orignal reaveal/project-01.webp",
    ],
    stack: ["React 19", "TypeScript", "Framer Motion", "Tailwind CSS", "Vite"],
    highlights: [
      "Real-time organic cursor reveal smoothly masking between layered dual-identity character artwork.",
      "Physics-based spring motion and custom HUD cursor telemetry built with Framer Motion and TypeScript.",
      "Zero-jank 60fps compositor transforms deployed live to production on Vercel.",
    ],
    liveUrl: "https://daredevil-organic-reveal-interactiv.vercel.app",
    repoUrl:
      "https://github.com/dadhaniyahiren/Daredevil-Organic-Reveal---Interactive-Web-Application-",
  },
  {
    id: "celestial-hand-saturn",
    featured: true,
    name: "Celestial Hand — Saturn 3D",
    blurb:
      "Gesture-controlled 3D cosmic particle system built with React, Three.js, and Google Gemini AI for real-time hand-tracked celestial exploration.",
    year: "2026",
    outcome: "Three.js + Gemini AI · Vercel",
    category: "Real-Time 3D & Shaders",
    image:
      "/images/Projects/Celestial-Hand-Saturn-Particle-System/space1.webp",
    gallery: [
      "/images/Projects/Celestial-Hand-Saturn-Particle-System/space1.webp",
      "/images/Projects/Celestial-Hand-Saturn-Particle-System/space2.webp",
      "/images/Projects/Celestial-Hand-Saturn-Particle-System/space3.webp",
    ],
    stack: [
      "React 19",
      "Three.js",
      "React Three Fiber",
      "Google Gemini AI",
      "TypeScript",
    ],
    highlights: [
      "Dual-hand tracking controls: hold a fist to stabilize, swipe horizontally to cycle celestial bodies, and move vertically to zoom.",
      "Interactive 3D particle simulation rendering Saturn, Jupiter, Black Hole, and Nebula formations with live flux telemetry.",
      "Google Gemini (@google/genai) integration providing real-time cosmic analysis inside a sleek Sci-Fi HUD.",
    ],
    liveUrl: "https://celestial-hand-saturn-particle-syst.vercel.app",
    repoUrl:
      "https://github.com/dadhaniyahiren/Celestial-Hand-Saturn-Particle-System",
  },
  {
    id: "cafe-management-system",
    featured: true,
    name: "CORNER — Cafe Management",
    blurb:
      "Full-stack cafe & dining storefront with editorial menu showcase, table reservations, admin operations dashboard, and Razorpay invoice billing.",
    year: "2025",
    outcome: "PHP + MySQL · Full Storefront",
    category: "Full-Stack Web App",
    image: "/images/Projects/Cafe-Managment-System/Cafe1.webp",
    gallery: [
      "/images/Projects/Cafe-Managment-System/Cafe1.webp",
      "/images/Projects/Cafe-Managment-System/cafe2.webp",
      "/images/Projects/Cafe-Managment-System/cafe3.webp",
      "/images/Projects/Cafe-Managment-System/cafe 4.webp",
    ],
    stack: ["PHP", "MySQL", "JavaScript", "CSS3", "Razorpay"],
    highlights: [
      "Editorial dining storefront featuring curated menu discovery, cart ordering, customer profiles, and downloadable receipts.",
      "Complete operations dashboard managing tables, orders, customers, employees, and billing invoices.",
      "Relational MySQL database schema paired with integrated Razorpay checkout and order processing.",
    ],
    liveUrl: null,
    repoUrl: "https://github.com/dadhaniyahiren/Cafe-Managment-System",
  },
  {
    id: "titan-fit",
    featured: false,
    name: "Titan Fit — Gym Management",
    blurb:
      "Full-featured fitness club & gym management web platform with membership tiers, trainer schedules, and member onboarding.",
    year: "2026",
    outcome: "Full-Stack Web Platform",
    category: "Full-Stack Web App",
    image: "/images/Projects/Gym-Managment/Gym1.webp",
    gallery: [
      "/images/Projects/Gym-Managment/Gym1.webp",
      "/images/Projects/Gym-Managment/GYM 2.webp",
    ],
    stack: ["React", "Tailwind CSS", "Node.js", "Responsive UI", "Auth Flow"],
    highlights: [
      "Conversion-focused split-typography hero with instant membership & pricing navigation.",
      "Dedicated Services, Trainers, Pricing Plans, and Member Login / Join Now workflows.",
      "Built for streamlined gym member onboarding and multi-device responsiveness.",
    ],
    liveUrl: null,
    repoUrl: "https://github.com/dadhaniyahiren",
  },
];

export const FEATURED_PROJECTS = PROJECTS.filter((p) => p.featured);

export const VOICES = [
  {
    quote:
      "Working with this developer was an excellent experience! He understood my vision perfectly and transformed it into a stunning, professional portfolio. His creativity, attention to detail, and technical skills truly exceeded my expectations.",
    name: "Kedar Bhal",
    role: "Portfolio Client",
    image: "/images/Client/Kedar.webp",
  },
  {
    quote:
      "Hiren built our FitZone Gym platform from the ground up with remarkable precision and speed. From seamless membership onboarding and trainer schedules to clear plan comparisons, our online inquiries surged and managing club operations is effortless.",
    name: "Rohan Deshmukh",
    role: "Founder, FitZone Gym",
    image: "/images/Client/Gym.webp",
  },
  {
    quote:
      "From presenting our artisanal menu to streamlining table reservations, kitchen workflows, and online billing, Hiren transformed our café into a refined digital flagship. Guests consistently praise how intuitive and fast every interaction feels.",
    name: "Ananya Verma",
    role: "Founder, The Brew House Café",
    image: "/images/Client/Cafe.webp",
  },
];

export const SOCIAL_LINKS = [
  { label: "GitHub", href: "https://github.com/dadhaniyahiren" },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/hiren-dadhaniya-364159319/",
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/hiren_for_real_/?hl=en",
  },
];

export const RESUME_DATA = {
  fullName: "Hiren Dadhaniya",
  role: "Front-End Developer",
  phone: "+91 6352496374",
  resumeEmail: "dadhaniyahiren25@gmail.com",
  website: "https://dadhaniyahiren.vercel.app",
  websiteLabel: "dadhaniyahiren.vercel.app",
  location: "India (IST) · Remote Worldwide",
  pdfUrl: "/Hiren_Dadhaniya_Resume.pdf",
  pdfFileName: "Hiren_Dadhaniya_Resume.pdf",
  summary:
    "Results-driven Web Developer proficient in the MERN stack, Tailwind CSS, and Three.js. Passionate about building responsive applications and collaborating with teams to deliver clean, maintainable, and high-quality web solutions.",
  experience: [
    {
      role: "Front-End Developer",
      company: "Orionik Technologies Pvt. Ltd.",
      period: "2024 (4 Months)",
      bullets: [
        "Developed and optimized responsive websites using HTML5, CSS3, JavaScript, and React.js, improving user experience and site performance.",
        "Implemented modern UI designs using Tailwind CSS framework, reducing development time and ensuring consistent styling across applications.",
        "Collaborated with the development team to implement interactive features and troubleshoot frontend issues, enhancing website functionality and responsiveness.",
        "Utilized version control with GitHub for code management and deployed applications on Vercel for seamless production releases.",
        "Created interactive 3D visualizations using Three.js to enhance user engagement and provide immersive web experiences.",
        "Designed UI/UX mockups and prototypes using Figma and Canva, translating design concepts into functional web interfaces.",
      ],
    },
  ],
  skills: [
    {
      group: "Frontend Technologies",
      items: ["HTML5", "CSS3", "JavaScript", "React.js", "Tailwind CSS"],
    },
    {
      group: "Backend & Runtime",
      items: ["Node.js", "Express.js", "Supabase", "MongoDB", "MySQL"],
    },
    {
      group: "Design Tools",
      items: ["Figma", "Canva"],
    },
    {
      group: "Libraries & Frameworks",
      items: ["PHP"],
    },
    {
      group: "Development Tools",
      items: ["VS Code", "GitHub", "Vercel", "Antigravity IDE"],
    },
    {
      group: "Soft Skills",
      items: ["Team Collaboration", "Time Management", "Attention to Detail"],
    },
  ],
  projects: [
    {
      name: "Celestial-Hand-Saturn-Particle-System",
      stack: ["React.js", "Three.js", "TypeScript", "Google Gemini AI"],
      liveUrl: "https://celestial-hand-saturn-particle-syst.vercel.app",
      repoUrl:
        "https://github.com/dadhaniyahiren/Celestial-Hand-Saturn-Particle-System",
      bullets: [
        "Developed an interactive 3D web experience using Three.js for enhanced user engagement.",
        "Optimized performance and animations for smooth rendering across browsers.",
        "Currently maintained as a live project with ongoing feature updates.",
      ],
    },
    {
      name: "Drift Car — GSAP",
      stack: ["React 19", "GSAP", "React Router", "Node.js", "Express", "MongoDB", "Razorpay"],
      liveUrl: null,
      repoUrl: "https://github.com/dadhaniyahiren/Drift-car-using-GSAP",
      bullets: [
        "Engineered a full-stack car drifting event & ticket booking platform featuring scroll-linked 33-frame GSAP motion sequences.",
        "Built role-based Customer, Driver, and Admin portals backed by Node.js, Express, MongoDB/Mongoose, and JWT authentication.",
        "Integrated end-to-end ticket booking workflows and online checkout with Razorpay.",
      ],
    },
    {
      name: "Daredevil Organic Reveal — Interactive Web Application",
      stack: ["React.js", "TypeScript", "Vite", "Framer Motion", "Tailwind CSS"],
      liveUrl: "https://daredevil-organic-reveal-interactiv.vercel.app",
      repoUrl:
        "https://github.com/dadhaniyahiren/Daredevil-Organic-Reveal---Interactive-Web-Application-",
      bullets: [
        "Developed a high-performance, interactive React application featuring a fluid, organic hover reveal effect to seamlessly transition between dual-identity images.",
        "Implemented physics-based animations and precise cursor tracking using Framer Motion's spring physics to create a smooth and natural interactive experience.",
        "Designed an atmospheric, modern UI using Tailwind CSS, complete with dark mode aesthetics, gradient overlays, and a stylized custom cursor with pulse animations.",
      ],
    },
  ],
  education: [
    {
      degree: "Bachelor of Computer Applications (BCA)",
      status: "Graduated",
    },
    {
      degree: "Master of Science in Information Technology (M.Sc. IT)",
      status: "Pursuing",
    },
  ],
};

export const FAQ_ITEMS = [
  {
    question: "Who is Hiren Dadhaniya?",
    answer:
      "Hiren Dadhaniya (Hiren Studio) is a Creative Developer, Design Engineer, and Full-Stack Web Developer based in India (IST). He holds a BCA degree, is pursuing an M.Sc. in IT, and specializes in interactive React 19, GSAP, Three.js/WebGL, and Node.js applications.",
  },
  {
    question: "What services does Hiren Studio offer?",
    answer:
      "Hiren Studio offers interactive websites, WebGL and Three.js 3D experiences, kinetic design systems, full-stack web applications (React, Node.js, MongoDB, MySQL, Razorpay), and performance/motion audits for founders, studios, and growing businesses.",
  },
  {
    question: "How much does a website or custom web app cost?",
    answer:
      "Project budgets typically fall into four INR tiers based on scope: under ₹30,000 for focused landing pages, ₹30,000–₹1,00,000 for custom portfolio or business websites, ₹1,00,000–₹3,00,000 for interactive WebGL or full-stack platforms, and ₹3,00,000+ for complex multi-role systems. Custom quotes are available on the Contact page.",
  },
  {
    question: "What tech stack does Hiren specialize in?",
    answer:
      "Frontend: React 19, JavaScript, TypeScript, Vite, Tailwind CSS, GSAP, Framer Motion, Three.js, and OGL (WebGL). Backend and databases: Node.js, Express.js, MongoDB, MySQL, Supabase, PHP, and Razorpay payment integration.",
  },
  {
    question: "Is Hiren available for freelance or remote work?",
    answer:
      "Yes. Hiren is available for select freelance builds, creative frontend collaborations, and full-stack projects worldwide on a remote basis from India (IST, UTC+5:30), with typical email responses within 24 hours.",
  },
  {
    question: "How long does a typical project take?",
    answer:
      "Focused landing pages and portfolio sites usually take 2–3 weeks. Interactive WebGL experiences and full-stack web applications with authentication or payments typically take 4–8 weeks depending on scope and revisions.",
  },
];
