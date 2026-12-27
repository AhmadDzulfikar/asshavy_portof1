import type { ContentImage } from "./images";

/** Resume window: experience, training, leadership, community, education and certifications. */

export type Role = {
  title: string;
  dates: string;
  points: string[];
};

export type ResumeEntry = {
  id: string;
  name: string;
  /** Parent organization or organizer, shown after the name. */
  organizer?: string;
  /** Path of a square logo inside /public. Null shows a maple leaf. */
  logo: string | null;
  roles: Role[];
  /** Shown as one line of text under the entry. */
  skills?: string[];
  /** Compact entries take less space. */
  compact?: boolean;
};

export const experience: ResumeEntry[] = [
  {
    id: "pusdatin",
    name: "Center for Data and Information Systems (Pusdatin)",
    organizer: "Ministry of Home Affairs",
    logo: "/logos/kemendagri.webp",
    roles: [
      {
        title: "Information Security Intern",
        dates: "Jul 2026 to Dec 2026",
        points: [
          "Performed authorized black-box penetration tests on 7 government web applications and reported 12 findings, including 2 Critical and 1 High, with CVSS scores, reproducible steps, and fixes.",
          "Built and operated an in-house monitoring platform with Wazuh, Prometheus, and Grafana, covering 8 servers.",
          "Wrote 45 custom Wazuh rules mapped to MITRE ATT&CK for brute force, web shell uploads, and privilege escalation.",
          "Adapted 50+ open-source detection rules and tested the PHP exploit set: 23 of 23 attack samples detected, with zero regressions across 97 cases.",
          "Investigated suspicious activity, reconstructed attacker timelines, and delivered 3 incident reports with indicators of compromise and remediation steps.",
          "Automated daily reports, attack timelines, and health checks with Python and Bash, and routed High and Critical alerts to Telegram and DFIR-IRIS.",
        ],
      },
    ],
    skills: ["Penetration Testing", "Wazuh", "Detection Engineering", "Incident Reporting", "Python", "Grafana"],
  },
  {
    id: "tangsel-bug-bounty",
    name: "Tangsel Bug Bounty Program",
    organizer: "Diskominfo Tangerang Selatan",
    logo: "/logos/diskominfo-tangsel.webp",
    roles: [
      {
        title: "Bug Bounty Participant",
        dates: "Oct 2026",
        points: [
          "Assessed 10 government web applications in an official program and submitted 15 reports.",
          "5 non-duplicate findings were accepted: 1 High and 4 Medium.",
          "Documented each finding with a proof of concept, its impact, and a recommended fix.",
        ],
      },
    ],
    skills: ["Bug Bounty", "Web and API Testing", "Access Control", "Burp Suite"],
  },
  {
    id: "canardmoney",
    name: "PT Canardmoney Indonesia",
    logo: "/logos/canardmoney.webp",
    roles: [
      {
        title: "Product Designer, Project Based",
        dates: "Jul 2026 to Sep 2026",
        points: [
          "Designed 12SeasAlliance, a booking platform for boat operators, and built its front end, including a unified inbox for availability, passenger details, and bookings.",
          "Designed and built Sulawesi.com, a responsive travel website for destinations, tours, and guides.",
        ],
      },
      {
        title: "Full-Stack Developer, Project Based",
        dates: "Jan 2026 to Feb 2026",
        points: [
          "Built TogeanVoyages.com with multilingual support.",
          "Automated updates to a travel database from spreadsheets with n8n.",
        ],
      },
    ],
    skills: ["Product Design", "Front End", "Full Stack", "n8n"],
  },
  {
    id: "solusi-intek",
    name: "PT Solusi Intek Indonesia",
    logo: "/logos/solusi-intek.webp",
    compact: true,
    roles: [
      {
        title: "Web Developer Intern",
        dates: "Jan 2022 to Jun 2022",
        points: ["Built a mosque financial management web application with PHP, Laravel, and MySQL."],
      },
    ],
  },
];

export const training: ResumeEntry[] = [
  {
    id: "smt",
    name: "Security Manpower Training (SMT) Program Indonesia 2026",
    organizer: "KISIA and NSHC",
    logo: "/logos/smt-program.webp",
    roles: [
      {
        title: "Cybersecurity Trainee",
        dates: "Aug 2026 to Nov 2026",
        points: [
          "Selected from 400+ applicants as 1 of 10 participants for fully funded cybersecurity training in Seoul, South Korea.",
          "Completed 70 hours of training: 30 online and 40 in Seoul, covering web, IoT and hardware, industrial control systems, OSINT, and AI security.",
          "Assessed the program's web application across 19 security areas in an authorized gray-box test and reported 4 validated findings in English.",
        ],
      },
    ],
  },
  {
    id: "merdeka-siber",
    name: "Merdeka Siber",
    logo: "/logos/merdeka-siber.webp",
    roles: [
      {
        title: "Cyber Security Engineer Bootcamp, Batch #26",
        dates: "May 2026 to Jul 2026",
        points: [
          "Tested a simulated banking application in the final exam and reported 11 findings: 4 High, 6 Medium, and 1 Low.",
          "Practiced network segmentation, Wazuh alert triage, MISP threat intelligence, Wireshark analysis, and digital forensics.",
        ],
      },
    ],
  },
  {
    id: "meta4sec",
    name: "Meta4sec",
    logo: "/logos/meta4sec.webp",
    compact: true,
    roles: [
      {
        title: "Academy Redlimit, Batch #15",
        dates: "Mar 2026 to Apr 2026",
        points: ["Training in penetration testing and bug hunting."],
      },
    ],
  },
];

export const leadership: ResumeEntry[] = [
  {
    id: "ristek",
    name: "RISTEK Fasilkom UI",
    logo: "/logos/ristek.webp",
    roles: [
      {
        title: "Lead of Network, Security, and Operating Systems SIG",
        dates: "Feb 2026 to Present",
        points: [
          "Lead 10 members in technical training and Capture the Flag preparation. Received the Best Lead Award for the first quarter of 2026.",
          "Reviewed web security challenges from 6 contributors as Web Exploitation Lead for BOBOL, a CTF platform that launched with 44 challenges and attracted 191 participants in its first month.",
          "Taught binary exploitation and wrote web exploitation and reverse engineering challenges.",
        ],
      },
    ],
  },
  {
    id: "perak",
    name: "Pesta Rakyat Komputer (PERAK) 2025",
    logo: "/logos/perak.webp",
    roles: [
      {
        title: "Person in Charge (PIC), Visual Design",
        dates: "Dec 2024 to Jan 2026",
        points: [
          "Led visual design for PERAK 2025 and created Y2K-themed designs for publication materials, merchandise, and banners.",
        ],
      },
    ],
  },
];

export type CommunityItem = {
  role: string;
  organization: string;
  dates: string;
  /** Photo or certificate, opened by a click on the row. */
  images: ContentImage[];
};

export const community: CommunityItem[] = [
  {
    role: "Technical Advisor, AI Innovation Challenge",
    organization: "COMPFEST 17",
    dates: "Apr 2025 to Oct 2025",
    images: [{ src: "/images/community/compfest-17.webp", alt: "Twelve people at COMPFEST 17 posing together in a classroom" }],
  },
  {
    role: "Staff, AI Innovation Challenge",
    organization: "COMPFEST 16",
    dates: "Apr 2024 to Oct 2024",
    images: [
      {
        src: "/images/community/compfest-16.webp",
        alt: "COMPFEST 16 certificate of appreciation for Ahmad Dzulfikar As Shavy as Staff of AIC",
      },
    ],
  },
  {
    role: "Mentor, New Student Orientation (PMB)",
    organization: "Fasilkom UI",
    dates: "Aug 2024 to Nov 2024",
    images: [
      {
        src: "/images/community/pmb-fasilkom-ui-2024.webp",
        alt: "PMB Fasilkom UI 2024 collage with a mentoring group around a table and the words First Mentoring",
      },
    ],
  },
  {
    role: "Mentor, Basic Programming (DDP 0)",
    organization: "Fasilkom UI",
    dates: "Jun 2024 to Aug 2024",
    images: [
      { src: "/images/community/ddp-0-2024-1.webp", alt: "DDP-0 photo booth strip with five people" },
      {
        src: "/images/community/ddp-0-2024-2.webp",
        alt: "DDP-0 certificate of appreciation for Ahmad Dzulfikar As Shavy as Peer Mentor",
      },
    ],
  },
  {
    role: "Alumni Speaker",
    organization: "SMKN 10 Jakarta",
    dates: "2024",
    images: [
      {
        src: "/images/community/alumni-speaker-smkn-10.webp",
        alt: "Two speakers in yellow Universitas Indonesia jackets presenting in a school hall",
      },
    ],
  },
  {
    role: "Guest Speaker",
    organization: "STAI Fatahillah Serpong",
    dates: "2023",
    images: [
      {
        src: "/images/community/guest-speaker-stai-fatahillah.webp",
        alt: "Framed certificate from STAI Fatahillah Serpong for Ahmad Dzulfikar As Shavy as speaker",
      },
    ],
  },
];

export const education = {
  name: "Universitas Indonesia",
  logo: "/logos/universitas-indonesia.webp",
  degree: "Bachelor of Computer Science, Faculty of Computer Science",
  dates: "2023 to Present",
  courses: [
    "Software Security",
    "Ethical Hacking",
    "Cryptography and Security",
    "Operating Systems",
    "Computer Networks",
    "Database Systems",
    "Data Structures and Algorithms",
  ],
};

export type Certification = {
  name: string;
  issuer: string;
  logo: string;
  year?: string;
  inProgress?: boolean;
  /** Certificate pages inside /public. Adds a "View certificate" button. */
  images: string[];
};

export const certifications: Certification[] = [
  {
    name: "KKNI Level II, Software Engineering Competency",
    issuer: "BNSP",
    logo: "/logos/bnsp.webp",
    year: "2023",
    images: ["/images/certificates/kkni-level-ii-1.webp", "/images/certificates/kkni-level-ii-2.webp"],
  },
  {
    name: "eJPT, Junior Penetration Tester",
    issuer: "INE Security",
    logo: "/logos/ejpt.webp",
    inProgress: true,
    images: [],
  },
];
