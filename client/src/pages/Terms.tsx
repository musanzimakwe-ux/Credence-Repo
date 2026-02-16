export default function Terms() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 py-8">
        <div className="container">
          <h1 className="text-4xl font-bold text-gray-900">Terms of Service</h1>
          <p className="text-gray-600 mt-2">Effective Date: February 12, 2026</p>
        </div>
      </div>

      {/* Content */}
      <div className="container py-12 max-w-3xl">
        <div className="bg-white rounded-lg border border-gray-200 p-8 space-y-8">
          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">1. Acceptance of Terms</h2>
            <p className="text-gray-600">
              By accessing and using Credence ("Service"), you accept and agree to be bound by the terms and provision of this agreement. If you do not agree to abide by the above, please do not use this service.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">2. Eligibility</h2>
            <p className="text-gray-600">
              You must be at least 16 years of age to use our Service. By using Credence, you represent and warrant that you are of legal age and have the right, power, and ability to enter into this agreement.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">3. Account Responsibilities</h2>
            <ul className="space-y-2 text-gray-600 list-disc list-inside">
              <li>You are responsible for maintaining the confidentiality of your password</li>
              <li>You agree to accept responsibility for all activities that occur under your account</li>
              <li>You must notify us immediately of any unauthorized use of your account</li>
              <li>You agree not to share your account credentials with third parties</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">4. Prohibited Conduct</h2>
            <p className="text-gray-600 mb-4">You agree not to:</p>
            <ul className="space-y-2 text-gray-600 list-disc list-inside">
              <li>Create fraudulent credentials or misrepresent qualifications</li>
              <li>Engage in harassment, bullying, or abusive behavior</li>
              <li>Scrape, crawl, or automatically access our platform</li>
              <li>Infringe upon intellectual property rights</li>
              <li>Attempt to gain unauthorized access to our systems</li>
              <li>Violate any applicable laws or regulations</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">5. Fees & Payments</h2>
            <div className="space-y-4">
              <p className="text-gray-600">
                <strong>Course Fees:</strong> Credence takes a 35% commission on course revenue. Creators receive 65%.
              </p>
              <p className="text-gray-600">
                <strong>Degree Aggregation:</strong> Credence takes a 25% commission on degree aggregation fees. Institutions receive 75%.
              </p>
              <p className="text-gray-600">
                <strong>Payment Processing:</strong> All payments are processed securely by Stripe. You authorize us to charge your payment method for any fees incurred.
              </p>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">6. Refunds & Cancellation</h2>
            <p className="text-gray-600 mb-4">
              <strong>14-Day Refund Policy:</strong> In compliance with EU consumer protection law, you may request a refund within 14 days of purchase for digital courses, provided you have not accessed more than 25% of the course content.
            </p>
            <p className="text-gray-600">
              To request a refund, contact support@credenc.io with your order details.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">7. Intellectual Property Rights</h2>
            <div className="space-y-4">
              <p className="text-gray-600">
                <strong>Your Content:</strong> You retain ownership of any content you create (courses, credentials, etc.). By uploading to Credence, you grant us a non-exclusive, royalty-free license to host, display, and distribute your content on our platform.
              </p>
              <p className="text-gray-600">
                <strong>Platform IP:</strong> All Credence trademarks, logos, designs, and proprietary technology remain our exclusive property.
              </p>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">8. Third-Party Links</h2>
            <p className="text-gray-600">
              Credence may contain links to third-party websites. We are not responsible for the content, accuracy, or practices of external sites. Your use of third-party sites is at your own risk and subject to their terms.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">9. Termination</h2>
            <p className="text-gray-600 mb-4">
              <strong>By You:</strong> You may terminate your account at any time by contacting support@credenc.io.
            </p>
            <p className="text-gray-600">
              <strong>By Us:</strong> We may terminate or suspend your account immediately for violations of this agreement, including fraudulent activity, harassment, or illegal conduct.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">10. Disclaimers</h2>
            <p className="text-gray-600">
              <strong>As-Is Basis:</strong> Credence is provided "as is" without warranties of any kind, express or implied. We do not guarantee that the Service will be uninterrupted or error-free.
            </p>
            <p className="text-gray-600 mt-4">
              <strong>No Employment Guarantee:</strong> Credentials issued by Credence do not guarantee employment or job placement. Employers make independent hiring decisions.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">11. Limitation of Liability</h2>
            <p className="text-gray-600">
              To the maximum extent permitted by law, Credence shall not be liable for any indirect, incidental, special, consequential, or punitive damages. Our total liability is limited to the fees you paid in the past 12 months, or $500, whichever is greater.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">12. Indemnification</h2>
            <p className="text-gray-600">
              You agree to indemnify and hold harmless Credence from any claims, damages, losses, or expenses (including legal fees) arising from your violation of this agreement or your use of the Service.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">13. Dispute Resolution</h2>
            <p className="text-gray-600 mb-4">
              <strong>Arbitration:</strong> Any dispute shall be resolved through binding arbitration administered by JAMS, rather than in court.
            </p>
            <p className="text-gray-600">
              <strong>Class Action Waiver:</strong> You agree not to participate in class actions against Credence.
            </p>
            <p className="text-gray-600 mt-4">
              <strong>Governing Law:</strong> This agreement is governed by the laws of Delaware, USA.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">14. Severability & Entire Agreement</h2>
            <p className="text-gray-600">
              If any provision of this agreement is found to be invalid, the remaining provisions shall continue in effect. This agreement constitutes the entire agreement between you and Credence.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">15. Contact Us</h2>
            <div className="bg-gray-50 rounded-lg p-4">
              <p className="text-gray-600">
                For questions about these Terms, contact:<br/>
                Email: legal@credenc.io<br/>
                Address: Credence Inc., Delaware, USA
              </p>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
