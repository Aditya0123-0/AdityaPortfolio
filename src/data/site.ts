import type { ContentSnapshot, FAQItem, PricingTier, Project, ServiceItem, SiteSettings, Testimonial, TimelineEntry } from "../types/content";

export const navItems = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Pricing", href: "/pricing" },
  { label: "Blog", href: "/blog" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" }
] as const;

export const socialLinks = [
  { label: "LinkedIn", href: "https://www.linkedin.com/" },
  { label: "GitHub", href: "https://github.com/" }
] as const;

export const settings: SiteSettings = {
  siteName: "Aditya Wadkar",
  siteTitle: "Aditya Wadkar | Former Volvo Group Software Engineer",
  siteDescription:
    "Premium portfolio and freelance agency website for Aditya Wadkar, helping businesses build modern websites and web applications.",
  headline: "Professional Websites & Web Applications That Help Businesses Grow Online",
  subheadline:
    "I help startups, agencies, and business owners ship modern digital products with enterprise-grade engineering practices, premium design, and measurable outcomes.",
  introBadge: "Former Volvo Group Software Engineer",
  whatsappNumber: "919876543210",
  whatsappMessage:
    "Hi Aditya, I would like to discuss a website or web application project.",
  email: "hello@adityawadkar.com",
  location: "India",
  availability: "Available for freelance projects",
  resumeUrl: "/resume.pdf",
  linkedinUrl: "https://www.linkedin.com/",
  githubUrl: "https://github.com/",
  calComUrl: "https://cal.com/",
  servicesCta: "Get Free Consultation",
  heroPortraitUrl:
    "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=1200&q=80",
  ogImageUrl: "/og-image.svg"
};

export const services: ServiceItem[] = [
  {
    id: "service-websites",
    title: "Website Development",
    description:
      "High-conversion marketing sites, portfolio sites, and business websites designed for trust, speed, and lead generation.",
    deliverables: ["Landing pages", "SEO setup", "Analytics", "Conversion copy"],
    icon: "globe-2"
  },
  {
    id: "service-webapps",
    title: "Custom Web Applications",
    description:
      "React and Firebase-powered applications with authenticated workflows, dashboards, and content management.",
    deliverables: ["Admin dashboards", "CRUD systems", "Auth flows", "Data models"],
    icon: "layout-dashboard"
  },
  {
    id: "service-support",
    title: "Maintenance & Support",
    description:
      "Ongoing improvements, bug fixes, performance work, and content updates that keep your product sharp.",
    deliverables: ["Updates", "Monitoring", "SEO tuning", "Feature iterations"],
    icon: "life-buoy"
  }
];

export const timeline: TimelineEntry[] = [
  {
    id: "timeline-volvo",
    year: "2024-2026",
    title: "Software Engineer",
    company: "Volvo Group",
    summary:
      "Built and supported enterprise software with a focus on reliability, maintainability, and collaborative delivery.",
    stack: ["React", "TypeScript", "Spring Boot", "REST APIs"]
  },
  {
    id: "timeline-freelance",
    year: "2023-Present",
    title: "Freelance Consultant",
    company: "Independent",
    summary:
      "Designing and shipping premium web experiences for clients who need modern branding and practical lead generation.",
    stack: ["Vite", "Firebase", "Tailwind CSS", "Framer Motion"]
  }
];

export const projects: Project[] = [
  {
    id: "project-lead-engine",
    slug: "lead-growth-engine",
    title: "Lead Growth Engine",
    category: "Business Websites",
    summary:
      "A premium lead generation website system with consultation forms, WhatsApp entry points, and conversion-focused sections.",
    description:
      "Built to help service businesses turn traffic into qualified conversations without sacrificing brand quality.",
    challenge:
      "The client needed a site that felt premium enough for enterprise buyers but fast enough for small-business decision makers.",
    solution:
      "Created a modular landing experience with trust signals, outcome-driven copy, and multiple conversion paths across desktop and mobile.",
    results: ["Higher consultation intent", "Faster page load", "Clearer service positioning"],
    technologies: ["React", "Firebase", "Tailwind", "Framer Motion"],
    imageUrl:
      "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=1400&q=80",
    liveUrl: "https://example.com",
    githubUrl: "https://github.com/",
    client: "Freelance Client",
    year: "2026",
    featured: true,
    status: "published",
    metrics: [
      { label: "Conversion paths", value: "4" },
      { label: "Load target", value: "< 2s" }
    ]
  },
  {
    id: "project-ops-dashboard",
    slug: "enterprise-ops-dashboard",
    title: "Enterprise Ops Dashboard",
    category: "Web Applications",
    summary:
      "A secure internal dashboard for managing operations data, approvals, and reporting workflows.",
    description:
      "Designed to feel like a product teams can trust every day, with dense information layout and decisive actions.",
    challenge:
      "Enterprise users needed structured views and safe workflows without a heavy legacy interface.",
    solution:
      "Used a clean hierarchy, status-driven cards, and table surfaces that keep common actions one click away.",
    results: ["Better scanning", "Reduced friction", "Cleaner audit trails"],
    technologies: ["React", "TypeScript", "Firestore", "Auth"],
    imageUrl:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1400&q=80",
    liveUrl: "https://example.com",
    githubUrl: "https://github.com/",
    client: "Operations Team",
    year: "2025",
    featured: true,
    status: "published",
    metrics: [
      { label: "Modules", value: "8" },
      { label: "Roles", value: "3" }
    ]
  },
  {
    id: "project-commerce-cms",
    slug: "commerce-cms-refresh",
    title: "Commerce CMS Refresh",
    category: "React Projects",
    summary:
      "A storefront and content management experience that lets teams update marketing pages without engineering help.",
    description:
      "Focused on speed, maintainability, and smooth publishing flows for non-technical editors.",
    challenge:
      "Marketing teams needed to publish updates quickly while keeping the product visually polished.",
    solution:
      "Introduced reusable content blocks, image handling, and a structured editor workflow behind an authenticated admin area.",
    results: ["Faster publishing", "Less engineering dependency", "Consistent design"],
    technologies: ["React", "Router", "Forms", "Storage"],
    imageUrl:
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1400&q=80",
    liveUrl: "https://example.com",
    githubUrl: "https://github.com/",
    client: "Commerce Brand",
    year: "2025",
    featured: false,
    status: "published",
    metrics: [
      { label: "Blocks", value: "12" },
      { label: "Edit time", value: "-68%" }
    ]
  },
  {
    id: "project-react-system",
    slug: "react-design-system",
    title: "React Design System",
    category: "Enterprise Tools",
    summary:
      "A component library and layout toolkit used to keep product surfaces consistent across teams.",
    description:
      "Created to make design decisions repeatable, accessible, and easy to ship across multiple features.",
    challenge:
      "Multiple squads were building similar UI patterns with inconsistent spacing and interaction states.",
    solution:
      "Standardized controls, cards, forms, and motion patterns with a shared visual language and reusable primitives.",
    results: ["Consistency", "Accessibility", "Faster delivery"],
    technologies: ["React", "Tailwind", "Story-driven UI", "Motion"],
    imageUrl:
      "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=1400&q=80",
    liveUrl: "https://example.com",
    githubUrl: "https://github.com/",
    client: "Product Team",
    year: "2024",
    featured: false,
    status: "published",
    metrics: [
      { label: "Components", value: "28" },
      { label: "Adoption", value: "4 teams" }
    ]
  },
  {
    id: "project-mobile-first",
    slug: "mobile-first-agency-site",
    title: "Mobile-First Agency Site",
    category: "Client Projects",
    summary:
      "A compact agency site with a strong mobile conversion path and a fast editing experience.",
    description:
      "Optimized for on-the-go prospects who decide quickly and expect the site to feel effortless on a phone.",
    challenge:
      "The brief required a site that felt premium on desktop and effortless on mobile without losing information density.",
    solution:
      "Built a responsive layout with a layered hero, collapsible navigation, and highly scannable sections.",
    results: ["Stronger mobile UX", "Simpler navigation", "Cleaner lead flow"],
    technologies: ["Vite", "React Router", "Forms", "SEO"],
    imageUrl:
      "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=1400&q=80",
    liveUrl: "https://example.com",
    githubUrl: "https://github.com/",
    client: "Agency Partner",
    year: "2026",
    featured: false,
    status: "published",
    metrics: [
      { label: "Mobile score", value: "90+" },
      { label: "Lead source", value: "WA + form" }
    ]
  }
];

export const blogs = [
  {
    id: "blog-react-freelance",
    slug: "building-premium-react-sites-for-freelance-clients",
    title: "Building Premium React Sites for Freelance Clients",
    category: "Freelancing",
    excerpt:
      "How to balance trust, speed, and conversion when the website is selling your services before you ever speak to the client.",
    coverImage:
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1400&q=80",
    publishedAt: "2026-06-01",
    readingTime: "6 min read",
    content:
      "## Lead with trust\n\nA freelance site should feel like a decision-making tool, not a résumé dump.\n\n## Keep the first screen honest\n\nState exactly what you build, who you help, and why people should care.\n\n## Let the CTA do the work\n\nUse forms and WhatsApp to remove friction from the next step.",
    author: "Aditya Wadkar",
    featured: true,
    status: "published",
    seoTitle: "Building Premium React Sites for Freelance Clients",
    seoDescription:
      "A practical guide to designing freelance websites that build trust and generate qualified leads.",
    tags: ["React", "Freelancing", "Conversion"]
  },
  {
    id: "blog-firebase-admin",
    slug: "firebase-admin-dashboard-for-content-teams",
    title: "Firebase Admin Dashboard for Content Teams",
    category: "Web Applications",
    excerpt:
      "A clean Firebase dashboard can give content owners power without forcing them into a cluttered CMS.",
    coverImage:
      "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1400&q=80",
    publishedAt: "2026-05-20",
    readingTime: "8 min read",
    content:
      "## Model the content first\n\nProjects, posts, testimonials, and leads all need a predictable data contract.\n\n## Separate public and private workflows\n\nThe public site should stay fast while the dashboard handles editing, moderation, and approvals.\n\n## Use Firebase where it earns its keep\n\nFirestore, Auth, and Storage work well together when the collections are planned intentionally.",
    author: "Aditya Wadkar",
    featured: true,
    status: "published",
    seoTitle: "Firebase Admin Dashboard for Content Teams",
    seoDescription:
      "Practical architecture notes for building a Firebase-backed CMS and admin dashboard.",
    tags: ["Firebase", "CMS", "Dashboard"]
  },
  {
    id: "blog-seo-react",
    slug: "seo-architecture-for-react-portfolios",
    title: "SEO Architecture for React Portfolios",
    category: "SEO",
    excerpt:
      "React sites can rank well when metadata, structure, and performance are treated as part of the product.",
    coverImage:
      "https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?auto=format&fit=crop&w=1400&q=80",
    publishedAt: "2026-05-02",
    readingTime: "5 min read",
    content:
      "## Use route-level metadata\n\nEvery page needs a unique title, description, and canonical story.\n\n## Keep the DOM meaningful\n\nHeadings, sections, and link text matter more than decorative complexity.\n\n## Optimize the experience\n\nLighthouse scores improve when motion, media, and JavaScript are all treated carefully.",
    author: "Aditya Wadkar",
    featured: false,
    status: "published",
    seoTitle: "SEO Architecture for React Portfolios",
    seoDescription:
      "How to structure a React portfolio for stronger technical SEO and search visibility.",
    tags: ["SEO", "React", "Performance"]
  }
] as const;

export const testimonials: Testimonial[] = [
  {
    id: "testimonial-1",
    name: "Enterprise Product Lead",
    role: "Product Lead",
    company: "Volvo Group",
    rating: 5,
    message:
      "Aditya brings the calm and structure you want in a production environment. He thinks about edge cases, delivery, and the people using the software.",
    avatarUrl:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=300&q=80",
    featured: true,
    approved: true
  },
  {
    id: "testimonial-2",
    name: "Startup Founder",
    role: "Founder",
    company: "B2B SaaS Startup",
    rating: 5,
    message:
      "The process was clear from the first call. We got a site that looks premium and actually drives enquiries.",
    avatarUrl:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=300&q=80",
    featured: true,
    approved: true
  },
  {
    id: "testimonial-3",
    name: "Agency Partner",
    role: "Creative Director",
    company: "Digital Agency",
    rating: 5,
    message:
      "Fast, reliable, and thoughtful. The handoff and communication made collaboration easy.",
    avatarUrl:
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=300&q=80",
    featured: false,
    approved: true
  }
];

export const pricing: PricingTier[] = [
  {
    id: "pricing-starter",
    name: "Starter",
    price: "₹24k",
    description: "For simple business sites that need a clear, premium presence.",
    features: ["Up to 5 pages", "Basic SEO", "Contact form", "WhatsApp CTA"],
    popular: false,
    ctaLabel: "Book Starter Call"
  },
  {
    id: "pricing-growth",
    name: "Growth",
    price: "₹48k",
    description: "For service businesses that want stronger lead generation and content control.",
    features: ["Up to 10 pages", "CMS dashboard", "Blog", "Project management"],
    popular: true,
    ctaLabel: "Choose Growth"
  },
  {
    id: "pricing-partner",
    name: "Partner",
    price: "Custom",
    description: "For larger builds with integrations, dashboards, and ongoing support.",
    features: ["Custom architecture", "Firebase integration", "Advanced SEO", "Retainer support"],
    popular: false,
    ctaLabel: "Talk Partner Plan"
  }
];

export const faqs: FAQItem[] = [
  {
    id: "faq-1",
    question: "How do you handle content updates?",
    answer:
      "The site includes a Firebase-backed admin dashboard for projects, blogs, testimonials, leads, and settings."
  },
  {
    id: "faq-2",
    question: "Can you work with an existing design system?",
    answer:
      "Yes. The architecture is modular, so the visual system can adapt to an existing brand while keeping the same content and workflow layers."
  },
  {
    id: "faq-3",
    question: "Do you provide SEO and performance tuning?",
    answer:
      "Yes. Metadata, route-level SEO, structured data, lazy loading, and code-splitting are built into the app structure."
  }
];

export const initialSnapshot: ContentSnapshot = {
  services,
  timeline,
  projects,
  blogs: blogs as unknown as ContentSnapshot["blogs"],
  testimonials,
  pricing,
  faqs,
  leads: [],
  settings
};
