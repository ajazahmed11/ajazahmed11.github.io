export const siteConfig = {
  promptHandle: "ajaz@sec",
  promptPath: "~/portfolio",
  name: "Ajaz Ahmed",
  roleTitle: "Detection Engineering · Security Automation · MDR & AppSec",
  subtitle:
    "M.Tech Cyber Security candidate (NFSU '27) building deterministic alert scoring, cryptographic log integrity, containerized detection labs, and hardened Linux tooling.",
  thesis:
    "Most of my work lives where security telemetry meets the underlying OS—reducing alert fatigue deterministically, verifying audit integrity against real tamper cases, and documenting both working controls and where they break.",
  location: "Gandhinagar, India",
  availability: "Open to 2027 Detection Engineering, Security Automation, MDR & Product Security roles",
};

export const navWorkspaces = [
  { id: "work", index: "1", label: "work" },
  { id: "notes", index: "2", label: "notes" },
  { id: "stack", index: "3", label: "stack" },
  { id: "about", index: "4", label: "about" },
];

export const fastfetchRows = [
  { key: "host", value: "nfsu-gandhinagar · m.tech cybersecurity ('27)" },
  { key: "prior", value: "chandigarh-univ · b.e. cse ('24)" },
  { key: "daily_os", value: "arch linux (hyprland / omarchy) · rootless podman" },
  { key: "focus", value: "siem rba · hmac audit chain · snort & burp · ufw" },
  { key: "verified", value: "109/109 pytest · 9/9 tamper tests · 11 rules · 16 owasp labs" },
  { key: "status", value: "open to 2027 detection / mdr / appsec roles", highlight: true },
];

export const aboutCopy = {
  paragraphs: [
    "I'm an M.Tech Cyber Security postgraduate at National Forensic Sciences University (NFSU), Gandhinagar with a B.E. in Computer Science & Engineering. I prefer building verifiable controls over collecting tool names: if a framework, detection rule, or hardening change appears on this page, it runs locally, has tests or packet captures behind it, and documents its failure modes.",
    "Across daily work I focus on defensive systems engineering—deterministic SIEM correlation and risk ranking, cryptographic audit-log verification, containerized network/host telemetry labs, and strict host firewall plus loopback socket confinement on Linux.",
  ],
  education: [
    {
      degree: "M.Tech, Cyber Security",
      institution: "National Forensic Sciences University (NFSU), Gandhinagar",
      period: "Aug 2025 – May 2027",
      focus: "Incident Response & Threat Intelligence, Application Security & VAPT, Malware Analysis, Network Security",
    },
    {
      degree: "B.E., Computer Science & Engineering",
      institution: "Chandigarh University, Mohali",
      period: "Aug 2020 – May 2024",
      focus: "Systems Programming, Operating Systems, Computer Networks, Information Security",
    },
  ],
};

export const contactLinks = [
  {
    id: "email",
    label: "email",
    value: "ajazahmed.c@gmail.com",
    href: "mailto:ajazahmed.c@gmail.com",
    copyValue: "ajazahmed.c@gmail.com",
  },
  {
    id: "github",
    label: "github",
    value: "github.com/ajazahmed11",
    href: "https://github.com/ajazahmed11",
    copyValue: "https://github.com/ajazahmed11",
  },
  {
    id: "linkedin",
    label: "linkedin",
    value: "in/ajazahmed11",
    href: "https://www.linkedin.com/in/ajazahmed11",
    copyValue: "https://www.linkedin.com/in/ajazahmed11",
  },
];
