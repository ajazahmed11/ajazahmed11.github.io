export const flagshipProjects = [
  {
    id: "open-rba",
    title: "Open-RBA: Risk-Based Alerting & Incident Prioritization",
    tag: "M.TECH MAJOR PROJECT",
    statusLabel: "109/109 pytest passing",
    statusTone: "verified",
    period: "Aug 2026 – Present",
    summary:
      "Deterministic 5-stage Python engine transforming noisy SIEM telemetry into ranked incident queues and bounded [0, 100) entity risk timelines.",
    highlights: [
      "Confidence × Impact scoring (v2) separates rule likelihood from asset tier & privileged-account criticality without penalizing clean/unknown CTI.",
      "Target-aware sliding-window correlation collapses 150-alert single-source & rotating-IP brute-force floods into 1 incident (99.3% compression).",
      "Achieved Precision@10 of 1.00 vs. 0.48 max-rule-level baseline across 20 seeded queues (Spearman ρ ≥ 0.9949 under ±20% weight shifts).",
    ],
    pipeline: [
      "alerts / :9200",
      "src/ingestion",
      "src/correlation",
      "src/enrichment",
      "src/attck",
      "src/scoring",
    ],
    terminalTitle: "open-rba · pipeline & eval harness",
    commands: [
      { cmd: "pytest tests/ -v", comment: "# 109 unit & integration tests" },
      { cmd: "python -m src.pipeline --demo", comment: "# 5-stage deterministic run (v2)" },
      {
        cmd: "python -m eval.run --synthetic --queues 20 --seed 42 --versions v1 v2 --out /tmp/eval_out",
        comment: "# benchmark vs 7 baselines + bootstrap CIs",
      },
    ],
    stack: ["Python 3.10+", "Wazuh SIEM", "OpenSearch", "SQLite WAL", "MITRE ATT&CK", "pytest"],
    repoUrl: "https://github.com/ajazahmed11/open-rba",
    details: {
      problem:
        "Flat SIEM alert sorting surfaces repetitive brute-force noise while hiding multi-stage adversary behavior across hosts.",
      architectureNotes: [
        "Module 1 (src/ingestion/): UTC canonicalization, SHA-256 deduplication across 7 tuple keys, SQLite dead-letter queue with WAL migrations.",
        "Module 2 (src/correlation/): target_aware mode collapses IP-rotating sprays by (scope, agent_name, technique_family) inside Δt ≤ 120s.",
        "Module 3–4 (src/enrichment/, src/attck/): AbuseIPDB cache (7-day TTL, HTTP 429 circuit-breaker, exponential decay) + word-boundary ATT&CK mapping with negation guards.",
        "Module 5 (src/scoring/): 30-day entity decay (λ = 0.10/day) and ordered attack-chain sequence rules normalized to [0, 100).",
      ],
      verificationEvidence: [
        "pytest tests/ -v -> 109/109 passing across ingestion, correlation, enrichment, ATT&CK, scoring, and eval.",
        "Synthetic benchmark (20 queues, 1,000 bootstrap resamples): P@10 = 1.000 [1.000, 1.000], Recall@20 = 1.000, 1st True Rank = 1.00.",
      ],
      trustBoundaries: [
        "Synthetic queues verify regression stability; live Wazuh/Kali evaluation requires labeled attack intervals via --alerts and --labels.",
        "Weights live in config/weights.yaml rather than ML black boxes so analysts can inspect every contributing score factor.",
      ],
    },
  },
  {
    id: "tamper-evident-audit-log",
    title: "Tamper-Evident Audit Log (HMAC-SHA256)",
    tag: "CONTROL INTEGRITY",
    statusLabel: "9/9 tamper tests",
    statusTone: "verified",
    period: "May 2026",
    summary:
      "Keyed HMAC-SHA256 hash chain with signed off-box anchors verifying append-only JSON audit logs via a 60-second systemd integrity check.",
    highlights: [
      "Closes the three classic holes of naive SHA-256 chains: final-record tampering, tail truncation, and forward re-chaining by a key-less writer.",
      "Demonstrated against live SIEM alerts.json via a 60s systemd timer; detected tampering emits syslog triggering custom rule 100120 (level 13).",
      "Explicitly documents its trust boundary around off-box anchor custody and Linux chattr +a append-only attributes.",
    ],
    pipeline: [
      "alerts.json",
      "protect_logfile.py",
      "HMAC-SHA256 .jsonl",
      "signed .anchor",
      "systemd 60s",
      "rule 100120",
    ],
    terminalTitle: "audit-log · verification & anchor flow",
    commands: [
      {
        cmd: "python3 test_audit_log.py",
        comment: "# 9/9 tamper classes incl. truncation & final entry",
      },
      {
        cmd: "python3 protect_logfile.py check /var/ossec/logs/alerts/alerts.json /var/audit/wazuh",
        comment: "# verify chain + live log parity",
      },
      {
        cmd: "python3 protect_logfile.py anchor /var/audit/wazuh",
        comment: "# emit signed head+count anchor for off-box copy",
      },
    ],
    stack: ["Python", "HMAC-SHA256", "systemd timer", "Wazuh rules", "Linux chattr +a"],
    repoUrl: "https://github.com/ajazahmed11/tamper-evident-audit-log",
    details: {
      problem:
        "If an attacker compromises a host or SIEM log directory, naive hash chains still validate when the last entry is altered, tail records are truncated, or hashes are recomputed forward.",
      architectureNotes: [
        "audit_log.py: keyed HMAC-SHA256 links prevent chain recomputation without AUDITLOG_KEY; sequence numbers + back-links detect reordering.",
        "protect_logfile.py: incremental bookmark (.offset) mirrors alerts.json into <base>.jsonl alongside an independent HMAC'd <base>.anchor (head + record count).",
        "SIEM loop: integrity/siem_integrity_check.sh emits UDP syslog (:5140) on check failure, firing custom Wazuh rule 100120.",
      ],
      verificationEvidence: [
        "python3 test_audit_log.py passes 9/9 tamper classes: interior edit, final-record edit, tail truncation, deletion, insertion, reorder, and key-less forgery.",
        "Verified end-to-end against live Wazuh alerts.json in the rootless Podman lab.",
      ],
      trustBoundaries: [
        "Cannot stop a privileged attacker holding both AUDITLOG_KEY and write access to the anchor file—requires shipping anchors off-box and setting chattr +a on .jsonl.",
        "Rootless UDP syslog reverse alerts can queue under single-node lab load; off-box anchor verification remains authoritative.",
      ],
    },
  },
  {
    id: "wazuh-siem-lab",
    title: "Containerized SIEM & Network IDS Detection Lab",
    tag: "DETECTION LAB",
    statusLabel: "11 custom rules (SIEM + IDS)",
    statusTone: "verified",
    period: "Nov 2025 – Jul 2026",
    summary:
      "Multi-endpoint detection environment pairing Wazuh 4.14.6, Snort IDS packet inspection, and Kali simulations inside unprivileged rootless Podman.",
    highlights: [
      "Unified host/network visibility: Snort IDS forwards alerts into Wazuh syslog, triggering custom rules 100130/100131 alongside realtime /etc FIM.",
      "Solved rootless container telemetry pitfalls: unprivileged port remapping (1443/5140), rsyslog /var/log/auth.log permissions, and Snort container netns placement.",
      "Captured ~980 SYN scan alerts and ~250 SSH brute-force events with full MITRE ATT&CK triage writeups.",
    ],
    pipeline: [
      "web01 / db01 / kali",
      "snort (--network container)",
      "syslog :5140",
      "Wazuh 4.14.6",
      "rules 100100..100131",
    ],
    terminalTitle: "wazuh-siem-lab · rootless podman & snort",
    commands: [
      {
        cmd: "systemctl --user enable --now podman.socket",
        comment: "# rootless Podman API socket (no root daemon)",
      },
      { cmd: "podman compose up -d", comment: "# manager, indexer, dashboard (:1443)" },
      {
        cmd: "podman run -d --name snort-sensor --network container:endpoints-web01-1 snort-sensor:latest",
        comment: "# share web01 rootless netns for packet inspection",
      },
    ],
    stack: ["Wazuh 4.14.6", "Rootless Podman", "Snort IDS", "rsyslog", "Kali Linux", "MITRE ATT&CK"],
    repoUrl: "https://github.com/ajazahmed11/wazuh-siem-lab",
    details: {
      problem:
        "Practicing realistic detection engineering on a laptop without running root Docker daemons or heavyweight multi-VM stacks.",
      architectureNotes: [
        "Wazuh manager, indexer, dashboard, Ubuntu/Fedora endpoints, and Kali container communicate over rootless podman network single-node_default.",
        "Custom Wazuh rules cover sudoers edits (100100 / T1548.003), /etc/shadow & passwd edits (100101 / T1003.008), privileged group changes (100110 / T1098), SIEM integrity (100120 / T1070), and Snort web/scan forwarding (100130/100131).",
        "Snort custom signatures 1000001–1000005 detect ICMP sweeps, TCP SYN scans, Nmap XMAS scans, directory traversal (../), and SQLi (UNION SELECT).",
      ],
      verificationEvidence: [
        "SSH brute-force scenario generated 250 alerts (215 rule 5710, 25 rule 5760, 10 level-10 rules 5712/5763).",
        "Kali recon + probe scenario fired all 5 Snort rules (~980 SYN alerts) and forwarded cleanly into Wazuh.",
      ],
      trustBoundaries: [
        "Attaching Snort to --network container:endpoints-web01-1 limits visibility to web01's interface; production deployments require a SPAN/TAP mirror.",
        "Identified and documented Snort console block-buffering hiding low-volume hits until switched to unbuffered -A fast file alerts.",
      ],
    },
  },
  {
    id: "linux-host-hardening",
    title: "Linux Host Hardening & SOC Sentinel Monitor",
    tag: "SYSTEMS & HOST POSTURE",
    statusLabel: "11 logs · zero-root monitor",
    statusTone: "active",
    period: "Feb 2026 – Present",
    summary:
      "Daily-driver Linux security engineering logs paired with SOC Sentinel, a zero-root Python/QML desktop posture monitor built on Omarchy/Quickshell.",
    highlights: [
      "Enforces two-tier isolation on untrusted Wi-Fi: default-deny ufw / firewalld public zone combined with mandatory 127.0.0.1 loopback binding.",
      "SOC Sentinel (status.py + Panel.qml) classifies ss listening sockets into 7 scopes, audits firewall/VPN state, and surfaces journalctl auth failures.",
      "AI triage helper (ask_ai.py) wraps live host telemetry inside <telemetry_json> tags explicitly treated as untrusted data to resist prompt injection.",
    ],
    pipeline: [
      "ufw / firewalld",
      "127.0.0.1 bind",
      "ss + journalctl",
      "status.py (0-root)",
      "Panel.qml",
      "ask_ai.py",
    ],
    terminalTitle: "linux-host-hardening · posture & firewall",
    commands: [
      { cmd: "sudo ufw status verbose", comment: "# verify default-deny inbound policy" },
      { cmd: "ss -tulpn | grep 127.0.0.1", comment: "# confirm loopback socket confinement" },
      {
        cmd: "python3 ask_ai.py --dry-run",
        comment: "# inspect untrusted-telemetry JSON wrapper (local plugin)",
      },
    ],
    stack: ["Arch Linux", "Omarchy / Quickshell", "Python", "QML", "ufw / firewalld", "SELinux"],
    repoUrl: "https://github.com/ajazahmed11/linux-host-hardening",
    details: {
      problem:
        "Dev servers and lab tools routinely bind to 0.0.0.0 on shared hostel/campus Wi-Fi, while permissive default firewall zones leave high ports reachable.",
      architectureNotes: [
        "linux-host-hardening repo maintains 11 engineering logs across arch-linux/ (kernel 7.2.15, Limine UKI, ufw, RTD3 power) and fedora-nobara/ (firewalld, SELinux RCA, systemd).",
        "SOC Sentinel (local ~/.config/omarchy/plugins/drelhune.soc-guard) runs unprivileged ss/journalctl parsing sorted across 7 exposure tiers: exposed, baselined, vpn, lab_bridge, client_udp, local_discovery, loopback.",
        "Every hardening change documents exact files touched, verification telemetry, and fail-safe rollback commands.",
      ],
      verificationEvidence: [
        "Verified ufw default deny (incoming) with explicit allow rules for LocalSend (53317) and Docker bridge DNS (53/udp).",
        "Zero-root status.py + Panel.qml runs live in the Omarchy bar without elevated privileges or interactive sudo prompts.",
      ],
      trustBoundaries: [
        "SELinux testing log on Nobara documented failure boundaries openly rather than forcing disabled/broken policies silently.",
        "SOC Sentinel lives in local desktop plugin config (~/.config/omarchy/plugins/drelhune.soc-guard); linux-host-hardening holds the public system logs.",
      ],
    },
  },
];

export const secondarySystems = [
  {
    id: "rakshak-ntn",
    title: "RAKSHAK-NTN: Secure 5G Network (Team)",
    tag: "DoT 5G HACKATHON · SHORTLISTED",
    period: "Jun 2026",
    stack: ["Open5GS", "srsRAN", "Python", "Ed25519", "MQTT", "SHA-256"],
    summary:
      "Security architecture for a virtualized 5G Core and RAN simulating a Non-Terrestrial Network, combining Ed25519 telemetry auth, append-only audit logs, and a Python DA-PCF slicing microservice.",
    details: {
      problem:
        "Satellite/Non-Terrestrial Network backhaul telemetry is vulnerable to spoofing and unauthorized QoS/slice manipulation if telemetry triggers are unauthenticated.",
      architectureNotes: [
        "Virtualized 5G Core (Open5GS) and RAN (srsRAN) connected with telemetry-driven policy control.",
        "Integrated Ed25519 authentication for MQTT telemetry messages and SHA-256 append-only audit logging (which later seeded the standalone Tamper-Evident Audit Log design).",
        "Built the Python DA-PCF microservice converting verified telemetry triggers into event-driven 5G network slice and QoS adjustments.",
      ],
      verificationEvidence: [
        "Team submission shortlisted at the Department of Telecommunications (DoT) 5G Hackathon (June 2026).",
      ],
      trustBoundaries: [
        "Designed and validated in a virtualized testbed (Open5GS + srsRAN); hardware SDR/satellite RF delays simulated.",
      ],
    },
  },
  {
    id: "webapp-va",
    title: "Web Application Vulnerability Assessment",
    tag: "APPSEC TESTING LABS",
    period: "Nov 2025",
    stack: ["Burp Suite", "PortSwigger Labs", "OWASP", "SQLi / Access Control"],
    summary:
      "Hands-on exploitation and technical remediation reporting across 16 web vulnerability classes spanning broken access control, authentication flaws, and injection.",
    details: {
      problem:
        "Identifying subtle authorization and input-handling flaws requires manual request tampering and state analysis beyond automated scanners.",
      architectureNotes: [
        "Tested 16 distinct vulnerability classes in PortSwigger Web Security Academy using Burp Suite Proxy, Repeater, and Intruder.",
        "Authored structured remediation writeups pairing HTTP request/response evidence with code-level fixes (parameterized queries, server-side authorization checks).",
      ],
      verificationEvidence: [
        "16 distinct web vulnerability classes solved and documented with reproduction steps and mitigation controls.",
      ],
      trustBoundaries: [
        "Performed strictly inside authorized PortSwigger Web Security Academy training environments.",
      ],
    },
  },
];
