export interface ExperienceItem {
  role: string;
  company: string;
  context?: string;
  period: string;
  location: string;
  summary: string;
  highlights: string[];
}

export interface ProjectItem {
  name: string;
  tag: string;
  description: string;
  details: string[];
  url?: string;
  urlLabel?: string;
}

export interface StackGroup {
  category: string;
  items: string[];
}

export interface PillarItem {
  title: string;
  description: string;
}

export const site = {
  meta: {
    title: 'Alessandro Gregori | Cloud, Kubernetes & DevSecOps Lead',
    description:
      'Hands-on Cloud, Kubernetes & DevSecOps Lead based in Milan. Pragmatic platform architecture, security posture, and developer enablement.',
    domain: 'imgreg.dev',
    url: 'https://imgreg.dev',
  },
  hero: {
    name: 'Alessandro Gregori',
    handle: 'imgreg.dev',
    avatar: '/avatar.webp',
    avatarAlt: 'Alessandro Gregori taking a photo',
    role: 'Hands-on Cloud, Kubernetes & DevSecOps Lead',
    location: 'Milan, Italy',
    tagline:
      'I design, secure, and run cloud-native platforms on AWS and Kubernetes. I apply Occam’s razor so security protects the business without slowing teams down.',
    links: [
      { label: 'Email', href: 'mailto:alessandrogregori@duck.com', primary: true },
      { label: 'GitHub', href: 'https://github.com/nohant', external: true },
      { label: 'LinkedIn', href: 'https://www.linkedin.com/in/gregorialessandro', external: true },
    ],
  },
  about: {
    heading: 'About',
    lead: '9+ years keeping production calm across startups, scale-ups, and regulated enterprise environments, without stepping away from architecture, code, or incident response.',
    body: [
      'Currently Head of Digital & Cybersecurity at Jointly (part of Marsh), reporting to the CTO. I own production infrastructure, cloud security posture, and corporate IT/Digital operations while leading post-acquisition technical integration with Marsh.',
      'Before infrastructure, I studied Landscape Architecture at Liceo Artistico Umberto Boccioni in Milan. That artistic training stuck: good systems feel like good spaces, with clear structure, balanced trade-offs, paths of least resistance, and creative solutions instead of rigid templates.',
    ],
    pillars: [
      {
        title: 'Cloud Architecture & Efficiency',
        description:
          'Monolith-to-AWS/Kubernetes migrations, custom-metric horizontal and vertical autoscaling, and pragmatic workload rightsizing.',
      },
      {
        title: 'Pragmatic DevSecOps',
        description:
          'Integrating Wiz, Snyk, Aikido, Datadog, Wazuh SIEM, and AWS WAF into CI/CD and runtime workflows without adding developer friction.',
      },
      {
        title: 'Signal-Driven Observability',
        description:
          'Unified metrics, logs, and traces (Grafana, Loki, Tempo, Prometheus, OpenTelemetry) tuned around real team usage to curb alert fatigue.',
      },
      {
        title: 'Hands-on Leadership',
        description:
          'Coordinating cross-functional product and engineering teams, mentoring lean IT/Digital ops teams, and keeping guardrails simple.',
      },
    ] satisfies PillarItem[],
  },
  experience: {
    heading: 'Experience',
    items: [
      {
        role: 'Head of Digital & Cybersecurity',
        company: 'Jointly',
        context: 'part of Marsh',
        period: 'May 2025 – Present',
        location: 'Milan',
        summary:
          'Reporting directly to the CTO. Owning production infrastructure, cybersecurity posture, and corporate IT/Digital operations while leading a 2-person team.',
        highlights: [
          'Sole Jointly-side technical SPOC for post-merger integration with Marsh across IT, infrastructure, security, and tooling.',
          'Onboarded Wiz, Snyk, Aikido, Datadog, Wazuh SIEM, and AWS WAF into existing CI/CD and runtime pipelines.',
          'Enforced risk-proportional controls (IAM least-privilege, Zero Trust segmentation, shift-left scanning) and led VA/PT triage through remediation.',
          'Co-plan and audit annual Digital/SaaS tooling budgets alongside the CTO, cutting redundant vendors.',
        ],
      },
      {
        role: 'Head of Infrastructure',
        company: 'Jointly',
        period: 'Jan 2023 – May 2025',
        location: 'Milan',
        summary:
          'Defined the target cloud architecture and led the migration from a legacy monolith to a distributed AWS & Kubernetes platform across a 10-developer, 3-PM product organization.',
        highlights: [
          'Engineered custom-metric horizontal and vertical autoscaling and rightsized workloads to remove manual intervention during traffic peaks.',
          'Standardized Infrastructure as Code (Terraform / OpenTofu) and GitOps delivery (ArgoCD) with reusable modules and zero configuration drift.',
          'Built unified observability pipelines (Grafana, Loki, Tempo, OpenTelemetry) tailored to engineering workflows, reducing MTTD/MTTR.',
        ],
      },
      {
        role: 'DevOps Engineer',
        company: 'SIGHUP',
        period: 'Apr 2022 – Dec 2022',
        location: 'Milan',
        summary:
          'Hands-on consultancy on the open-source Kubernetes Fury Distribution ecosystem across cloud, virtualized, and bare-metal environments.',
        highlights: [
          'Maintained and extended core OSS components and cloud-native integrations of the Kubernetes Fury Distribution.',
          'Automated cluster provisioning and GitOps delivery, and supported CNCF community initiatives.',
        ],
      },
      {
        role: 'DevOps Engineer',
        company: 'Casavo',
        period: 'Sep 2019 – Mar 2022',
        location: 'Milan',
        summary:
          'Built the cloud-native foundation supporting platform growth in a fast-paced startup, moving early-stage systems to scalable architecture.',
        highlights: [
          'Designed modular, autoscaling Kubernetes infrastructure on AWS from scratch with Terraform and Ansible.',
          'Built CI/CD automation (Drone.io, Kustomize), introduced GitOps workflows, and standardized Docker-based delivery.',
        ],
      },
    ] satisfies ExperienceItem[],
    earlier: {
      period: '2012 – 2019',
      text: 'System Administrator at Beta 80 Group (c/o NTT DATA EMEA, Linux/RHEL, Solaris, DR, 24/7 enterprise ops); Application Support & IT Consultant at SORINT.lab (2I Rete Gas, Mediobanca Innovation Services); Peer Tutor at Centro Formazione Itard Lombardia; Junior SysAdmin at Arcadia-CTB.',
    },
  },
  work: {
    heading: 'Selected Work & Open Source',
    items: [
      {
        name: 'antigravity-insight',
        tag: 'Python · Open Source',
        description:
          'Zero-dependency CLI that turns local Antigravity conversation transcripts into standalone, interactive HTML usage reports covering tokens, cache hit rate, models, tool usage, active days, and hourly activity.',
        details: [
          'Runs 100% offline using only the Python 3 standard library; reads logs read-only with no raw chat text persisted in stats output.',
          'Generates a dark-theme report with quick-jump navigation, CSS-only charts, session tables, and escaped dynamic rendering.',
        ],
        url: 'https://github.com/nohant/antigravity-insight',
        urlLabel: 'View on GitHub',
      },
      {
        name: 'Kubernetes Fury Distribution',
        tag: 'Kubernetes · CNCF Ecosystem',
        description:
          'Open-source enterprise Kubernetes distribution (now SIGHUP Distribution) maintained during my time at SIGHUP, powering production clusters across cloud, virtualized, and bare-metal environments.',
        details: [
          'Extended core distribution modules across networking, logging, monitoring, and policy layers.',
          'Standardized cloud-native tooling integrations and automated cluster provisioning pipelines.',
        ],
        url: 'https://github.com/sighupio/distribution',
        urlLabel: 'View on GitHub',
      },
    ] satisfies ProjectItem[],
  },
  stack: {
    heading: 'Core Stack',
    groups: [
      {
        category: 'Cloud & Platform',
        items: ['AWS (EKS, EC2, S3, IAM, WAF)', 'Kubernetes', 'Docker', 'Linux (RHCSA)'],
      },
      {
        category: 'IaC & Delivery',
        items: ['Terraform / OpenTofu', 'ArgoCD', 'Helm', 'Kustomize', 'GitHub Actions', 'Ansible'],
      },
      {
        category: 'Observability & SRE',
        items: ['Grafana', 'Loki', 'Tempo', 'Prometheus', 'OpenTelemetry', 'Datadog'],
      },
      {
        category: 'Security & DevSecOps',
        items: ['Wiz', 'Snyk', 'Aikido', 'Wazuh SIEM', 'Zero Trust', 'VA/PT Governance'],
      },
    ] satisfies StackGroup[],
    certifications: [
      'Monitoring and Alerting with Prometheus',
      'Infrastructure and Automation with Terraform',
      'GitOps Fundamentals',
    ],
    education: {
      school: 'Liceo Artistico Umberto Boccioni',
      degree: 'High School Diploma, Landscape Architecture',
      year: '2012',
    },
    languages: [
      { name: 'Italian', level: 'Native' },
      { name: 'English', level: 'Professional working' },
    ],
  },
  contact: {
    heading: 'Get in touch',
    text: 'Always happy to talk platform architecture, pragmatic security, or interesting engineering problems.',
    email: 'alessandrogregori@duck.com',
    links: [
      { label: 'GitHub', href: 'https://github.com/nohant' },
      { label: 'LinkedIn', href: 'https://www.linkedin.com/in/gregorialessandro' },
    ],
  },
};
