// All the words and links on the site live here. Edit this file to change the
// content; the components only handle layout and styling.
import type { IconName } from "../components/icons";

export const site = {
  url: "https://fundzheko-chauke.netlify.app/", // fallback only; the real address comes from the build
  name: "Fundzheko Chauke",
  title: "Fundzheko Chauke | Backend Developer",
  description:
    "Hi, I'm Fundzheko Chauke, a backend developer and Computer Science student at TUT in South Africa. I build APIs and databases with Python, FastAPI and PostgreSQL.",
  jobTitle: "Backend Developer",
  country: "ZA",
  github: "https://github.com/FUNDZHEKO-CHAUKE",
  ogImage: "/og-image.png",
};

export const nav = {
  links: [
    { label: "About me", href: "#about" },
    { label: "Projects", href: "#projects" },
    { label: "Experience", href: "#experience" },
    { label: "Skills", href: "#skills" },
    { label: "Contact", href: "#contact" },
  ],
};

// The first screen of the page.
export const intro = {
  greeting: "Hello world, I'm",
  firstName: "Fundzheko",
  lastName: "Chauke",
  welcome: "Welcome to my portfolio",
  role: "Backend Developer",
  place: "South Africa",
  photo: "/images/fundzheko-chauke-seated-square",
  scrollLabel: "Scroll",
};

export const hero = {
  eyebrow: "About me",
  name: "Fundzheko Chauke",
  role: "Backend Developer",
  description:
    "I'm a Computer Science student at TUT and a backend developer. I like the side of software most people never see: the databases, APIs and checks that keep a system correct. Right now I'm on a work-integrated learning placement at Telemedia, building the backend of an email security product with a team.",
  primary: { label: "See what I've built", href: "#projects", icon: "arrow-down" as IconName },
  secondary: { label: "GitHub", href: "https://github.com/FUNDZHEKO-CHAUKE", icon: "github-logo" as IconName },
  facts: [
    { icon: "map-pin" as IconName, text: "South Africa" },
    { icon: "graduation-cap" as IconName, text: "Computer Science, TUT" },
    { icon: "users-three" as IconName, text: "Backend developer in a team" },
  ],
  photo: "/images/fundzheko-chauke-seated",
  photoAlt: "Hacker access card from the 8th Tshwane Varsity Hackathon, held in a hand with a TUT student card on a lanyard",
};

export type Project = {
  title: string;
  address: string;
  caption: string;
  tags: string[];
  image?: string;
  imageAlt?: string;
  /** Pixel size of the full-size screenshot (made by `npm run images`). */
  imageWidth?: number;
  imageHeight?: number;
  /** Which part stays visible when the screenshot is cropped to the frame (CSS object-position). */
  imagePosition?: string;
  /** The project shown in front when the page loads. */
  start?: boolean;
};

export const projects = {
  eyebrow: "Work gallery",
  title: "A look at the systems",
  description: "Scroll through the projects I've worked on.",
  comingSoon: "Screenshot coming soon",
  labels: {
    previous: "Previous project",
    next: "Next project",
    region: "Work gallery, scroll sideways to see more projects",
  },
  items: [
    {
      title: "CyberMail",
      address: "CyberMail, email threat detection",
      caption:
        "An email security system that detects threats and analyses their risk, built by a team during my placement at Telemedia. My part is the backend: the PostgreSQL database, designed from the project's ERD, and a FastAPI service that connects to several email providers (Gmail, Outlook, Yahoo and iCloud). I also built the block sender feature. The team added attachment analysis in a sandbox for images and PDFs.",
      tags: ["Backend", "Python", "FastAPI", "PostgreSQL", "Railway", "Team project"],
      start: true,
    },
    {
      title: "CyberMail billing",
      address: "CyberMail, Paystack billing module",
      caption:
        "Paid plans for CyberMail, built around Paystack payments. The module covers the FastAPI routes, data models, a Paystack client and the SQL migrations. I hardened it against duplicate payments and repeated webhooks, two requests activating a plan at once, and Paystack errors or timeouts. A 62-test pytest suite runs against a real PostgreSQL database.",
      tags: ["Backend", "FastAPI", "PostgreSQL", "Paystack", "pytest"],
    },
  ] satisfies Project[],
};

export const experience = {
  eyebrow: "Experience",
  title: "Where I've worked",
  description: "The experience behind the projects.",
  roles: [
    {
      role: "Backend Developer (Work-Integrated Learning)",
      organisation: "Telemedia",
      period: "2026",
      summary:
        "Backend developer on the CyberMail team. I designed and built the database, work on the FastAPI backend, and write the team's sprint and monthly reports.",
    },
    {
      role: "DevOps Engineer, Tshwane Varsity Hackathon",
      organisation: "TUT, Faculty of Information and Communication Technology",
      period: "20–22 September 2026",
      summary:
        "DevOps engineer for my team at the 8th annual Tshwane Varsity Hackathon, where we won 3rd place. I also received a Certificate of Ethical Hacking for taking part. The awards ceremony was on 20 October 2026.",
    },
  ],
  // Shown on the timeline after the roles. Add a degree name and years when known.
  education: [{ title: "Computer Science student", organisation: "Tshwane University of Technology (TUT)" }],
};

export const skills = {
  eyebrow: "Skills",
  title: "What I work with",
  description: "My toolbox, grouped by where I use it.",
  groups: [
    { icon: "code" as IconName, title: "Languages", items: ["Python", "SQL"] },
    { icon: "database" as IconName, title: "Backend", items: ["FastAPI", "PostgreSQL", "pytest", "Paystack"] },
    { icon: "wrench" as IconName, title: "Tools", items: ["pgAdmin", "Railway", "Kasm"] },
  ],
  // Logo for each skill, in public/logos/ (Devicon, MIT; Render from Simple
  // Icons, CC0). Every skill listed above needs one.
  logos: {
    Python: "python",
    FastAPI: "fastapi",
    PostgreSQL: "postgresql",
  } as Record<string, string>,
  codeCard: {
    fileName: "Fundzheko.cs",
    variable: "me",
    className: "Developer",
    fields: [
      { key: "Name", value: '"Fundzheko Chauke"' },
      { key: "Role", value: '"Backend Developer"' },
      { key: "Languages", value: '["Python", "SQL"]' },
      { key: "Studies", value: '"Computer Science"' },
      { key: "Learning", value: "true" },
    ],
  },
};

export const contact = {
  eyebrow: "Say hi",
  title: "Let's build something together",
  description: "Have a role, a project or a question? I'd love to hear from you. Email me, or find my code on GitHub.",
  actions: [
    { label: "Email me", href: "mailto:fundzhekoc@gmail.com" },
    { label: "View my GitHub", href: "https://github.com/FUNDZHEKO-CHAUKE", icon: "github-logo" as IconName },
    { label: "Back to projects", href: "#projects" },
  ],
  footerLinks: [
    { label: "Projects", href: "#projects" },
    { label: "Experience", href: "#experience" },
    { label: "Skills", href: "#skills" },
    { label: "GitHub", href: "https://github.com/FUNDZHEKO-CHAUKE" },
    { label: "Email", href: "mailto:fundzhekoc@gmail.com" },
  ],
  copyright: "© 2026 Fundzheko Chauke",
};
