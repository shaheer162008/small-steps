import HeroSection from "../../components/hero-section";
import Newsletter from "../../components/newsletter";

export default function About() {
  return (
    <main>
      {/* Hero Section */}
      <HeroSection
        subtitle="Our Story"
        title="ABOUT US"
        description="We're passionate about creating premium footwear that combines style, comfort, and quality for every step of your journey."
        backgroundColor="bg-black"
        textColor="text-white"
        buttonText="Our Collection"
        buttonLink="/new"
        height="medium"
        centerContent={true}
        badge={{ text: "SMALL STEPS" }}
      />

      {/* About Content */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            
            {/* Content */}
            <div>
              <h2 className="text-3xl font-bold text-black mb-6">Our Mission</h2>
              <p className="text-lg text-gray-700 mb-6">
                At Small Steps, we believe that every journey begins with a single step. That&apos;s why we&apos;re dedicated to crafting premium footwear that doesn&apos;t just look good, but feels incredible and lasts for years to come.
              </p>
              <p className="text-lg text-gray-700 mb-6">
                Founded with a passion for quality and innovation, we&apos;ve made it our mission to create shoes that empower you to take on any challenge with confidence and style.
              </p>
              
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-black rounded-full"></div>
                  <span className="text-gray-700">Premium materials and craftsmanship</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-black rounded-full"></div>
                  <span className="text-gray-700">Innovative comfort technology</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-black rounded-full"></div>
                  <span className="text-gray-700">Sustainable and ethical practices</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-black rounded-full"></div>
                  <span className="text-gray-700">Customer satisfaction guarantee</span>
                </div>
              </div>
            </div>

            {/* Image */}
            <div className="relative">
              <div className="bg-gray-200 rounded-lg h-96 flex items-center justify-center">
                <span className="text-gray-500 text-lg">About Us Image</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-black mb-4">Our Values</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Everything we do is guided by our core values and commitment to excellence.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Quality */}
            <div className="text-center">
              <div className="w-16 h-16 bg-black rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-black mb-3">Quality First</h3>
              <p className="text-gray-600">
                We never compromise on quality. Every pair of shoes undergoes rigorous testing to ensure durability and comfort.
              </p>
            </div>

            {/* Innovation */}
            <div className="text-center">
              <div className="w-16 h-16 bg-black rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-black mb-3">Innovation</h3>
              <p className="text-gray-600">
                We continuously invest in research and development to bring you the latest in footwear technology.
              </p>
            </div>

            {/* Sustainability */}
            <div className="text-center">
              <div className="w-16 h-16 bg-black rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-black mb-3">Sustainability</h3>
              <p className="text-gray-600">
                We&apos;re committed to sustainable practices and reducing our environmental impact at every step.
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
