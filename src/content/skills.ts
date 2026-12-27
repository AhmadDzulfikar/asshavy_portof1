/**
 * Skills section of the Resume window. Security groups come first.
 * `core` skills are shown large on their own line, `other` skills follow as running text.
 */

export type SkillGroup = { name: string; core: string[]; other: string[] };

export const skillGroups: SkillGroup[] = [
  {
    name: "Offensive Security",
    core: ["Web Pentesting", "API Pentesting", "IDOR / BOLA"],
    other: [
      "Vulnerability Assessment",
      "OWASP Top 10",
      "SQL Injection",
      "XSS",
      "Authentication Testing",
      "OSINT",
      "CVSS v3.1",
    ],
  },
  {
    name: "Detection and Monitoring",
    core: ["Wazuh", "Custom Rules and Decoders", "Threat Hunting"],
    other: [
      "File Integrity Monitoring",
      "Alert Triage",
      "Log Analysis",
      "MITRE ATT&CK",
      "OpenSearch",
      "DFIR-IRIS",
      "Prometheus",
      "Grafana",
    ],
  },
  {
    name: "Forensics and Threat Intelligence",
    core: ["Digital Forensics", "Timeline Reconstruction"],
    other: ["PCAP Analysis", "IoC Analysis", "Reverse Engineering (basic)", "MISP", "AbuseIPDB"],
  },
  {
    name: "Security Tools",
    core: ["Burp Suite", "Nmap"],
    other: ["SQLMap", "Nuclei", "Metasploit", "OWASP ZAP", "Nessus", "Wireshark", "Ghidra"],
  },
  {
    name: "Secure Development",
    core: ["Secure Coding", "AES-256-GCM"],
    other: ["SAST", "DAST", "Bandit", "SonarQube", "OpenBao"],
  },
  {
    name: "Languages and Frameworks",
    core: ["Python", "Bash"],
    other: [
      "SQL",
      "JavaScript",
      "TypeScript",
      "Java",
      "PHP",
      "Django",
      "FastAPI",
      "Next.js",
      "Laravel",
      "Spring Boot",
    ],
  },
  {
    name: "Infrastructure",
    core: ["Linux", "Docker"],
    other: ["Kubernetes", "GitLab CI/CD", "GitHub Actions", "Nginx", "Apache", "PostgreSQL", "MySQL", "n8n"],
  },
];
