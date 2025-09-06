"use client";

import React from "react";
import productsData from "../data/products.json";

interface NewsletterProps {
  backgroundColor?: string;
  textColor?: string;
  inputPlaceholder?: string;
  buttonText?: string;
  showStats?: boolean;
}

const Newsletter: React.FC<NewsletterProps> = ({
  backgroundColor = "bg-black",
  textColor = "text-white",
  inputPlaceholder = "Enter your email",
  buttonText = "Subscribe",
  showStats = true,
}) => {
  // Calculate stats from products data
  const totalProducts = productsData.products.length;
  const newProducts = productsData.products.filter(product => product.isNew).length;
  const categories = [...new Set(productsData.products.map(product => product.category))].length;

  return (
    <section className={`${backgroundColor} ${textColor} py-16`}>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h3 className="text-3xl md:text-4xl font-bold mb-4">Stay Connected</h3>
        <p className={`${textColor === 'text-white' ? 'text-gray-300' : 'text-gray-600'} mb-8 text-lg max-w-2xl mx-auto`}>
          Join our community for the latest updates, exclusive offers, and style tips delivered to your inbox.
        </p>

        {/* Stats */}
        {showStats && (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-10">
            <div className="text-center">
              <div className="text-2xl md:text-3xl font-bold mb-1">{totalProducts}+</div>
              <div className={`text-sm ${textColor === 'text-white' ? 'text-gray-400' : 'text-gray-500'}`}>
                Premium Products
              </div>
            </div>
            <div className="text-center">
              <div className="text-2xl md:text-3xl font-bold mb-1">{newProducts}</div>
              <div className={`text-sm ${textColor === 'text-white' ? 'text-gray-400' : 'text-gray-500'}`}>
                New Arrivals
              </div>
            </div>
            <div className="text-center">
              <div className="text-2xl md:text-3xl font-bold mb-1">{categories}</div>
              <div className={`text-sm ${textColor === 'text-white' ? 'text-gray-400' : 'text-gray-500'}`}>
                Categories
              </div>
            </div>
          </div>
        )}

        {/* Email Subscription */}
        <div className="max-w-lg mx-auto mb-8">
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <input
                type="email"
                placeholder={inputPlaceholder}
                className="w-full px-6 py-4 rounded-full text-black focus:outline-none focus:ring-4 focus:ring-white/20 bg-white border-0 text-base shadow-lg transition-all duration-200 placeholder-gray-500"
              />
              <div className="absolute right-4 top-1/2 transform -translate-y-1/2">
                <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
            </div>
            <button className={`${backgroundColor === 'bg-black' ? 'bg-white text-black hover:bg-gray-100 hover:shadow-xl' : 'bg-black text-white hover:bg-gray-800'} px-8 py-4 rounded-full font-semibold transition-all duration-200 whitespace-nowrap shadow-lg hover:scale-105 active:scale-95 flex items-center justify-center`}>
              {buttonText}
              <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
              </svg>
            </button>
          </div>
        </div>

        {/* Features */}
        <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-8 text-sm">
          <div className="flex items-center space-x-2">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
            </svg>
            <span>Exclusive Deals</span>
          </div>
          <div className="flex items-center space-x-2">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span>Early Access</span>
          </div>
          <div className="flex items-center space-x-2">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
            <span>No Spam Promise</span>
          </div>
        </div>

        {/* Trust Badges */}
        <div className="mt-8 pt-8 border-t border-gray-700">
          <p className={`text-xs ${textColor === 'text-white' ? 'text-gray-400' : 'text-gray-500'} mb-4`}>
            Trusted by thousands of customers worldwide
          </p>
          <div className="flex items-center justify-center space-x-6 opacity-60">
            {/* Trust badges - you can replace these with actual brand logos */}
            <div className="text-xs font-semibold tracking-wider">SECURE</div>
            <div className="w-px h-4 bg-gray-500"></div>
            <div className="text-xs font-semibold tracking-wider">VERIFIED</div>
            <div className="w-px h-4 bg-gray-500"></div>
            <div className="text-xs font-semibold tracking-wider">TRUSTED</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Newsletter;
