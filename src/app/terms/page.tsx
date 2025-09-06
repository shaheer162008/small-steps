import HeroSection from "../../components/hero-section";
import Newsletter from "../../components/newsletter";

export default function Terms() {
  return (
    <main>
      {/* Hero Section */}
      <HeroSection
        subtitle="Legal Information"
        title="TERMS & CONDITIONS"
        description="Please read these terms and conditions carefully before using our website and services."
        backgroundColor="bg-black"
        textColor="text-white"
        buttonText="Contact Support"
        buttonLink="/contact"
        height="medium"
        centerContent={true}
        badge={{ text: "LEGAL" }}
      />

      {/* Terms Content */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="prose prose-lg max-w-none">
            
            <h2 className="text-2xl font-bold text-black mb-6">1. Acceptance of Terms</h2>
            <p className="text-gray-700 mb-6">
              By accessing and using the Small Steps website, you accept and agree to be bound by the terms and provision of this agreement.
            </p>

            <h2 className="text-2xl font-bold text-black mb-6">2. Product Information</h2>
            <p className="text-gray-700 mb-6">
              We strive to provide accurate product descriptions, images, and pricing. However, we cannot guarantee that all information is completely accurate, complete, or current.
            </p>

            <h2 className="text-2xl font-bold text-black mb-6">3. Orders and Payment</h2>
            <p className="text-gray-700 mb-4">
              When you place an order, you agree to provide accurate and complete information. We reserve the right to:
            </p>
            <ul className="list-disc pl-6 text-gray-700 mb-6">
              <li>Refuse or cancel any order for any reason</li>
              <li>Limit quantities of products</li>
              <li>Verify information before processing orders</li>
            </ul>

            <h2 className="text-2xl font-bold text-black mb-6">4. Shipping and Delivery</h2>
            <p className="text-gray-700 mb-6">
              Shipping times are estimates and may vary. We are not responsible for delays caused by shipping carriers or events beyond our control.
            </p>

            <h2 className="text-2xl font-bold text-black mb-6">5. Returns and Exchanges</h2>
            <p className="text-gray-700 mb-6">
              We offer a 30-day return policy for unworn items in original packaging. Return shipping costs may apply unless the return is due to our error.
            </p>

            <h2 className="text-2xl font-bold text-black mb-6">6. Intellectual Property</h2>
            <p className="text-gray-700 mb-6">
              All content on this website, including designs, text, graphics, and logos, is the property of Small Steps and is protected by copyright laws.
            </p>

            <h2 className="text-2xl font-bold text-black mb-6">7. Limitation of Liability</h2>
            <p className="text-gray-700 mb-6">
              Small Steps shall not be liable for any direct, indirect, incidental, or consequential damages arising from the use of our products or website.
            </p>

            <h2 className="text-2xl font-bold text-black mb-6">8. Privacy Policy</h2>
            <p className="text-gray-700 mb-6">
              Your privacy is important to us. Please review our Privacy Policy to understand how we collect, use, and protect your information.
            </p>

            <h2 className="text-2xl font-bold text-black mb-6">9. Changes to Terms</h2>
            <p className="text-gray-700 mb-6">
              We reserve the right to modify these terms at any time. Changes will be effective immediately upon posting on our website.
            </p>

            <h2 className="text-2xl font-bold text-black mb-6">10. Contact Information</h2>
            <p className="text-gray-700 mb-6">
              If you have any questions about these Terms and Conditions, please contact us through our contact page.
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
