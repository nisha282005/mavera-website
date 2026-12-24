import type { FeatureItem } from '@/types';

// Content merged from CCM_Website_Design_Content_Brief.docx

export const CCM_TAGLINE = 'Monitor. Understand. Optimize. Predict. Save.';
export const CCM_CLOSING_MESSAGE =
  'Don’t just monitor your cloud bill. Understand it, optimize it, and continuously reduce it.';

export const CCM_POSITIONING = [
  'Unified cloud cost and resource visibility',
  'Identify and quantify savings opportunities',
  'Detect abnormal cost and resource behaviour',
  'Forecast future cloud spending and budget risk',
  'Track new, deleted, unused and changing resources',
  'Executive-ready daily health reports, with AI-generated summaries and recommendations',
  'Extend FinOps visibility to SAP BTP',
];

export const CCM_MODULES: FeatureItem[] = [
  { icon: 'layers', title: 'Executive Dashboard', description: 'A single cloud-health view: spend, forecast, savings, alerts, resources and an AI summary.' },
  { icon: 'trending-up', title: 'Cloud Cost Monitoring', description: 'Understand spending with daily and month-to-date cost, service and region analysis, and trends.' },
  { icon: 'tag', title: 'Savings Center', description: 'Reduce spend with reserved instance and savings plan opportunities, rightsizing, unused resources and storage optimisation.' },
  { icon: 'bell', title: 'Smart Alerts', description: 'Detect abnormal behaviour: cost spikes, savings drops, resource growth and budget risks.' },
  { icon: 'chart', title: 'Forecasting', description: 'Predict future spend with a month-end forecast and budget-overrun prediction.' },
  { icon: 'database', title: 'Resource Monitoring', description: 'Track inventory: total resources, new and deleted resources, growth and cost impact.' },
  { icon: 'receipt', title: 'Invoice Intelligence', description: 'Understand billing with invoice upload, breakdown, cost analysis and AI insights.' },
  { icon: 'sparkles', title: 'AI Executive Summary', description: 'Convert data into decisions: what happened, why, the impact and the recommended action.' },
  { icon: 'message', title: 'AI Chat', description: 'A natural-language assistant for questions about cost, savings, resources, alerts and forecasts.' },
  { icon: 'file', title: 'Daily Cloud Health Report', description: 'Operational reporting: a daily Excel or PDF report with cost, resources, alerts and savings.' },
  { icon: 'cloud', title: 'SAP BTP Monitoring', description: 'Monitor your BTP landscape: subaccounts, services, apps, SAP HANA Cloud and entitlements.' },
];

export const CCM_SAVINGS: FeatureItem[] = [
  { icon: 'check', title: 'Commitment Opportunities', description: 'Reserved Instance and Savings Plan opportunities.' },
  { icon: 'check', title: 'Rightsizing', description: 'Match resource size to what is actually used.' },
  { icon: 'check', title: 'Unused and Underused VMs', description: 'Detect virtual machines that are idle or underutilised.' },
  { icon: 'check', title: 'Disk and Snapshot Cleanup', description: 'Find unattached disks and snapshots.' },
  { icon: 'check', title: 'Idle Public IPs', description: 'Detect idle public IP addresses that are still being billed.' },
  { icon: 'check', title: 'Storage Optimisation', description: 'Reduce the cost of storage you keep.' },
  { icon: 'check', title: 'Backup Optimisation', description: 'Review backup retention and cost.' },
  { icon: 'check', title: 'CSP Discounts and Benefits', description: 'See the Maitsys CSP discount for each provider applied to your savings.' },
  { icon: 'check', title: 'Commitment and Billing Optimisation', description: 'Where applicable, optimise how you buy and are billed.' },
];

export const CCM_AI: FeatureItem[] = [
  { icon: 'sparkles', title: 'AI Executive Summary', description: 'Summarises spend, changes, risks, savings and recommendations.' },
  { icon: 'bell', title: 'Smart Cost Anomaly Detection', description: 'Learns normal spending behaviour and flags meaningful spikes or unusual trends.' },
  { icon: 'chart', title: 'AI Forecasting', description: 'Predicts future spend and potential budget overruns.' },
  { icon: 'tag', title: 'AI Savings Recommendations', description: 'Identifies optimisation opportunities such as commitments, rightsizing and unused resources.' },
  { icon: 'eye', title: 'AI Root Cause Analysis', description: 'Explains why a cost increased and identifies affected services and resources where data is available.' },
  { icon: 'message', title: 'AI Chat Assistant', description: 'Ask questions about cost, savings, resources, alerts and forecasts in plain language.' },
];

export const CCM_ALERT_TYPES = [
  'Sudden daily cost spike',
  'Unusual service or region spend increase',
  'Budget overrun risk',
  'Savings opportunity change',
  'New high-cost resource created',
  'Unusual resource-count growth',
  'Resource deleted',
  'Unused or orphan resource detected',
  'SAP BTP entitlement or consumption risk',
];

export const CCM_HEALTH_REPORT = [
  'Date and monitoring time',
  'Cloud and subscription',
  'Month-to-date and daily spend',
  'Forecasted cost',
  'Total resource count',
  'New and deleted resources',
  'Critical and warning alerts',
  'Potential savings',
  'Top cost driver',
  'AI executive summary',
  'Overall health status',
];

export const CCM_METRICS: FeatureItem[] = [
  { icon: '', title: 'Total Cloud Spend', description: 'Spend across your connected clouds.' },
  { icon: '', title: 'Potential Monthly Savings', description: 'What you could save each month.' },
  { icon: '', title: 'Annual Savings Opportunity', description: 'The yearly view of the same savings.' },
  { icon: '', title: 'Forecasted Month-End Spend', description: 'Where this month is heading.' },
  { icon: '', title: 'FinOps Health Score', description: 'A single signal of cloud financial health.' },
  { icon: '', title: 'Total Resources', description: 'Everything running in your estate.' },
  { icon: '', title: 'New Resources Today', description: 'What was created since yesterday.' },
  { icon: '', title: 'Smart Alerts', description: 'What needs attention now.' },
  { icon: '', title: 'Unused Resources', description: 'Waste you can remove.' },
  { icon: '', title: 'CSP Savings', description: 'Maitsys CSP discount benefit.' },
];

export const CCM_DIFFERENTIATORS = [
  'AI-driven FinOps intelligence',
  'Savings-first approach',
  'Smart anomaly-based alerts',
  'Cloud resource change monitoring',
  'SAP BTP resource and consumption monitoring',
  'CSP savings visibility',
  'Executive and operational reporting',
  'One unified view of cost, resources, savings and risk',
];

export const CCM_AUDIENCES: FeatureItem[] = [
  { icon: 'flag', title: 'Executive Leadership', description: 'CIO, CTO and CFO get a clear monthly picture without waiting for a report.' },
  { icon: 'trending-up', title: 'Finance and FinOps', description: 'Forecast, budget and report on cloud spend with confidence. Cloud governance teams get one source of truth.' },
  { icon: 'settings', title: 'Cloud, Infrastructure and Operations', description: 'See which services and resources drive cost and where to optimise.' },
  { icon: 'database', title: 'SAP Basis and SAP BTP Teams', description: 'Watch BTP consumption and entitlements next to everything else.' },
  { icon: 'users', title: 'CSPs and MSPs', description: 'Show customers their spend and CSP savings clearly.' },
  { icon: 'layers', title: 'Enterprises on Azure, AWS and SAP BTP', description: 'One view across the clouds you already run.' },
];

export const BTP_MONITORED: FeatureItem[] = [
  'Subaccounts',
  'Service instances and plans',
  'Cloud Foundry runtime applications',
  'SAP HANA Cloud',
  'SAP Destination service',
  'SAP Integration Suite',
  'SAP Build Apps',
  'SAP AI Core',
  'Entitlement and consumption tracking',
  'New and deleted service detection with smart alerts',
].map((title) => ({ icon: 'check', title, description: '' }));

export const CCM_EDITIONS = [
  {
    edition: 'Standard',
    core: 'Cost monitoring, Savings Center, Resource Monitoring, Reports, Invoice Monitoring',
    ai: 'Not included',
  },
  {
    edition: 'AI',
    core: 'Everything in Standard',
    ai: 'AI Executive Summary, Smart Alerts, Forecasting, AI Recommendations, AI Chat and anomaly detection',
  },
];

export const HOME_SAVINGS: FeatureItem[] = [
  { icon: 'tag', title: 'Savings-First', description: 'Reserved instance and savings plan opportunities, rightsizing, unused resources and CSP savings, quantified for you.' },
  { icon: 'sparkles', title: 'AI-Driven Insight', description: 'Executive summaries, anomaly detection, forecasting and a chat assistant that explains cost in plain language.' },
  { icon: 'file', title: 'Daily Health Report', description: 'An executive-ready Excel or PDF report with cost, resources, alerts and savings.' },
];
