/*
  LEARNING HISTORY: edit this file to change the "Cybersecurity Learning" tab
  on learning.html.

  To add a week, copy one { ... } block in LEARNING_WEEKS, paste it at the end
  and change the text. The page puts the newest week on top by itself.
    week     the week number
    level    the course level it belongs to
    title    the heading on the timeline
    status   "in progress" while you are studying it; leave it out once finished
    done     the date it was finished, as "YYYY-MM-DD" (optional)
    summary  two or three sentences
    tools    names only
    tips     one or two short, practical points
    command  one command worth keeping (optional)
    image    the diagram file, and imageAlt to describe it (optional)
    note     your own words on what you took from the week (optional)

  Status and dates follow PROGRESS.md in the cyber-forge repo.
  LEARNING_PLAN feeds the progress panel at the top.
*/
window.LEARNING_PLAN = {
  totalWeeks: 79,
  course: { name: "CyberForge course notes and labs", url: "https://github.com/pacificpatel165/cyber-forge" },
  levels: [
    { name: "Level 1: Foundations", from: 1, to: 11 },
    { name: "Level 2: Core practitioner", from: 12, to: 25 }
  ],
  milestones: [
    { name: "Security+", when: "around April 2027" },
    { name: "CKA, then CKS", when: "by late 2027" },
    { name: "CISSP", when: "early 2028" }
  ]
};

window.LEARNING_WEEKS = [
  { week: 1, level: 1, title: "Build and isolate the lab", done: "2026-10-02",
    summary: "A safe place to practise: an attacker box and a target on their own Docker network, cut off from the home LAN. It covers how NAT, host-only and bridged networks differ, and how to capture a first scan.",
    tools: ["Docker", "Kali Linux", "Nmap", "tcpdump", "tshark"],
    tips: ["Never put a vulnerable target on a bridged network. It becomes a full member of your LAN.", "Add --internal when the lab should have no way out to the internet."],
    command: "docker network create --internal lab-net",
    image: "week-01.svg", imageAlt: "Lab layout: an attacker container and a target container on one private Docker network" },
  { week: 2, level: 1, title: "Threat modelling and the attacker mindset", done: "2026-10-11",
    summary: "How to look at a design and ask what could go wrong before anyone attacks it. The method is a data-flow diagram, then STRIDE at every trust boundary, then an attack tree. It was applied to NetMind AI, my network assistant project.",
    tools: ["OWASP Threat Dragon", "pytm", "STRIDE", "MITRE ATT&CK"],
    tips: ["Draw the trust boundaries first. Most threats sit where data crosses one.", "Keep the threat model in Git next to the code, so it changes when the design does."],
    image: "week-02.svg", imageAlt: "Data-flow diagram of NetMind AI with its trust boundaries and human approval gate" },
  { week: 3, level: 1, title: "Linux security internals", done: "2026-10-14",
    summary: "How Linux decides whether an action is allowed: identity, permission bits, special bits and capabilities. The lab leaves a privilege leak in place, finds it, fixes it, and ends with a small audit script.",
    tools: ["find", "getcap", "setcap", "strace"],
    tips: ["A SUID file runs as its owner, so a loose one owned by root is a way to become root.", "Give a program one capability instead of full root when it needs only one privilege."],
    command: "find / -perm -4000 -type f 2>/dev/null",
    image: "week-03.svg", imageAlt: "The four checks Linux makes: identity, permission bits, special bits and capabilities" },
  { week: 4, level: 1, title: "Cryptography that matters", done: "2026-10-23",
    summary: "Hashing, symmetric keys and key pairs, and why real systems combine them. A slow key pair protects a one-time key, and that fast key protects the data. The lab builds a tiny certificate authority and watches a TLS handshake.",
    tools: ["OpenSSL", "tshark", "tcpdump", "Nmap"],
    tips: ["Encryption hides data but does not prove who sent it. That needs a signature or a MAC.", "Never use the same nonce twice with the same AES-GCM key."],
    command: "openssl s_client -connect example.com:443 -brief",
    image: "week-04.svg", imageAlt: "Hybrid encryption: AES encrypts the file and RSA wraps the AES key" },
  { week: 5, level: 1, title: "PKI, certificates and TLS", done: "2026-10-28",
    summary: "How a machine comes to trust a stranger's public key. The lab builds a three-tier chain of root, intermediate and server certificate, then breaks it five ways to learn what each error means.",
    tools: ["OpenSSL", "Docker", "Nmap"],
    tips: ["A server must send its own certificate and the intermediate. If the intermediate is missing, clients fail with \"unable to get local issuer certificate\".", "Keep the root key offline and sign day to day with the intermediate."],
    command: "openssl verify -CAfile root.pem -untrusted intermediate.pem server.pem",
    image: "week-05.svg", imageAlt: "Chain of trust from root CA to intermediate CA to server certificate" },
  { week: 6, level: 1, title: "Passwords, hashing and JWTs", done: "2026-10-28",
    summary: "How to store a password without knowing it, and how to trust a token without a database. The lab cracks weak hashes, then forges a badly checked JWT four different ways.",
    tools: ["John the Ripper", "Hashcat", "OpenSSL", "Python"],
    tips: ["Use a slow, salted function such as Argon2id for passwords. Fast hashes like SHA-256 are the wrong tool.", "Fix the accepted JWT algorithm on the server. Never take it from the token."],
    image: "week-06.svg", imageAlt: "Four ways to store a password, from plain text to a slow salted hash" },
  { week: 7, level: 1, title: "OAuth2, OIDC, MFA and sessions", done: "2026-10-31",
    summary: "How one application gets limited access without seeing a password, and how a login stays safe afterwards. It walks through the authorization-code flow with PKCE, one-time codes against passkeys, and session cookies.",
    tools: ["Python", "oathtool", "OpenSSL"],
    tips: ["One-time codes can be phished. Passkeys resist it because they are tied to the real site.", "Set HttpOnly, Secure and SameSite on every session cookie."],
    image: "week-07.svg", imageAlt: "Authorization-code flow with PKCE between user, app, login server and API" },
  { week: 8, level: 1, title: "Access control: RBAC, ABAC and NACM", done: "2026-10-31",
    summary: "What an identity may do once it is known. It compares roles with attribute rules, then works through NACM (RFC 8341), the access control used on NETCONF and RESTCONF devices.",
    tools: ["Python", "NACM", "YANG"],
    tips: ["Deny by default, then allow what is needed. A rule set that fails open looks fine until it is tested.", "In NACM the first matching rule wins, so the order of rules is part of the policy."],
    image: "week-08.svg", imageAlt: "NACM decision flow: recovery session, enable check, rule match, then the default action" },
  { week: 9, level: 1, title: "Logging and the audit trail", done: "2026-11-01",
    summary: "Prevention fails sometimes, and logs are how you find out. It covers the three Linux logging systems, sending logs off the host, and turning raw events into an alert.",
    tools: ["journald", "rsyslog", "auditd", "Python"],
    tips: ["Forward logs to another machine. An intruder with root can erase the local copy.", "Never log passwords, tokens or keys."],
    command: "journalctl -u ssh --since today | grep 'Failed password'",
    image: "week-09.svg", imageAlt: "Logging pipeline from event source to collection, forwarding, storage and alert" },
  { week: 10, level: 1, title: "Attacker methodology and recon", done: "2026-11-01",
    summary: "The attacker's first step, seen from the defender's side: what can be learned without touching a system, and what an active scan leaves behind in your logs. All scans ran against my own container.",
    tools: ["Nmap", "ExifTool", "MITRE ATT&CK"],
    tips: ["Check what your own documents reveal. Metadata often holds user names and software versions.", "Scan only what you own or have written permission to test."],
    command: "exiftool report.pdf",
    image: "week-10.svg", imageAlt: "Attacker moves matched to the log entries and alerts they cause" },
  { week: 11, level: 1, title: "Level 1 capstone: harden one host", done: "2026-11-01",
    summary: "Everything from Level 1 applied to one Ubuntu machine, across ten areas from accounts to logging. An audit runs before and after, so the improvement is measured and not just claimed.",
    tools: ["UFW", "auditd", "Nmap", "Bash"],
    tips: ["Run the audit before changing anything. Without a \"before\" there is no evidence.", "Allow SSH in the firewall before you switch it on, or you lock yourself out."],
    command: "sudo ufw allow OpenSSH && sudo ufw enable",
    image: "week-11.svg", imageAlt: "Defence in depth: layers of protection from monitoring on the outside to data at the centre" },
  { week: 12, level: 2, title: "Network scanning and enumeration", status: "in progress",
    summary: "Finding what is really running on a network: which hosts are up, which ports answer, and which software version is behind them. The last part looks at the same scan from the defender's side.",
    tools: ["Nmap", "Nmap Scripting Engine", "Python"],
    tips: ["Closed means the host said no. Filtered means something silently dropped the probe, usually a firewall.", "Save every scan with -oA so a script can compare it with the next one."],
    command: "sudo nmap -sS -sV -oA lab-scan 192.168.56.0/24",
    image: "week-12.svg", imageAlt: "Open, closed and filtered ports, and the reply each one gives" },
  { week: 13, level: 2, title: "Traffic analysis", status: "in progress",
    summary: "Reading the wire in two ways: packet by packet in Wireshark, and as one line per connection in Zeek. The lab catches a login sent in clear text, then separates normal traffic from a scan.",
    tools: ["Wireshark", "tshark", "Zeek", "tcpdump"],
    tips: ["Use Zeek to notice something odd, then Wireshark to see exactly what happened.", "Many S0 or REJ connections from one source usually mean a scan."],
    command: "tcpdump -i eth0 -w capture.pcap",
    image: "week-13.svg", imageAlt: "Wireshark shows one conversation in detail; Zeek summarises every connection" },
  { week: 14, level: 2, title: "Layer-2 and LAN attacks", status: "in progress",
    summary: "ARP and DHCP have no authentication, so any machine on the segment can lie and be believed. The lab poisons its own ARP cache to sit in the middle, then detects and blocks it.",
    tools: ["arpspoof", "Ettercap", "bettercap", "tcpdump"],
    tips: ["Turn on DHCP snooping before Dynamic ARP Inspection. The second relies on the table the first builds.", "Two IP addresses sharing one MAC in the ARP cache is worth a look."],
    command: "ip neigh show",
    image: "week-14.svg", imageAlt: "ARP spoofing before and after: traffic to the gateway is redirected through the attacker" },
  { week: 15, level: 2, title: "DNS and protocol security", status: "in progress",
    summary: "DNS accepts the first answer that matches, so an attacker on the path can send users to the wrong place. The week then turns to device management: why SNMP v1 and v2c leak, and what replaces them.",
    tools: ["dig", "dnsspoof", "bettercap", "tshark"],
    tips: ["DNSSEC proves an answer is genuine. DoT and DoH keep the question private. They solve different problems.", "Treat an SNMP v2c community string as a password sent in clear text."],
    command: "dig +dnssec example.com",
    image: "week-15.svg", imageAlt: "SNMP v1 and v2c compared with SNMPv3, NETCONF and RESTCONF" }
];
