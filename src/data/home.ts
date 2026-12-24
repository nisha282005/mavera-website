import type { FeatureItem, ModuleSummary, ProblemCard, StepItem } from '@/types';

export const HOME_HERO = {
  eyebrow: 'AI Cloud Intelligence Platform',
  titleStart: 'One place to see, control and protect ',
  titleAccent: 'your cloud and SAP estate.',
  lead: 'Mavera brings cloud cost management, SAP monitoring and vulnerability operations into a single platform, so finance, IT and security work from the same facts.',
};

export const HOME_PROBLEMS: ProblemCard[] = [
  {
    id: 'spend',
    title: 'Spend Nobody Can Explain',
    description:
      'Bills arrive from several providers in different formats, and it takes days to see which service or team drove a change.',
  },
  {
    id: 'silos',
    title: 'Systems Watched in Silos',
    description:
      'SAP health, transports and SAP Security Notes live in separate tools, so issues are found by users instead of by IT.',
  },
  {
    id: 'vulns',
    title: 'Vulnerabilities Without an Owner',
    description:
      'Scan results sit in spreadsheets with no deadline, ticket or audit trail, and fixes slip.',
  },
];

export const HOME_MODULES: ModuleSummary[] = [
  {
    id: 'cost',
    title: 'Cloud Cost Monitor',
    description:
      'Track, analyze and optimize spend across Microsoft Azure, AWS, Google Cloud and SAP BTP, with budgets, alerts and savings recommendations.',
    to: '/cloud-cost-monitor',
    icon: 'layers',
  },
  {
    id: 'sap',
    title: 'SAP Monitoring',
    description:
      'Keep destinations, SAP HANA, transports and SAP Security Notes under continuous watch from one console.',
    to: '/sap-monitoring',
    icon: 'database',
  },
  {
    id: 'shield',
    title: 'Shield Vulnerability Operations',
    description:
      'Turn scan findings into tracked incidents, fix plans and service desk tickets with deadlines, SLA aging and full audit history.',
    to: '/shield',
    icon: 'shield',
  },
];

export const WHY_MAVERA_ITEMS: FeatureItem[] = [
  {
    icon: 'layers',
    title: 'Multi-Cloud by Design',
    description: 'One view across four cloud providers instead of four consoles and four invoices.',
  },
  {
    icon: 'target',
    title: 'Built for Action',
    description: 'Every figure links to the page behind it. Every alert tells you where to go next.',
  },
  {
    icon: 'users',
    title: 'Role-Based for Every Team',
    description: 'Finance sees spend, SAP Basis sees systems, security sees findings, each with the right access.',
  },
  {
    icon: 'rocket',
    title: 'Fast to Start',
    description: 'A guided setup takes you from sign-up to a working dashboard in minutes.',
  },
  {
    icon: 'lock',
    title: 'Secure by Default',
    description: 'Read-only cloud access, encrypted credentials and strong sign-in controls.',
  },
  {
    icon: 'trending-up',
    title: 'Grows With You',
    description: 'Start with the clouds and systems you have today and add more as your estate grows.',
  },
];

export const GETTING_STARTED_STEPS: StepItem[] = [
  {
    number: '01',
    title: 'Set Up Your Company',
    description: 'Add your company name, logo and contact details.',
  },
  {
    number: '02',
    title: 'Invite Your Team',
    description: 'Add people by work email and assign the role that fits their job.',
  },
  {
    number: '03',
    title: 'Connect Your Clouds',
    description: 'Link Azure, AWS, Google Cloud or SAP BTP with read-only access.',
  },
  {
    number: '04',
    title: 'Set Your First Budget',
    description: 'Choose a monthly limit and who is alerted when it is approached or passed.',
  },
];
