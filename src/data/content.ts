import type { SimpleIcon } from "simple-icons";
import {
  siReact,
  siTypescript,
  siTailwindcss,
  siNodedotjs,
  siLaravel,
  siAngular,
  siGit,
  siWordpress,
  siMysql,
  siElementor,
  siPhp,
  siFigma,
} from "simple-icons";

export interface Social {
  label: string;
  url: string;
  lead: string;
  hoverBg?: string;
  hoverText?: string;
}

export interface Profile {
  name: string;
  title: string;
  /** Optional image path, e.g. "/avatar.jpg" (put the file in /public) */
  avatar?: string;
  /** The intro is split so one phrase can be highlighted */
  intro: { before: string; highlight: string; after: string };
  socials: Social[];
  email: string;
  footerLinks?: FooterLink[];
}

export interface JourneyItem {
  role: string;
  org: string;
  url?: string;
  period: string;
}

export interface Work {
  title: string;
  tagline: string;
  domain: string;
  url: string;
  /** Optional preview image, e.g. "/works/project-one.png" */
  image?: string;
  tech?: string[];
}

export interface Note {
  title: string;
  summary: string;
  date: string;
  url: string;
}

export interface Service {
  title: string;
  summary: string;
}

export interface Tech {
  name: string;
  icon: SimpleIcon;
  color?: string;
}

export interface SkillGroup {
  title: string;
  /** Lucide icon drawing: one SVG path `d` string per shape */
  iconPaths: string[];
  skills: string[];
}

export interface FooterLink {
  label: string;
  url: string;
}

export const profile: Profile = {
  name: "Ken Matthew Ammay",
  title: "Full-Stack Developer",
  avatar: "/40x40_icon_personal.webp",
  intro: {
    before: "Hi! I'm a Web Developer with ",
    highlight: "3 years of professional experience",
    after:
      " in website development, front-end development, and building responsive web applications. I specialize in creating modern, performance-optimized, and SEO-friendly websites using industry-standard technologies and best coding practices.",
  },
  socials: [
    {
      label: "GitHub",
      url: "https://github.com/ammayken",
      lead: "writing code on",
      hoverBg: "#232925",
      hoverText: "#F2F5F3",
    },
    {
      label: "LinkedIn",
      url: "https://linkedin.com/in/ken-matthew-ammay-883869250",
      lead: "or connect with me professionally on",
      hoverBg: "#0077B5",
      hoverText: "#ffffff",
    },
  ],
  email: "ammayken@gmail.com",
  footerLinks: [
    {
      label: "Facebook",
      url: "https://www.facebook.com/KEEEEEEEEEEEEEEEEEEEN",
    },
  ],
};

export const journey: JourneyItem[] = [
  {
    role: "Junior Web Developer",
    org: "iFormatLogic I.T Solutions",
    url: "https://iformatlogic.com/",
    period: "2023 – 2026",
  },
  {
    role: "Software Developer Intern",
    org: "Pilipinas Micro-Matrix Technology, Inc",
    url: "https://pmti.biz/",
    period: "2023",
  },
  {
    role: "BS Information Technology",
    org: "Gordon College",
    period: "2019 - 2023",
  },
];

export const works: Work[] = [
  {
    title: "AdSync",
    tagline: "Connects Google ad clicks to real revenue.",
    domain: "dashboard.getadsync.ai",
    url: "https://dashboard.getadsync.ai/",
    image: "/works/adsync.png",
    tech: ["React", "Node.js", "MySQL", "Redis"],
  },
  {
    title: "Interlinked",
    tagline: "Connecting publishers and link buyers.",
    domain: "app.interlinked.se",
    url: "https://app.interlinked.se",
    image: "/works/interlinked.png",
    tech: ["Laravel", "MySQL", "npm"],
  },
  {
    title: "Think Certified",
    tagline: "HVAC Maintenance Services",
    domain: "thinkcertified.com",
    url: "https://thinkcertified.com",
    image: "/works/thinkcertified.png",
    tech: ["WordPress", "Gutenberg", "Custom Theme", "Custom Plugin"],
  },
  {
    title: "Fiddlers Contest & Festival",
    tagline: "Fiddlers Contest & Festival platform",
    domain: "fiddlecontest.org",
    url: "https://www.fiddlecontest.org",
    image: "/works/fiddlecontest.png",
    tech: ["WordPress", "Custom Theme"],
  },
  {
    title: "Christina Gressianu Photography",
    tagline: "Proffessional Photography Portfolio",
    domain: "photocg.co",
    url: "https://www.photocg.co/",
    image: "/works/photocg.png",
    tech: ["WordPress", "Gutenberg"],
  },
  {
    title: "Rod Locker's Blog",
    tagline: "Fishing tales and Testimonials",
    domain: "blog.rodlocker.com",
    url: "https://blog.rodlocker.com/",
    image: "/works/blogrodlocker.png",
    tech: ["WordPress", "Gutenberg", "Custom Theme"],
  },
  {
    title: "Mrs. Michael Plumbers",
    tagline: "Electrical & HVAC in Howell, MI",
    domain: "mrsmichael.com",
    url: "https://www.mrsmichael.com/",
    image: "/works/mrsmichael.webp",
    tech: ["WordPress", "Gutenberg", "Custom Theme"],
  },
  {
    title: "Todd Liles",
    tagline: "Turn Learning Into Earning Podcasts",
    domain: "toddliles.com",
    url: "https://www.toddliles.com/",
    image: "/works/todd.webp",
    tech: ["WordPress", "Gutenberg", "Custom Theme", "Custom Plugin"],
  },
  {
    title: "Shaw's Home Comfort",
    tagline: "HVAC and Plumbing Repairs",
    domain: "shawsacandheating.com",
    url: "https://www.shawsacandheating.com/",
    image: "/works/SHAWSAC.webp",
    tech: ["WordPress", "Custom Theme", "Custom Plugin"],
  },
  {
    title: "OOTW Plumbing",
    tagline: "Planetary Plumbing Perfection",
    domain: "outofthisworldhomeservices.com",
    url: "https://www.outofthisworldhomeservices.com/",
    image: "/works/OOTW.webp",
    tech: ["WordPress", "Custom Theme", "Custom Plugin"],
  },
];

export const notes: Note[] = [
  {
    title: "A Post About Something You Built",
    summary:
      "One or two sentences summarizing the post. Long summaries get trimmed to two lines automatically.",
    date: "Oct 5, 2026",
    url: "#",
  },
  {
    title: "What I Learned Shipping My First App",
    summary:
      "Another short summary that gives the reader a reason to click through.",
    date: "Sep 19, 2026",
    url: "#",
  },
  {
    title: "Notes on Learning TypeScript",
    summary:
      "A third post. Delete the Notes section in App.tsx if you don't want a blog.",
    date: "Sep 16, 2026",
    url: "#",
  },
];

export const services: Service[] = [
  {
    title: "WordPress Website Development",
    summary:
      "I build and customize responsive WordPress websites tailored to business needs. From custom themes and Elementor layouts to Gutenberg blocks and plugin customization, I create websites that are functional, easy to manage, and optimized for different devices",
  },
  {
    title: "Custom Web Application Development",
    summary:
      "I develop custom web applications using Laravel, PHP, Node.js, and React. Whether it's a business dashboard, an internal management system, or a custom platform, I build frontend and backend functionality around specific business requirements",
  },
  {
    title: "API Integration & Business Automation",
    summary:
      "I connect websites and applications with third-party services through REST APIs and custom integrations. From payment gateways and CRM platforms to advertising and accounting systems, I help businesses connect their tools and streamline workflows",
  },
];

export const stack: Tech[] = [
  { name: "Laravel", icon: siLaravel },
  { name: "Node.js", icon: siNodedotjs },
  { name: "React", icon: siReact },
  { name: "Angular", icon: siAngular, color: "#dd0031" },
  { name: "TypeScript", icon: siTypescript },
  { name: "Tailwind CSS", icon: siTailwindcss },
  { name: "WordPress", icon: siWordpress },
  { name: "Elementor", icon: siElementor },
  { name: "Php", icon: siPhp },
  { name: "MySQL", icon: siMysql },
  { name: "Figma", icon: siFigma },
  { name: "Git", icon: siGit },
];

export const skillGroups: SkillGroup[] = [
  {
    title: "Frontend and Web",
    iconPaths: ["m18 16 4-4-4-4", "m6 8-4 4 4 4", "m14.5 4-5 16"],
    skills: [
      "HTML",
      "CSS",
      "JavaScript",
      "JQuery",
      "React",
      "TypeScript",
      "Vue.js",
      "Angular",
      "Tailwind CSS",
      "Bootstrap",
      "Responsive Design",
      "Prettier",
    ],
  },
  {
    title: "Backend and Data",
    iconPaths: [
      "M3 5a9 3 0 1 0 18 0a9 3 0 1 0-18 0Z",
      "M3 5V19A9 3 0 0 0 21 19V5",
      "M3 12A9 3 0 0 0 21 12",
    ],
    skills: [
      "PHP",
      "Laravel",
      "Node.js",
      "Express.js",
      "REST APIs",
      "API Development",
      "MySQL",
      "SQL",
      "Redis",
      "BullMQ",
      "ERD Design",
      "Database Management",
      "Authentication",
    ],
  },
  {
    title: "UI/UX Design and SEO",
    iconPaths: [
      "M15.707 21.293a1 1 0 0 1-1.414 0l-1.586-1.586a1 1 0 0 1 0-1.414l5.586-5.586a1 1 0 0 1 1.414 0l1.586 1.586a1 1 0 0 1 0 1.414z",
      "m18 13-1.375-6.874a1 1 0 0 0-.746-.776L3.235 2.028a1 1 0 0 0-1.207 1.207L5.35 15.879a1 1 0 0 0 .776.746L13 18",
      "m2.3 2.3 7.286 7.286",
      "M9 11a2 2 0 1 0 4 0a2 2 0 1 0-4 0Z",
    ],
    skills: [
      "Figma",
      "Wireframing",
      "UI/UX Design",
      "WordPress",
      "Elementor",
      "Gutenberg",
      "WordPress page builders",
      "Custom WordPress Themes",
      "SEO Optimization",
      "Google Analytics",
    ],
  },
  {
    title: "Tools and Workflows",
    iconPaths: [
      "M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z",
    ],
    skills: [
      "Git",
      "GitHub",
      "Postman",
      "VS Code",
      "CLI",
      "Slack",
      "Google Workspace",
      "Claude",
      "Codex",
      "DigitalOcean",
      "Deployment",
      "Server Management",
    ],
  },
];
