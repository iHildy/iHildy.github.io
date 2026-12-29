export const site = {
  name: "Ian Hildebrand",
  firstName: "Ian",
  url: "https://hildy.io",
  locale: "en_US",
  location: {
    city: "San Francisco",
    region: "CA",
    country: "US",
  },
  email: "hello@hildy.io",
  avatar: {
    path: "/pfp.webp",
    width: 400,
    height: 400,
  },
  faviconPath: "/favicon.ico",
  resumePath: "/resume.pdf",
  handles: {
    github: "ihildy",
    x: "ihildy",
    linkedin: "ian-hildebrand",
    npmScope: "ihildy",
  },
} as const;

export const siteUrls = {
  base: site.url,
  avatar: `${site.url}${site.avatar.path}`,
  mailto: `mailto:${site.email}`,
  github: `https://github.com/${site.handles.github}`,
  linkedin: `https://www.linkedin.com/in/${site.handles.linkedin}/`,
  x: `https://x.com/${site.handles.x}`,
  twitterCreator: `@${site.handles.x}`,
  githubRepo(
    repo: string,
    owner: string = site.handles.github,
    subpath?: string,
  ): string {
    const base = `https://github.com/${owner}/${repo}`;
    return subpath ? `${base}/${subpath.replace(/^\/+/, "")}` : base;
  },
  xStatus(statusId: string): string {
    return `https://x.com/${site.handles.x}/status/${statusId}`;
  },
  npmPackage(pkg: string): string {
    return `https://www.npmjs.com/package/@${site.handles.npmScope}/${pkg}`;
  },
} as const;

export const siteBio = {
  short: `Software engineer and entrepreneur based in ${site.location.city}. Building pixel-perfect UIs and automations to make lives easier.`,
  hero: `Welcome to my corner of the internet. I'm a software engineer and entrepreneur based in ${site.location.city}. I'm a perfectionist turned interface and tool developer who loves to make pixel-perfect UIs and automations to make lives easier.`,
} as const;

export type SectionId = "work" | "education" | "projects" | "opensource";

export interface NavSection {
  id: SectionId;
  label: string;
  href: `#${SectionId}`;
}

export const navSections: readonly NavSection[] = [
  { id: "work", label: "Work", href: "#work" },
  { id: "education", label: "Education", href: "#education" },
  { id: "projects", label: "Projects", href: "#projects" },
  { id: "opensource", label: "Open Source", href: "#opensource" },
];

export interface WorkExperience {
  id: string;
  company: string;
  position: string;
  period: string;
  logoSrc: string;
  logoAlt: string;
  description: string;
  companyUrl?: string;
}

export const workExperiences: readonly [WorkExperience, ...WorkExperience[]] = [
  {
    id: "google-labs-swe",
    company: "Google Labs",
    position: "Software Engineer - LLM Applications",
    period: "Jan 2026 — Current",
    logoSrc: "/work/google.webp",
    logoAlt: "Google logo",
    description:
      "Pushing barriers of autonomous AI coding agents alongside Google DeepMind.",
    companyUrl: "https://jules.google/",
  },
  {
    id: "greekpoints-ceo",
    company: "GreekPoints",
    position: "Founder and Chief Executive Officer",
    period: "Mar 2024 — Sep 2025",
    logoSrc: "/work/greekpoints.webp",
    logoAlt: "GreekPoints logo",
    description:
      "Helping frats & sororities raise more money for philanthropy on a modern donation platform. $25k+ processed in its first semester.",
    companyUrl: "https://greekpoints.org/",
  },
  {
    id: "linear-consulting-ceo",
    company: "Linear Consulting",
    position: "Founder and Chief Executive Officer",
    period: "Sep 2020 — Apr 2024",
    logoSrc: "/work/linear.webp",
    logoAlt: "Linear logo",
    description:
      "Getting startups off the ground with logos, websites, marketing, taxes, etc. 700+ clients that generated over $10M in revenue. Personally developing ecommerce stores, dashboards, email marketing, and more.",
    companyUrl: "https://linear.hildy.io/",
  },
  {
    id: "heb-digital-dt-intern",
    company: "H-E-B Digital",
    position: "Design Technologist Intern",
    period: "Jun 2023 — Aug 2023",
    logoSrc: "/work/heb.webp",
    logoAlt: "H-E-B Digital logo",
    description:
      "The 5th largest private company by revenue. Built an AI-enabled way of making grocery pickup orders easier.",
    companyUrl: "https://careers.heb.com/digital",
  },
  {
    id: "tc-detail-ceo",
    company: "TC Detail & Power Washing",
    position: "Founder and Chief Executive Officer",
    period: "Apr 2022 — Aug 2023",
    logoSrc: "/work/tcdetail.webp",
    logoAlt: "TC Detail & Power Washing logo",
    description:
      "Scaled from just the cars on my street to a mobile detailing business across Austin with 5 stars and 10 employees.",
    companyUrl: "https://tcdetail.net/",
  },
  {
    id: "heb-digital-swe-intern",
    company: "H-E-B Digital",
    position: "Software Engineer Intern",
    period: "May 2022 — Jul 2022",
    logoSrc: "/work/heb.webp",
    logoAlt: "H-E-B Digital logo",
    description:
      "Utilized geospatial analytics to determine new markets for expansion, analyze customer behavior, and improve customer growth.",
    companyUrl: "https://careers.heb.com/digital",
  },
];

export interface EducationItem {
  id: string;
  school: string;
  degree: string;
  period: string;
  achievements: readonly string[];
  logoSrc: string;
  logoAlt: string;
}

export const education: readonly EducationItem[] = [
  {
    id: "utd-bs-ist",
    school: "University of Texas at Dallas",
    degree: "B.S. Information Systems & Technology",
    period: "2023 — 2027",
    achievements: [
      "GPA: 3.7",
      "Dean's List Fall '24 & Spring '25",
      "Minor in Entrepreneurship",
    ],
    logoSrc: "/education/utd.svg",
    logoAlt: "University of Texas at Dallas icon",
  },
];

export interface SideProject {
  id: string;
  name: string;
  description: string;
  techStack: readonly string[];
  period: string;
  isPrivate: boolean;
  githubUrl?: string;
  liveUrl?: string;
}

export const sideProjects: readonly SideProject[] = [
  {
    id: "homelab-server",
    name: "Homelab Server",
    description:
      "2x Dell R710s hosting all my side projects, dev environments, backups, and more.",
    techStack: [
      "Ubuntu Server",
      "Docker",
      "Nginx",
      "Coolify",
      "Cloudflare Zero Trust",
      "Tailscale",
      "DHCP",
      "SMB",
    ],
    period: "Constant",
    isPrivate: true,
  },
  {
    id: "google-jules-task-queue",
    name: "Google Jules Task Queue",
    description:
      "An overengineered task queue for Google Jules power users (AI async coding agent).",
    techStack: [
      "Next.js",
      "Tailwind CSS",
      "TypeScript",
      "Prisma",
      "tRPC",
      "GitHub API",
    ],
    githubUrl: siteUrls.githubRepo("jules-task-queue", undefined, "tree/main"),
    period: "2025",
    isPrivate: false,
  },
  {
    id: "google-jules-workflow-cli",
    name: "Google Jules Workflow CLI",
    description:
      "A CLI tool to make working with Google Jules easier with Linear and GitHub - published on npm.",
    techStack: ["Node.js", "TypeScript", "npm", "Linear API", "GitHub API"],
    githubUrl: siteUrls.githubRepo("google-jules-workflow"),
    liveUrl: siteUrls.npmPackage("google-jules-workflow"),
    period: "2025",
    isPrivate: false,
  },
  {
    id: "opencode-synced",
    name: "opencode-synced",
    description:
      "Sync opencode global configurations between machines with a plugin",
    techStack: ["NPM", "opencode", "Bun", "TypeScript"],
    githubUrl: siteUrls.githubRepo("opencode-synced"),
    liveUrl: "https://www.opencode.cafe/plugin/opencode-synced",
    period: "2025",
    isPrivate: false,
  },
  {
    id: "chirp-access-automation",
    name: "Chirp Access Automation",
    description:
      "Android emulator + REST API for automating the Chirp Access app for home automation.",
    techStack: ["TypeScript", "REST", "Docker"],
    githubUrl: siteUrls.githubRepo("chirp-automation"),
    liveUrl: siteUrls.xStatus("2003212140631761270"),
    period: "2025",
    isPrivate: false,
  },
];

export interface GitHubRepoRef {
  owner: string;
  name: string;
}

export interface OpenSourceContribution {
  id: string;
  name: string;
  repo: GitHubRepoRef;
  projectDescription: string;
  contributionDescription: string;
  githubUrl: string;
  forkUrl?: string;
}

export const openSourceContributions: readonly OpenSourceContribution[] = [
  {
    id: "openclaw",
    name: "openclaw",
    repo: { owner: "openclaw", name: "openclaw" },
    projectDescription:
      "The proactive AI assistant that actually does (not ask) things.",
    contributionDescription:
      "Added Google Chat as a communication channel. Fixed hardcoded onboarding options.",
    githubUrl: siteUrls.githubRepo("openclaw", "openclaw"),
    forkUrl: siteUrls.githubRepo("clawdbot"),
  },
  {
    id: "ocmt",
    name: "OCMT (opencommit)",
    repo: { owner: "R44VC0RP", name: "ocmt" },
    projectDescription:
      "AI-powered git commit message, changelog & documentation generator using opencode",
    contributionDescription:
      "Added global config, configurable providers, PR creation and branch management.",
    githubUrl: siteUrls.githubRepo("ocmt", "R44VC0RP"),
    forkUrl: siteUrls.githubRepo("ocmt"),
  },
  {
    id: "docker-idrac6",
    name: "Docker iDRAC6",
    repo: { owner: "DomiStyle", name: "docker-idrac6" },
    projectDescription: "Dell iDRAC 6 web interface and VNC proxy",
    contributionDescription:
      "Fixed server connection issue plaguing many users.",
    githubUrl: siteUrls.githubRepo("docker-idrac6", "DomiStyle"),
    forkUrl: siteUrls.githubRepo("docker-idrac6"),
  },
];

export interface SiteRedirect {
  source: string;
  destination: string;
  permanent: boolean;
}

export const redirects: readonly SiteRedirect[] = [
  {
    source: "/dorm",
    destination:
      "https://ihildy.notion.site/Dorm-Packing-List-7c373e28e3b14bef98ba3d4a144078ed",
    permanent: true,
  },
  {
    source: "/classes",
    destination:
      "https://ihildy.notion.site/Degree-Plan-6434d14cd4464e6e8f95edd7de4318e9?pvs=4",
    permanent: true,
  },
  {
    source: "/productivity",
    destination: "https://youtu.be/T6hmdrsLQj8",
    permanent: true,
  },
  {
    source: "/tips",
    destination: "https://tips.hildy.dev/",
    permanent: true,
  },
  {
    source: "/tip",
    destination: "https://tips.hildy.dev/",
    permanent: true,
  },
  {
    source: "/cartshare",
    destination:
      "https://docs.google.com/presentation/d/1EvO22ty_rolJJXQ3be7ZEVKRZngqT_qsnp7WMt7Sdio/edit?usp=sharing",
    permanent: true,
  },
  {
    source: "/resume",
    destination: site.resumePath,
    permanent: true,
  },
];

export const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  url: siteUrls.base,
  image: siteUrls.avatar,
  jobTitle: workExperiences[0].position,
  description: siteBio.short,
  sameAs: [siteUrls.github, siteUrls.linkedin, siteUrls.x],
  address: {
    "@type": "PostalAddress",
    addressLocality: site.location.city,
    addressRegion: site.location.region,
    addressCountry: site.location.country,
  },
} as const;
