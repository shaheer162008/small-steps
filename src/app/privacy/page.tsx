import HeroSection from "../../components/hero-section";
import Newsletter from "../../components/newsletter";

export default function Privacy() {
  return (
    <main>
      {/* Hero Section */}
      <HeroSection
        subtitle="Your Privacy Matters"
        title="PRIVACY POLICY"
        description="We are committed to protecting your privacy and ensuring the security of your personal information."
        backgroundColor="bg-black"
        textColor="text-white"
        buttonText="Contact Us"
        buttonLink="/contact"
        height="medium"
        centerContent={true}
        badge={{ text: "PRIVACY" }}
      />

      {/* Privacy Content */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="prose prose-lg max-w-none">
            
            <h2 className="text-2xl font-bold text-black mb-6">1. Information We Collect</h2>
            <p className="text-gray-700 mb-4">
              We collect information you provide directly to us, such as when you:
            </p>
            <ul className="list-disc pl-6 text-gray-700 mb-6">
              <li>Create an account or make a purchase</li>
              <li>Subscribe to our newsletter</li>
              <li>Contact customer service</li>
              <li>Participate in surveys or promotions</li>
            </ul>

            <h2 className="text-2xl font-bold text-black mb-6">2. How We Use Your Information</h2>
            <p className="text-gray-700 mb-4">
              We use the information we collect to:
            </p>
            <ul className="list-disc pl-6 text-gray-700 mb-6">
              <li>Process and fulfill your orders</li>
              <li>Communicate with you about your orders</li>
              <li>Send you marketing communications (with your consent)</li>
              <li>Improve our website and services</li>
              <li>Comply with legal obligations</li>
            </ul>

            <h2 className="text-2xl font-bold text-black mb-6">3. Information Sharing</h2>
            <p className="text-gray-700 mb-6">
              We do not sell, trade, or otherwise transfer your personal information to third parties without your consent, except as described in this policy or as required by law.
            </p>

            <h2 className="text-2xl font-bold text-black mb-6">4. Data Security</h2>
            <p className="text-gray-700 mb-6">
              We implement appropriate security measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction.
            </p>

            <h2 className="text-2xl font-bold text-black mb-6">5. Cookies and Tracking</h2>
            <p className="text-gray-700 mb-6">
              We use cookies and similar technologies to enhance your browsing experience, analyze website traffic, and personalize content. You can control cookies through your browser settings.
            </p>

            <h2 className="text-2xl font-bold text-black mb-6">6. Third-Party Services</h2>
            <p className="text-gray-700 mb-6">
              Our website may contain links to third-party websites or services. We are not responsible for the privacy practices of these third parties.
            </p>

            <h2 className="text-2xl font-bold text-black mb-6">7. Your Rights</h2>
            <p className="text-gray-700 mb-4">
              Depending on your location, you may have the right to:
            </p>
            <ul className="list-disc pl-6 text-gray-700 mb-6">
              <li>Access your personal information</li>
              <li>Correct inaccurate information</li>
              <li>Delete your personal information</li>
              <li>Object to or restrict processing</li>
              <li>Data portability</li>
            </ul>

            <h2 className="text-2xl font-bold text-black mb-6">8. Children&apos;s Privacy</h2>
            <p className="text-gray-700 mb-6">
              Our website is not intended for children under 13. We do not knowingly collect personal information from children under 13.
            </p>

            <h2 className="text-2xl font-bold text-black mb-6">9. International Transfers</h2>
            <p className="text-gray-700 mb-6">
              Your information may be transferred to and processed in countries other than your country of residence. We ensure appropriate safeguards are in place.
            </p>

            <h2 className="text-2xl font-bold text-black mb-6">10. Changes to This Policy</h2>
            <p className="text-gray-700 mb-6">
              We may update this Privacy Policy from time to time. We will notify you of any material changes by posting the new policy on this page.
            </p>

            <h2 className="text-2xl font-bold text-black mb-6">11. Contact Us</h2>
            <p className="text-gray-700 mb-6">
              If you have any questions about this Privacy Policy, please contact us through our contact page or email us at privacy@smallsteps.com.
            </p>

            <div className="bg-gray-50 p-6 rounded-lg mt-8">
              <p className="text-sm text-gray-600">
                <strong>Last Updated:</strong> September 7, 2025
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <Newsletter
        backgroundColor="bg-black"
        textColor="text-white"
      />
    </main>
  );
}
