export interface BrandIdentity {
  companyName: string;
  shortName: string;
  positioning: string;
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
  title: string;
  description: string;
  accent: 'cyan' | 'blue' | 'purple' | 'teal';
}

export interface ServiceOffering {
  id: string;
  index: string;
  title: string;
  shortTitle: string;
  summary: string;
  deliverables: string[];
  whoItHelps: string;
}

export interface CloudServiceOffering {
  id: string;
  index: string;
  title: string;
  summary: string;
  keyFocus: string[];
}

export interface EcosystemNode {
  id: string;
  label: string;
  category: string;
  summary: string;
  controls: string[];
  x: number;
  y: number;
  accent: 'cyan' | 'blue' | 'purple';
}

/**
 * Centralized, easily editable company profile and copy for NETIUM TECHNOLOGIES LIMITED.
 */
export const NETIUM_BRAND: BrandIdentity = {
  companyName: 'NETIUM TECHNOLOGIES LIMITED',
  shortName: 'NETIUM',
  positioning: 'Cybersecurity | Cloud Advisory | Digital Protection | Technology Solutions',
  tagline: 'Cybersecurity and Cloud Advisory Solutions Built for a Safer, Smarter Digital World.',
  footerSummary:
    'Cybersecurity and cloud advisory partner helping startups and established organisations build resilient, compliant, and scalable digital operations.',
  contact: {
    company: 'Netium Technologies Limited',
    email: 'info@netiumtechnologies.com',
    phone: '0721939393',
    location: 'Applewood Adams',
  },
};

export const HERO_CONTENT = {
  headingLine1: 'SECURING YOUR',
  headingLine2: 'DIGITAL FUTURE.',
  supportingHeadline:
    'Cybersecurity and Cloud Advisory Solutions Built for a Safer, Smarter Digital World.',
  description:
    'Netium Technologies Limited is your trusted partner for cybersecurity and cloud advisory services, helping startups and established organisations navigate the digital landscape securely and efficiently.',
  primaryCta: 'EXPLORE OUR SERVICES',
  secondaryCta: 'TALK TO OUR EXPERTS',
};

export const WHO_WE_ARE_CONTENT = {
  sectionLabel: '01 · Who We Are',
  heading: 'PROTECTING WHAT POWERS YOUR BUSINESS.',
  paragraphs: [
    'The digital landscape continues to evolve rapidly, and organisations face increasing threats to their data, systems, and operations. From malicious cyberattacks to accidental human errors, every digital interaction carries risk.',
    'Netium Technologies Limited serves as your strategic partner in cybersecurity and cloud advisory, delivering practical, effective, and scalable solutions tailored to your organisation.',
    'We work with startups and established organisations alike, ensuring our clients can focus on innovation and growth while we protect what matters most.',
    'Cybersecurity is not just about protection—it is about confidence, continuity, and control. At Netium Technologies Limited, we combine technical expertise with strategic advisory to keep your digital operations secure and compliant.',
  ],
};

export const ABOUT_US_CONTENT = {
  sectionLabel: '02 · About Us',
  heading: 'BUILT TO MAKE DIGITAL DEFENSE ACCESSIBLE.',
  mission: {
    title: 'Our Mission',
    statement:
      'Our mission is to build and promote effective cyber security solutions for startups and established organisations.',
  },
  vision: {
    title: 'Our Vision',
    statement: 'Our vision is to build a safer cyber world.',
  },
  focusIntro:
    'Every advisory engagement and technical recommendation is guided by five core commitments designed to close the protection gap for growing and established teams.',
  focusItems: [
    {
      id: 'affordable-solutions',
      index: '01',
      title: 'Accessible Solutions for Startups & SMEs',
      statement: 'Develop low-cost/free cyber security solutions for startups and SMEs.',
      detail:
        'Lowering the financial barrier to essential security hygiene so early-stage teams and growing enterprises can protect critical assets from day one.',
    },
    {
      id: 'standards-advocacy',
      index: '02',
      title: 'Standards & Regulatory Adoption',
      statement: 'Advocate for the adoption of cyber security standards and regulations.',
      detail:
        'Helping leadership align operations with recognised security frameworks and privacy obligations before compliance gaps become operational risks.',
    },
    {
      id: 'risk-education',
      index: '03',
      title: 'Risk Awareness & Best Practices',
      statement: 'Educate organisations on cyber security risks and best practices.',
      detail:
        'Equipping staff, engineers, and decision-makers with clear, actionable awareness to reduce human-factor exposure across daily digital workflows.',
    },
    {
      id: 'cyber-insurance',
      index: '04',
      title: 'Affordable Cybersecurity Insurance Advocacy',
      statement: 'Advocate for affordable cybersecurity insurance for SMEs and startups.',
      detail:
        'Championing practical financial risk transfer alongside technical readiness so smaller organisations can recover with confidence.',
    },
    {
      id: 'cloud-adoption',
      index: '05',
      title: 'Cloud-Based Cybersecurity Adoption',
      statement: 'Advocate for adoption of cloud-based cybersecurity solutions.',
      detail:
        'Guiding teams toward modern, scalable cloud-native security capabilities that evolve smoothly alongside distributed workforces.',
    },
  ] satisfies FocusObjective[],
};

export const WHY_CHOOSE_ITEMS: WhyChooseItem[] = [
  {
    id: 'expertise',
    title: 'EXPERTISE',
    description: 'Experienced cybersecurity and cloud advisory specialists.',
    accent: 'cyan',
  },
  {
    id: 'cost-effective',
    title: 'COST EFFECTIVE',
    description: 'Practical solutions designed for startups and SMEs.',
    accent: 'blue',
  },
  {
    id: 'compliance-focus',
    title: 'COMPLIANCE FOCUS',
    description: 'Guidance aligned with modern standards and regulations.',
    accent: 'purple',
  },
  {
    id: 'proactive-security',
    title: 'PROACTIVE SECURITY',
    description: 'Preventing threats before they disrupt your business.',
    accent: 'teal',
  },
];

export const MAIN_SERVICES_CONTENT = {
  sectionLabel: '03 · Main Services',
  heading: 'ADVANCED CYBERSECURITY. CONFIDENT DIGITAL OPERATIONS.',
  subtitle:
    'Structured cybersecurity programmes engineered to evaluate risk, strengthen controls, educate teams, and protect business continuity.',
  services: [
    {
      id: 'strategy-roadmap',
      index: '01',
      title: 'Strategy & Roadmap Development',
      shortTitle: 'Strategy & Roadmap',
      summary:
        'Strategic cybersecurity planning aligned with your business priorities, operational risk profile, and growth stage.',
      deliverables: [
        'Risk posture baseline and executive security alignment',
        'Phased multi-quarter security investment roadmap',
        'Governance policies, roles, and practical control milestones',
      ],
      whoItHelps: 'Ideal for startups formalising security governance and established teams scaling controls.',
    },
    {
      id: 'security-audits',
      index: '02',
      title: 'Security Audits & Assessments',
      shortTitle: 'Audits & Assessments',
      summary:
        'Methodical evaluation of systems, networks, cloud configurations, and internal workflows to identify gaps before disruption occurs.',
      deliverables: [
        'Infrastructure, access, and configuration review',
        'Prioritised vulnerability and gap findings report',
        'Actionable remediation guidance tailored to engineering capacity',
      ],
      whoItHelps: 'Built for organisations preparing for growth, partner due diligence, or system upgrades.',
    },
    {
      id: 'awareness-training',
      index: '03',
      title: 'Cybersecurity Awareness Training',
      shortTitle: 'Awareness Training',
      summary:
        'Engaging, practical training designed to help teams recognise social engineering, phishing, and everyday operational hazards.',
      deliverables: [
        'Role-aware security hygiene workshops for staff and leadership',
        'Practical threat recognition for email, credentials, and remote work',
        'Clear internal reporting and incident escalation habits',
      ],
      whoItHelps: 'Essential for reducing accidental human error across distributed and hybrid teams.',
    },
    {
      id: 'mdm',
      index: '04',
      title: 'Mobile Device Management (MDM)',
      shortTitle: 'Mobile Device Management',
      summary:
        'Centralised control and policy enforcement across laptops, tablets, and mobile endpoints accessing company data.',
      deliverables: [
        'Endpoint enrolment, encryption, and screen-lock baseline policies',
        'Controlled application access and remote wipe readiness',
        'Device inventory visibility across remote and hybrid workforces',
      ],
      whoItHelps: 'Critical for teams supporting remote employees, field staff, or BYOD workflows.',
    },
    {
      id: 'encryption-privacy',
      index: '05',
      title: 'Data Encryption & Privacy Compliance',
      shortTitle: 'Encryption & Privacy',
      summary:
        'Safeguarding sensitive organisational and customer data at rest and in transit while aligning with modern privacy regulations.',
      deliverables: [
        'Data classification and sensitive information flow mapping',
        'Encryption-at-rest, transport security, and key handling advisory',
        'Privacy governance alignment with modern standards and regulations',
      ],
      whoItHelps: 'Designed for businesses handling regulated customer records, financial data, or IP.',
    },
    {
      id: 'cloud-security-resilience',
      index: '06',
      title: 'Cloud Security & Threat Resilience Advisory',
      shortTitle: 'Threat Resilience',
      summary:
        'Practical advisory on adopting cloud-based security controls, identity boundaries, and continuity practices without excessive complexity.',
      deliverables: [
        'Identity and access boundary design across cloud workloads',
        'Cloud-native security monitoring and alerting architecture guidance',
        'Proactive incident readiness and business continuity alignment',
      ],
      whoItHelps: 'Tailored for startups and SMEs transitioning into cloud-based cybersecurity operations.',
    },
  ] satisfies ServiceOffering[],
};

export const CLOUD_SERVICES_CONTENT = {
  sectionLabel: '04 · Cloud Services',
  heading: 'POWER YOUR BUSINESS WITH INTELLIGENT CLOUD SOLUTIONS.',
  description:
    'From initial readiness reviews to resilient multi-layer cloud architectures, we guide organisations through every stage of secure, cost-aware cloud adoption.',
  services: [
    {
      id: 'cloud-readiness',
      index: '01',
      title: 'Cloud Readiness Assessment',
      summary:
        'Evaluate existing infrastructure, workloads, operational skills, and security baselines to determine the right path to the cloud.',
      keyFocus: [
        'Application & workload dependency discovery',
        'Security, compliance & latency readiness review',
        'Clear go/no-go technical readiness report',
      ],
    },
    {
      id: 'cloud-strategy',
      index: '02',
      title: 'Cloud Strategy Development',
      summary:
        'Define an actionable cloud adoption blueprint aligned with business agility, risk tolerance, and sustainable operating budgets.',
      keyFocus: [
        'Public, hybrid, or multi-cloud model selection',
        'Governance guardrails and operating model design',
        'Phased execution milestones tied to business goals',
      ],
    },
    {
      id: 'cloud-migration',
      index: '03',
      title: 'Cloud Migration Planning and Execution',
      summary:
        'Structured transition plans that move workloads, databases, and services into cloud environments while protecting continuity.',
      keyFocus: [
        'Wave planning and low-disruption cutover sequencing',
        'Pre-migration backup and rollback safeguards',
        'Post-migration validation and security verification',
      ],
    },
    {
      id: 'cloud-security-compliance',
      index: '04',
      title: 'Cloud Security and Compliance',
      summary:
        'Embed identity controls, network segmentation, encryption, and regulatory alignment directly into your cloud foundation.',
      keyFocus: [
        'Least-privilege IAM and network isolation design',
        'Continuous posture review against modern standards',
        'Audit-ready logging and data protection controls',
      ],
    },
    {
      id: 'cost-optimization',
      index: '05',
      title: 'Cost Optimization and Financial Management',
      summary:
        'Eliminate cloud waste and establish predictable spending guardrails so infrastructure scales efficiently with revenue.',
      keyFocus: [
        'Compute, storage, and licensing right-sizing review',
        'Budget thresholds, tagging, and spend accountability',
        'Cost-effective architectures tailored for startups and SMEs',
      ],
    },
    {
      id: 'cloud-architecture',
      index: '06',
      title: 'Cloud Architecture Design',
      summary:
        'Design resilient, modular cloud topologies built for high availability, clean separation of duties, and secure data flows.',
      keyFocus: [
        'Fault-tolerant network and service tier design',
        'Secure API, edge, and database boundary patterns',
        'Scalable foundations ready for future product growth',
      ],
    },
    {
      id: 'training-knowledge',
      index: '07',
      title: 'Training and Knowledge Transfer',
      summary:
        'Empower internal engineering and operations staff to manage, secure, and troubleshoot cloud platforms independently.',
      keyFocus: [
        'Hands-on architecture and security workflow walkthroughs',
        'Operational runbooks and team enablement sessions',
        'Best-practice habits for day-to-day cloud governance',
      ],
    },
    {
      id: 'vendor-selection',
      index: '08',
      title: 'Vendor Selection and Negotiation',
      summary:
        'Objective technical evaluation of cloud providers, security tooling, and service agreements to protect commercial and operational interests.',
      keyFocus: [
        'Requirement-driven provider and SaaS capability comparison',
        'SLA, data residency, and lock-in risk evaluation',
        'Support for commercial terms and licensing alignment',
      ],
    },
    {
      id: 'disaster-recovery',
      index: '09',
      title: 'Disaster Recovery and Business Continuity Planning',
      summary:
        'Prepare critical systems and data for unexpected outages with tested recovery objectives, resilient backups, and clear response plans.',
      keyFocus: [
        'Recovery time (RTO) and recovery point (RPO) planning',
        'Isolated, encrypted backup and failover strategies',
        'Actionable continuity playbooks for key business functions',
      ],
    },
  ] satisfies CloudServiceOffering[],
};

export const ECOSYSTEM_NODES: EcosystemNode[] = [
  {
    id: 'devices',
    label: 'Connected Business Devices',
    category: 'Endpoint Perimeter',
    summary:
      'Laptops, smartphones, and remote workstations authenticated through Mobile Device Management and baseline endpoint hygiene.',
    controls: ['MDM policy enforcement', 'Full-disk encryption', 'Verified device identity'],
    x: 15,
    y: 26,
    accent: 'cyan',
  },
  {
    id: 'encryption',
    label: 'Encryption & Privacy Gate',
    category: 'Data Protection Layer',
    summary:
      'Data in transit and at rest is protected through modern cryptographic transport, strict key governance, and privacy controls.',
    controls: ['TLS transport protection', 'Data-at-rest encryption', 'Privacy compliance alignment'],
    x: 38,
    y: 50,
    accent: 'blue',
  },
  {
    id: 'cloud',
    label: 'Cloud Infrastructure',
    category: 'Scalable Foundation',
    summary:
      'Segmented cloud workloads, identity boundaries, and cost-optimised compute resources configured for resilience and continuity.',
    controls: ['Least-privilege IAM', 'Network segmentation', 'Backup & disaster recovery'],
    x: 64,
    y: 24,
    accent: 'purple',
  },
  {
    id: 'monitoring',
    label: 'Security Monitoring & Threat Detection',
    category: 'Proactive Defense',
    summary:
      'Continuous visibility across access events, configuration drift, and anomalous activity helps surface risks early.',
    controls: ['Centralised audit logging', 'Anomaly & posture review', 'Proactive threat triage'],
    x: 64,
    y: 74,
    accent: 'cyan',
  },
  {
    id: 'governance',
    label: 'Protection Layers & Human Awareness',
    category: 'Resilient Operations',
    summary:
      'Security audits, strategic roadmaps, and staff awareness training unify technical safeguards with informed everyday decisions.',
    controls: ['Regular security audits', 'Awareness training', 'Standards & compliance roadmap'],
    x: 86,
    y: 48,
    accent: 'blue',
  },
];
