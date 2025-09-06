import HeroSection from "../../components/hero-section";
import Newsletter from "../../components/newsletter";
import Button from "../../components/button";

export default function Contact() {
  return (
    <main>
      {/* Hero Section */}
      <HeroSection
        subtitle="Get In Touch"
        title="CONTACT US"
        description="We'd love to hear from you. Send us a message and we'll respond as soon as possible."
        backgroundColor="bg-black"
        textColor="text-white"
        buttonText="Get Directions"
        buttonLink="#contact-form"
        height="medium"
        centerContent={true}
        badge={{ text: "SUPPORT" }}
      />

      {/* Contact Form & Info */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            
            {/* Contact Form */}
            <div id="contact-form">
              <h2 className="text-2xl font-bold text-black mb-6">Send Us a Message</h2>
              <form className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="first-name" className="block text-sm font-medium text-gray-700 mb-2">
                      First Name
                    </label>
                    <input
                      type="text"
                      id="first-name"
                      name="first-name"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent"
                      placeholder="John"
                    />
                  </div>
                  <div>
                    <label htmlFor="last-name" className="block text-sm font-medium text-gray-700 mb-2">
                      Last Name
                    </label>
                    <input
                      type="text"
                      id="last-name"
                      name="last-name"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent"
                      placeholder="Doe"
                    />
                  </div>
                </div>
                
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent"
                    placeholder="john@example.com"
                  />
                </div>
                
                <div>
                  <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-2">
                    Subject
                  </label>
                  <select
                    id="subject"
                    name="subject"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent"
                  >
                    <option>General Inquiry</option>
                    <option>Product Question</option>
                    <option>Order Support</option>
                    <option>Size Guide Help</option>
                    <option>Returns & Exchanges</option>
                    <option>Partnership</option>
                  </select>
                </div>
                
                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={6}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent resize-none"
                    placeholder="Tell us how we can help you..."
                  ></textarea>
                </div>
                
                <Button
                  type="submit"
                  variant="primary"
                  color="black"
                  size="lg"
                  fullWidth
                >
                  Send Message
                </Button>
              </form>
            </div>
            
            {/* Contact Info */}
            <div className="lg:pl-8">
              <h2 className="text-2xl font-bold text-black mb-6">Get in Touch</h2>
              
              <div className="space-y-8">
                {/* Store Location */}
                <div>
                  <h3 className="text-lg font-semibold text-black mb-3 flex items-center">
                    <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    Visit Our Store
                  </h3>
                  <div className="text-gray-600 leading-relaxed">
                    <p>Small Steps Flagship Store</p>
                    <p>123 Fashion Street</p>
                    <p>Shopping District, City 12345</p>
                    <p className="mt-2 text-sm">
                      Open Monday - Saturday: 10AM - 8PM<br />
                      Sunday: 11AM - 6PM
                    </p>
                  </div>
                </div>
                
                {/* Contact Details */}
                <div>
                  <h3 className="text-lg font-semibold text-black mb-3 flex items-center">
                    <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                    Contact Details
                  </h3>
                  <div className="space-y-2 text-gray-600">
                    <p className="flex items-center">
                      <span className="font-medium">Phone:</span>
                      <span className="ml-2">+1 (555) 123-4567</span>
                    </p>
                    <p className="flex items-center">
                      <span className="font-medium">Email:</span>
                      <span className="ml-2">hello@smallsteps.com</span>
                    </p>
                    <p className="flex items-center">
                      <span className="font-medium">Support:</span>
                      <span className="ml-2">support@smallsteps.com</span>
                    </p>
                  </div>
                </div>
                
                {/* Customer Service */}
                <div>
                  <h3 className="text-lg font-semibold text-black mb-3 flex items-center">
                    <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192L5.636 18.364M12 2.25a9.75 9.75 0 11-9.75 9.75 9.75 9.75 0 019.75-9.75z" />
                    </svg>
                    Customer Service
                  </h3>
                  <div className="text-gray-600 leading-relaxed">
                    <p className="mb-2">Our customer service team is available:</p>
                    <p>Monday - Friday: 9AM - 7PM</p>
                    <p>Saturday: 10AM - 5PM</p>
                    <p>Sunday: Closed</p>
                    <p className="mt-3 text-sm">
                      Average response time: 2-4 hours
                    </p>
                  </div>
                </div>
                
                {/* FAQ Link */}
                <div className="bg-gray-50 p-6 rounded-xl">
                  <h4 className="font-semibold text-black mb-2">Need Quick Answers?</h4>
                  <p className="text-gray-600 text-sm mb-4">
                    Check out our frequently asked questions for instant help.
                  </p>
                  <Button
                    variant="outline"
                    color="black"
                    size="md"
                  >
                    View FAQ
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <Newsletter 
        backgroundColor="bg-black"
        textColor="text-white"
        showStats={true}
      />
    </main>
  );
}
