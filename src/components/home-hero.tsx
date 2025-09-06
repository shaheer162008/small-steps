import React from "react";
import HeroSection from "../components/hero-section";

const HomeHero: React.FC = () => {
  return (
    <HeroSection
      subtitle="Welcome to Small Steps"
      title="STEP WITH CONFIDENCE"
      description="Discover our premium collection of footwear designed for comfort, style, and durability. Every step matters, make yours count."
      backgroundColor="bg-black"
      textColor="text-white"
      buttonText="Explore Collection"
      buttonLink="/new"
      height="large"
      centerContent={true}
      badge={{
        text: "New Season Collection",
        icon: "🔥"
      }}
      customContent={
        <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-8 text-sm text-gray-300">
          <div className="flex items-center space-x-2">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
            </svg>
            <span>Free Shipping</span>
          </div>
          <div className="flex items-center space-x-2">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
            </svg>
            <span>30-Day Returns</span>
          </div>
          <div className="flex items-center space-x-2">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span>Quality Guarantee</span>
          </div>
        </div>
      }
    />
  );
};

export default HomeHero;
