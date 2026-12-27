import type { ContentImage } from "./images";

/** Projects window. Set `image` to a path inside /public to replace a placeholder. */

export type ProjectCategory = "Security" | "Web";

export type Project = {
  id: string;
  title: string;
  categories: ProjectCategory[];
  year: string;
  summary: string;
  /** Award or placement shown on the card. */
  label?: string;
  role: string;
  problem?: string;
  work: string[];
  results?: string[];
  /** Cards show the first five. */
  stack: string[];
  /** Opens in a new tab. The name says where it goes, for the icon button and the detail view. */
  link?: { href: string; name: string };
  /** Null shows a placeholder with the project name. */
  image: ContentImage | null;
};

export const projects: Project[] = [
  {
    id: "personal-data-protection",
    title: "Leak-Resilient Personal Data Protection",
    categories: ["Security"],
    year: "2026",
    summary: "Keeps personal data unreadable even when the database is leaked.",
    label: "1st Place, Hackathon Keamanan Data dan Informasi 2026",
    role: "Team Leader and Security Engineer, team of 3",
    problem: "A leaked copy of a database exposes everyone in it.",
    work: [
      "Led the team in building a prototype that encrypts 25 personal data fields with AES-256-GCM and manages the keys separately in OpenBao.",
      "Built the personal data scanner, the synthetic data generator, and the leak and performance tests.",
    ],
    results: [
      "0% of protected cells were readable in a simulated leak without the keys.",
      "The scanner reached a 98.11% F1 score and 100% recall across 29 attributes.",
      "The system handled 7.78 million requests with zero errors on a dataset of 1 million records, while p95 latency rose from 6.06 to 38.62 ms.",
    ],
    stack: ["Python", "PostgreSQL", "OpenBao", "AES-256-GCM", "FastAPI", "Next.js"],
    link: {
      href: "https://drive.google.com/file/d/1LAERcSjZpLbX4OZjkq0uXOlGLvLwyUOB/view?usp=sharing",
      name: "Open the project presentation",
    },
    image: {
      src: "/images/projects/data-protection.webp",
      alt: "Title slide of the hackathon presentation on protecting personal data when a database copy leaks",
      position: "right center",
    },
  },
  {
    id: "sikayu",
    title: "SIKAYU Graduation Management System",
    categories: ["Security", "Web"],
    year: "2026",
    summary: "Digitizes graduation checks, registration, and approvals for Fasilkom UI.",
    label: "The Transformator Award",
    role: "Product Owner and Software Engineer, team of 8",
    problem: "Graduation checks, registration, and approvals had to be digitized for 7 user roles.",
    work: [
      "Led the Scrum team through 4 sprints.",
      "Tested the registration workflow with Bandit and manual attacks, then added automated checks for IDOR, forced browsing, CSRF, method tampering, and role bypass.",
      "Built the Grafana dashboard and alerts.",
    ],
    results: [
      "Reviewer page latency dropped from 20 to 40 seconds to about 160 ms.",
      "Database queries dropped from 483 to 11.",
    ],
    stack: ["Django", "PostgreSQL", "Kubernetes", "GitLab CI/CD", "Prometheus", "Grafana", "Sentry", "Bandit"],
    link: {
      href: "https://sikayu.cs.ui.ac.id/",
      name: "Visit SIKAYU",
    },
    image: {
      src: "/images/projects/sikayu.webp",
      alt: "SIKAYU student page with a profile panel and a credit summary, showing sample data",
      position: "left top",
    },
  },
  {
    id: "security-monitoring-platform",
    title: "In-House Security Monitoring Platform",
    categories: ["Security"],
    year: "2026",
    summary: "One place to detect, investigate, and report attacks across 8 servers.",
    role: "Information Security Intern",
    work: [
      "Built the platform with Wazuh, Prometheus, and Grafana.",
      "Wrote custom detection rules, automated reports with Python and Bash, and connected High and Critical alerts to Telegram and DFIR-IRIS.",
      "Wrote procedures and user guides for other units.",
    ],
    results: ["45 custom rules in use.", "In testing, the PHP exploit rules detected 23 of 23 attack samples."],
    stack: ["Wazuh", "Prometheus", "Grafana", "Python", "Bash", "DFIR-IRIS"],
    image: {
      // Only the standard login page. Never publish a screenshot of the real dashboards.
      src: "/images/projects/wazuh-login.webp",
      alt: "Standard Wazuh login page",
      position: "50% 50%",
    },
  },
  {
    id: "12seasalliance",
    title: "12SeasAlliance",
    categories: ["Web"],
    year: "2026",
    summary: "A booking platform that replaces WhatsApp, email, and spreadsheets for boat operators.",
    role: "Product Designer and Front-End Developer",
    work: [
      "Designed the product from scratch and built the front end, including a unified inbox where operators check availability, view passenger details, and manage bookings from the conversation.",
    ],
    stack: ["Product Design", "Front End"],
    link: {
      href: "https://12seasalliance.com/",
      name: "Visit 12SeasAlliance",
    },
    image: {
      src: "/images/projects/12seasalliance.webp",
      alt: "12SeasAlliance home page with the word Bookings above the booking inbox",
      position: "center top",
    },
  },
  {
    id: "togeanvoyages",
    title: "TogeanVoyages.com",
    categories: ["Web"],
    year: "2026",
    summary: "A multilingual website for browsing travel packages.",
    role: "Full-Stack Developer",
    work: ["Built the website from scratch."],
    stack: ["Next.js", "React", "TypeScript", "n8n"],
    link: {
      href: "https://togeanvoyages.com/en/",
      name: "Visit Togean Voyages",
    },
    image: {
      src: "/images/projects/togean-voyages.webp",
      alt: "TogeanVoyages home page with an aerial view of a reef and the title Curated Cruise Journeys and Boat Tours in Togean Islands",
      position: "left center",
    },
  },
  {
    id: "sulawesi",
    title: "Sulawesi.com",
    categories: ["Web"],
    year: "2026",
    summary: "A travel website with destination guides, tours, articles, and custom trip planning.",
    role: "Product Designer and Front-End Developer",
    work: ["Designed and built responsive pages for desktop and mobile."],
    stack: ["Product Design", "Front End"],
    link: {
      href: "https://sulawesi.com/id",
      name: "Visit Sulawesi.com",
    },
    image: {
      src: "/images/projects/sulawesi.webp",
      alt: "Sulawesi.com home page with a search bar over a photo of cliffs and boats",
      position: "center top",
    },
  },
];
