export const siteMeta = {
  title: "AJAZ — Security Engineering",
  handle: "ajaz@portfolio",
  name: "AJAZ AHMED",
};

export const navLinks = [
  { href: "#about", label: "about" },
  { href: "#work", label: "work" },
  { href: "#skills", label: "skills" },
  { href: "#contact", label: "contact" },
];

export const hero = {
  kicker: "// security engineering · linux · forensics",
  lede:
    "Cyber Security Postgraduate | Linux, Networking & Security Operations. I break things to understand them, then write down how they broke.",
};

export const about = {
  label: "// 01 — about",
  title: "The short version",
  paragraphs: [
    "I'm a cybersecurity postgrad at NFSU Gandhinagar with a background in computer science. Most of my hands-on work lives where the system actually runs — host hardening, forensic artifacts, dynamic instrumentation, and a Linux box I maintain down to the kernel logs.",
    "I care less about collecting tool names and more about being able to defend every line of what I claim. If it's on this page, I've actually done it.",
  ],
};

export const projects = [
  {
    id: "audit-log",
    title: "Tamper-evident audit log",
    meta: "python · hash-chaining · integrity · 2026",
    description:
      "An append-only log where each entry is hash-chained to the previous one, so any edit to history breaks the chain. Includes a verifier and a documented known limitation around final-entry tampering.",
    href: "#",
  },
  {
    id: "snort-lab",
    title: "Snort IDS detection lab",
    meta: "snort · network detection · rule-writing",
    description:
      "Five custom Snort rules covering four attack classes, validated against generated traffic in a controlled lab. A study in mapping signatures to observable behaviour.",
    href: "#",
  },
  {
    id: "linux-hardening",
    title: "Linux host hardening",
    meta: "firewalld · selinux · diagnostics · nobara",
    description:
      "Hardening and root-cause work on a daily-driver Linux machine: firewall rule design, SELinux investigation, and layered debugging of GPU/display issues down to the driver level.",
    href: "https://github.com/ajazahmed11/linux-host-hardening",
  },
];

export const skillGroups = [
  {
    name: "systems",
    tags: ["Linux", "Bash","systemd","firewalld","Docker","Git"],
  },
  {
    name: "Security Operations",
    tags: ["Snort","MITRE ATT&CK","Log Analysis","Incident Response"],
  },
  {
    name: "Networking",
    tags: ["TCP/IP", "DHCP", "DNS", "Wireshark", "Nmap"],
  },
  {
    name: "languages",
    tags: ["Python", "C", "Bash"],
  },
];

export const contactLinks = [
  {
    label: "email",
    value: "ajazahmed11@outlook.in",
    href: "mailto:ajazahmed11@outlook.in",
  },
  {
    label: "github",
    value: "github.com/ajazahmed11",
    href: "https://github.com/ajazahmed11",
  },
  {
    label: "linkedin",
    value: "linkedin.com/in/ajazahmed11",
    href: "https://www.linkedin.com/in/ajazahmed11",
  },
];

