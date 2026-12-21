import { lazy, Suspense } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import HomePage from '@/pages/HomePage';

// Every page except the landing page is loaded on demand, so the first visit downloads far less JavaScript.
const CloudCostMonitorPage = lazy(() => import('@/pages/CloudCostMonitorPage'));
const SAPMonitoringPage = lazy(() => import('@/pages/SAPMonitoringPage'));
const ShieldPage = lazy(() => import('@/pages/ShieldPage'));
const PricingPage = lazy(() => import('@/pages/PricingPage'));
const SecurityPage = lazy(() => import('@/pages/SecurityPage'));
const ContactPage = lazy(() => import('@/pages/ContactPage'));
const PrivacyPolicyPage = lazy(() => import('@/pages/PrivacyPolicyPage'));
const TermsConditionsPage = lazy(() => import('@/pages/TermsConditionsPage'));

export default function App() {
  return (
    // reducedMotion="user": Framer Motion animations respect the visitor's prefers-reduced-motion setting.
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <Suspense fallback={<div className="min-h-screen bg-white" aria-hidden="true" />}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/cloud-cost-monitor" element={<CloudCostMonitorPage />} />
            <Route path="/sap-monitoring" element={<SAPMonitoringPage />} />
            <Route path="/shield" element={<ShieldPage />} />
            <Route path="/pricing" element={<PricingPage />} />
            <Route path="/security" element={<SecurityPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
            <Route path="/terms-and-conditions" element={<TermsConditionsPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Suspense>
      </BrowserRouter>
    </MotionConfig>
  );
}
