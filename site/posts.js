/*
  SECURITY WEEKLY: edit this file to change the "Cyber security Blogs/Vlogs"
  tab on learning.html.

  To add a post, copy one { ... } block, paste it in and change the text.
  The page puts the newest date on top by itself.
    date      the Sunday it was written, as "YYYY-MM-DD"
    title     the heading on the timeline
    lead      the big story: text (one string per paragraph) and sources
    also      short items: title, text, sources
    tip       one check to run: text, and command (optional)
    learn     one idea explained: title, text
    network   the network engineer's view
    video     a full https:// link, for a video post (optional)

  Give every news item at least two sources.
*/
window.SECURITY_POSTS = [
  { date: "2026-12-27",
    title: "Stolen integration keys, and a Linux bug from 2018",
    lead: {
      title: "Ivanti's cloud service desk was the way into its customers",
      text: [
        "Ivanti switched off its cloud IT service management platform on 21 December. Intruders had reached a database of credentials that customers had saved there so the platform could connect to their other systems.",
        "Some of those credentials were then used against customers' Microsoft 365 environments. Microsoft tracks the group as Storm-3429 and dates the activity from 19 December. Because the credentials belonged to applications, no employee had to sign in or be tricked.",
        "If you use the service, replace every secret you ever stored in it and check what those accounts did from mid-December."
      ],
      sources: [
        { name: "CSO Online", url: "https://www.csoonline.com/article/4264675/ivanti-takes-itsm-cloud-service-offline-urges-customer-to-rotate-credentials.html" },
        { name: "Expert Insights", url: "https://expertinsights.com/news/ivanti-itsm-stolen-secrets-microsoft-365" }
      ]
    },
    also: [
      { title: "Dirty Wrap: any local user can become root on Linux",
        text: "CVE-2026-145930 is in the kernel's TLS code and goes back to version 4.20. It needs an account on the machine first. Exploit code is public, and Poland's CERT is reported to have confirmed attacks on 23 December.",
        sources: [
          { name: "oss-security", url: "https://openwall.com/lists/oss-security/2026/12/16/3" },
          { name: "Security Boulevard", url: "https://securityboulevard.com/2026/12/daily-ot-security-news-december-27-2026/" }
        ] },
      { title: "Update iPhones and iPads to 27.3.1",
        text: "Apple fixed a flaw in the backup component (CVE-2026-145459) that may have been used against specific people. A crafted database file could run the attacker's code.",
        sources: [
          { name: "9to5Mac", url: "https://9to5mac.com/2026/12/22/ios-27-3-1-iphone-backup-flaw/" },
          { name: "gHacks", url: "https://www.ghacks.net/2026/12/22/ios-27-3-1-mobilebackup-zero-day-fix/" }
        ] },
      { title: "Quantum CatDV Server: two flaws already in use",
        text: "Attackers created their own administrator accounts through a function that never asked for a login. CISA listed both flaws as exploited on 23 December.",
        sources: [
          { name: "Security Boulevard", url: "https://securityboulevard.com/2026/12/daily-ot-security-news-december-27-2026/" },
          { name: "DEV Community", url: "https://dev.to/devaland/actively-exploited-this-week-6-new-cisa-kev-entries-21-december-to-27-december-2026-l1k" }
        ] }
    ],
    tip: {
      text: "Check your Linux machines for Dirty Wrap. Upstream fixes are in 6.1.195, 6.6.165, 6.12.122, 6.18.68 and 7.3.9. Distributions often fix older version numbers, so compare the result with your distribution's own notice.",
      command: "uname -r; lsmod | grep '^tls'",
      sources: [ { name: "Corgea", url: "https://corgea.com/research/dirty-wrap-cve-2026-145930-linux-ktls-page-cache-root-december-2026" } ]
    },
    learn: {
      title: "Application credentials have no second factor",
      text: "When a person logs in, MFA can stop a stolen password. When one application calls another, it usually presents a client ID and a secret, and nobody is there to approve a prompt. Whoever holds the secret is the application. That is why these secrets need narrow permissions, short lifetimes and alerts on use from new places."
    },
    network: "A network management system has the same shape as the platform in this story: one place that holds logins for every device. Give each integration its own account, limit it with NACM to the paths it needs, accept it only from known addresses, and practise changing all the credentials before you have to."
  }
];
