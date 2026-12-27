import type { ContentImage } from "./images";

/**
 * Achievements window. Featured items get the large cards at the top.
 * An empty `images` list shows a placeholder with the organizer name.
 * To add a picture, put one path in the list: images: ["/images/awards/file.webp"]
 */

export type AchievementType = "Competition" | "Award" | "Bug Bounty";

export type Achievement = {
  id: string;
  result: string;
  event: string;
  organizer: string;
  year: string;
  type: AchievementType;
  featured?: boolean;
  images: ContentImage[];
};

export const achievements: Achievement[] = [
  {
    id: "smt-2026",
    result: "Top 10 Participant",
    event: "Security Manpower Training (SMT) Program Indonesia, with training in Seoul",
    organizer: "KISIA and NSHC",
    year: "2026",
    type: "Award",
    featured: true,
    images: [
      {
        src: "/images/awards/smt-program-2026-1.webp",
        alt: "SMT Program 2026 participants holding their certificates at the completion ceremony in Seoul",
        position: "50% 50%",
      },
      {
        src: "/images/awards/smt-program-2026-2.webp",
        alt: "SMT Program 2026 certificate of completion for Ahmad Dzulfikar As Shavy",
      },
    ],
  },
  {
    id: "hackathon-data-security-2026",
    result: "1st Place",
    event: "Hackathon Keamanan Data dan Informasi 2026",
    organizer: "Secretariat General of DPR RI and Onno Center",
    year: "2026",
    type: "Competition",
    featured: true,
    images: [
      {
        src: "/images/awards/hackathon-dpr-ri-2026.webp",
        alt: "Award ceremony of Hackathon Keamanan Data dan Informasi 2026, with Universitas Indonesia shown as first place on the screen",
        position: "52% 50%",
      },
    ],
  },
  {
    id: "rise-the-ranger-2",
    result: "Silver Medal",
    event: "Student Digital Forensic, Rise The Ranger 2",
    organizer: "Indonesian National Armed Forces Cyber Unit",
    year: "2026",
    type: "Competition",
    featured: true,
    images: [
      {
        src: "/images/awards/rise-the-ranger-2-2026.webp",
        alt: "Rise The Ranger 2 certificate for Ahmad Dzulfikar As Shavy, second place in Digital Forensic",
        position: "52% 40%",
      },
    ],
  },
  {
    id: "tangsel-bug-bounty-2026",
    result: "5 Valid Findings, 1 High and 4 Medium",
    event: "Tangsel Bug Bounty Program",
    organizer: "Diskominfo Tangerang Selatan",
    year: "2026",
    type: "Bug Bounty",
    featured: true,
    images: [
      {
        // IDs and titles are covered on purpose. They name applications and vulnerabilities.
        src: "/images/awards/tangsel-bug-bounty-2026.webp",
        alt: "Bug bounty report overview with 16 reports, five of them marked Bounty in Process. Report IDs and titles are covered.",
        position: "100% 50%",
      },
    ],
  },
  {
    id: "pentest-tni-2026",
    result: "First Honorable Mention",
    event: "Pentest TNI 2026",
    organizer: "Dislitbang TNI AD",
    year: "2026",
    type: "Competition",
    images: [
      {
        src: "/images/awards/pentest-tni-2026.webp",
        alt: "Pentest TNI 2026 score sheet with team CobacOba from UI in fourth place and all other teams covered",
        position: "100% 50%",
        sizes: "720px",
      },
    ],
  },
  {
    id: "uksw-2026",
    result: "Second Honorable Mention",
    event: "Cyber Security Competition",
    organizer: "Universitas Kristen Satya Wacana",
    year: "2026",
    type: "Competition",
    images: [
      {
        src: "/images/awards/fit-competition-uksw-2026.webp",
        alt: "FIT Competition 2026 cyber security certificate for Ahmad Dzulfikar As Shavy",
        position: "50% 45%",
      },
    ],
  },
  {
    id: "helium-2026",
    result: "Top 20 Finalist",
    event: "Helium Championship 2026, Penetration Testing",
    organizer: "Helium Security (Cyber Army Indonesia)",
    year: "2026",
    type: "Competition",
    images: [
      {
        src: "/images/awards/helium-championship-2026.webp",
        alt: "Helium Championship certificate for Ahmad Dzulfikar As Shavy as a Top 20 finalist",
        position: "50% 25%",
      },
    ],
  },
  {
    id: "find-it-2026",
    result: "Finalist",
    event: "Capture The Flag, FIND IT! 2026",
    organizer: "Universitas Gadjah Mada",
    year: "2026",
    type: "Competition",
    images: [
      { src: "/images/awards/find-it-ctf-2026-1.webp", alt: "FIND IT! 2026 Capture The Flag finalist certificate for Ahmad Dzulfikar As Shavy", position: "top" },
      { src: "/images/awards/find-it-ctf-2026-2.webp", alt: "FIND IT! 2026 team page with 1915 points" },
    ],
  },
  {
    id: "the-ace-2026",
    result: "Finalist",
    event: "The ACE Capture The Flag",
    organizer: "Computer Engineering, Universitas Diponegoro",
    year: "2026",
    type: "Competition",
    images: [
      {
        src: "/images/awards/the-ace-ctf-2026-1.webp",
        alt: "Participant in a yellow Universitas Indonesia jacket working on a laptop during the competition",
        position: "50% 40%",
      },
      {
        src: "/images/awards/the-ace-ctf-2026-2.webp",
        alt: "The ACE 2026 Capture The Flag finalist certificate for team CSUI Bogagol",
      },
    ],
  },
  {
    id: "htb-project-nightfall-2026",
    result: "62nd Place",
    event: "Global Cyber Skills Benchmark 2026: Project Nightfall",
    organizer: "Hack The Box",
    year: "2026",
    type: "Competition",
    images: [
      {
        src: "/images/awards/htb-project-nightfall-2026.webp",
        alt: "Hack The Box certificate for Ahmad Dzulfikar As Shavy, team SecYourity, ranked 62nd of 589 teams",
        position: "50% 30%",
      },
    ],
  },
  {
    id: "pekan-ristek-ctf-2025",
    result: "1st Place",
    event: "Pekan RISTEK CTF",
    organizer: "RISTEK Fasilkom UI",
    year: "2025",
    type: "Competition",
    images: [
      {
        src: "/images/awards/pekan-ristek-ctf-2025-1.webp",
        alt: "Pekan RISTEK Capture the Flag winners on stage with their certificates",
        position: "50% 68%",
      },
      { src: "/images/awards/pekan-ristek-ctf-2025-2.webp", alt: "Pekan RISTEK CTF scoreboard with the top three teams" },
    ],
  },
  {
    id: "transformator-award-2026",
    result: "The Transformator Award",
    event: "SIKAYU, Software and Information Systems Project Exhibition",
    organizer: "Fasilkom UI",
    year: "2026",
    type: "Award",
    images: [
      {
        src: "/images/awards/transformator-award-2026.webp",
        alt: "The Transformator Award certificate for team D3 SIKAYU",
        position: "50% 45%",
      },
    ],
  },
  {
    id: "best-lead-2026",
    result: "Best Lead, Q1 2026",
    event: "Network, Security, and Operating Systems SIG",
    organizer: "RISTEK Fasilkom UI",
    year: "2026",
    type: "Award",
    images: [
      {
        src: "/images/awards/best-lead-netsos-2026-1.webp",
        alt: "RISTEK Award first quarter recipients on stage with their certificates",
        position: "50% 80%",
      },
      { src: "/images/awards/best-lead-netsos-2026-2.webp", alt: "Best Lead certificate for Ahmad Dzulfikar As Shavy" },
    ],
  },
  {
    id: "pyc-scholarship-2026",
    result: "Scholarship Awardee",
    event: "Dato' Dr. Low Tuck Kwong-PYC Scholarship, Science and Technology",
    organizer: "Purnomo Yusgiantoro Center",
    year: "2026",
    type: "Award",
    images: [
      {
        src: "/images/awards/pyc-scholarship-2026.webp",
        alt: "Scholarship ceremony at Universitas Indonesia with the recipients on stage",
        position: "50% 52%",
      },
    ],
  },
  {
    id: "ui-achievement-2026",
    result: "Selected Among 100 Students",
    event: "Student achievement recognition",
    organizer: "Directorate of Student Affairs and Alumni, Universitas Indonesia",
    year: "2026",
    type: "Award",
    images: [
      {
        src: "/images/awards/selected-100-students-2026.webp",
        alt: "Universitas Indonesia list of selected students with Ahmad Dzulfikar As Shavy from Computer Science at number four",
        position: "50% 37%",
      },
    ],
  },
  {
    id: "best-group-project-2025",
    result: "Best Group Web Application Project",
    event: "Object-Oriented Programming course, with official copyright recordation (DJKI)",
    organizer: "Universitas Indonesia",
    year: "2025",
    type: "Award",
    images: [
      {
        // Only the letterhead. The full letter lists home addresses.
        src: "/images/awards/best-group-project-2025.webp",
        alt: "Letterhead of the copyright recordation letter from the Ministry of Law",
        fit: "contain",
        background: "#f1e7c9",
      },
    ],
  },
  {
    id: "best-member-2024",
    result: "Best Member",
    event: "Pekan RISTEK 2024",
    organizer: "RISTEK Fasilkom UI",
    year: "2024",
    type: "Award",
    images: [
      {
        src: "/images/awards/best-member-2024.webp",
        alt: "Best Member of Open Class recipients and hosts at Pekan RISTEK 2024",
        position: "50% 40%",
      },
    ],
  },
  {
    id: "itcc-udayana-2025",
    result: "Finalist, University Student Category",
    event: "ITCC Udayana UI/UX Competition",
    organizer: "Udayana University",
    year: "2025",
    type: "Competition",
    images: [
      {
        src: "/images/awards/itcc-udayana-2025-2.webp",
        alt: "CyberChain landing page design submitted to the ITCC Udayana UI/UX competition",
        position: "50% 25%",
      },
      { src: "/images/awards/itcc-udayana-2025-1.webp", alt: "ITCC 2025 announcement of the ten UI/UX finalists" },
    ],
  },
  {
    id: "uiux-pekan-ristek-2024",
    result: "3rd Place",
    event: "Pekan RISTEK 2024 UI/UX Competition",
    organizer: "RISTEK Fasilkom UI",
    year: "2024",
    type: "Competition",
    images: [
      { src: "/images/awards/uiux-pekan-ristek-2024-1.webp", alt: "Pekan RISTEK 2024 UI/UX competition winners on stage", position: "50% 40%" },
      { src: "/images/awards/uiux-pekan-ristek-2024-2.webp", alt: "Certificate for 3rd winner of the UI/UX competition at Pekan RISTEK 2024" },
      { src: "/images/awards/uiux-pekan-ristek-2024-3.webp", alt: "Pion landing page design submitted to the UI/UX competition" },
    ],
  },
];
