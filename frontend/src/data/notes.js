export const fieldNotes = [
  {
    id: "note-ufw-isolation",
    date: "2026-11-19",
    category: "hardening",
    title: "Host Firewall (ufw) Default-Deny Hardening on Shared Wi-Fi",
    target: "Arch / Omarchy · Kernel 7.2.15",
    mitreOrControl: "NIST CM-7 · CIS 4",
    sourceUrl:
      "https://github.com/ajazahmed11/linux-host-hardening/blob/main/arch-linux/2026-11-19-host-firewall-ufw-hardening.md",
    summary:
      "Activated netfilter stateful packet filtering (ufw default deny incoming) while preserving Docker bridge DNS (53/udp) and LocalSend (53317), with explicit fail-safe rollback.",
    takeaways: [
      "Fresh OS install shipped ufw inactive by default, exposing any accidental 0.0.0.0 development listener to same-subnet nmap sweeps.",
      "Scoped Docker DNS exception strictly to private bridge CIDRs (172.16.0.0/12, 192.168.0.0/16 on 172.17.0.1) instead of opening DNS globally.",
      "Verified rules via `sudo ufw status verbose` and documented single-command rollback for controlled red-team lab exercises.",
    ],
    commandSnippet: `sudo ufw default deny incoming
sudo ufw default allow outgoing
sudo ufw enable
sudo ufw status verbose`,
  },
  {
    id: "note-defense-in-depth",
    date: "2026-09-17",
    category: "architecture",
    title: "Loopback Bind Confinement vs. Perimeter-Only Firewalls",
    target: "Linux Network Stack · wlp3s0 vs lo",
    mitreOrControl: "INADDR_ANY vs 127.0.0.1",
    sourceUrl:
      "https://github.com/ajazahmed11/linux-host-hardening/blob/main/fedora-nobara/2026-09-defense-in-depth-tradeoffs.md",
    summary:
      "Why relying solely on host firewall zones is fragile when dev servers bind to 0.0.0.0, and how combining firewalld public zone with 127.0.0.1 socket confinement removes failure modes.",
    takeaways: [
      "Many web frameworks default to wildcard 0.0.0.0 (INADDR_ANY), attaching to Wi-Fi adapters even when used locally.",
      "Perimeter-only filtering (firewalld rich rules) fails open the moment the firewall daemon stops or reloads wrongly.",
      "Tier 1 (network zone = public) + Tier 2 (app bind strictly to 127.0.0.1) ensures external packets never reach the socket even if the firewall drops.",
    ],
    commandSnippet: `sudo nmcli connection modify "<SSID>" connection.zone public
sudo firewall-cmd --get-active-zones
ss -tulpn | grep 3000`,
  },
  {
    id: "note-ssh-bruteforce",
    date: "2026-07-06",
    category: "incident",
    title: "SSH Brute-Force Triage & Container rsyslog Pipeline Fix (web01)",
    target: "Wazuh SIEM Lab · 10.89.0.173 -> web01",
    mitreOrControl: "T1110.001 · Rules 5710/5712/5763",
    sourceUrl:
      "https://github.com/ajazahmed11/wazuh-siem-lab/blob/main/incidents/2026-07-06-ssh-bruteforce-web01.md",
    summary:
      "Triaged ~250 simulated SSH login failures across 5 non-existent users, pivoting on escalation rules 5712/5763—and fixed silent agent log drops in minimal containers.",
    takeaways: [
      "Isolated 10 level-10 escalation alerts (rules 5712 & 5763) from 240 individual level-5 failures (215 rule 5710 non-existent user, 25 rule 5760).",
      "Confirmed zero 'Accepted password' events across the attack window -> contained unsuccessful brute force from one source IP.",
      "Engineering root cause discovered in lab bring-up: container endpoints lacked journald, and rsyslog dropped privileges to `syslog` without write permission until `/var/log/auth.log` was chowned `syslog:adm`.",
    ],
    commandSnippet: `# Escalation priority in Wazuh alerts:
# rule 5710 (lvl 5)  x215 -> non-existent user
# rule 5712 (lvl 10) x7   -> SSH brute force threshold reached
# Fix inside endpoint container:
chown syslog:adm /var/log/auth.log`,
  },
  {
    id: "note-snort-recon",
    date: "2026-07-06",
    category: "incident",
    title: "Kali SYN/XMAS Scans & Rootless Container Snort Sensor Placement",
    target: "Wazuh + Snort Lab · 10.89.0.174 -> web01",
    mitreOrControl: "T1046 · T1190 · SIDs 1000001–1000005",
    sourceUrl:
      "https://github.com/ajazahmed11/wazuh-siem-lab/blob/main/incidents/2026-07-06-nmap-scan-web01.md",
    summary:
      "Correlated ICMP sweeps, TCP SYN (~980 alerts), Nmap XMAS evasion flags, directory traversal, and SQLi probes by sharing web01's rootless network namespace.",
    takeaways: [
      "Authoring Snort SIDs 1000001–1000005 captured the full recon -> port-scan -> web-probe progression from 10.89.0.174.",
      "Flagged Nmap XMAS (FIN/PSH/URG) separately as a stateless-filter evasion attempt rather than treating all scans identically.",
      "Solved rootless Podman blind-spot by launching Snort with `--network container:endpoints-web01-1` and switching from buffered stdout to unbuffered `-A fast -l /var/log/snort`.",
    ],
    commandSnippet: `podman run -d --name snort-sensor \\
  --network container:endpoints-web01-1 \\
  --cap-add NET_RAW --cap-add NET_ADMIN snort-sensor:latest
podman exec snort-sensor cat /var/log/snort/alert`,
  },
];
