export interface ImpactMetric {
  value: string;
  label: string;
  detail: string;
}

export interface ExperienceInitiative {
  title: string;
  summary: string;
  metricBadge?: string;
  tags: string[];
}

export interface ExperienceRole {
  id: string;
  company: string;
  role: string;
  type: "Full-Time" | "Internship";
  period: string;
  location: string;
  initiatives: ExperienceInitiative[];
}

export type ProjectVisualKey =
  | "activity-tracker"
  | "local-navigation"
  | "resource-allocation";

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  period: string;
  featured: boolean;
  visual: ProjectVisualKey;
  metricBadge: string;
  summary: string;
  highlights: string[];
  outcomes: { label: string; value: string }[];
  stack: string[];
  githubUrl?: string;
  liveUrl?: string;
}

export interface SkillCategory {
  index: string;
  name: string;
  skills: string[];
}

export interface EducationItem {
  institution: string;
  credential: string;
  scoreLabel: string;
  scoreValue: string;
  period: string;
  location: string;
  featured?: boolean;
}

export const portfolioData = {
  profile: {
    name: "Ayush Das",
    monogram: "AD",
    role: "IT Engineer",
    company: "Keysight Technologies",
    currentLocation: "Gurugram, Haryana",
    homeLocation: "Guwahati, Assam",
    email: "ayush.2212.das@gmail.com",
    githubUrl: "https://github.com/ayush-dass",
    resumeUrl: "/Ayush_Das_Resume.pdf",
    headline: "Engineering reliable enterprise systems & modern full-stack products.",
    summary:
      "Full-stack software engineer at Keysight Technologies building trade compliance automation, supplier platforms, and high-throughput web applications with Angular, React, Java Spring Boot, and Node.js.",
  },

  impactMetrics: [
    {
      value: "$42.9K",
      label: "Annual Savings",
      detail: "Recurring savings via Incorta downtime automation",
    },
    {
      value: "60%",
      label: "Faster Workflows",
      detail: "Approval speed boost post-MST migration",
    },
    {
      value: "70%",
      label: "Lower Load Time",
      detail: "Page latency cut using Redis caching",
    },
    {
      value: "8.99",
      label: "B.Tech CGPA",
      detail: "Computer Science & Engineering, SMIT",
    },
  ] satisfies ImpactMetric[],

  experience: [
    {
      id: "keysight-it-engineer",
      company: "Keysight Technologies",
      role: "IT Engineer",
      type: "Full-Time",
      period: "July 2025 – Present",
      location: "Gurugram, Haryana",
      initiatives: [
        {
          title: "Trade Insights Innovation",
          summary:
            "Engineered the full-stack implementation using Angular and Java Spring Boot, integrating AI-summarized global trade regulations and Restricted Party Lists (RPLs) to automate real-time export control holds across impacted orders, POs, and invoices.",
          metricBadge: "AI-Driven Export Control",
          tags: ["Angular", "Java Spring Boot", "AI Summaries", "RPL Automation"],
        },
        {
          title: "SC2 Application — Supplier Compliance",
          summary:
            "Developed the core Supplier Compliance modules using Angular and Java Spring Boot to centralize supplier assessments, risk evaluations, and corrective action plans. Architected configurable lookup maintenance and the automated Supplier Communication Flow with event-driven notifications, escalation triggers, and response auditing.",
          metricBadge: "Event-Driven Auditing",
          tags: ["Angular", "Spring Boot", "Workflow Automation", "REST APIs"],
        },
      ],
    },
    {
      id: "keysight-it-intern",
      company: "Keysight Technologies",
      role: "IT Intern",
      type: "Internship",
      period: "July 2024 – June 2025",
      location: "Gurugram, Haryana",
      initiatives: [
        {
          title: "Manufacturing Special Test (MST) Migration",
          summary:
            "Modernized the standalone legacy MST application into the scalable MARS Approval Request framework, boosting request processing speed by 60% through optimized SQL query logic, indexed schemas, and modular API design. Architected as a general-purpose engine supporting new request types with minimal configuration.",
          metricBadge: "+60% Processing Speed",
          tags: ["SQL Optimization", "Indexed Schemas", "Modular APIs", "MARS"],
        },
        {
          title: "Incorta Integration & Analytics",
          summary:
            "Automated station downtime reporting within MARS by migrating monitoring pipelines to Incorta, eliminating daily manual reporting and driving $42,900 in recurring annual savings while streamlining fiscal year summaries with custom real-time KPI dashboards.",
          metricBadge: "$42,900 / yr Saved",
          tags: ["Incorta", "Data Pipelines", "KPI Dashboards", "Automation"],
        },
      ],
    },
  ] satisfies ExperienceRole[],

  projects: [
    {
      id: "activity-tracker",
      title: "Activity Tracker",
      subtitle: "Chrome Extension & Analytics Dashboard",
      period: "May 2024 – July 2024",
      featured: true,
      visual: "activity-tracker",
      metricBadge: "Real-Time Telemetry",
      summary:
        "A productivity Chrome extension that monitors per-domain browsing duration, enforces customizable time limits, and restricts distracting URLs via declarative browser APIs.",
      highlights: [
        "Engineered a declarative rule engine with Chrome extension APIs to monitor domain duration and automatically block distracting URLs when thresholds are exceeded.",
        "Synchronized real-time browsing telemetry and user configuration profiles across a Node.js and MySQL backend.",
        "Built an actionable React analytics dashboard highlighting focus trends, daily domain breakdowns, and limit compliance.",
      ],
      outcomes: [
        { label: "Enforcement", value: "Declarative APIs" },
        { label: "Telemetry", value: "Real-time Sync" },
        { label: "Focus View", value: "Domain Analytics" },
      ],
      stack: ["Chrome APIs", "ReactJS", "NodeJS", "MySQL"],
    },
    {
      id: "local-navigation-platform",
      title: "Local Navigation Platform",
      subtitle: "Student Accommodation & Food Discovery",
      period: "February 2024 – June 2024",
      featured: false,
      visual: "local-navigation",
      metricBadge: "70% Faster Loads",
      summary:
        "Community accommodation and food discovery platform for university students featuring real-time geospatial search, dynamic filtering, and crowdsourced reviews.",
      highlights: [
        "Implemented geospatial querying and multi-facet filtering in MongoDB to help students quickly locate nearby housing and dining options.",
        "Integrated Redis in-memory caching on hot search and listing routes to reduce page load times by 70%.",
        "Designed low-latency query handling to sustain peak concurrent campus traffic spikes smoothly.",
      ],
      outcomes: [
        { label: "Load Latency", value: "-70%" },
        { label: "Caching Layer", value: "Redis In-Memory" },
        { label: "Search Mode", value: "Geospatial" },
      ],
      stack: ["ReactJS", "NodeJS", "MongoDB", "Redis"],
    },
    {
      id: "resource-allocation-system",
      title: "Resource Allocation System",
      subtitle: "Campus Resource Management & Automation",
      period: "July 2023 – December 2023",
      featured: false,
      visual: "resource-allocation",
      metricBadge: "60 hrs/mo Saved",
      summary:
        "Full-stack campus resource management platform streamlining scheduling workflows, boosting allocation efficiency by 70%, and automating notifications with SendGrid.",
      highlights: [
        "Centralized campus room and equipment scheduling into a cohesive full-stack workflow backed by React, Node.js, and MySQL.",
        "Improved allocation efficiency by 70% by eliminating conflicting manual reservation sheets and introducing clear status visibility.",
        "Automated approval, confirmation, and reminder pipelines using SendGrid, cutting 60 hours/month of manual paperwork.",
      ],
      outcomes: [
        { label: "Efficiency Gain", value: "+70%" },
        { label: "Manual Effort", value: "-60 hrs/mo" },
        { label: "Notifications", value: "SendGrid Pipelines" },
      ],
      stack: ["ReactJS", "NodeJS", "MySQL", "Tailwind", "SendGrid"],
    },
  ] satisfies ProjectItem[],

  skills: [
    {
      index: "01",
      name: "Languages",
      skills: ["Python", "Java", "C/C++", "TypeScript", "JavaScript", "SQL"],
    },
    {
      index: "02",
      name: "Frontend & Web",
      skills: ["Angular", "ReactJS", "HTML5", "CSS3 / SCSS", "Tailwind CSS"],
    },
    {
      index: "03",
      name: "Backend & APIs",
      skills: ["NodeJS", "ExpressJS", "Spring Boot", "RESTful APIs", "System Integration"],
    },
    {
      index: "04",
      name: "Databases & Analytics",
      skills: ["PostgreSQL", "MySQL", "MongoDB", "Redis", "Incorta"],
    },
    {
      index: "05",
      name: "Developer Tools",
      skills: ["Git / GitHub", "Postman", "Figma", "VS Code"],
    },
  ] satisfies SkillCategory[],

  education: [
    {
      institution: "Sikkim Manipal Institute of Technology",
      credential: "B.Tech in Computer Science and Engineering",
      scoreLabel: "CGPA",
      scoreValue: "8.99",
      period: "2021 – 2025",
      location: "Majitar, Sikkim",
      featured: true,
    },
    {
      institution: "Don Bosco Senior Secondary School",
      credential: "Class XII (CBSE)",
      scoreLabel: "Percentage",
      scoreValue: "94.6%",
      period: "2021",
      location: "Guwahati, Assam",
    },
    {
      institution: "Faculty Senior Secondary School",
      credential: "Class X (CBSE)",
      scoreLabel: "Percentage",
      scoreValue: "93.8%",
      period: "2019",
      location: "Guwahati, Assam",
    },
  ] satisfies EducationItem[],
};
