export interface Project {
  num: string;
  tags: string[];
  name: string;
  desc: string;
  visualClass: string;
  visualLabel: string;
  liveUrl: string;
  githubUrl: string;
}

export interface SkillGroup {
  title: string;
  items: string[];
}

export interface ExperienceItem {
  period: string[];
  role: string;
  company: string;
  desc: string;
  tags: string[];
  current?: boolean;
}

export interface SpecItem {
  label: string;
  value: string;
  variant?: "accent" | "live";
}

export const NAV_LINKS = [
  { href: "#showcase", label: "Overview", num: "01" },
  { href: "#about", label: "About", num: "02" },
  { href: "#work", label: "Work", num: "03" },
  { href: "#skills", label: "Skills", num: "04" },
  { href: "#experience", label: "Experience", num: "05", overlayOnly: true },
  { href: "#contact", label: "Contact", num: "06" },
];

export const TICKER_ITEMS = [
  "Web Development",
  "Frontend",
  "Creative Coding",
  "Frontend",
  "Cloud",
  "React & Next.js",
  "Node.js",
];

export const ABOUT_SPECS: SpecItem[] = [
  { label: "NAME", value: "Jeremia" },
  { label: "LOCATION", value: "Indonesia ID" },
  { label: "EXPERIENCE", value: "3+ Years", variant: "accent" },
  { label: "PRIMARY STACK", value: "Next.js / React" },
  { label: "STATUS", value: "● Open to Work", variant: "live" },
  { label: "PROJECTS", value: "25+ Done", variant: "accent" },
];

export const PROJECTS: Project[] = [
  {
    num: "01",
    tags: ["React", "Node.js", "MongoDB"],
    name: "E-Commerce Platform",
    desc: "Full-stack e-commerce platform with real-time inventory management, Stripe payment integration, and comprehensive admin dashboard.",
    visualClass: "pv-1",
    visualLabel: "E-Commerce",
    liveUrl: "#",
    githubUrl: "#",
  },
  {
    num: "02",
    tags: ["Next.js", "Tailwind", "Framer"],
    name: "Analytics Dashboard",
    desc: "Interactive analytics dashboard with animated data visualizations, dark mode, and real-time streaming metrics.",
    visualClass: "pv-2",
    visualLabel: "Dashboard",
    liveUrl: "#",
    githubUrl: "#",
  },
  {
    num: "03",
    tags: ["React", "Firebase", "WebRTC"],
    name: "Real-Time Chat App",
    desc: "Modern messaging application with video calls, file sharing, end-to-end encryption, and seamless group chats.",
    visualClass: "pv-3",
    visualLabel: "Chat App",
    liveUrl: "#",
    githubUrl: "#",
  },
  {
    num: "04",
    tags: ["Python", "TensorFlow", "REST API"],
    name: "AI Image Generator",
    desc: "Machine learning powered image generation tool with custom model training and scalable API endpoint architecture.",
    visualClass: "pv-4",
    visualLabel: "AI Tool",
    liveUrl: "#",
    githubUrl: "#",
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    title: "Frontend",
    items: [
      "HTML5 / CSS3",
      "JavaScript (ES6+)",
      "TypeScript",
      "React.js",
      "Next.js",
      "Tailwind CSS",
      "Framer Motion",
      "Three.js / WebGL",
    ],
  },
  {
    title: "Cloud & DevOps",
    items: [
      "AWS (EC2, S3, Lambda)",
      "Google Cloud Platform",
      "Docker & Kubernetes",
      "CI/CD Pipelines",
      "Vercel / Netlify",
      "Firebase Hosting",
      "REST APIs",
      "Cloud Databases",
    ],
  },
  {
    title: "Tools & Workflow",
    items: [
      "Git & GitHub",
      "VS Code",
      "Figma",
      "Postman",
      "Linux / Terminal",
      "Agile / Scrum",
      "Performance Optimization",
      "Web Accessibility",
    ],
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    period: ["2024", "— Now"],
    role: "Senior Frontend Developer",
    company: "Tech Company",
    desc: "Leading frontend development team, implementing modern web applications using React, Next.js, and TypeScript. Improved site performance by 40% and mentored junior developers.",
    tags: ["React", "Next.js", "TypeScript", "Team Lead"],
    current: true,
  },
  {
    period: ["2022", "— 2024"],
    role: "Frontend Developer",
    company: "Digital Agency",
    desc: "Developed and maintained multiple client projects. Built RESTful APIs, implemented authentication systems, and designed responsive user interfaces.",
    tags: ["Node.js", "React", "MongoDB"],
  },
  {
    period: ["2021", "— 2022"],
    role: "Junior Web Developer",
    company: "Startup Inc.",
    desc: "Started my professional journey building web interfaces, learning modern frameworks, and collaborating with design teams on product development.",
    tags: ["HTML/CSS", "JavaScript", "PHP"],
  },
];
