/** Name, About window text and contact details. */

export type FocusIcon = "web" | "detection" | "soc" | "hunting" | "leadership" | "development";

export const profile = {
  name: "Ahmad Dzulfikar As Shavy",
  shortName: "Shavy",
  role: "Cybersecurity, Red and Blue Team",
  heading: "Hi, I'm Shavy",
  portrait: {
    src: "/images/about/shavy.webp",
    alt: "Portrait of Ahmad Dzulfikar As Shavy",
  },
  about: [
    "I'm Ahmad Dzulfikar As Shavy, a final-year Computer Science student at Universitas Indonesia. I work on both sides of security: I test web applications for weaknesses, and I write the detections that catch attacks on them.",
    "At the Ministry of Home Affairs, I ran authorized penetration tests on 7 government web applications and built a monitoring platform that covers 8 servers. I also build web applications, so I write findings that developers can act on.",
    "I play Capture the Flag competitions and lead the Network, Security, and Operating Systems group at RISTEK Fasilkom UI. If you want to talk about security, feel free to reach out.",
  ],
  focusAreas: [
    { label: "Web Penetration Testing", icon: "web" },
    { label: "Detection Engineering", icon: "detection" },
    { label: "SOC Monitoring", icon: "soc" },
    { label: "Threat Hunting", icon: "hunting" },
    { label: "Team Leadership", icon: "leadership" },
    { label: "Secure Development", icon: "development" },
  ] satisfies { label: string; icon: FocusIcon }[],
};

export const contact = {
  email: "dzulfikar21.ahmad@gmail.com",
  linkedin: "https://www.linkedin.com/in/ahmad-dzulfikar-as-shavy/",
  github: "https://github.com/AhmadDzulfikar",
  location: "Based in Jakarta, Indonesia",
};

/** Page title, search description and social preview text. */
export const site = {
  title: "Ahmad Dzulfikar As Shavy | Cybersecurity",
  description:
    "Portfolio of Ahmad Dzulfikar As Shavy, a final-year Computer Science student at Universitas Indonesia who works in offensive and defensive security: web penetration testing, detection engineering, and secure development.",
};
