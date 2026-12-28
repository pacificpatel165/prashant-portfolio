/*
  USEFUL LINKS: edit this file to change the Useful links page (links.html).

  To add a website, copy one { ... } line, paste it in, and change the text:
    name      what visitors see
    url       the full address, starting with https://
    note      one short line on why it is useful (optional)
    category  links with the same category are grouped together

  Keep the comma at the end of each line.

  This page is public, so do not put private or admin addresses here.
*/
window.USEFUL_LINKS = [
  // Cyber security
  { name: "Cyber Security Roadmap", url: "https://roadmap.sh/cyber-security", note: "Step-by-step map of what to learn in cyber security.", category: "Cyber security" },
  { name: "CyberChef", url: "https://gchq.github.io/CyberChef/", note: "Encode, decode, encrypt and analyse data in the browser.", category: "Cyber security" },
  { name: "PortSwigger Web Security Academy", url: "https://portswigger.net/web-security", note: "Free web-security lessons and interactive labs; an account is optional for tracking progress.", category: "Cyber security" },
  { name: "Hack The Box Academy", url: "https://academy.hackthebox.com/", note: "Hands-on cybersecurity modules; free modules are available, but an account is required.", category: "Cyber security" },
  { name: "OverTheWire Bandit", url: "https://overthewire.org/wargames/bandit/", note: "A practical Linux and command-line wargame; connect with the public starter credentials shown on the site.", category: "Cyber security" },
  { name: "CryptoHack", url: "https://cryptohack.org/", note: "Learn modern cryptography by solving puzzles and breaking weak ciphers; free, with an account to submit answers.", category: "Cyber security" },
  { name: "The Illustrated TLS 1.3 Connection", url: "https://tls13.xargs.org/", note: "Every byte of a TLS connection, explained one click at a time; open source.", category: "Cyber security" },

  // Command line and Git
  { name: "ExplainShell", url: "https://explainshell.com/", note: "Paste a shell command to see what each part does.", category: "Command line and Git" },
  { name: "Crontab Guru", url: "https://crontab.guru/", note: "Write and check cron schedules in plain English.", category: "Command line and Git" },
  { name: "Learn Git Branching", url: "https://learngitbranching.js.org/", note: "Learn Git visually with interactive exercises.", category: "Command line and Git" },

  // Developer tools
  { name: "OS Visualized", url: "https://os-visualized.vercel.app/", note: "Animated lessons on processes, scheduling, memory, storage, file systems and virtualization.", category: "Operating systems" },
  { name: "DevDocs", url: "https://devdocs.io/", note: "Many API docs in one fast, searchable place.", category: "Developer tools" },
  { name: "regex101", url: "https://regex101.com/", note: "Build, test and understand regular expressions.", category: "Developer tools" },
  { name: "JSON Crack", url: "https://jsoncrack.com/", note: "Turns JSON into an interactive diagram.", category: "Developer tools" },

  // Codebase exploration and AI-assisted development
  { name: "GitDiagram", url: "https://gitdiagram.com/", note: "Turn a GitHub repository into an interactive architecture diagram; free use has a daily limit.", category: "Codebase exploration" },
  { name: "GitIngest", url: "https://gitingest.com/", note: "Turn a public Git repository into a prompt-friendly text digest for an LLM; private repositories need a personal access token.", category: "Codebase exploration" },

  // AI, agents and agentic engineering
  { name: "Hugging Face Agents Course", url: "https://huggingface.co/learn/agents-course/en/unit0/introduction", note: "Free course on agent fundamentals, tools and frameworks; a Hugging Face account is useful for hands-on Hub activities.", category: "AI and Agents" },
  { name: "Microsoft AI Agents for Beginners", url: "https://github.com/microsoft/ai-agents-for-beginners", note: "Public 18-lesson course covering agent fundamentals, design patterns, RAG and multi-agent systems; cloud examples may need API credentials.", category: "AI and Agents" },
  { name: "LangChain Academy", url: "https://academy.langchain.com/", note: "Free courses on LangChain, LangGraph and Deep Agents; course content is available without a LangSmith account.", category: "AI and Agents" },
  { name: "AI Agentic Design Patterns with AutoGen", url: "https://learn.deeplearning.ai/courses/ai-agentic-design-patterns-with-autogen", note: "Short course on reflection, tool use, planning and multi-agent work. The patterns still apply, but AutoGen itself no longer gets new features.", category: "AI and Agents" },
  { name: "Microsoft Agent Framework", url: "https://github.com/microsoft/agent-framework", note: "Microsoft's open-source successor to AutoGen for building single and multi-agent applications.", category: "AI and Agents" },
  { name: "Ollama", url: "https://ollama.com/", note: "Run open models locally for private, hands-on experiments with LLMs and agent workflows.", category: "AI and Agents" },

  // System design and architecture
  { name: "Designed to Scale", url: "https://designed-to-scale.vercel.app/", note: "Interactive visual learning for designing and understanding scalable systems.", category: "System design" },
  { name: "Free System Design", url: "https://freesystemdesign.com/", note: "Build systems on a canvas and run traffic simulations; introductory lessons are free without login.", category: "System design" },
  { name: "System Design Primer", url: "https://github.com/donnemartin/system-design-primer", note: "Open-source guide with concepts, diagrams, examples and system-design interview exercises.", category: "System design" },
  { name: "ByteByteGo System Design 101", url: "https://github.com/ByteByteGoHq/system-design-101", note: "Visual explanations of common system-design concepts and architectures.", category: "System design" },
  { name: "Educative", url: "https://www.educative.io/", note: "Interactive coding and system-design lessons; selected material is free, while many courses require an account or subscription.", category: "System design" },

  // Cloud and DevOps
  { name: "Killercoda", url: "https://killercoda.com/", note: "Browser-based Linux, Kubernetes and DevOps scenarios; free membership is available and may require account verification.", category: "Cloud and DevOps" },
  { name: "SadServers", url: "https://sadservers.com/", note: "Fix a broken Linux server in the browser, with scenarios from easy to hard; some need a paid plan.", category: "Cloud and DevOps" },
  { name: "iximiuz Labs", url: "https://labs.iximiuz.com/", note: "Hands-on playgrounds and visual lessons on containers, networking and Kubernetes; free and paid tiers.", category: "Cloud and DevOps" },

  // Data and databases
  { name: "SQLBolt", url: "https://sqlbolt.com/", note: "Learn SQL through short lessons and in-browser interactive exercises.", category: "Data and databases" },

  // Electronics and circuits
  { name: "Electronics 101", url: "https://electronics-101-six.vercel.app/", note: "Interactive introduction to electronics concepts and fundamentals.", category: "Electronics and circuits" },
  { name: "Falstad Circuit Simulator", url: "https://falstad.com/circuit/", note: "Experiment with live electronic circuits by switching, editing and probing components in the browser.", category: "Electronics and circuits" },

  // IIT JEE preparation: interactive concepts, practice and official resources
  { name: "JEEVisionary Concept Lab", url: "https://jeevisionary.in/concepts-lab/", note: "Free Physics, Chemistry and Maths visualisers for JEE; the site says its simulators work without sign-up.", category: "IIT JEE preparation" },
  { name: "SATHEE Interactive Modules", url: "https://sathee.iitk.ac.in/interactive-learning-modules", note: "Virtual labs and simulations on the SATHEE learning site hosted by IIT Kanpur.", category: "IIT JEE preparation" },
  { name: "NTA Resources to Prepare", url: "https://www.nta.gov.in/prepare/", note: "Official NTA hub for JEE preparation, IIT-PAL lectures, syllabus and past papers; past papers and answer keys are available without login.", category: "IIT JEE preparation" },
  { name: "NTA Exam Prep Karo", url: "https://examination.nta.gov.in/prepare/nta-abhyas/", note: "NTA's free browser-based practice tests and self-assessment for entrance examinations, including JEE preparation.", category: "IIT JEE preparation" },
  { name: "JEE Advanced Official Past Papers", url: "https://jeeadv.ac.in/archive.html", note: "Official JEE Advanced Paper 1 and Paper 2 archives with downloadable past papers.", category: "IIT JEE preparation" },
  { name: "JEE Main Official Site", url: "https://jeemain.nta.nic.in/", note: "Official NTA site for JEE Main notices, question papers and answer keys, including the 2026 papers.", category: "IIT JEE preparation" },
  { name: "JEECompas PYQ Papers", url: "https://jeecompas.in/papers", note: "Free JEE Main and Advanced previous-year papers organised by year and session; independent resource, so cross-check keys with official sources.", category: "IIT JEE preparation" },
  { name: "PrepWiser JEE Main PYQs", url: "https://prepwiser.in/", note: "Chapter-wise JEE Main previous-year questions and solutions; the site offers practice and PDF downloads without sign-up.", category: "IIT JEE preparation" },

  // Interactive Physics, Chemistry and Maths tools for JEE concepts
  { name: "PhET Interactive Simulations", url: "https://phet.colorado.edu/en/simulations", note: "Free interactive simulations for Physics, Chemistry and Maths from the University of Colorado Boulder.", category: "Interactive science and maths" },
  { name: "GeoGebra Calculator Suite", url: "https://www.geogebra.org/calculator", note: "Free graphing, geometry and algebra tools; many features work without an account.", category: "Interactive science and maths" },
  { name: "Desmos Graphing Calculator", url: "https://www.desmos.com/calculator", note: "Plot functions, explore graphs and use sliders to visualise how parameters change results.", category: "Interactive science and maths" },
  { name: "Mathigon", url: "https://mathigon.org/", note: "Free interactive maths courses, visual explanations and hands-on activities; most content works without an account.", category: "Interactive science and maths" },
  { name: "Polypad", url: "https://polypad.amplify.com/", note: "Free virtual maths workspace with tiles, graphs and shapes; it began as part of Mathigon.", category: "Interactive science and maths" },
  { name: "ChemCollective Virtual Labs", url: "https://chemcollective.org/vlabs", note: "Free browser-based chemistry experiments for topics such as acids, bases, equilibrium and thermochemistry.", category: "Interactive science and maths" },
  { name: "The Physics Classroom Interactives", url: "https://www.physicsclassroom.com/Physics-Interactives", note: "Free physics simulations and activities for visualising mechanics, waves, electricity and other fundamentals.", category: "Interactive science and maths" },
  { name: "View-Physics Simulations", url: "https://view-physics.com/", note: "Free browser-based physics simulations with no login; useful for strengthening fundamentals before JEE-level problems.", category: "Interactive science and maths" }
];
