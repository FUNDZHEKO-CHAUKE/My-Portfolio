// All the words and links on the site live here. Edit this file to change the
// content; the components only handle layout and styling.
import type { IconName } from "../components/icons";

export const site = {
  url: "https://fundzheko-chauke.netlify.app/", // fallback only; the real address comes from the build
  name: "Fundzheko Chauke",
  title: "Fundzheko Chauke | Software Engineer",
  description:
    "Hi, I'm Fundzheko Chauke, a software engineer and Computer Science graduate from TUT in South Africa. Most of my experience is in backend development: APIs and databases with Python, FastAPI, ASP.NET Core and PostgreSQL.",
  jobTitle: "Software Engineer",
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
    { label: "Certificates", href: "#certificates" },
    { label: "CV", href: "#cv" },
    { label: "Contact", href: "#contact" },
  ],
};

// The first screen of the page.
export const intro = {
  greeting: "Hello world, I'm",
  firstName: "Fundzheko",
  lastName: "Chauke",
  welcome: "Welcome to my portfolio",
  role: "Software Engineer",
  place: "South Africa",
  photo: "/images/fundzheko-chauke-seated-square",
  scrollLabel: "Scroll",
};

export const hero = {
  eyebrow: "About me",
  name: "Fundzheko Chauke",
  role: "Software Engineer",
  description:
    "I'm a Computer Science graduate from TUT and a software engineer. Most of my experience is in backend development, and I have a strong interest in DevOps and cloud computing. I like the side of software most people never see: the databases, APIs and checks that keep a system correct. Right now I'm on a work-integrated learning placement at ICEP, working on the backends of web systems, including an email security product, with a team.",
  primary: { label: "See what I've built", href: "#projects", icon: "arrow-down" as IconName },
  secondary: { label: "GitHub", href: "https://github.com/FUNDZHEKO-CHAUKE", icon: "github-logo" as IconName },
  facts: [
    { icon: "map-pin" as IconName, text: "South Africa" },
    { icon: "graduation-cap" as IconName, text: "Computer Science graduate, TUT" },
    { icon: "users-three" as IconName, text: "Software engineer in a team" },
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
  /** Optional link to the live project, shown under the description. */
  href?: string;
  hrefLabel?: string;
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
      address: "cybermail-frontend.onrender.com",
      caption:
        "An email security system that detects threats and analyses their risk, built by a team during my placement at ICEP. My part is the backend: the PostgreSQL database, designed from the project's ERD, and a FastAPI service that connects to several email providers (Gmail, Outlook, Yahoo and iCloud). I also built the block sender feature and the Paystack billing module for paid plans, covered by a 62-test pytest suite. The team added attachment analysis in a sandbox for images and PDFs. The app is branded IESS, the Intelligent Email Security System, and the frontend is live so you can open it.",
      tags: ["Backend", "Python", "FastAPI", "PostgreSQL", "Railway", "Team project"],
      start: true,
      image: "/images/cybermail-iess",
      imageAlt: "The CyberMail web app, branded IESS, the Intelligent Email Security System, with the headline Protect your inbox, stay secure, stay ahead",
      imageWidth: 1892,
      imageHeight: 876,
      imagePosition: "top",
      href: "https://cybermail-frontend.onrender.com/",
      hrefLabel: "Open the live app",
    },
    {
      title: "EcoPack Store",
      address: "zesty-gecko-f74331.netlify.app",
      caption:
        "A demo online shop for water-resistant travel gear made from recycled bottles. It has a product catalogue, a cart and a checkout with delivery options and card or instant EFT payment. Payments run in test mode through a mock provider, so no real money moves. I was the full-stack developer, working on both the storefront and the checkout.",
      tags: ["Full-stack", "E-commerce", "Test-mode payments", "Netlify"],
      image: "/images/ecopack-store",
      imageAlt: "The EcoPack Store home page with the headline Built for the rain, made from bottles, and a photo of a traveller with a backpack",
      imageWidth: 1896,
      imageHeight: 876,
      imagePosition: "top",
      href: "https://zesty-gecko-f74331.netlify.app/",
      hrefLabel: "Visit the live shop",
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
      organisation: "ICEP",
      period: "2026",
      summary:
        "Backend developer on three systems: CyberMail, an email security system; a worker clock-in system that uses face recognition and device biometrics; and a web app for Tshwane bus commuters.",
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
  education: [{ title: "Diploma in Computer Science", organisation: "Tshwane University of Technology (TUT)" }],
};

export const skills = {
  eyebrow: "Skills",
  title: "What I work with",
  description: "My toolbox, grouped by where I use it.",
  groups: [
    { icon: "code" as IconName, title: "Languages", items: ["Python", "Java", "C#", "JavaScript", "SQL", "HTML", "CSS"] },
    { icon: "database" as IconName, title: "Backend", items: ["ASP.NET Core", "FastAPI", "Entity Framework Core", "PostgreSQL", "MySQL", "REST APIs", "pytest", "Paystack"] },
    { icon: "wrench" as IconName, title: "DevOps and cloud", items: ["Git", "GitHub", "Docker", "Linux", "Bash", "PowerShell", "CI/CD", "Networking"] },
    { icon: "browser" as IconName, title: "Tools", items: ["VS Code", "NetBeans", "pgAdmin", "Railway", "Kasm"] },
  ],
  // Logo for each skill, in public/logos/ (Devicon, MIT; Render from Simple
  // Icons, CC0). Every skill listed above needs one.
  logos: {
    Python: "python",
    Java: "java",
    "C#": "csharp",
    "ASP.NET Core": "dotnet",
    "Entity Framework Core": "efcore",
    JavaScript: "javascript",
    HTML: "html",
    CSS: "css",
    FastAPI: "fastapi",
    PostgreSQL: "postgresql",
    MySQL: "mysql",
    Git: "git",
    GitHub: "github",
    Docker: "docker",
    "VS Code": "vscode",
    NetBeans: "netbeans",
  } as Record<string, string>,
  codeCard: {
    fileName: "Fundzheko.cs",
    variable: "me",
    className: "Developer",
    fields: [
      { key: "Name", value: '"Fundzheko Chauke"' },
      { key: "Role", value: '"Software Engineer"' },
      { key: "Languages", value: '["Python", "Java", "SQL"]' },
      { key: "Interests", value: '["DevOps", "Cloud"]' },
      { key: "Degree", value: '"Computer Science"' },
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
    { label: "LinkedIn", href: "https://www.linkedin.com/in/fundzheko-chauke-b0b14528" },
    { label: "Back to projects", href: "#projects" },
  ],
  footerLinks: [
    { label: "Projects", href: "#projects" },
    { label: "Experience", href: "#experience" },
    { label: "Skills", href: "#skills" },
    { label: "GitHub", href: "https://github.com/FUNDZHEKO-CHAUKE" },
    { label: "Email", href: "mailto:fundzhekoc@gmail.com" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/fundzheko-chauke-b0b14528" },
  ],
  copyright: "© 2026 Fundzheko Chauke",
};

// The CV section. To use your own CV, replace public/cv/Fundzheko-Chauke-CV.pdf
// with your file (keep the name) and the download button keeps working.
export const cv = {
  eyebrow: "My CV",
  title: "Take my CV with you",
  description:
    "My CV with my experience, projects, education and skills. Download it, or open it in your browser first.",
  file: "/cv/Fundzheko-Chauke-CV.pdf",
  download: "Fundzheko-Chauke-CV.pdf",
  downloadLabel: "Download CV",
  viewLabel: "Open in browser",
  meta: "PDF, 2 pages",
  previewImage: "/cv/cv-preview.webp",
  previewAlt: "Preview of the first page of Fundzheko Chauke's CV",
  previewWidth: 745,
  previewHeight: 652,
};

// The certificates section. Each card links to the certificate itself.
export const certificates = {
  eyebrow: "Certificates",
  title: "Courses and credentials",
  description: "Training I have completed and professional development I have attended.",
  items: [
    {
      title: "AWS Academy Cloud Foundations",
      issuer: "AWS Academy",
      detail: "Trained badge for the Cloud Foundations course, covering the basics of cloud computing on AWS.",
      image: "/certs/aws.webp",
      imageAlt: "AWS Academy Cloud Foundations Trained badge",
      href: "/certs/aws-cloud-foundations-badge.png",
      hrefLabel: "View badge",
    },
    {
      title: "Python Programming",
      issuer: "Africa Agility Micro Credential Course",
      detail: "Certificate of completion for the Python Programming micro credential course.",
      image: "/certs/python-programming.webp",
      imageAlt: "Africa Agility certificate of completion for Python Programming, presented to Fundzheko Chauke",
      href: "/certs/python-programming-africa-agility.pdf",
      hrefLabel: "View certificate",
    },
    {
      title: "Continuing Professional Development",
      issuer: "TUT Institute for the Future of Work",
      detail:
        "Attended the 5th Annual Future of Work Dialogue on AI-enabled innovation in Africa, 30 September to 1 October 2026, Pretoria. Earned 2 CPD credits (category 1).",
      image: "/certs/cpd.webp",
      imageAlt: "Certificate of Continuing Professional Development for attending the 5th Annual Future of Work Dialogue",
      href: "/certs/cpd-future-of-work-dialogue.pdf",
      hrefLabel: "View certificate",
    },
  ],
};
