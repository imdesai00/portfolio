// All site content lives here. Edit this file; no component changes needed.

export const profile = {
  name: 'Harsh Desai',
  initials: 'HD',
  role: 'Software Engineer',
  location: 'Ahmedabad, Gujarat',
  timeZone: 'Asia/Kolkata',
  email: 'harsh.hd.desai00@gmail.com',
  headline: ['Backend systems', 'for things that move.'],
  intro:
    'Full-stack engineer with 2.5+ years shipping production systems on ASP.NET Core, Angular and PostgreSQL: ticket booking, real-time GPS tracking, ONDC mobility APIs, monitoring and SLA automation.',
  availability: 'Software Engineer at trackNOW · Founder of Release Radar and e-Xerox',
  statement:
    'I own problems end to end: requirements, database, API, UI and deployment.',
  resumeUrl: '/resume.pdf',
}

export const channels = [
  { label: 'GitHub', href: 'https://github.com/imdesai00' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/harsh-desai-b84281178/' },
  { label: 'X.com', href: 'https://x.com/imdesai00' },
]

// `live`: optional URL, shown as a link on the card and in the project modal.
// `founder`: shows "Founder" on the card.
// `images`: optional screenshots (in public/projects/). The first is the card cover.
export const projects = [
  {
    slug: 'release-radar',
    title: 'Release Radar',
    kind: 'Movie & series release tracker',
    role: 'Founder & sole engineer',
    founder: true,
    company: '',
    period: 'Nov 2026 – Present',
    year: '2026',
    live: 'https://releaseradar.harshdesai.in',
    images: [
      { src: '/projects/release-radar-clock.webp', alt: 'Release Radar home: the Release Clock, twelve months of releases on a ring with today at the top' },
      { src: '/projects/release-radar-calendar.webp', alt: 'Release Radar calendar: every cinema and streaming release on its day' },
    ],
    summary:
      'Tracks cinema and streaming releases day by day and draws them as a 12-month Release Clock.',
    overview:
      'What is releasing this week, this month and next month, and where can I watch it? A full-stack product that pulls release data from Wikidata and Wikipedia, keeps it current with scheduled jobs and shows it as interactive radial maps.',
    highlights: [
      'Ingestion pipeline that merges Wikidata, Wikipedia and TMDB into one PostgreSQL catalogue without duplicates: titles match on TMDB id or Wikidata QID, and one source owns each field.',
      'Scheduled worker with Postgres advisory locks so no job runs twice, a logged result for every run and one retry on failure. An update engine re-fetches only titles whose source changed.',
      'Read-only public API in FastAPI: releases, typo-tolerant trigram search, title pages and map layouts. Every endpoint answers in under 20 ms locally on the real snapshot.',
      'Release Clock on canvas: twelve months on a ring with today at the top, releases linked by shared cast, director or studio. The layout is computed and tested on the server; the browser only draws.',
      'Google sign-in (PKCE, httpOnly cookie sessions, Origin checks), follows, and email alerts for release days, date changes and new streaming availability, with one-click unsubscribe (RFC 8058).',
      'Subscribable calendar feeds (.ics) and a timeline showing how many times a release date moved.',
    ],
    stack: ['Python', 'FastAPI', 'PostgreSQL', 'Next.js', 'TypeScript', 'APScheduler', 'Wikidata SPARQL'],
  },
  {
    slug: 'e-xerox',
    title: 'e-Xerox',
    kind: 'QR ordering for print shops',
    role: 'Founder & sole engineer',
    founder: true,
    company: '',
    period: 'Nov 2026 – Present',
    year: '2026',
    live: 'https://e-xerox.harshdesai.in',
    images: [
      { src: '/projects/e-xerox-home.webp', alt: 'e-Xerox home page: scan the QR, upload, pay and skip the queue' },
      { src: '/projects/e-xerox-storefront.webp', alt: 'A shop storefront: upload step, price list and file privacy note' },
      { src: '/projects/e-xerox-dashboard.webp', alt: 'Shop owner dashboard: live queue, today’s orders, revenue and low-stock alert' },
    ],
    summary:
      'Multi-vendor platform for xerox shops: scan the counter QR, upload, see a live price, pay by UPI and collect with a token and pickup code.',
    overview:
      'Print it. Skip the queue. One domain, one page per shop. A customer scans the QR on the counter, uploads a PDF or image, picks paper, colour, sides and copies with a live preview and price, pays and gets a token. The shop sees the paid order instantly and hands it over against a pickup code.',
    highlights: [
      'Multi-tenant by design: every shop query is filtered by a vendor id taken only from the session, and a foreign order id returns 404 so ids cannot be probed. Isolation has its own tests.',
      'Business rules (pricing, daily token numbers, stock, order state changes) live in PL/pgSQL functions, so they run atomically and the same way for every caller.',
      'Real-time shop dashboard: Postgres LISTEN/NOTIFY fanned out over Server-Sent Events with a polling fallback, no Redis.',
      'Uploaded files are validated, encrypted at rest, streamed only to that shop’s logged-in staff, audited on every access and deleted automatically after pickup.',
      'Razorpay payments with signature-verified callbacks, idempotent confirmation and refunds, plus pay-at-counter per shop.',
      'Shop portal (live queue, inventory, prices, CSV reports, printable QR standee, staff roles) and a master admin across all shops. Ships as one Docker image with Caddy for HTTPS.',
    ],
    stack: ['Python', 'FastAPI', 'PostgreSQL', 'PL/pgSQL', 'React', 'TypeScript', 'Docker', 'Razorpay'],
  },
  {
    slug: 'fleet',
    title: 'Fleet & telematics platform',
    kind: 'GPS fleet tracking SaaS',
    role: 'Software Engineer',
    company: 'trackNOW',
    period: 'Jul 2026 – Present',
    year: 'Now',
    summary:
      'Features for a fleet tracking platform serving logistics, school-bus and enterprise fleets: live tracking, trip history, geo-fencing and reports from high-frequency GPS data.',
    overview:
      'A GPS-based fleet tracking SaaS platform used by logistics, school-bus and enterprise fleets. I build features across the backend and the UI, and I own modules from the first requirement to production.',
    highlights: [
      'Built backend and UI for live vehicle tracking, trip history, geo-fencing and fleet reports.',
      'Process high-frequency GPS device data.',
      'Own modules from scratch: requirement analysis, database design, API and UI development, then deployment to production.',
      'Device data flows through Kafka queues, at a scale of 12,000 devices.',
    ],
    stack: ['ASP.NET Core', 'Angular', 'PostgreSQL', 'Kafka'],
  },
  {
    slug: 'oprs',
    title: 'OPRS',
    kind: 'Online Passenger Reservation System',
    role: 'Core developer',
    company: 'Amnex',
    period: 'Feb 2024 – Jul 2026',
    year: '2024–26',
    summary:
      'Scalable ticket booking for state transport operations. Core developer: built the APIs and UI, initiated four payment gateway integrations and wrote the crew scheduling algorithm.',
    overview:
      'The online ticket booking platform behind state transport operations. I was a core developer on it, owning APIs, the Angular UI and the third-party integrations that let passengers book and pay.',
    highlights: [
      'Initiated and integrated four payment gateways: PhonePe, Razorpay, Cashfree and SBI.',
      'Built RESTful APIs in ASP.NET Core and the Angular UI for route management, booking workflows, seat layouts and transaction handling.',
      'Integrated external platforms, including ONDC, for reliable data exchange and better interoperability.',
      'Implemented the planning and scheduling algorithm for crew.',
      'Developed and maintained a scalable system for state transport operations.',
    ],
    stack: ['ASP.NET Core', 'Angular', 'PhonePe', 'Razorpay', 'Cashfree', 'SBI', 'ONDC'],
  },
  {
    slug: 'ondc',
    title: 'ONDC mobility APIs',
    kind: 'TRV12 protocol integration',
    role: 'Developer',
    company: 'Amnex',
    period: 'Feb 2024 – Jul 2026',
    year: '2024–26',
    summary:
      'ONDC-compliant mobility APIs with runtime vendor contract changes, version resilience, payload validation and seat layout mapping.',
    overview:
      'Connected the booking platform to ONDC (Open Network for Digital Commerce) through its TRV12 mobility protocol.',
    highlights: [
      'Designed and integrated ONDC-compliant mobility APIs on the TRV12 protocol.',
      'Supported runtime vendor contract changes.',
      'Built in version resilience.',
      'Added payload validation and seat layout mapping.',
    ],
    stack: ['ONDC', 'TRV12', 'REST', 'ASP.NET Core'],
  },
  {
    slug: 'obu',
    title: 'OBU panel',
    kind: 'Live bus tracking control panel',
    role: 'Developer',
    company: 'Amnex',
    period: 'Feb 2024 – Jul 2026',
    year: '2024–26',
    summary:
      'Control panel that parses GPS device data to show live location, speed, ignition status and route adherence on maps.',
    overview:
      'A control panel for live bus tracking and diagnostics, driven by raw data strings from on-board GPS devices.',
    highlights: [
      'Parsed GPS device data strings into structured, usable telemetry.',
      'Visualized real-time location, speed, ignition status and route adherence on map interfaces.',
      'Added diagnostics for the devices.',
    ],
    stack: ['GPS', 'Maps', 'Diagnostics'],
  },
  {
    slug: 'whatsapp-bot',
    title: 'WhatsApp chatbot',
    kind: 'Complaint registration and support',
    role: 'Developer',
    company: 'Amnex',
    period: 'Feb 2024 – Jul 2026',
    year: '2024–26',
    summary:
      'Built in n8n with PostgreSQL, Rasa, Gemini, Rocket.Chat and the WhatsApp API for complaints, AI and human support and ticket tracking.',
    overview:
      'A fully working WhatsApp chatbot for complaint registration, AI and human chat support and real-time ticket tracking.',
    highlights: [
      'Built the workflow in n8n, tying together PostgreSQL, Rasa, Gemini, Rocket.Chat and the WhatsApp API.',
      'Complaint registration end to end through chat.',
      'AI answers with a handoff to human agents when needed.',
      'Real-time ticket tracking from the same conversation.',
    ],
    stack: ['n8n', 'Gemini', 'Rasa', 'Rocket.Chat', 'WhatsApp API', 'PostgreSQL'],
  },
  {
    slug: 'ems',
    title: 'EMS & SLA automation',
    kind: 'Monitoring and reporting',
    role: 'Developer',
    company: 'Amnex',
    period: 'Feb 2024 – Jul 2026',
    year: '2024–26',
    summary:
      'Centralized Grafana monitoring with alerts, plus SLA penalty reports generated automatically from uptime and incident data.',
    overview:
      'Monitoring that identifies issues proactively, and SLA reporting that generates itself.',
    highlights: [
      'Configured a centralized Grafana dashboard for server and container resource utilization.',
      'Set up alerts and automated logs to catch issues proactively.',
      'Automated SLA penalty report generation from API uptime and downtime, incident logs and scheduled downtime.',
      'Improved reporting speed and compliance accuracy.',
    ],
    stack: ['Grafana', 'Prometheus', 'SigNoz'],
  },
  {
    slug: 'notifications',
    title: 'Notification engine',
    kind: 'Automated messaging platform',
    role: 'Designed and built alone',
    company: '',
    period: '',
    year: 'Solo',
    summary:
      'Designed and built alone. Fully automated, dynamic and template-based, with a scheduler.',
    overview:
      'A notification module I designed and built on my own.',
    highlights: [
      'Fully automated delivery.',
      'Dynamic, template-based content.',
      'Built-in scheduler for timed sends.',
    ],
    stack: ['Templates', 'Scheduler'],
  },
  {
    slug: 'waste-management',
    title: 'Waste management system',
    kind: 'Solo build',
    role: 'Sole developer',
    company: '',
    period: '',
    year: 'Solo',
    summary: 'Built end to end as the only developer. Fully automated.',
    overview: 'A waste management system built end to end as the only developer.',
    highlights: ['Sole developer from start to finish.', 'Fully automated operation.'],
    stack: [],
  },
  {
    slug: 'planvers',
    title: 'Planvers',
    kind: 'My own startup',
    role: 'Founder',
    company: 'Planvers',
    period: 'In progress',
    year: 'Founder',
    summary:
      'A product I am building myself, across a mobile app, vendor and admin web apps and an API.',
    overview:
      'My own startup, built alongside my job. It is split into separate codebases for the mobile app, the vendor app, the admin app and the API.',
    highlights: [
      'Mobile app built with Flutter and Dart.',
      'Vendor and admin web apps in TypeScript.',
      'A dedicated API on PostgreSQL.',
    ],
    stack: ['Flutter', 'TypeScript', 'PostgreSQL'],
  },
]

export const lab = [
  {
    title: 'API contract check in CI',
    source: 'Release Radar',
    text: 'Every push runs lint, format and type checks, then the tests against a real PostgreSQL 16. The front end regenerates its types from the API’s OpenAPI schema and the build fails if they drift.',
    flow: ['Push', 'Lint + types', 'Tests on Postgres', 'API contract', 'Build'],
    tools: ['GitHub Actions', 'PostgreSQL', 'pytest', 'mypy', 'OpenAPI'],
  },
  {
    title: 'Movie data extraction pipeline',
    source: 'Release Radar',
    text: 'Builds a dataset of every movie and series since 1990 from TMDB’s daily ID exports, Wikidata and Wikipedia. Picks up where it stopped after any interruption, and writes down every dropped title with the reason.',
    flow: ['TMDB ID export', 'Match Wikidata', 'Wikidata details', 'Wikipedia enrich'],
    tools: ['Python', 'SPARQL', 'Wikidata', 'Wikipedia'],
  },
  {
    title: 'One-command deploys',
    source: 'This site',
    text: 'Builds a new image tagged with the commit before touching the live site, swaps the container, checks it answers and keeps every version for a one-command rollback. Certbot renews HTTPS on its own.',
    flow: ['git pull', 'Build image', 'Swap container', 'Health check', 'Live'],
    tools: ['Docker', 'Nginx', 'Certbot', 'Bash'],
  },
  {
    title: 'Jenkins CI/CD pipeline',
    source: 'Personal',
    text: 'Merging to main triggers a build and the test suite. On success it publishes and emails a report.',
    flow: ['Merge to main', 'Build', 'Test', 'Publish', 'Email report'],
    tools: ['Jenkins', 'CI/CD'],
  },
]

export const skills = [
  { group: 'Languages', items: 'C#, Python, JavaScript, TypeScript, SQL, PL/pgSQL, Solidity' },
  {
    group: 'Frameworks',
    items: 'ASP.NET Core, ASP.NET MVC, Web API, FastAPI, Angular, React, Next.js, Entity Framework, LINQ',
  },
  { group: 'Databases', items: 'PostgreSQL, Microsoft SQL Server, MongoDB' },
  { group: 'APIs & integration', items: 'REST, ONDC, WhatsApp API, JWT, Kafka, WCF (basic)' },
  {
    group: 'DevOps & tools',
    items: 'Git, GitHub, GitLab, Docker, CI/CD, Jenkins, Grafana, Prometheus, SigNoz, n8n',
  },
  { group: 'Blockchain', items: 'Solidity, Hardhat, Truffle, ethers.js, Web3.js, ERC standards' },
  { group: 'Concepts', items: 'OOP, design patterns, dependency injection, Agile' },
]

export const stack = [
  'C#', 'ASP.NET Core', 'Web API', 'Python', 'FastAPI', 'Angular', 'React', 'Next.js', 'TypeScript',
  'PostgreSQL', 'SQL Server', 'MongoDB', 'Kafka', 'ONDC', 'WhatsApp API',
  'Docker', 'Jenkins', 'Grafana', 'n8n', 'Solidity',
]

export const experience = [
  {
    period: 'Jul 2026 – Present',
    role: 'Software Engineer',
    org: 'trackNOW Pvt. Ltd.',
    url: 'https://www.tracknow.in/',
    text: 'Building features for a GPS fleet tracking SaaS platform with ASP.NET Core, Angular and PostgreSQL. Own modules end to end, from requirements and database design to deployment.',
  },
  {
    period: 'Feb 2024 – Jul 2026',
    role: 'Associate Software Developer',
    org: 'Amnex Infotechnologies Pvt. Ltd.',
    url: 'https://amnex.com/',
    text: 'Developed OPRS, ONDC mobility APIs, the OBU tracking panel, a WhatsApp complaint chatbot, Grafana monitoring and SLA report automation for transport clients.',
  },
  {
    period: 'Jul 2022 – Jul 2023',
    role: 'Blockchain Developer Intern',
    org: 'Gigapher',
    text: 'Built and deployed Solidity smart contracts on Ethereum testnets and connected them to React front ends.',
  },
]

export const education = [
  {
    degree: 'Bachelor of Engineering',
    school: 'LJ Institute of Engineering & Technology',
    score: 'CGPA 8.04',
  },
  {
    degree: 'Diploma in Computer Engineering',
    school: 'Government Polytechnic, Jamnagar',
    score: 'CGPA 8.82',
  },
]

export const faqs = [
  {
    q: 'What do you work with day to day?',
    a: 'ASP.NET Core and Web APIs on the backend, Angular on the front, PostgreSQL underneath, with Docker, CI/CD and Grafana around it.',
  },
  {
    q: 'What kind of problems do you like?',
    a: 'Transport and mobility systems: booking, payments, real-time GPS data, integrations and the monitoring that keeps them honest.',
  },
  {
    q: 'Do you use AI tools?',
    a: 'Yes. I follow AI tooling and apply it where it helps, for example the WhatsApp complaint chatbot that mixes Gemini and Rasa with human handoff.',
  },
]
