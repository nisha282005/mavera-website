import type { NavLinkItem } from '@/types';

export const PRODUCT_LINKS: NavLinkItem[] = [
  {
    label: 'Cloud Cost Monitor',
    to: '/cloud-cost-monitor',
    description: 'Spend, budgets and savings',
  },
  {
    label: 'SAP Monitoring',
    to: '/sap-monitoring',
    description: 'Destinations, SAP HANA, transports',
  },
  {
    label: 'Shield',
    to: '/shield',
    description: 'Vulnerability operations',
  },
];

export const MAIN_NAV_LINKS: NavLinkItem[] = [
  { label: 'Security', to: '/security' },
  { label: 'Contact', to: '/contact' },
];
