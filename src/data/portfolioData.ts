export type StackFilter = 'all' | 'java' | 'python' | 'cloud';

export type SkillDomain = 'all' | 'backend' | 'cloud' | 'core';

export type ProjectIconName =
  | 'lock'
  | 'stream'
  | 'monitoring'
  | 'cloud-sync'
  | 'shield-check'
  | 'key-round'
  | 'scan-text'
  | 'activity'
  | 'search-check'
  | 'rotate-ccw'
  | 'heart-pulse'
  | 'bell-ring'
  | 'smartphone'
  | 'refresh-cw'
  | 'stethoscope';

export interface PipelineStep {
  icon: ProjectIconName;
  title: string;
  subtitle: string;
}

export interface ProjectItem {
  id: string;
  categoryLabel: string;
  inspectorTag: string;
  shortTitle: string;
  fullTitle: string;
  icon: ProjectIconName;
  summary: string;
  cardBullets?: string[];
  cardTags: string[];
  stackFilters: Array<Exclude<StackFilter, 'all'>>;
  cliCommand: string;
  statusText: string;
  pipeline: PipelineStep[];
  decisions: string[];
  stack: string[];
  githubUrl: string;
  accent: 'primary' | 'secondary';
}

export interface SkillItem {
  id: string;
  domain: Exclude<SkillDomain, 'all'>;
  categoryLabel: string;
  name: string;
  proficiency: number;
  description: string;
  accent: 'primary' | 'secondary';
}

export interface CertificationItem {
  id: string;
  title: string;
  issuerLine: string;
  description?: string;
  credentialLabel: string;
  credentialId: string;
  icon: 'cloud' | 'badge-check' | 'database';
  accent: 'primary' | 'secondary';
}

export interface HackathonItem {
  id: string;
  title: string;
  description: string;
}

export const PROFILE = {
  initials: 'RS',
  name: 'Rishank Singh',
  roleHeadline: 'Cloud & Backend Software Engineer',
  location: 'Bijnor, Uttar Pradesh, India',
  email: 'rishanksingh75@gmail.com',
  phoneDisplay: '+91 9027439014',
  phoneHref: '+919027439014',
  githubUrl: 'https://github.com/Rishanksingh1',
  linkedinUrl: 'https://www.linkedin.com/in/rishank-singh-b1887433b',
  credlyUrl: 'https://www.credly.com',
  availability: 'Available for Cloud & Software Engineering Roles',
  credentialsSummary: '2× AWS Certified · Redis Operator',
};

export const HERO_METRICS = [
  { value: '3', label: 'AWS & Redis Certs', highlight: false },
  { value: '4', label: 'Live Systems', highlight: false },
  { value: '7.13', label: 'CGPA · MIET', highlight: true },
];

export const STACK_MARQUEE_ITEMS = [
  'Java & Spring Boot',
  'AWS Solutions Architect',
  'Apache Kafka Streaming',
  'AES-GCM & Spring Security',
  'Python & AIOps Fault Detection',
  'Redis Cloud Operator',
];

export const STACK_FILTERS: Array<{ id: StackFilter; label: string }> = [
  { id: 'all', label: 'All Systems' },
  { id: 'java', label: 'Java & Spring' },
  { id: 'python', label: 'Python & AI' },
  { id: 'cloud', label: 'Kafka & Cloud' },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'digi-secure',
    categoryLabel: 'Backend Engineering & Security',
    inspectorTag: 'System Architecture · Security & Storage',
    shortTitle: 'Digi-Secure',
    fullTitle: 'Digi-Secure — Encrypted Document Locker',
    icon: 'lock',
    summary:
      'Modular Spring Boot document vault with AES-GCM encryption, OAuth 2.0 MFA, Maven build pipelines, and local Tesseract OCR.',
    cardTags: ['Java', 'Spring Boot', 'MySQL'],
    stackFilters: ['java'],
    cliCommand: 'curl -s https://vault.rishank.dev/healthz --aes-gcm',
    statusText: '200 OK · 12ms · MFA enforced',
    pipeline: [
      { icon: 'shield-check', title: 'Spring Security', subtitle: 'OAuth2 + MFA' },
      { icon: 'key-round', title: 'AES-GCM Cipher', subtitle: 'Pre-Storage Lock' },
      { icon: 'scan-text', title: 'Tesseract OCR', subtitle: 'Local Tagging' },
    ],
    decisions: [
      'Self-hosted document vault encrypting file payloads with AES-GCM before persistence.',
      'Email-verified registration, Google OAuth 2.0 sign-in, and multi-factor authentication via Spring Security.',
      'Configurable share links with expiry, use limits, PIN/email verification, revocation, and watermarked previews.',
    ],
    stack: ['Java', 'Spring Boot', 'Spring Security', 'Thymeleaf', 'MySQL', 'Tesseract OCR'],
    githubUrl: 'https://github.com/Rishanksingh1',
    accent: 'primary',
  },
  {
    id: 'kafka-anomaly',
    categoryLabel: 'Real-Time Telemetry',
    inspectorTag: 'System Architecture · Real-Time Telemetry',
    shortTitle: 'AI-based Anomaly Detection',
    fullTitle: 'AI-based Anomaly Detection — Live Stream Pipeline',
    icon: 'stream',
    summary:
      'Real-time Apache Kafka telemetry pipeline streaming vital signals for sub-second ML anomaly alerting.',
    cardBullets: [
      'Low-latency Kafka producer/consumer stream ingestion',
      'ML anomaly scoring across continuous vital-sign windows',
      'Live telemetry visualization & automated threshold alerts',
    ],
    cardTags: ['Apache Kafka', 'Python', 'ML'],
    stackFilters: ['python', 'cloud'],
    cliCommand: 'kafka-consumer-groups --describe --group vital-ml',
    statusText: 'Streaming · 1,420 msg/s · lag 0ms',
    pipeline: [
      { icon: 'heart-pulse', title: 'Vital Streams', subtitle: 'Live Telemetry' },
      { icon: 'stream', title: 'Apache Kafka', subtitle: 'Low-Latency Bus' },
      { icon: 'bell-ring', title: 'ML Detector', subtitle: 'Automated Alerts' },
    ],
    decisions: [
      'Engineered a high-throughput Apache Kafka telemetry bus to stream and process live patient vital signs with sub-second latency.',
      'Trained an ML anomaly scoring module to flag physiological threshold breaches across continuous sliding-window event streams.',
      'Decoupled producer/consumer topology supporting backpressure-safe telemetry ingestion and real-time stream partitioning.',
      'Built a live telemetry monitoring, visualization, and automated incident alerting dashboard for immediate triage.',
    ],
    stack: ['Apache Kafka', 'Python', 'Machine Learning', 'Real-Time Streaming'],
    githubUrl: 'https://github.com/Rishanksingh1',
    accent: 'primary',
  },
  {
    id: 'cloud-sentinel',
    categoryLabel: 'AIOps Telemetry',
    inspectorTag: 'System Architecture · AIOps Telemetry',
    shortTitle: 'Cloud Sentinel',
    fullTitle: 'Cloud Sentinel — Active Fault & Recovery Monitor',
    icon: 'monitoring',
    summary:
      'Active AIOps telemetry monitor detecting service faults from live metrics and latency with sandbox recovery.',
    cardBullets: [
      'Multi-metric fault detection & page-latency anomaly tracking',
      'Low false-alarm root cause analysis on held-out experiments',
      'Automated sandbox recovery, health probes & audit logs',
    ],
    cardTags: ['Python', 'Streamlit', 'RCA'],
    stackFilters: ['python', 'cloud'],
    cliCommand: 'cloud-sentinel probe --sandbox=prod-ap-south',
    statusText: 'Healthy · 0.02% false-alarm',
    pipeline: [
      { icon: 'activity', title: 'Metrics & Latency', subtitle: 'Telemetry Ingest' },
      { icon: 'search-check', title: 'Fault Detector', subtitle: 'Low False-Alarm' },
      { icon: 'rotate-ccw', title: 'Sandbox Recovery', subtitle: 'Rollback & Audit' },
    ],
    decisions: [
      'Monitors live service metrics and page-latency telemetry to surface infrastructure faults while minimizing false alarms.',
      'Evaluated multiple fault-detection models on held-out telemetry experiments for precision, recall, and threshold stability.',
      'Automated root-cause isolation correlating latency spikes with CPU, memory, and downstream dependency health.',
      'Evidence-driven observability console exposing raw metric traces alongside automated sandbox recovery, health probes, and audit logs.',
    ],
    stack: ['Python', 'Streamlit', 'Anomaly Detection', 'Root Cause Analysis'],
    githubUrl: 'https://github.com/Rishanksingh1',
    accent: 'secondary',
  },
  {
    id: 'trikon-health',
    categoryLabel: 'TRIKON 2.0 Hackathon',
    inspectorTag: 'System Architecture · TRIKON 2.0 Hackathon',
    shortTitle: 'Edge-Cloud Health Monitor',
    fullTitle: 'Edge-Cloud Hybrid Health Monitor',
    icon: 'cloud-sync',
    summary:
      'Offline-first AI health analysis with automatic cloud synchronization for rural connectivity.',
    cardTags: ['Edge AI', 'Cloud Sync', 'Alerts'],
    stackFilters: ['python', 'cloud'],
    cliCommand: 'edge-sync status --mode=offline-first --region=rural',
    statusText: 'Synced · Edge AI ready',
    pipeline: [
      { icon: 'smartphone', title: 'Edge AI Analysis', subtitle: 'Offline Inference' },
      { icon: 'refresh-cw', title: 'Auto Sync Engine', subtitle: 'Reconnect Trigger' },
      { icon: 'stethoscope', title: 'Remote Support', subtitle: 'Rural Alerts' },
    ],
    decisions: [
      'Enabled offline AI-based health analysis with automatic cloud synchronization once connectivity returns.',
      'Designed to deliver real-time alerts and remote healthcare support in rural and low-connectivity areas.',
      'Collaborated with a team under mentorship to ship a working prototype within the hackathon timeframe.',
    ],
    stack: ['Edge AI', 'Cloud Sync', 'Offline-First', 'Real-Time Alerts'],
    githubUrl: 'https://github.com/Rishanksingh1',
    accent: 'primary',
  },
];

export const SKILL_DOMAINS: Array<{ id: SkillDomain; label: string }> = [
  { id: 'all', label: 'All Domains' },
  { id: 'backend', label: 'Backend & Security' },
  { id: 'cloud', label: 'Cloud & Streaming' },
  { id: 'core', label: 'Core CS & Tooling' },
];

export const SKILL_LEVELS: Array<{ value: number; label: string }> = [
  { value: 0, label: 'All' },
  { value: 90, label: '90%+' },
  { value: 85, label: '85%+' },
  { value: 80, label: '80%+' },
];

export const SKILLS: SkillItem[] = [
  {
    id: 'java-spring',
    domain: 'backend',
    categoryLabel: 'Backend',
    name: 'Java & Spring Boot',
    proficiency: 92,
    description: 'REST services, Thymeleaf server rendering, and modular backend architecture.',
    accent: 'primary',
  },
  {
    id: 'aws',
    domain: 'cloud',
    categoryLabel: 'Cloud',
    name: 'Amazon Web Services (AWS)',
    proficiency: 90,
    description: 'Certified Solutions Architect Associate—resilient, cost-optimized cloud design.',
    accent: 'primary',
  },
  {
    id: 'git-maven',
    domain: 'core',
    categoryLabel: 'Tooling',
    name: 'Git, GitHub & Maven',
    proficiency: 90,
    description: 'Version control, dependency lifecycle management, and team hackathon workflows.',
    accent: 'primary',
  },
  {
    id: 'spring-security',
    domain: 'backend',
    categoryLabel: 'Security',
    name: 'Spring Security, OAuth 2.0 & MFA',
    proficiency: 88,
    description: 'AES-GCM payload encryption, token-gated sharing, and multi-factor auth flows.',
    accent: 'primary',
  },
  {
    id: 'dsa',
    domain: 'core',
    categoryLabel: 'Core CS',
    name: 'Data Structures & Algorithms',
    proficiency: 88,
    description: 'Strong problem-solving foundation in Java for algorithmic and system interviews.',
    accent: 'primary',
  },
  {
    id: 'kafka',
    domain: 'cloud',
    categoryLabel: 'Streaming',
    name: 'Apache Kafka & Real-Time Data',
    proficiency: 86,
    description: 'Low-latency event ingestion, stream processing, and automated anomaly alerting.',
    accent: 'secondary',
  },
  {
    id: 'python-aiops',
    domain: 'backend',
    categoryLabel: 'AIOps',
    name: 'Python & Anomaly Detection',
    proficiency: 85,
    description: 'AIOps fault detection, ML physiological anomaly scoring, and Streamlit dashboards.',
    accent: 'secondary',
  },
  {
    id: 'mysql',
    domain: 'backend',
    categoryLabel: 'Database',
    name: 'MySQL & Schema Design',
    proficiency: 84,
    description: 'Normalized persistence for encrypted document metadata, audit trails, and auth.',
    accent: 'primary',
  },
  {
    id: 'frontend-thymeleaf',
    domain: 'core',
    categoryLabel: 'Frontend',
    name: 'HTML, CSS & Thymeleaf',
    proficiency: 84,
    description: 'Responsive interfaces, server-side templates, and operator evidence dashboards.',
    accent: 'primary',
  },
  {
    id: 'redis-cloud',
    domain: 'cloud',
    categoryLabel: 'Cloud',
    name: 'Redis Cloud Operations',
    proficiency: 82,
    description: 'Certified Redis Associate Cloud Operator for high-throughput caching and state.',
    accent: 'primary',
  },
  {
    id: 'edge-cloud',
    domain: 'cloud',
    categoryLabel: 'Hybrid',
    name: 'Edge-Cloud Synchronization',
    proficiency: 80,
    description: 'Offline-capable health telemetry with automatic cloud reconciliation on reconnect.',
    accent: 'secondary',
  },
  {
    id: 'ocr-streamlit',
    domain: 'core',
    categoryLabel: 'Tooling',
    name: 'Tesseract OCR & Streamlit',
    proficiency: 80,
    description: 'Local document classification pipelines and rapid interactive telemetry UIs.',
    accent: 'secondary',
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'aws-saa',
    title: 'AWS Certified Solutions Architect — Associate',
    issuerLine: 'Amazon Web Services · Oct 2026 – Oct 2029',
    description:
      'Validates designing fault-tolerant, multi-AZ AWS infrastructure across VPC networking, IAM security boundaries, auto-scaling compute, and cost-optimized deployment pipelines.',
    credentialLabel: 'ID',
    credentialId: 'cad05b4b10024c38a9a5273167a72079',
    icon: 'cloud',
    accent: 'primary',
  },
  {
    id: 'aws-ccp',
    title: 'AWS Certified Cloud Practitioner',
    issuerLine: 'Amazon Web Services · Sep 2026 – Sep 2029',
    description:
      'Validates core AWS cloud infrastructure services, shared-responsibility security, cloud economics, and automated deployment governance.',
    credentialLabel: 'ID',
    credentialId: 'c60295379b7d4f32ad50e19df2cdbe6b',
    icon: 'badge-check',
    accent: 'primary',
  },
  {
    id: 'redis-operator',
    title: 'Redis Associate Cloud Operator',
    issuerLine: 'Redis · Issued Aug 2026',
    credentialLabel: 'Credential ID',
    credentialId: '192189023',
    icon: 'database',
    accent: 'secondary',
  },
];

export const EDUCATION = {
  degree: 'B.Tech, Computer Science & Engineering (AKTU)',
  institution: 'Meerut Institute of Engineering and Technology',
  graduation: 'Graduating 2027',
  cgpa: 'CGPA: 7.13 (6th Sem)',
  schools: [
    {
      label: 'Class XII (CBSE) · 2022',
      detail: 'Modern Era Public School · 80.8%',
    },
    {
      label: 'Class X (CBSE) · 2020',
      detail: 'Modern Era Public School · 88.8%',
    },
  ],
};

export const HACKATHONS: HackathonItem[] = [
  {
    id: 'trikon-2',
    title: 'TRIKON 2.0 Hackathon',
    description:
      'Built an Edge-Cloud Hybrid Health Monitoring App enabling offline AI health analysis with automatic cloud sync and real-time alerts for low-connectivity rural areas.',
  },
  {
    id: 'devgathering-2025',
    title: 'DevGathering 2K25 · 32-Hour Hackathon',
    description:
      'Delivered rapid software prototyping under a 32-hour sprint focused on collaborative engineering and problem-solving.',
  },
];
