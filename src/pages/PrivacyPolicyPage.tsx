import LegalLayout from '@/components/common/LegalLayout';

export default function PrivacyPolicyPage() {
  return (
    <LegalLayout
      pageTitle="Privacy Policy — CCM – Cloud Cost Monitor | Mavera"
      product="CCM – Cloud Cost Monitor"
      title="Privacy"
      accent="Policy"
      dates="Effective Date: [DD Month YYYY] | Last Updated: [DD Month YYYY]"
    >
<div className="space-y-12 leading-relaxed text-mv-text-muted">
            <section>
              <h2>1. About This Privacy Policy</h2>
              <p className="mt-3">
                This Privacy Policy explains how [MAITSYS LEGAL ENTITY NAME] (“Maitsys”, “we”, “us”
                or “our”) collects, uses, stores, protects and shares information when you visit the
                CCM website, create or use a CCM account, request a demonstration, contact us, or
                use CCM services.
              </p>
            </section>

            <section>
              <h2>2. Information We May Collect</h2>
              <ul className="mt-3 list-disc space-y-2 pl-5">
                <li>
                  Account information: name, business email, company, job title, phone number and
                  login details.
                </li>
                <li>
                  Cloud information: provider, subscription/account identifiers, resource metadata,
                  service names, regions, usage and billing information needed to provide CCM.
                </li>
                <li>Support information: enquiries, requests, feedback and correspondence.</li>
                <li>
                  Technical information: IP address, browser/device information, operating system,
                  timestamps, logs and application usage.
                </li>
                <li>
                  Subscription information: plan and billing status; payment details may be processed
                  by our payment provider.
                </li>
                <li>
                  Information voluntarily submitted through CCM forms, reports or features.
                </li>
              </ul>
            </section>

            <section>
              <h2>
                3. Cloud Credentials and Access
              </h2>
              <p className="mt-3">
                CCM may require customers to authorize access to cloud-provider accounts or APIs.
                Customers should provide only permissions required for the selected functionality.
                Where supported, CCM should use secure credential storage, encryption and
                least-privilege access. Customers remain responsible for ensuring that credentials
                and permissions are appropriately authorized.
              </p>
            </section>

            <section>
              <h2>4. How We Use Information</h2>
              <ul className="mt-3 list-disc space-y-2 pl-5">
                <li>Provide and maintain CCM.</li>
                <li>
                  Monitor and analyze cloud costs, resources, usage and savings opportunities.
                </li>
                <li>Generate dashboards, forecasts, reports, alerts and AI insights.</li>
                <li>Provide support and respond to enquiries.</li>
                <li>Authenticate users and maintain security.</li>
                <li>Detect and prevent fraud, abuse and security incidents.</li>
                <li>Improve CCM functionality and user experience.</li>
                <li>Send service or marketing communications where permitted.</li>
              </ul>
            </section>

            <section>
              <h2>5. AI Features</h2>
              <p className="mt-3">
                CCM may use AI or machine-learning services to generate executive summaries,
                forecasts, anomaly detection, recommendations and natural-language responses. AI
                outputs may not always be accurate or complete and should be validated before
                material financial or operational decisions are taken.
              </p>
            </section>

            <section>
              <h2>6. Data Protection</h2>
              <p className="mt-3">
                Where applicable, we process personal data based on consent, contract, legal
                obligations, legitimate interests or another lawful basis. For India, CCM should be
                operated in accordance with applicable requirements of the Digital Personal Data
                Protection Act, 2023 and Digital Personal Data Protection Rules, 2025, including
                applicable phased commencement dates.
              </p>
            </section>

            <section>
              <h2>7. Sharing of Information</h2>
              <ul className="mt-3 list-disc space-y-2 pl-5">
                <li>
                  Service providers supporting hosting, authentication, analytics, communications,
                  AI and support.
                </li>
                <li>
                  Cloud providers and integrations when required for requested functionality.
                </li>
                <li>Professional advisers and auditors where reasonably required.</li>
                <li>Authorities where legally required.</li>
                <li>Transaction parties in a merger, acquisition or restructuring.</li>
              </ul>
              <p className="mt-3">
                We do not sell personal information for monetary consideration.
              </p>
            </section>

            <section>
              <h2>8. Data Retention</h2>
              <p className="mt-3">
                We retain information only as reasonably necessary to provide services, meet
                contractual requirements, maintain security, resolve disputes and comply with legal
                obligations. Specific retention periods should be defined in CCM&apos;s
                data-retention schedule and customer agreements.
              </p>
            </section>

            <section>
              <h2>9. Security</h2>
              <p className="mt-3">
                We use reasonable technical and organizational safeguards appropriate to the
                information, which may include encryption, access controls, authentication, logging,
                monitoring, backup controls and secure development practices. No internet service
                can guarantee absolute security.
              </p>
            </section>

            <section>
              <h2>10. International Transfers</h2>
              <p className="mt-3">
                CCM may use infrastructure and service providers located in other countries. Where
                applicable, appropriate safeguards will be used in accordance with applicable law.
              </p>
            </section>

            <section>
              <h2>11. Cookies</h2>
              <p className="mt-3">
                CCM may use essential cookies for authentication, security and functionality.
                Optional analytics or marketing technologies, if used, should be described in a
                separate cookie notice.
              </p>
            </section>

            <section>
              <h2>12. Your Rights</h2>
              <p className="mt-3">
                Depending on applicable law, individuals may have rights concerning access,
                correction, deletion, withdrawal of consent and grievance/complaint handling.
                Requests may be submitted through the contact details below.
              </p>
            </section>

            <section>
              <h2>13. Changes</h2>
              <p className="mt-3">
                We may update this Privacy Policy from time to time. The updated version will be
                posted with a revised effective date.
              </p>
            </section>

            <section className="rounded-3xl bg-mv-surface-2 p-6 sm:p-8">
              <h2>14. Contact</h2>
              <div className="mt-3 space-y-1.5 text-mv-text">
                <p>
                  <span className="font-medium text-mv-text-muted">Privacy Contact:</span> [PRIVACY
                  CONTACT / TEAM]
                </p>
                <p>
                  <span className="font-medium text-mv-text-muted">Email:</span> [PRIVACY@MAITSYS.COM]
                </p>
                <p>
                  <span className="font-medium text-mv-text-muted">Address:</span> [LEGAL ENTITY
                  ADDRESS]
                </p>
                <p>
                  <span className="font-medium text-mv-text-muted">Website:</span> [CCM PRODUCTION URL]
                </p>
              </div>
            </section>
          </div>
    </LegalLayout>
  );
}
