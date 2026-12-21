import type { FeatureItem, PlanItem, StepItem } from '@/types';

export const COST_MONTHLY_CHART_DATA = [
  { month: 'May', spend: 42, forecast: 44 },
  { month: 'Jun', spend: 50, forecast: 49 },
  { month: 'Jul', spend: 46, forecast: 48 },
  { month: 'Aug', spend: 58, forecast: 55 },
  { month: 'Sep', spend: 64, forecast: 61 },
  { month: 'Oct', spend: 48.2, forecast: 61 },
];

export const SHIELD_TREND_DATA = [
  { week: 'W1', open: 86 },
  { week: 'W2', open: 79 },
  { week: 'W3', open: 74 },
  { week: 'W4', open: 78 },
  { week: 'W5', open: 69 },
  { week: 'W6', open: 64 },
  { week: 'W7', open: 60 },
  { week: 'W8', open: 58 },
];

export const COST_CAPABILITIES: FeatureItem[] = [
  {
    icon: 'layers',
    title: 'See Every Provider Together',
    description: 'Spend this month, forecast against budget, savings you could make and open alerts, all on one overview.',
  },
  {
    icon: 'eye',
    title: 'Drill Into the Detail',
    description: 'Break spend down by subscription, account or project, service and region for each provider.',
  },
  {
    icon: 'trending-up',
    title: 'Understand Trends',
    description: 'Compare month over month, spot unusual movement and see an end-of-month forecast.',
  },
  {
    icon: 'tag',
    title: 'Find Savings',
    description: 'Recommendations, reserved instance guidance and backfill opportunities highlight where to reduce waste.',
  },
  {
    icon: 'target',
    title: 'Stay Within Budget',
    description: 'Set a monthly limit for your organisation and be warned early as spend approaches it.',
  },
  {
    icon: 'receipt',
    title: 'Keep Invoices in Order',
    description: 'Import vendor invoices, keep them in one place and track billing and payment terms.',
  },
];

export const COST_CONNECT_STEPS: StepItem[] = [
  {
    number: '01',
    title: 'Choose a Provider',
    description: 'Pick Azure, AWS, Google Cloud or SAP BTP from the providers included in your plan.',
  },
  {
    number: '02',
    title: 'Grant Read-Only Access',
    description: 'Create a read-only identity in your cloud and paste the details into Mavera. Step-by-step guidance is shown for each provider.',
  },
  {
    number: '03',
    title: 'We Verify, Then Store Encrypted',
    description: 'Credentials are checked with the provider first, then stored encrypted and never shown again.',
  },
  {
    number: '04',
    title: 'Numbers Appear Within Minutes',
    description: 'The first sync can start right away, then data refreshes automatically every few hours.',
  },
];

export const SAP_MONITORS: FeatureItem[] = [
  {
    icon: 'link',
    title: 'Destinations',
    description: 'Track the connections between your SAP systems and the services they rely on, and spot failures early.',
  },
  {
    icon: 'database',
    title: 'SAP HANA',
    description: 'Follow the health of your HANA databases from one page, with issues surfaced for attention.',
  },
  {
    icon: 'arrow-right',
    title: 'Transports',
    description: 'See what is moving through your landscape and what needs a follow-up.',
  },
  {
    icon: 'shield',
    title: 'Security Notes',
    description: 'Stay aware of the SAP Security Notes that apply to your systems so patching is planned, not reactive.',
  },
];

export const SHIELD_WORKFLOW: StepItem[] = [
  {
    number: '01',
    title: 'Import Scan Results',
    description: 'Bring in scan batches so assets, systems and vulnerabilities are listed in one place.',
  },
  {
    number: '02',
    title: 'Raise Findings',
    description: 'Findings are tracked as incident tickets so every issue has an owner and a status.',
  },
  {
    number: '03',
    title: 'Plan the Fix',
    description: 'Group related work into fix plans, tracked as change tickets.',
  },
  {
    number: '04',
    title: 'Meet the Deadline',
    description: 'Deadline rules and SLA aging show what is due, at risk or overdue.',
  },
  {
    number: '05',
    title: 'Close With Evidence',
    description: 'Every action lands in the activity log for audit and reporting.',
  },
];

export const PRICING_PLANS: PlanItem[] = [
  {
    name: 'Free',
    tagline: 'Free plan with all cloud providers.',
    features: [
      'Azure, AWS, Google Cloud and SAP BTP.',
      'All Cloud Cost Monitor and Shield features.',
      'Limited-time trial period.',
      'Up to 5 team members.',
    ],
    ctaLabel: 'Start Free',
    ctaHref: 'https://maitsys.maverahq.com/',
    isExternal: true,
  },
  {
    name: 'Professional',
    tagline: 'Full platform access for a single cloud provider.',
    features: [
      '1 cloud provider of your choice.',
      'All Cloud Cost Monitor and Shield features.',
      'Managed subscription period.',
      'Up to 50 team members.',
    ],
    ctaLabel: 'Contact Us for a Quote',
    ctaHref: '/contact?topic=pricing',
    popular: true,
  },
  {
    name: 'Enterprise',
    tagline: 'All cloud providers, all features and unlimited seats.',
    features: [
      'Azure, AWS, Google Cloud and SAP BTP.',
      'All Cloud Cost Monitor and Shield features.',
      'Managed subscription period.',
      'Unlimited team members and custom roles.',
    ],
    ctaLabel: 'Contact Us for a Quote',
    ctaHref: '/contact?topic=pricing',
  },
];
