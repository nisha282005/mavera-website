export const MAVERA_CONFIG = {
  APP_URL: 'https://maitsys.maverahq.com/',
  FORM_ENDPOINT: '',
  CONTACT_EMAIL: '',
  CONTACT_PHONE: '',
  CONTACT_ADDRESS: '',
  CONTACT_HOURS: '',
} as const;

export const CLOUD_PROVIDERS = [
  { id: 'azure', name: 'Microsoft Azure', short: 'Azure', color: 'var(--mv-chart-azure)' },
  { id: 'aws', name: 'Amazon Web Services', short: 'AWS', color: 'var(--mv-chart-aws)' },
  { id: 'gcp', name: 'Google Cloud', short: 'Google Cloud', color: 'var(--mv-chart-gcp)' },
  { id: 'btp', name: 'SAP BTP', short: 'SAP BTP', color: 'var(--mv-chart-btp)' },
] as const;
