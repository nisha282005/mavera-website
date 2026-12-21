import type { FAQItem } from '@/types';

export const HOME_FAQS: FAQItem[] = [
  {
    question: 'Do I Need to Change Anything in My Cloud Accounts?',
    answer:
      'No. Mavera reads cost and usage data with read-only roles you grant. It never changes your resources.',
  },
  {
    question: 'Which Clouds Are Supported?',
    answer:
      'Microsoft Azure, Amazon Web Services, Google Cloud and SAP Business Technology Platform.',
  },
  {
    question: 'Can I Try It Before Buying?',
    answer:
      'Yes. The Free plan includes all cloud providers and every feature for a trial period and up to five team members.',
  },
];

export const COST_FAQS: FAQItem[] = [
  {
    question: 'Is Access Read-Only?',
    answer:
      'Yes. You grant cost and billing read roles only, and you can disconnect an account at any time to remove its stored credentials.',
  },
  {
    question: 'How Often Does Data Refresh?',
    answer:
      'Connected accounts sync automatically several times a day, and you can start the first sync as soon as you save.',
  },
  {
    question: 'Can I See Savings From Maitsys CSP Pricing?',
    answer:
      'Yes. The Maitsys CSP discount for each provider is applied to your savings view.',
  },
  {
    question: 'What Is the Difference Between Standard and AI?',
    answer:
      'Standard covers cost monitoring, Savings Center, resource monitoring, reports and invoice monitoring. AI adds the executive summary, smart alerts, forecasting, recommendations, chat and anomaly detection.',
  },
];

export const SAP_FAQS: FAQItem[] = [
  {
    question: 'Can I Limit Who Sees SAP Data?',
    answer:
      'Yes. Permissions are granular per area, such as destinations, HANA monitoring, transports and security notes.',
  },
  {
    question: 'Is SAP Monitoring Included in Every Plan?',
    answer:
      'Plans include access to the platform modules. Contact us to confirm availability for your landscape.',
  },
];

export const SHIELD_FAQS: FAQItem[] = [
  {
    question: 'What Are the Ticket Types?',
    answer: 'Incidents, service requests, problems and planned changes.',
  },
  {
    question: 'Can I See Who Did What?',
    answer: 'Yes. Shield keeps an activity log of changes made to tickets and data.',
  },
];

export const PRICING_FAQS: FAQItem[] = [
  {
    question: 'Can I Change Plan Later?',
    answer: 'Yes. Company administrators can request a change or renewal from the Subscription page.',
  },
  {
    question: 'What Happens When a Plan Expires?',
    answer: 'Access pauses until the plan is renewed or changed. Administrators are told in the app.',
  },
  {
    question: 'How Is Pricing Set?',
    answer: 'Professional and Enterprise are quoted to your needs. Contact us for details.',
  },
];

export const SECURITY_FAQS: FAQItem[] = [
  {
    question: 'Can Mavera Change My Cloud Setup?',
    answer: 'No. Access is read-only.',
  },
  {
    question: 'Who Can See My Data?',
    answer: 'Only people in your organisation, according to the roles you assign.',
  },
];
