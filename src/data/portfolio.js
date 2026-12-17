export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || "";

export const profile = {
  name: "Syed Hannan Shah",
  shortName: "Hannan",
  initials: "SH",
  roles: ["Frontend Engineer", "Web Developer", "Project Manager"],
  tagline: "I build clean, responsive, production-ready web interfaces.",
  location: "Karachi, Pakistan",
  email: "hannanbrandlocus@gmail.com",
  phone: "+92 329 5687572",
  phoneRaw: "+923295687572",
  github: "https://github.com/hannan50",
  summary:
    "Frontend-focused Web Developer and Project Manager with hands-on experience building React-based web applications and automation-driven solutions. I work across the JavaScript ecosystem: UI development, state management, client-side logic, responsive layouts and verifiable, production-ready interfaces. Currently pursuing a BS in Computer Science while working with real clients on frontend engineering, CRM systems and AI-assisted workflows.",
};

export const stats = [
  { value: "2+", label: "Industry roles" },
  { value: "5", label: "Featured projects" },
  { value: "15+", label: "Core skills" },
  { value: "2026", label: "BS CS ongoing" },
];

export const skillGroups = [
  {
    title: "Frontend",
    items: [
      "React JS",
      "JavaScript (ES6+)",
      "HTML5",
      "CSS3",
      "Tailwind CSS",
      "Responsive UI",
      "Component Architecture",
    ],
  },
  {
    title: "Mobile & Platforms",
    items: ["React Native", "Cross-platform Apps", "WordPress & CMS", "GoHighLevel (GHL)"],
  },
  {
    title: "Engineering Practice",
    items: [
      "Client-side Validation",
      "UI Behaviour Testing",
      "Logical Flow Implementation",
      "AI Workflow & Automation",
      "Feature Documentation",
      "Structured Task Breakdown",
    ],
  },
];

export const experience = [
  {
    role: "React-Based Front-End Engineer",
    company: "Floor Nexus",
    period: "Dec 2025 – Feb 2026",
    points: [
      "Built and maintained React-based front-end interfaces.",
      "Implemented reusable components using modern JavaScript practices.",
      "Developed responsive UI layouts with Tailwind CSS.",
      "Managed client-side state and interactive features.",
      "Ensured UI correctness, usability and cross-device compatibility.",
      "Worked with backend and product teams to turn requirements into working features.",
    ],
  },
  {
    role: "Project Manager",
    company: "Brand Locus",
    period: "Feb 2025 – Dec 2025",
    points: [
      "Managed web development and marketing automation projects end-to-end.",
      "Coordinated between developers, designers and clients to keep technical clarity.",
      "Implemented structured workflows and automation systems using GoHighLevel.",
      "Designed and optimised sales funnels and web-based lead systems.",
      "Introduced AI-assisted tools to improve delivery timelines and efficiency.",
    ],
  },
];

export const education = [
  {
    title: "BS Computer Science (Ongoing)",
    place: "Mohammad Ali Jinnah University (MAJU)",
    period: "Present",
  },
  {
    title: "Intermediate — FSc Computer Science",
    place: "Shaheen Public College",
    period: "2023",
  },
  {
    title: "Matriculation — Science",
    place: "Sadequain Johar Academy",
    period: "2021",
  },
];

export const strengths = [
  "Detail-Oriented Execution",
  "Logical & Analytical Thinking",
  "Technical Communication",
  "UI Accuracy & Verification",
  "Structured Problem Solving",
  "Remote & Async Collaboration",
];

export const projects = [
  {
    num: "01",
    title: "Posturely — Wellness & Posture Platform",
    category: "Web App",
    year: "2026",
    summary:
      "A next-generation wellness platform that combines a high-end aesthetic with posture diagnostics. I built the React/TypeScript interface, reusable components and responsive layouts.",
    tech: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    highlights: [
      "Designed the component-based UI system and page layouts.",
      "Built responsive dashboards for posture data and wellness insights.",
      "Implemented client-side state and interactive charts.",
      "Worked with AI-assisted tooling to speed up feature delivery.",
    ],
    demoUrl: "https://posturely-xi.vercel.app",
    demoNote: "Public live demo",
  },
  {
    num: "02",
    title: "Street Style — E-Commerce Storefront",
    category: "E-Commerce",
    year: "2026",
    summary:
      "A fashion storefront with product listing, filters, cart state and a checkout flow. Built with a component-based React architecture and Tailwind CSS.",
    tech: ["React", "TypeScript", "Tailwind CSS", "State Management"],
    highlights: [
      "Built product cards, category filters and a responsive grid.",
      "Managed cart and wishlist state on the client side.",
      "Added client-side validation for forms and checkout inputs.",
      "Focused on UI accuracy and cross-device compatibility.",
    ],
    demoUrl: "https://ecommerce-street-style-frontend.vercel.app",
    demoNote: "Public live demo",
  },
  {
    num: "03",
    title: "Floor Nexus — Showroom Frontend",
    category: "Frontend",
    year: "2026",
    summary:
      "Production front-end for Floor Nexus. I built and maintained reusable React components, responsive Tailwind layouts and interactive product views.",
    tech: ["React JS", "Tailwind CSS", "JavaScript (ES6+)", "REST APIs"],
    highlights: [
      "Created a reusable component library for the showroom UI.",
      "Developed responsive layouts for desktop, tablet and mobile.",
      "Connected interfaces to backend APIs with clean state handling.",
      "Tested UI behaviour and fixed cross-browser issues.",
    ],
    demoUrl: null,
    demoNote: "Company project — live walkthrough on request",
  },
  {
    num: "04",
    title: "Brand Locus — CRM & Lead Funnel System",
    category: "Automation",
    year: "2025",
    summary:
      "End-to-end lead capture and follow-up system for agency clients. Built with GoHighLevel workflows, custom WordPress landing pages and automated nurture sequences.",
    tech: ["GoHighLevel", "WordPress", "CRM Automation", "Sales Funnels"],
    highlights: [
      "Designed and optimised sales funnels and web lead forms.",
      "Automated follow-up workflows and pipeline stages.",
      "Coordinated developers, designers and clients across projects.",
      "Introduced AI-assisted tools to cut delivery time.",
    ],
    demoUrl: null,
    demoNote: "Client project — live walkthrough on request",
  },
  {
    num: "05",
    title: "AI Workflow Dashboard",
    category: "Automation",
    year: "2026",
    summary:
      "An internal React dashboard that tracks AI-assisted tasks, project progress and client deliverables in one place, with clear status views and validation.",
    tech: ["React JS", "JavaScript (ES6+)", "Tailwind CSS", "AI Tools"],
    highlights: [
      "Built reusable task and status components with clear state flows.",
      "Added structured task breakdown and progress tracking views.",
      "Implemented validation and clear error states for forms.",
      "Documented features and technical specifications for the team.",
    ],
    demoUrl: null,
    demoNote: "Internal tool — live walkthrough on request",
  },
];
