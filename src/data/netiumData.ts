export interface BrandIdentity {
  companyName: string;
  shortName: string;
  positioning: string;
  signatureStatement: string;
  tagline: string;
  footerSummary: string;
  contact: {
    company: string;
    email: string;
    phone: string;
    location: string;
  };
}

export interface FocusObjective {
  id: string;
  index: string;
  title: string;
  statement: string;
  detail: string;
}

export interface WhyChooseItem {
  id: string;
  index: string;
  title: string;
  description: string;
  supportingDetail: string;
  accent: 'cyan' | 'violet' | 'blue' | 'slate';
}

export interface ServiceOffering {
  id: string;
  slug: string;
  index: string;
  title: string;
  shortTitle: string;
  headline: string;
  summary: string;
  extendedOverview: string;
  deliverables: string[];
  outcomes: string[];
  whoItHelps: string;
  visualTheme: 'roadmap' | 'audit' | 'awareness' | 'mdm' | 'encryption';
}

export type CloudFocusZone =
  | 'strategy'
  | 'infrastructure'
  | 'migration'
  | 'performance'
  | 'risk'
  | 'cost'
  | 'vendor'
  | 'architecture'
  | 'governance';

export interface CloudServiceOffering {
  id: string;
  slug: string;
  index: string;
  title: string;
  zone: CloudFocusZone;
  zoneLabel: string;
  summary: string;
  extendedOverview: string;
  keyFocus: string[];
  outcomes: string[];
}

export interface CyberWorldStage {
  id: string;
  index: string;
  focusPart: 'shield' | 'endpoints' | 'encryption' | 'cloud' | 'threat';
  title: string;
  subtitle: string;
  description: string;
  safeguards: string[];
}

export const NETIUM_BRAND: BrandIdentity = {
  companyName: 'NETIUM TECHNOLOGIES LIMITED',
  shortName: 'NETIUM',
  positioning: 'Cybersecurity | Cloud Advisory | Digital Protection | Technology Solutions',
  signatureStatement: 'BEYOND DIGITAL SECURITY. INTO A SAFER FUTURE.',
  tagline: 'Intelligent Cybersecurity. Smarter Cloud Solutions. Stronger Digital Futures.',
  footerSummary:
    'Protecting businesses through accessible cybersecurity and intelligent cloud advisory solutions built for confidence, continuity, and control.',
  contact: {
    company: 'Netium Technologies Limited',
    email: 'info@netiumtechnologies.com',
    phone: '0721939393',
    location: 'Applewood Adams',
  },
};

export const HERO_CONTENT = {
  brandEyebrow: 'NETIUM TECHNOLOGIES LIMITED',
  headingLine1: 'YOUR DIGITAL WORLD.',
  headingLine2: 'OUR PRIORITY.',
  supportingHeadline:
    'Intelligent Cybersecurity. Smarter Cloud Solutions. Stronger Digital Futures.',
  description:
    'Protecting businesses through accessible cybersecurity and intelligent cloud advisory solutions.',
  primaryCta: 'EXPLORE OUR SOLUTIONS',
  secondaryCta: "LET'S TALK",
};

export const WHO_WE_ARE_CONTENT = {
  sectionLabel: '01 · Who We Are',
  heading: 'THE FUTURE IS DIGITAL. SECURITY IS ESSENTIAL.',
  leadParagraph:
    'As organisations accelerate into cloud-first operations, every connected system, device, and workflow introduces both opportunity and exposure.',
  paragraphs: [
    'Netium Technologies Limited serves as your trusted cybersecurity and cloud advisory partner—delivering practical, scalable protection for startups and established organisations alike.',
    'From reducing human-factor exposure to structuring resilient cloud infrastructure, we align technical safeguards with your business goals so your team can innovate with confidence, continuity, and control.',
  ],
};

export const ABOUT_US_CONTENT = {
  sectionLabel: '05 · Mission & Vision',
  heading: 'BEYOND DIGITAL SECURITY. INTO A SAFER FUTURE.',
  mission: {
    label: 'Our Mission',
    statement:
      'Our mission is to build and promote effective cyber security solutions for startups and established organisations.',
  },
  vision: {
    label: 'Our Vision',
    statement: 'Our vision is to build a safer cyber world.',
  },
  focusIntro:
    'Five core commitments guide our advisory work, ensuring modern security and cloud practices remain practical and attainable for growing teams.',
  focusItems: [
    {
      id: 'affordable-solutions',
      index: '01',
      title: 'Accessible Solutions for Startups & SMEs',
      statement: 'Develop low-cost/free cyber security solutions for startups and SMEs.',
      detail:
        'Removing financial barriers to foundational cyber hygiene so emerging businesses can safeguard customer trust early.',
    },
    {
      id: 'standards-advocacy',
      index: '02',
      title: 'Standards & Regulatory Alignment',
      statement: 'Advocate for the adoption of cyber security standards and regulations.',
      detail:
        'Translating regulatory frameworks into practical, clear operational steps without overwhelming engineering teams.',
    },
    {
      id: 'risk-education',
      index: '03',
      title: 'Risk Awareness & Best Practices',
      statement: 'Educate organisations on cyber security risks and best practices.',
      detail:
        'Empowering everyday decision-makers and technical teams to recognise evolving threats before incidents occur.',
    },
    {
      id: 'cyber-insurance',
      index: '04',
      title: 'Affordable Cybersecurity Insurance Advocacy',
      statement: 'Advocate for affordable cybersecurity insurance for SMEs and startups.',
      detail:
        'Promoting realistic financial resilience paired with technical readiness for startups and mid-sized firms.',
    },
    {
      id: 'cloud-adoption',
      index: '05',
      title: 'Cloud-Based Cybersecurity Adoption',
      statement: 'Advocate for adoption of cloud-based cybersecurity solutions.',
      detail:
        'Helping distributed organisations deploy agile, scalable cloud security controls that grow with operations.',
    },
  ] satisfies FocusObjective[],
};

export const WHY_CHOOSE_ITEMS: WhyChooseItem[] = [
  {
    id: 'expertise',
    index: '01',
    title: 'EXPERTISE',
    description: 'Experienced cybersecurity and cloud advisory specialists.',
    supportingDetail:
      'Deep practical knowledge spanning security governance, architectural audits, device control, and cloud transformation.',
    accent: 'cyan',
  },
  {
    id: 'cost-effectiveness',
    index: '02',
    title: 'COST EFFECTIVENESS',
    description: 'Practical solutions designed for startups and SMEs.',
    supportingDetail:
      'Disciplined security and cloud recommendations sized to your actual operational stage—maximising protection per shilling.',
    accent: 'blue',
  },
  {
    id: 'compliance-focus',
    index: '03',
    title: 'COMPLIANCE FOCUS',
    description: 'Guidance aligned with modern standards and regulations.',
    supportingDetail:
      'Structured privacy, encryption, and governance practices that prepare organisations for partner reviews and regulatory expectations.',
    accent: 'violet',
  },
  {
    id: 'proactive-security',
    index: '04',
    title: 'PROACTIVE SECURITY',
    description: 'Preventing threats before they disrupt your business.',
    supportingDetail:
      'Identifying exposures, strengthening staff habits, and hardening cloud configurations long before operational disruption strikes.',
    accent: 'slate',
  },
];

export const MAIN_SERVICES_CONTENT = {
  sectionLabel: '02 · Cybersecurity Services',
  heading: 'ARCHITECTED FOR RESILIENCE. BUILT FOR REAL TEAMS.',
  subtitle:
    'Interactive cybersecurity advisory programmes covering strategy, infrastructure assessment, human readiness, mobile endpoints, and data privacy.',
  services: [
    {
      id: 'strategy-roadmap',
      slug: 'cybersecurity-strategy-and-roadmap-development',
      index: '01',
      title: 'Cybersecurity Strategy and Roadmap Development',
      shortTitle: 'Strategy & Roadmap',
      headline: 'Align executive leadership, risk priorities, and technical milestones.',
      summary:
        'Strategic cybersecurity planning tailored to your operational stage, risk landscape, and long-term business objectives.',
      extendedOverview:
        'Security succeeds when it supports growth rather than blocking it. We work closely with founders, IT leads, and executive stakeholders to establish a clear risk baseline, prioritise high-impact controls, and sequence a realistic multi-quarter cybersecurity roadmap.',
      deliverables: [
        'Organisational risk baseline & security maturity review',
        'Prioritised multi-phase security roadmap aligned to budget',
        'Core security governance policies, roles, and escalation paths',
      ],
      outcomes: [
        'Clear visibility for leadership into top digital risks',
        'Cost-aware roadmap avoiding wasted tooling spend',
        'Consistent security governance across growing teams',
      ],
      whoItHelps:
        'Startups establishing their first formal security framework and established firms modernising governance.',
      visualTheme: 'roadmap',
    },
    {
      id: 'security-audits',
      slug: 'security-audits-and-assessments',
      index: '02',
      title: 'Security Audits and Assessments',
      shortTitle: 'Security Audits',
      headline: 'Uncover configuration gaps, access risks, and blind spots early.',
      summary:
        'Methodical evaluations of your applications, networks, cloud posture, and internal controls before threats exploit them.',
      extendedOverview:
        'Blind spots in cloud permissions, legacy configurations, or third-party integrations create silent exposure. Our security audits examine your environment systematically and deliver plain-English remediation priorities your team can execute immediately.',
      deliverables: [
        'Infrastructure, identity, and access control inspection',
        'Prioritised findings matrix ranked by operational impact',
        'Actionable remediation walkthrough with engineering teams',
      ],
      outcomes: [
        'Early identification of high-risk misconfigurations',
        'Readiness for enterprise customer or partner reviews',
        'Focused remediation plans with zero guesswork',
      ],
      whoItHelps:
        'Organisations scaling operations, onboarding enterprise clients, or validating existing defenses.',
      visualTheme: 'audit',
    },
    {
      id: 'awareness-training',
      slug: 'cybersecurity-awareness-training',
      index: '03',
      title: 'Cybersecurity Awareness Training',
      shortTitle: 'Awareness Training',
      headline: 'Turn everyday staff habits into your strongest perimeter.',
      summary:
        'Practical, engaging training programmes equipping staff to spot social engineering, credential traps, and data handling hazards.',
      extendedOverview:
        'Accidental human error remains one of the most frequent entry points for cyber disruption. We design accessible, role-relevant training sessions that build lasting security instincts across leadership, finance, operations, and engineering teams.',
      deliverables: [
        'Interactive workshops tailored to real-world workplace threats',
        'Phishing, credential hygiene, and social engineering defence',
        'Clear internal reporting habits for suspicious activity',
      ],
      outcomes: [
        'Measurably stronger everyday security awareness',
        'Reduced risk of accidental data disclosure or fraud',
        'Confident staff response when suspicious requests appear',
      ],
      whoItHelps:
        'Hybrid, remote, and office-based organisations looking to eliminate preventable human error.',
      visualTheme: 'awareness',
    },
    {
      id: 'mdm',
      slug: 'mobile-device-management',
      index: '04',
      title: 'Mobile Device Management',
      shortTitle: 'Mobile Device Management',
      headline: 'Unified control over every phone, tablet, and laptop in the field.',
      summary:
        'Centralised policy enforcement, endpoint visibility, encryption baselines, and remote protection for distributed workforces.',
      extendedOverview:
        'Modern business data lives across laptops and mobile devices well beyond traditional office walls. We architect practical Mobile Device Management (MDM) setups that protect corporate records without slowing down employee productivity.',
      deliverables: [
        'Device enrolment workflows for corporate and BYOD endpoints',
        'Enforced screen-lock, OS update, and storage encryption rules',
        'Lost-device selective wipe and access revocation procedures',
      ],
      outcomes: [
        'Protected company data on remote and mobile endpoints',
        'Faster onboarding and offboarding of staff devices',
        'Consistent security baseline across mixed hardware fleets',
      ],
      whoItHelps:
        'Teams with remote workers, travelling executives, or field staff handling sensitive records.',
      visualTheme: 'mdm',
    },
    {
      id: 'encryption-privacy',
      slug: 'data-encryption-and-privacy-compliance',
      index: '05',
      title: 'Data Encryption and Privacy Compliance',
      shortTitle: 'Encryption & Privacy',
      headline: 'Protect sensitive records at rest, in motion, and under regulation.',
      summary:
        'Cryptographic data protection and privacy governance designed to keep confidential information safe and regulatory-ready.',
      extendedOverview:
        'Protecting customer trust requires knowing where sensitive data resides, how it travels, and who can decrypt it. We help organisations design practical encryption standards and privacy compliance practices aligned with modern regulations.',
      deliverables: [
        'Sensitive data mapping and classification workflows',
        'Encryption-at-rest, TLS transport, and key handling standards',
        'Privacy governance alignment with modern regulatory rules',
      ],
      outcomes: [
        'Strong protection for customer, financial, and proprietary records',
        'Reduced exposure in the event of device loss or breach',
        'Structured alignment with modern data privacy frameworks',
      ],
      whoItHelps:
        'Businesses processing client personal data, regulated records, or proprietary intellectual property.',
      visualTheme: 'encryption',
    },
  ] satisfies ServiceOffering[],
};

export const CLOUD_SERVICES_CONTENT = {
  sectionLabel: '03 · Cloud Advisory Services',
  heading: 'INTELLIGENT CLOUD INFRASTRUCTURE. ENGINEERED FOR CLARITY.',
  description:
    'Select any of our nine cloud advisory services below to highlight its role inside the interactive cloud architecture and inspect full deliverables.',
  services: [
    {
      id: 'cloud-strategy-development',
      slug: 'cloud-strategy-development',
      index: '01',
      title: 'Cloud Strategy Development',
      zone: 'strategy',
      zoneLabel: 'Control & Strategy Plane',
      summary:
        'Define an actionable cloud adoption roadmap aligned with business agility, security obligations, and sustainable growth.',
      extendedOverview:
        'Successful cloud adoption begins with clear strategic intent. We help leadership evaluate workload suitability, establish cloud governance guardrails, and map phased execution milestones tied directly to business priorities.',
      keyFocus: [
        'Workload suitability and operating model planning',
        'Public, hybrid, or multi-cloud decision frameworks',
        'Executive roadmap balancing agility, risk, and budget',
      ],
      outcomes: [
        'Clear alignment between IT investments and business goals',
        'Predictable phased cloud rollout milestones',
      ],
    },
    {
      id: 'cloud-infrastructure-design',
      slug: 'cloud-infrastructure-design',
      index: '02',
      title: 'Cloud Infrastructure Design',
      zone: 'infrastructure',
      zoneLabel: 'Compute & Network Layer',
      summary:
        'Design resilient, segmented cloud environments built for high availability, clean network isolation, and dependable scaling.',
      extendedOverview:
        'Well-structured cloud infrastructure prevents lateral security movement and operational bottlenecks. We craft clean virtual networks, compute tiers, and storage boundaries engineered for reliability from the ground up.',
      keyFocus: [
        'Segmented VPC networking, subnets, and edge security layers',
        'High-availability compute and fault-tolerant data tiers',
        'Least-privilege identity and service account boundaries',
      ],
      outcomes: [
        'Resilient infrastructure that handles traffic growth gracefully',
        'Clean separation between public edge and internal data',
      ],
    },
    {
      id: 'migration-and-integration',
      slug: 'migration-and-integration',
      index: '03',
      title: 'Migration and Integration',
      zone: 'migration',
      zoneLabel: 'Encrypted Data Conduits',
      summary:
        'Move workloads, databases, and enterprise applications to the cloud smoothly while safeguarding business continuity.',
      extendedOverview:
        'Transitioning legacy or on-premise systems into the cloud requires careful dependency mapping and cutover discipline. We coordinate low-disruption migration waves with verified backups and seamless system integration.',
      keyFocus: [
        'Application dependency mapping and wave sequencing',
        'Encrypted data transfer and pre-cutover rollback safety',
        'Post-migration validation and system integration checks',
      ],
      outcomes: [
        'Minimal operational downtime during cloud transition',
        'Verified data integrity across newly migrated services',
      ],
    },
    {
      id: 'performance-optimization',
      slug: 'performance-optimization',
      index: '04',
      title: 'Performance Optimization',
      zone: 'performance',
      zoneLabel: 'Dynamic Scaling Ring',
      summary:
        'Eliminate latency bottlenecks, balance compute workloads, and keep digital applications responsive under peak demand.',
      extendedOverview:
        'Slow cloud workloads frustrate customers and inflate infrastructure costs. We inspect database queries, caching strategies, scaling thresholds, and network routing to keep systems fast and reliable.',
      keyFocus: [
        'Compute, memory, and database throughput profiling',
        'Auto-scaling tuning and edge caching improvements',
        'Latency reduction across distributed user regions',
      ],
      outcomes: [
        'Faster application response times for end users',
        'Stable system behaviour during traffic spikes',
      ],
    },
    {
      id: 'risk-assessment-and-mitigation',
      slug: 'risk-assessment-and-mitigation',
      index: '05',
      title: 'Risk Assessment and Mitigation',
      zone: 'risk',
      zoneLabel: 'Perimeter Defense Shield',
      summary:
        'Identify cloud misconfigurations, identity exposures, and continuity hazards before they disrupt operations.',
      extendedOverview:
        'Shared responsibility in the cloud leaves security posture squarely in your organisation’s hands. We assess IAM policies, storage permissions, backup isolation, and disaster recovery readiness to close gaps decisively.',
      keyFocus: [
        'Cloud posture review across IAM, storage, and APIs',
        'Disaster recovery (RTO/RPO) and backup resilience checks',
        'Prioritised risk mitigation playbooks for operations',
      ],
      outcomes: [
        'Clear visibility into cloud security and availability risks',
        'Stronger continuity readiness against unexpected outages',
      ],
    },
    {
      id: 'cost-optimization-strategies',
      slug: 'cost-optimization-strategies',
      index: '06',
      title: 'Cost Optimization Strategies',
      zone: 'cost',
      zoneLabel: 'Resource Efficiency Plane',
      summary:
        'Eliminate unnecessary cloud spend through right-sizing, resource tagging, and clear financial accountability.',
      extendedOverview:
        'Unchecked cloud sprawl quietly drains startup and enterprise budgets alike. We audit idle instances, storage tiers, and reservation options to deliver cost-effective cloud operations without sacrificing performance.',
      keyFocus: [
        'Compute and storage right-sizing analysis',
        'Budget alerts, cost allocation tagging, and spend guardrails',
        'Cost-effective licensing and usage commitments',
      ],
      outcomes: [
        'Predictable monthly cloud expenditure',
        'Removal of idle or oversized resource waste',
      ],
    },
    {
      id: 'vendor-selection-and-management',
      slug: 'vendor-selection-and-management',
      index: '07',
      title: 'Vendor Selection and Management',
      zone: 'vendor',
      zoneLabel: 'Partner Integration Bridge',
      summary:
        'Objective evaluation of cloud providers, security tools, and service agreements to safeguard your technical and commercial interests.',
      extendedOverview:
        'Choosing the right cloud platform or managed tooling vendor impacts your costs and lock-in risk for years. We provide impartial comparisons focused on capability fit, SLA reliability, data residency, and commercial clarity.',
      keyFocus: [
        'Requirement-led comparison of cloud providers and SaaS tools',
        'SLA, support tier, and vendor lock-in risk evaluation',
        'Commercial terms and licensing structure review',
      ],
      outcomes: [
        'Confident vendor decisions backed by technical evidence',
        'Fair service terms aligned with long-term scalability',
      ],
    },
    {
      id: 'cloud-architecture-and-implementation',
      slug: 'cloud-architecture-and-implementation',
      index: '08',
      title: 'Cloud Architecture and Implementation',
      zone: 'architecture',
      zoneLabel: 'Core Infrastructure Hub',
      summary:
        'Turn architectural blueprints into production-ready, automated, security-hardened cloud foundations.',
      extendedOverview:
        'From blueprint to live deployment, we guide engineering teams in implementing modular, repeatable cloud foundations complete with clean environments, automated safeguards, and operational documentation.',
      keyFocus: [
        'Production-grade environment setup and segmentation',
        'Repeatable configuration standards and team handover',
        'Integrated security monitoring and backup pipelines',
      ],
      outcomes: [
        'Dependable production cloud environments ready for growth',
        'Empowered internal teams through clear knowledge transfer',
      ],
    },
    {
      id: 'compliance-and-governance-solutions',
      slug: 'compliance-and-governance-solutions',
      index: '09',
      title: 'Compliance and Governance Solutions',
      zone: 'governance',
      zoneLabel: 'Audit & Continuity Vault',
      summary:
        'Embed audit logging, policy guardrails, and regulatory compliance directly into everyday cloud operations.',
      extendedOverview:
        'Staying compliant in dynamic cloud environments requires automated guardrails rather than manual spreadsheets. We establish clear governance policies, audit trails, and privacy controls aligned with modern standards.',
      keyFocus: [
        'Centralised audit logging and access accountability',
        'Policy guardrails aligned with regulatory standards',
        'Data residency, retention, and privacy governance',
      ],
      outcomes: [
        'Audit-ready cloud visibility for stakeholders and regulators',
        'Consistent policy enforcement across multiple teams',
      ],
    },
  ] satisfies CloudServiceOffering[],
};

export const CYBER_WORLD_STAGES: CyberWorldStage[] = [
  {
    id: 'stage-shield',
    index: '01',
    focusPart: 'shield',
    title: 'Central Digital Security Shield',
    subtitle: 'Core Governance & Policy Perimeter',
    description:
      'Every digital ecosystem begins with clear security strategy, risk awareness, and enforceable policies that anchor how people, devices, and cloud workloads interact.',
    safeguards: [
      'Cybersecurity Strategy & Roadmap alignment',
      'Regular Security Audits & posture verification',
      'Human-centric Cyber Awareness Training',
    ],
  },
  {
    id: 'stage-endpoints',
    index: '02',
    focusPart: 'endpoints',
    title: 'Connected Computers & Mobile Devices',
    subtitle: 'Distributed Endpoint Control',
    description:
      'Laptops, smartphones, and remote workstations connect to company systems from anywhere. Mobile Device Management enforces encryption, lock policies, and safe access.',
    safeguards: [
      'Centralised Mobile Device Management (MDM)',
      'Verified device identity & baseline hygiene',
      'Remote protection and rapid access revocation',
    ],
  },
  {
    id: 'stage-encryption',
    index: '03',
    focusPart: 'encryption',
    title: 'Network Connections & Data Encryption',
    subtitle: 'Protected Information Pathways',
    description:
      'Sensitive records travelling between endpoints and cloud platforms are wrapped in modern cryptographic encryption so intercepted traffic remains unreadable.',
    safeguards: [
      'End-to-end transport & storage encryption',
      'Strict privacy governance & data classification',
      'Protected key management practices',
    ],
  },
  {
    id: 'stage-cloud',
    index: '04',
    focusPart: 'cloud',
    title: 'Cloud Infrastructure & Continuity',
    subtitle: 'Resilient Segmented Workloads',
    description:
      'Applications and databases operate inside segmented cloud layers engineered for least-privilege access, predictable costs, and dependable disaster recovery.',
    safeguards: [
      'Segmented Cloud Infrastructure Design',
      'Identity & access boundaries across workloads',
      'Disaster recovery & business continuity planning',
    ],
  },
  {
    id: 'stage-threat',
    index: '05',
    focusPart: 'threat',
    title: 'Protection Layers & Threat Prevention',
    subtitle: 'Proactive Defense-in-Depth',
    description:
      'Layered outer safeguards intercept suspicious patterns and configuration drift before disruptions reach critical business operations.',
    safeguards: [
      'Proactive threat & misconfiguration mitigation',
      'Layered compliance & governance controls',
      'Continuous operational readiness across teams',
    ],
  },
];
