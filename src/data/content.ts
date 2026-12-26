export const LIVE_WEBSITE_URL = 'https://markdown-ui-reference.onrender.com/';

export const NAV_LINKS = [
  { label: 'Problem', href: '#problem' },
  { label: 'Evidence', href: '#evidence' },
  { label: 'Impact', href: '#impact' },
  { label: 'Solution', href: '#solution' },
  { label: 'Workflow', href: '#how-it-works' },
  { label: 'Features', href: '#features' },
  { label: 'Stack', href: '#tech-stack' },
  { label: 'Team', href: '#team' },
] as const;

export const PROBLEMS = [
  {
    number: '01',
    title: 'Credential Exposure',
    description:
      'Stolen or exposed credentials can put personal and business accounts at risk across connected services.',
    tag: 'Identity Risk',
  },
  {
    number: '02',
    title: 'Hidden Digital Threats',
    description:
      'Suspicious websites, compromised accounts, and potential data exposure are difficult to investigate manually.',
    tag: 'Visibility Gap',
  },
  {
    number: '03',
    title: 'Security Complexity',
    description:
      'Individuals and businesses struggle to understand technical security warnings and decide what actions to take.',
    tag: 'Action Friction',
  },
] as const;

export const PROBLEM_CHAIN = [
  { label: 'Company Assets', detail: 'Emails, domains & employee accounts' },
  { label: 'Credential Exposure', detail: 'Potential leaks or stolen logins' },
  { label: 'Potential Unauthorised Access', detail: 'Suspected intrusion into systems' },
  { label: 'Security Risk', detail: 'Data, privacy & operational impact' },
] as const;

export type EvidenceBadge = 'Reported' | 'Alleged' | 'Preliminary' | 'Potentially Exposed';

export interface CaseStudy {
  id: string;
  caseNumber: string;
  organisation: string;
  industry: string;
  threatType: string;
  badges: EvidenceBadge[];
  sourceOrigin: 'Supplied Research Document';
  keyFinding: string;
  expandedDetails: string[];
  whatItTeachesUs: string;
  sourceLabel: string;
  disclaimer?: string;
}

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'bank-of-baroda',
    caseNumber: 'CASE 01',
    organisation: 'Bank of Baroda',
    industry: 'Banking & Finance',
    threatType: 'Employee email account compromise & potential Business Email Compromise (BEC)',
    badges: ['Reported', 'Alleged'],
    sourceOrigin: 'Supplied Research Document',
    keyFinding:
      'The supplied case-study report describes a dark-web listing reportedly advertising more than 700 GB of data allegedly associated with the bank.',
    expandedDetails: [
      'The complete data volume and contents were not officially confirmed.',
      'Core banking systems were reported to remain secure.',
      'Highlights the gap between unverified external claims and confirmed organisational impact.',
    ],
    whatItTeachesUs:
      'Employee account security and verification of external exposure claims are important.',
    sourceLabel: 'Supplied case-study research summary (non-official secondary synthesis)',
  },
  {
    id: 'ultrahuman',
    caseNumber: 'CASE 02',
    organisation: 'Ultrahuman',
    industry: 'Technology / Wearables',
    threatType: 'Employee credentials reportedly stolen via laptop malware',
    badges: ['Reported', 'Potentially Exposed'],
    sourceOrigin: 'Supplied Research Document',
    keyFinding:
      'Stolen credentials were reportedly used to access an internal analytics system, leaving some customer information potentially exposed.',
    expandedDetails: [
      'The supplied report notes malware on an employee laptop as the reported source of credential theft.',
      'The company reportedly stated that approximately 0.1% of users were affected.',
      'Demonstrates how endpoint credential theft can escalate into internal system access.',
    ],
    whatItTeachesUs:
      'Monitor employee credentials, investigate suspicious access, and revoke unauthorised access quickly.',
    sourceLabel: 'Supplied case-study research summary (non-official secondary synthesis)',
  },
  {
    id: 'nestle',
    caseNumber: 'CASE 03',
    organisation: 'Nestlé',
    industry: 'Food & Consumer Goods',
    threatType: 'Reported unauthorised third-party access to certain company data',
    badges: ['Reported', 'Alleged', 'Potentially Exposed'],
    sourceOrigin: 'Supplied Research Document',
    keyFinding:
      'Potentially affected information included employee, consumer, and business-partner details according to independent reporting.',
    expandedDetails: [
      'Independent reporting described allegedly exposed datasets.',
      'Not every reported dataset detail was publicly confirmed by the company.',
      'Underscores the challenge of maintaining visibility across partner and third-party data boundaries.',
    ],
    whatItTeachesUs:
      'Organisations need visibility into third-party access and possible data exposure.',
    sourceLabel: 'Supplied case-study research summary (non-official secondary synthesis)',
  },
  {
    id: 'sbi',
    caseNumber: 'CASE 04',
    organisation: 'State Bank of India (SBI)',
    industry: 'Banking & Finance',
    threatType: 'Preliminary report of customer data exposure',
    badges: ['Preliminary', 'Reported'],
    sourceOrigin: 'Supplied Research Document',
    keyFinding:
      'About 3.75 lakh records were reportedly reviewed, with 3,897 records reportedly containing personal information exposed on the dark web.',
    expandedDetails: [
      'A CERT-In-empanelled agency was reportedly engaged to investigate authenticity and origin.',
      'The supplied SBI summary states that core banking was running normally and the exposure had no material impact on its business.',
      'Before relying on any figures externally, always verify against the original BSE/NSE regulatory filing.',
    ],
    whatItTeachesUs:
      'Structured triage, independent authenticity verification, and clear preliminary reporting reduce confusion.',
    sourceLabel: 'Supplied SBI preliminary incident research summary (hackathon demonstration document)',
    disclaimer:
      'Important Disclaimer: The supplied SBI incident summary is a research document prepared for a hackathon demonstration. It is NOT an official SBI, CERT-In, or government document and contains no leaked data. Please check the original BSE/NSE filing before relying on the figures.',
  },
];

export interface IndustryStat {
  id: string;
  target: number;
  decimals: number;
  prefix?: string;
  suffix: string;
  scopeBadge: string;
  headline: string;
  description: string;
  sourceName: string;
  sourceUrl: string;
  visualPercent: number;
  accent: 'cyan' | 'violet' | 'sky';
}

export const INDUSTRY_STATS: IndustryStat[] = [
  {
    id: 'cert-in',
    target: 29.44,
    decimals: 2,
    suffix: ' lakh',
    scopeBadge: 'India • 2025',
    headline: 'Cybersecurity incidents reported to CERT-In',
    description:
      'Volume of cybersecurity incidents reported to CERT-In in India during 2025, underscoring persistent operational exposure.',
    sourceName: 'CERT-In / Lok Sabha 2026',
    sourceUrl: 'https://sansad.in/getFile/lsapps/loksabhaquestions/annex/188/AU4107_M6PGlj.pdf',
    visualPercent: 86,
    accent: 'cyan',
  },
  {
    id: 'verizon',
    target: 22,
    decimals: 0,
    suffix: '%',
    scopeBadge: 'DBIR Reviewed Breaches • 2025',
    headline: 'Involved credential abuse as initial access',
    description:
      'Share of breaches reviewed in Verizon’s 2025 DBIR involving credential abuse as an initial access vector.',
    sourceName: 'Verizon Data Breach Investigations Report 2025',
    sourceUrl: 'https://www.verizon.com/about/news/2025-data-breach-investigations-report',
    visualPercent: 22,
    accent: 'violet',
  },
  {
    id: 'ibm',
    target: 4.44,
    decimals: 2,
    prefix: 'US$',
    suffix: 'M',
    scopeBadge: 'Global Average • Not India-Specific',
    headline: 'Global average cost of a data breach',
    description:
      'Global average breach cost reported by IBM in 2025. Shown strictly as a global benchmark, not an India-specific estimate.',
    sourceName: 'IBM Cost of a Data Breach Report 2025',
    sourceUrl: 'https://www.ibm.com/think/x-force/2025-cost-of-a-data-breach-navigating-ai',
    visualPercent: 72,
    accent: 'sky',
  },
];

export const REPORT_WORKFLOW = [
  { step: '01', label: 'Threat Detected', detail: 'Indicator flagged via configured source' },
  { step: '02', label: 'Evidence Reviewed', detail: 'Available metadata checked & qualified' },
  { step: '03', label: 'Risk Assessed', detail: 'Severity organised by relevance' },
  { step: '04', label: 'Report Generated', detail: 'Structured brief or email draft prepared' },
  { step: '05', label: 'Human Review', detail: 'Team validates claims & context' },
  { step: '06', label: 'Approved Action', detail: 'Authorised response executed' },
] as const;

export const IMPACT_CONSEQUENCES = [
  {
    id: 'account',
    title: 'Account Compromise',
    description: 'Reused or leaked passwords open doors to email, SaaS, and personal accounts.',
  },
  {
    id: 'identity',
    title: 'Identity & Privacy Risks',
    description: 'Exposed personal records can fuel targeted phishing and impersonation attempts.',
  },
  {
    id: 'business-data',
    title: 'Business Data Exposure',
    description: 'Access to internal analytics, documents, or partner portals puts sensitive data at risk.',
  },
  {
    id: 'reputation',
    title: 'Financial & Reputational Damage',
    description: 'Unaddressed exposure undermines customer trust and introduces costly remediation.',
  },
  {
    id: 'investigation',
    title: 'Time-Consuming Investigations',
    description: 'Jumping across fragmented OSINT tools slows analysts and confuses everyday users.',
  },
  {
    id: 'delayed',
    title: 'Delayed Incident Response',
    description: 'Unclear technical alerts postpone password resets, revocations, and stakeholder updates.',
  },
] as const;

export const WORKFLOW_STEPS = [
  {
    step: '01',
    key: 'INPUT',
    title: 'Input',
    description: 'User submits an email, website, domain, or supported digital indicator.',
  },
  {
    step: '02',
    key: 'INTELLIGENCE COLLECTION',
    title: 'Intelligence Collection',
    description: 'Configured security and OSINT sources are queried in real time.',
  },
  {
    step: '03',
    key: 'THREAT DETECTION',
    title: 'Threat Detection',
    description: 'Available indicators, phishing signals, and potential exposures are surfaced.',
  },
  {
    step: '04',
    key: 'AI INVESTIGATION',
    title: 'AI Investigation',
    description: 'AI explains findings clearly without overstating unverified claims.',
  },
  {
    step: '05',
    key: 'RISK PRIORITISATION',
    title: 'Risk Prioritisation',
    description: 'Potential risks are organised by urgency and practical relevance.',
  },
  {
    step: '06',
    key: 'ACTION',
    title: 'Action',
    description: 'Users receive clear next steps and structured reporting guidance.',
  },
] as const;

export interface FeatureItem {
  id: string;
  title: string;
  description: string;
  status: 'Implemented' | 'Configurable / Planned';
  statusNote: string;
}

export const FEATURES: FeatureItem[] = [
  {
    id: 'ai-investigation',
    title: 'AI-Powered Investigation',
    description:
      'Conversational reasoning powered by Groq and openai/gpt-oss-120b translates raw lookup outputs into clear explanations.',
    status: 'Implemented',
    statusNote: 'Core platform capability',
  },
  {
    id: 'website-checking',
    title: 'Suspicious Website Checking',
    description:
      'Inspect URLs and domains with DNS/CAA, TLS, urlscan.io, Microlink, ipwho.is, CertSpotter, and OpenPhish signals.',
    status: 'Implemented',
    statusNote: 'Live configured checks',
  },
  {
    id: 'email-exposure',
    title: 'Email Exposure Checking',
    description:
      'Check supported email breach exposure via XposedOrNot and password safety via HIBP k-anonymity lookup.',
    status: 'Implemented',
    statusNote: 'Supported sources only',
  },
  {
    id: 'message-scam',
    title: 'Message Scam Investigation',
    description:
      'Paste suspicious messages, texts, or emails to analyse urgency cues, links, and likely social-engineering indicators.',
    status: 'Implemented',
    statusNote: 'AI-assisted triage',
  },
  {
    id: 'threat-intel',
    title: 'Threat Intelligence Gathering',
    description:
      'Correlates results across active OSINT integrations while optionally enriching via VirusTotal or Google Safe Browsing.',
    status: 'Configurable / Planned',
    statusNote: 'Optional API keys required',
  },
  {
    id: 'dual-modes',
    title: 'Personal & Business Modes',
    description:
      'Tailored guidance whether protecting a personal inbox or triaging company digital assets and reporting workflows.',
    status: 'Implemented',
    statusNote: 'Unified dual-mode UX',
  },
  {
    id: 'risk-understanding',
    title: 'Risk Understanding',
    description:
      'Separates observed facts from potential or reported risks so users know what is verified versus preliminary.',
    status: 'Implemented',
    statusNote: 'Contextual risk summaries',
  },
  {
    id: 'actionable-recs',
    title: 'Actionable Recommendations',
    description:
      'Produces step-by-step containment advice and structured incident report drafts for human review and escalation.',
    status: 'Configurable / Planned',
    statusNote: 'Drafts ready; deeper automated workflows planned',
  },
];

export interface TechItem {
  name: string;
  note?: string;
  optional?: boolean;
  monogram: string;
}

export interface TechCategory {
  id: string;
  label: string;
  description: string;
  accent: 'cyan' | 'violet' | 'sky' | 'emerald';
  items: TechItem[];
}

export const TECH_STACK: TechCategory[] = [
  {
    id: 'frontend',
    label: 'Frontend',
    description: 'Fast, typed, streaming UI architecture',
    accent: 'cyan',
    items: [
      { name: 'React', monogram: 'Re' },
      { name: 'TypeScript', monogram: 'TS' },
      { name: 'TanStack Start', monogram: 'T*' },
      { name: 'TanStack Router', monogram: 'TR' },
      { name: 'TanStack Query', monogram: 'TQ' },
      { name: 'Tailwind CSS', monogram: 'TW' },
      { name: 'Radix UI', monogram: 'Rx' },
      { name: 'Lucide Icons', monogram: 'Lu' },
      { name: 'Streamdown', monogram: 'Sd' },
    ],
  },
  {
    id: 'backend',
    label: 'Backend & Build',
    description: 'Modern server runtime, bundling & validation',
    accent: 'violet',
    items: [
      { name: 'Node.js', monogram: 'No' },
      { name: 'Vite', monogram: 'Vi' },
      { name: 'Nitro', monogram: 'Ni' },
      { name: 'Zod', monogram: 'Zd' },
    ],
  },
  {
    id: 'ai',
    label: 'AI Engine',
    description: 'Low-latency reasoning & plain-language synthesis',
    accent: 'sky',
    items: [
      { name: 'Groq API', note: 'Inference layer', monogram: 'Gq' },
      { name: 'openai/gpt-oss-120b', note: 'Primary reasoning model', monogram: 'AI' },
    ],
  },
  {
    id: 'security',
    label: 'Security & OSINT APIs',
    description: 'Configured live lookups & optional enrichments',
    accent: 'emerald',
    items: [
      { name: 'Live DNS / CAA', monogram: 'DN' },
      { name: 'Live TLS', monogram: 'TL' },
      { name: 'urlscan.io', monogram: 'US' },
      { name: 'Microlink', monogram: 'ML' },
      { name: 'ipwho.is', monogram: 'IP' },
      { name: 'CertSpotter', monogram: 'CS' },
      { name: 'OpenPhish', monogram: 'OP' },
      { name: 'XposedOrNot', monogram: 'XN' },
      { name: 'HIBP Pwned Passwords', note: 'k-anonymity', monogram: 'HB' },
      { name: 'VirusTotal', note: 'Optional — active only when configured', optional: true, monogram: 'VT' },
      { name: 'Google Safe Browsing', note: 'Optional — active only when configured', optional: true, monogram: 'GS' },
    ],
  },
];

export const DIFFERENTIATORS = [
  {
    number: '01',
    title: 'Personal & Business in One Platform',
    description: 'Switch smoothly between everyday digital safety checks and organisational asset triage.',
  },
  {
    number: '02',
    title: 'Unified Conversational AI Assistant',
    description: 'Investigate indicators through natural dialogue instead of juggling disconnected dashboards.',
  },
  {
    number: '03',
    title: 'Configured Multi-Source Intelligence',
    description: 'Checks live DNS, TLS, certificate, phishing, and supported breach sources transparently.',
  },
  {
    number: '04',
    title: 'Contextual Security Insights',
    description: 'Distinguishes observed technical signals from alleged, reported, or preliminary claims.',
  },
  {
    number: '05',
    title: 'Actionable Recommendations',
    description: 'Translates investigation results into clear, prioritised steps users can act on right away.',
  },
  {
    number: '06',
    title: 'Plain-Language Technical Explanations',
    description: 'Makes DNS, TLS, exposure, and phishing findings readable for non-specialists and judges.',
  },
] as const;

export const COMPARISON_ROWS = [
  {
    aspect: 'Investigation Workflow',
    traditional: 'Manual checks across multiple separate security tools',
    tracevoid: 'Single unified conversational AI assistant',
  },
  {
    aspect: 'Audience Coverage',
    traditional: 'Split between consumer warnings and complex enterprise consoles',
    tracevoid: 'Dedicated Personal & Business modes in one platform',
  },
  {
    aspect: 'Finding Clarity',
    traditional: 'Raw JSON, DNS records, and technical jargon',
    tracevoid: 'Plain-language contextual explanations with clear caveats',
  },
  {
    aspect: 'Source Transparency',
    traditional: 'Often unclear which source supports a claim',
    tracevoid: 'Explicitly cites configured sources and optional integrations',
  },
  {
    aspect: 'Reporting & Next Steps',
    traditional: 'Users left to piece together advice or incident emails',
    tracevoid: 'Prioritised recommendations & structured report drafts',
  },
] as const;

export const TEAM_MEMBERS = [
  { name: 'Bushra Shaikh', initials: 'BS', gradient: 'from-pink-400/25 via-fuchsia-500/20 to-[#140e22]' },
  { name: 'Ujwal Guru', initials: 'UG', gradient: 'from-purple-400/25 via-purple-600/20 to-[#140e22]' },
  { name: 'Vedika Khatdev', initials: 'VK', gradient: 'from-fuchsia-400/25 via-pink-500/20 to-[#140e22]' },
  { name: 'Yadnya Badgujar', initials: 'YB', gradient: 'from-pink-300/20 via-purple-500/20 to-[#140e22]' },
] as const;
