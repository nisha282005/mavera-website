import PageLayout from '@/components/layout/PageLayout';
import HeroSection from '@/components/home/HeroSection';
import ProblemSection from '@/components/home/ProblemSection';
import ModulesSection from '@/components/home/ModulesSection';
import WhyMaveraSection from '@/components/home/WhyMaveraSection';
import InvoiceDemoSection from '@/components/home/InvoiceDemoSection';
import GettingStartedSection from '@/components/home/GettingStartedSection';
import HomeFAQ from '@/components/home/HomeFAQ';
import { HOME_FAQS } from '@/data/faq';
import SavingsSection from '@/components/home/SavingsSection';

export default function HomePage() {
  return (
    <PageLayout title="Mavera — AI Cloud Intelligence Platform" description="Mavera brings cloud cost management, SAP monitoring and vulnerability operations into one platform for finance, IT and security.">
      <HeroSection />
      <div className="relative overflow-hidden bg-white">
        <ProblemSection />
        <ModulesSection />
      </div>
      <WhyMaveraSection />
      <SavingsSection />
      <InvoiceDemoSection />
      <GettingStartedSection />
      <HomeFAQ items={HOME_FAQS} />
    </PageLayout>
  );
}
