export type ExperienceCategory = "full-time" | "internship";

export interface ExperienceRole {
  id: string;
  company: string;
  companyGroupId: string;
  productOrUnit?: string;
  role: string;
  badge?: string;
  location: string;
  duration: string;
  typeLabel: string;
  category: ExperienceCategory;
  isCurrent?: boolean;
  promotedTo?: string;
  architectureHighlight: string;
  highlights: {
    text: string;
    metric?: string;
  }[];
  techStack: string[];
}

export interface ProjectCaseStudy {
  id: string;
  title: string;
  tagline: string;
  category: string;
  scaleBadge: string;
  summary: string;
  techStack: string[];
  liveUrl?: string;
  githubUrl?: string;
  caseStudy: {
    problem: string;
    architecture: string[];
    optimizations: string[];
    impact: {
      label: string;
      value: string;
    }[];
  };
}

export interface SkillCategory {
  id: string;
  label: string;
  shortLabel: string;
  description: string;
  skills: string[];
}

export interface AchievementItem {
  id: string;
  title: string;
  subtitle: string;
  year: string;
  highlight: string;
  description: string;
  badge: string;
}

export const PORTFOLIO_CONFIG = {
  personal: {
    fullName: "Yash Raj Hans",
    initials: "YRH",
    headline:
      "Backend & Full-Stack Software Engineer — Distributed Systems, Microservices & Real-Time Architectures",
    shortRole: "Member of Technical Staff (MTS) @ Octro Inc.",
    summary:
      "Member of Technical Staff (MTS) at Octro Inc. engineering low-latency Java/Spring Boot microservices and real-time WebSocket systems for Octro's Lucky Time Slots & Teen Patti live-ops (5M+ downloads). Experienced in scaling backend infrastructure, distributed caching (Redis), cloud-native CI/CD pipelines (AWS, Docker, Jenkins), and full-stack product delivery.",
    location: "Noida / Delhi NCR, India",
    email: "yashhans479@gmail.com",
    resumePdfPath: "/resume.pdf",
    resumeFallbackRoute: "/resume",
  },
  social: {
    linkedin: "https://www.linkedin.com/in/yash-raj-hans-7827a3224",
    github: "https://github.com/YASH-RAJ-HANS",
    leetcode: "https://leetcode.com/u/yrhcode4U/",
    leetcodeStats: "850+ Problems Solved | 1800+ Rating",
  },
  seo: {
    title: "Yash Raj Hans | Backend & Full-Stack Software Engineer (MTS @ Octro Inc.)",
    description:
      "Portfolio of Yash Raj Hans — Member of Technical Staff (MTS) at Octro Inc. building high-scale, low-latency Java/Spring Boot microservices, real-time WebSocket systems for Lucky Time Slots (5M+ downloads), Redis distributed caching, and cloud-native AWS/Docker architectures.",
    url: "https://portfolio-yashrajhans.vercel.app/",
  },
  heroMetrics: [
    {
      value: "5M+",
      label: "Game Scale @ Octro",
      detail: "Backend services for Lucky Time Slots",
    },
    {
      value: "99.9%",
      label: "Live-Ops Uptime",
      detail: "Peak concurrent traffic reliability",
    },
    {
      value: "40%",
      label: "Scalability Gain",
      detail: "Monolith to containerized microservices",
    },
    {
      value: "850+",
      label: "LeetCode Solved",
      detail: "1800+ contest rating",
    },
  ],
  experiences: [
    {
      id: "octro-mts",
      company: "Octro Inc.",
      companyGroupId: "octro",
      productOrUnit: "Lucky Time Slots",
      role: "Member of Technical Staff (MTS)",
      badge: "Promoted",
      location: "Noida, Uttar Pradesh",
      duration: "Aug. 2025 – Present",
      typeLabel: "Full-Time",
      category: "full-time",
      isCurrent: true,
      architectureHighlight:
        "Low-latency WebSocket state synchronization, Redis caching, and containerized AWS Lambda + Docker microservices.",
      highlights: [
        {
          text: "Engineered robust backend microservices for Teen Patti multiplayer gaming systems supporting 5M+ downloads, leveraging Java, Spring Boot, WebSockets, and Redis to ensure low-latency real-time state synchronization.",
          metric: "5M+ Downloads",
        },
        {
          text: "Spearheaded architectural migration from monolithic prototypes to containerized production-grade microservices using AWS Lambda, Docker, and Jenkins pipelines, improving horizontal scalability by 40%.",
          metric: "+40% Scalability",
        },
        {
          text: "Maintained 99.9% live operations service uptime through proactive system monitoring, structured error handling, and rapid hotfixing during peak concurrent user traffic.",
          metric: "99.9% Uptime",
        },
      ],
      techStack: [
        "Java",
        "Spring Boot",
        "WebSockets",
        "Redis",
        "AWS Lambda",
        "Docker",
        "Jenkins",
        "Microservices",
      ],
    },
    {
      id: "octro-ase",
      company: "Octro Inc.",
      companyGroupId: "octro",
      productOrUnit: "Lucky Time Slots",
      role: "Associate Software Engineer",
      badge: "Promoted to MTS",
      location: "Noida, Uttar Pradesh",
      duration: "Mar. 2025 – Jul. 2025",
      typeLabel: "Full-Time (Promoted to MTS)",
      category: "full-time",
      promotedTo: "octro-mts",
      architectureHighlight:
        "Distributed caching, query optimization, Spring Security RBAC, and automated JUnit/Mockito test suites.",
      highlights: [
        {
          text: "Developed high-throughput backend services and core game logic modules, boosting request-handling efficiency by 35% via advanced distributed caching strategies and optimized query management.",
          metric: "+35% Throughput",
        },
        {
          text: "Designed and deployed rapid backend Proof of Concepts (PoCs), validating experimental gameplay mechanics and cutting feature iteration cycles by 30%.",
          metric: "-30% Iteration Cycle",
        },
        {
          text: "Enforced enterprise security standards via Spring Security and RBAC, achieving 85%+ unit and integration test coverage using JUnit and Mockito.",
          metric: "85%+ Test Coverage",
        },
      ],
      techStack: [
        "Java",
        "Spring Boot",
        "Spring Security",
        "RBAC",
        "Distributed Caching",
        "JUnit",
        "Mockito",
      ],
    },
    {
      id: "neugence-lead",
      company: "Neugence Technology Pvt. Ltd.",
      companyGroupId: "neugence",
      role: "Full Stack Developer (Lead)",
      badge: "Leadership",
      location: "Remote",
      duration: "Jul. 2024 – Feb. 2025",
      typeLabel: "Full-Time / Leadership",
      category: "full-time",
      architectureHighlight:
        "Event-driven Redis Pub/Sub feed engine, FastAPI/Flask services, Zustand state sync, GitHub Actions CI/CD, and Razorpay integration.",
      highlights: [
        {
          text: "Architected and scaled backend infrastructure for the Acehub.ai upskilling platform supporting 1,000+ active users while leading engineering efforts through complete product lifecycles.",
          metric: "1,000+ Active Users",
        },
        {
          text: "Engineered a real-time Feed Management System using Python (Flask/FastAPI) and Redis Pub/Sub, driving a 40% increase in user content engagement metrics.",
          metric: "+40% Engagement",
        },
        {
          text: "Developed a high-performance Profile Management Tool utilizing Zustand for global client-side state synchronization across diverse user devices.",
          metric: "Cross-Device Sync",
        },
        {
          text: "Established automated CI/CD deployment pipelines via GitHub Actions and integrated secure payment processing workflows using Razorpay APIs.",
          metric: "Automated CI/CD",
        },
      ],
      techStack: [
        "Python",
        "Flask",
        "FastAPI",
        "Redis Pub/Sub",
        "React",
        "TypeScript",
        "Zustand",
        "GitHub Actions",
        "Razorpay APIs",
      ],
    },
    {
      id: "crosstower-intern",
      company: "Cross Tower India Pvt. Ltd.",
      companyGroupId: "crosstower",
      role: "Software Engineer Intern",
      location: "Gurugram, Haryana",
      duration: "Sep. 2022 – Nov. 2022",
      typeLabel: "Internship",
      category: "internship",
      architectureHighlight:
        "MERN stack e-commerce & course-selling platform with secure RESTful APIs, auth/payments, and TDD workflows.",
      highlights: [
        {
          text: "Developed scalable MERN stack web applications, designing responsive, reusable component interfaces that improved overall platform usability by 25%.",
          metric: "+25% Usability",
        },
        {
          text: "Designed secure RESTful APIs and robust database schemas for a high-traffic course-selling platform complete with integrated user authentication and payment processing.",
          metric: "End-to-End APIs",
        },
        {
          text: "Implemented Test-Driven Development (TDD) practices and structured code reviews, successfully reducing production bugs by 20%.",
          metric: "-20% Production Bugs",
        },
      ],
      techStack: [
        "MongoDB",
        "Express.js",
        "React",
        "Node.js",
        "RESTful APIs",
        "TDD",
      ],
    },
  ] as ExperienceRole[],

  projects: [
    {
      id: "acehub-ai",
      title: "Acehub.ai",
      tagline:
        "Full-Stack AI Upskilling Ecosystem & Real-Time Content Platform",
      category: "Distributed Full-Stack Platform",
      scaleBadge: "1,000+ Active Users",
      summary:
        "Built a full-stack AI upskilling ecosystem featuring real-time data feeds, Markdown-based blog editing with rich media rendering, and automated Slack webhook notifications for internal team telemetry.",
      techStack: [
        "React",
        "TypeScript",
        "Zustand",
        "Python",
        "FastAPI",
        "WebSockets",
        "Redis",
        "MongoDB",
      ],
      liveUrl: "https://acehub.ai",
      caseStudy: {
        problem:
          "Learners and mentors needed a responsive upskilling platform capable of delivering real-time feed updates, rich technical content authoring, and instant team telemetry without degrading latency during concurrent traffic spikes.",
        architecture: [
          "Decoupled FastAPI backend services handling real-time WebSocket streams and REST endpoints with clean service-repository boundaries.",
          "Implemented Redis Pub/Sub for real-time feed fan-out and event-driven Slack webhook notifications for internal operations telemetry.",
          "Built a modular React + TypeScript frontend powered by Zustand for predictable, low-overhead client state synchronization across devices.",
          "Integrated Markdown-based blog authoring with rich media rendering and MongoDB document storage.",
        ],
        optimizations: [
          "Introduced multi-layer Redis caching (hot feed items + user session metadata) to eliminate redundant database reads.",
          "Optimized MongoDB compound indexes on feed timestamps, tags, and user activity queries to keep p95 query latency low.",
          "Streamlined CI/CD deployments via GitHub Actions for zero-downtime rollouts.",
        ],
        impact: [
          { label: "Active Users", value: "1,000+" },
          { label: "Content Engagement", value: "+40%" },
          { label: "Telemetry", value: "Real-Time Slack" },
        ],
      },
    },
    {
      id: "snip-savvy",
      title: "Snip Savvy",
      tagline:
        "Real-Time Collaborative Code Snippet Management & Low-Latency Search Platform",
      category: "Real-Time Developer Tooling",
      scaleBadge: "100+ Users · -50% Search Latency",
      summary:
        "Developed a collaborative code snippet management platform serving 100+ users with real-time text editing, syntax highlighting, and instant sharing features, backed by a low-latency search engine.",
      techStack: [
        "Next.js",
        "Node.js",
        "TypeScript",
        "Redux",
        "PostgreSQL",
      ],
      caseStudy: {
        problem:
          "Engineering teams frequently lose reusable code patterns across scattered gists and chat threads. Existing tools lacked fast full-text snippet search combined with real-time collaborative editing and instant sharing.",
        architecture: [
          "Next.js + TypeScript frontend with syntax-highlighted code editor and Redux state management for deterministic collaborative state.",
          "Node.js API layer orchestrating snippet versioning, access control, and instant shareable permalink generation.",
          "PostgreSQL relational schema modeling users, collections, tags, and indexed snippet revisions.",
        ],
        optimizations: [
          "Architected an indexed backend search mechanism in PostgreSQL, cutting code retrieval latency by 50%.",
          "Debounced real-time edit synchronization and payload diffing to minimize redundant network round-trips.",
        ],
        impact: [
          { label: "Active Developers", value: "100+" },
          { label: "Search Latency", value: "-50%" },
          { label: "Collaboration", value: "Real-Time Sync" },
        ],
      },
    },
  ] as ProjectCaseStudy[],

  skillCategories: [
    {
      id: "languages",
      label: "Languages",
      shortLabel: "Languages",
      description: "Core programming and scripting languages used in production.",
      skills: [
        "Java",
        "Python",
        "TypeScript",
        "JavaScript",
        "C++",
        "SQL",
        "Bash",
        "HTML5",
        "CSS3",
      ],
    },
    {
      id: "backend",
      label: "Backend & Distributed Systems",
      shortLabel: "Backend & Systems",
      description:
        "Frameworks, protocols, and architectures for low-latency services.",
      skills: [
        "Spring Boot",
        "Spring MVC",
        "Spring Security",
        "Hibernate / JPA",
        "Node.js",
        "Express.js",
        "Flask",
        "FastAPI",
        "WebSockets",
        "RESTful APIs",
        "GraphQL",
        "gRPC / RPC",
        "Microservices",
        "Apache Kafka",
        "RabbitMQ",
        "Event-Driven Architecture",
        "Rate Limiting",
      ],
    },
    {
      id: "frontend",
      label: "Frontend & State Management",
      shortLabel: "Frontend & UI",
      description:
        "Modern component architectures, state sync, and responsive UI systems.",
      skills: [
        "React.js",
        "Next.js",
        "Zustand",
        "Redux Toolkit",
        "Tailwind CSS",
        "Framer Motion",
        "React Router",
        "Webhooks & SSE",
      ],
    },
    {
      id: "cloud",
      label: "Cloud & DevOps",
      shortLabel: "Cloud & DevOps",
      description:
        "Containerization, cloud infrastructure, observability, and CI/CD.",
      skills: [
        "AWS (Lambda, API Gateway, S3, EC2)",
        "Docker",
        "Kubernetes",
        "Jenkins",
        "GitHub Actions",
        "CI/CD Pipelines",
        "Nginx",
        "Prometheus",
        "Grafana",
        "Linux",
        "Git",
      ],
    },
    {
      id: "databases",
      label: "Databases & Caching",
      shortLabel: "Databases & Cache",
      description:
        "Relational/NoSQL storage, distributed caching, and messaging.",
      skills: [
        "MySQL",
        "PostgreSQL",
        "MongoDB",
        "Redis",
        "Redis Pub/Sub",
        "Distributed Caching",
        "Connection Pooling",
        "Database Indexing",
        "Query Optimization",
        "Sharding & Partitioning",
      ],
    },
    {
      id: "testing-security",
      label: "Testing & Security",
      shortLabel: "Testing & Auth",
      description:
        "Automated testing suites, API verification, and access control.",
      skills: [
        "JUnit 5",
        "Mockito",
        "Jest",
        "Test-Driven Development (TDD)",
        "RBAC",
        "JWT / OAuth2",
        "Postman",
        "Swagger / OpenAPI",
      ],
    },
    {
      id: "core-cs",
      label: "Core Computer Science",
      shortLabel: "Core CS",
      description:
        "Foundational engineering principles for scalable system design.",
      skills: [
        "Data Structures & Algorithms",
        "Object-Oriented Programming",
        "Low-Level Design (LLD)",
        "System Design (HLD)",
        "Concurrency",
        "Multithreading",
        "Consistent Hashing",
        "CAP Theorem",
      ],
    },
  ] as SkillCategory[],

  education: {
    institution: "Maharaja Agrasen Institute of Technology (MAIT)",
    location: "Delhi, India",
    degree: "Bachelor of Technology (B.Tech) in Information Technology",
    duration: "Dec. 2021 – May 2025",
    cgpa: "8.53 / 10.00",
    highlights: [
      "Focused on Data Structures & Algorithms, Operating Systems, DBMS, Computer Networks, and Distributed Systems.",
      "Balanced full-time engineering leadership and competitive hackathons alongside undergraduate coursework.",
    ],
  },

  achievements: [
    {
      id: "leetcode",
      title: "LeetCode Algorithmic Mastery",
      subtitle: "Competitive Programming & DSA",
      year: "Ongoing",
      highlight: "850+ Problems · 1800+ Rating",
      description:
        "Solved 850+ algorithmic problems with an 1800+ contest rating, demonstrating strong proficiency in Data Structures, Algorithms, and optimal time/space complexity.",
      badge: "Top Contestant",
    },
    {
      id: "rph-2024",
      title: "Rajasthan Police Hackathon 1.0",
      subtitle: "2nd Runner-Up",
      year: "2024",
      highlight: "₹25,000 Cash Prize",
      description:
        "Secured 2nd Runner-Up position among competitive regional teams by engineering a high-impact technical solution under tight hackathon constraints.",
      badge: "2nd Runner-Up",
    },
    {
      id: "hackoverflow-2022",
      title: "HackOverflow 4.0",
      subtitle: "Chandigarh University · 3rd Rank / 600 Teams",
      year: "2022",
      highlight: "₹30,000 Cash Prize",
      description:
        "Secured 3rd Rank among 600 competing teams at Chandigarh University, recognized for architectural execution and rapid full-stack delivery.",
      badge: "Top 0.5%",
    },
  ] as AchievementItem[],
};
