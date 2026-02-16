export default function Privacy() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 py-8">
        <div className="container">
          <h1 className="text-4xl font-bold text-gray-900">Privacy Policy</h1>
          <p className="text-gray-600 mt-2">Effective Date: February 12, 2026</p>
        </div>
      </div>

      {/* Content */}
      <div className="container py-12 max-w-3xl">
        <div className="bg-white rounded-lg border border-gray-200 p-8 space-y-8">
          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">1. Introduction</h2>
            <p className="text-gray-600 mb-4">
              Credence ("we," "us," "our," or "Company") is committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website and use our services.
            </p>
            <p className="text-gray-600">
              Please read this Privacy Policy carefully. If you do not agree with our policies and practices, please do not use our services.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">2. Data Controller</h2>
            <p className="text-gray-600">
              <strong>Credence Inc.</strong> (Delaware, USA) is the primary data controller for your personal information. We may also operate through regional entities to comply with local laws.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">3. What Information We Collect</h2>
            <div className="space-y-4">
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">Account Information</h3>
                <p className="text-gray-600">Name, email address, phone number, professional history, and profile information.</p>
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">Learning Activity</h3>
                <p className="text-gray-600">Courses completed, assessments taken, time spent on platform, and learning progress.</p>
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">Credential Data</h3>
                <p className="text-gray-600">Credential issuance records, verification logs, and blockchain transaction hashes.</p>
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">Payment Information</h3>
                <p className="text-gray-600">Payment method, transaction history, and billing address (processed securely by Stripe).</p>
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">Usage Analytics</h3>
                <p className="text-gray-600">Page views, clicks, session duration, device type, and IP address (via cookies and analytics tools).</p>
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">4. How We Use Your Information</h2>
            <ul className="space-y-2 text-gray-600 list-disc list-inside">
              <li>Provide and improve our services</li>
              <li>Issue and manage digital credentials</li>
              <li>Facilitate networking and job matching</li>
              <li>Process payments and manage subscriptions</li>
              <li>Send service updates and marketing communications (with your consent)</li>
              <li>Prevent fraud and ensure platform security</li>
              <li>Comply with legal obligations</li>
              <li>Improve AI models using anonymized data</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">5. Legal Basis for Processing (GDPR)</h2>
            <p className="text-gray-600 mb-4">We process your data based on:</p>
            <ul className="space-y-2 text-gray-600 list-disc list-inside">
              <li><strong>Contract:</strong> To fulfill our agreement with you</li>
              <li><strong>Legitimate Interests:</strong> To improve our services and prevent fraud</li>
              <li><strong>Consent:</strong> For marketing communications and optional analytics</li>
              <li><strong>Legal Obligation:</strong> To comply with laws and regulations</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">6. Data Sharing</h2>
            <div className="space-y-4">
              <p className="text-gray-600">We may share your information with:</p>
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">Institutions & Employers</h3>
                <p className="text-gray-600">Only with your explicit consent for credential verification or job applications.</p>
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">Service Providers</h3>
                <p className="text-gray-600">AWS, Stripe, blockchain nodes, and analytics providers (all under data processing agreements).</p>
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">Legal Authorities</h3>
                <p className="text-gray-600">If required by law or to protect our rights and safety.</p>
              </div>
              <p className="text-gray-600 font-semibold">We do NOT sell your personal data.</p>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">7. International Data Transfers</h2>
            <p className="text-gray-600">
              Your data may be transferred to and stored in the United States and other countries. We implement Standard Contractual Clauses (SCCs) to ensure GDPR-compliant transfers.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">8. Data Retention</h2>
            <ul className="space-y-2 text-gray-600 list-disc list-inside">
              <li><strong>Account Data:</strong> Retained until you request deletion</li>
              <li><strong>Credentials:</strong> Permanent (immutable on blockchain) but can be revoked</li>
              <li><strong>Logs:</strong> Retained for 24 months for security and compliance</li>
              <li><strong>Payment Records:</strong> Retained for 7 years (tax/legal requirement)</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">9. Your Rights</h2>
            <p className="text-gray-600 mb-4">You have the right to:</p>
            <ul className="space-y-2 text-gray-600 list-disc list-inside">
              <li><strong>Access:</strong> Request a copy of your personal data</li>
              <li><strong>Rectification:</strong> Correct inaccurate information</li>
              <li><strong>Erasure:</strong> Request deletion (subject to legal obligations)</li>
              <li><strong>Portability:</strong> Receive your data in a portable format</li>
              <li><strong>Restriction:</strong> Limit how we use your data</li>
              <li><strong>Objection:</strong> Opt out of marketing and certain processing</li>
            </ul>
            <p className="text-gray-600 mt-4">To exercise these rights, contact us at privacy@credenc.io.</p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">10. Security</h2>
            <p className="text-gray-600">
              We implement industry-standard security measures including encryption, access controls, and regular security audits. However, no method of transmission over the Internet is 100% secure.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">11. Children's Privacy</h2>
            <p className="text-gray-600">
              Our services are not intended for users under 16 years of age. We do not knowingly collect data from children. If we become aware of such collection, we will delete it immediately.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">12. Changes to This Policy</h2>
            <p className="text-gray-600">
              We may update this Privacy Policy periodically. We will notify you of material changes via email or by posting a notice on our website.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">13. Contact Us</h2>
            <div className="bg-gray-50 rounded-lg p-4">
              <p className="text-gray-600">
                <strong>Data Protection Officer:</strong><br/>
                Email: privacy@credenc.io<br/>
                Address: Credence Inc., Delaware, USA
              </p>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
