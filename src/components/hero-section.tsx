import React from "react";

interface HeroSectionProps {
  title: string;
  subtitle?: string;
  description?: string;
  backgroundImage?: string;
  backgroundColor?: string;
  textColor?: string;
  buttonText?: string;
  buttonLink?: string;
  showButton?: boolean;
  centerContent?: boolean;
  height?: "small" | "medium" | "large" | "full";
  overlay?: boolean;
  badge?: {
    text: string;
    icon?: string;
  };
  customContent?: React.ReactNode;
}

const HeroSection: React.FC<HeroSectionProps> = ({
  title,
  subtitle,
  description,
  backgroundImage,
  backgroundColor = "bg-gray-50",
  textColor = "text-black",
  buttonText = "Shop Now",
  buttonLink = "/",
  showButton = true,
  centerContent = true,
  height = "medium",
  overlay = false,
  badge,
  customContent,
}) => {
  const heightClasses = {
    small: "py-12 md:py-16",
    medium: "py-16 md:py-24",
    large: "py-24 md:py-32",
    full: "min-h-screen flex items-center",
  };

  return (
    <section
      className={`relative ${backgroundColor} ${heightClasses[height]}`}
    >
      {/* Overlay */}
      {overlay && backgroundImage && (
        <div className="absolute inset-0 bg-black bg-opacity-40"></div>
      )}

      {/* Content Container */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          className={`${
            centerContent ? "text-center" : "text-left"
          } max-w-4xl ${centerContent ? "mx-auto" : ""}`}
        >
          {/* Badge */}
          {badge && (
            <div
              className={`inline-flex items-center space-x-2 bg-black text-white px-4 py-2 rounded-full text-sm font-medium mb-6 ${
                centerContent ? "justify-center" : ""
              }`}
            >
              {badge.icon && <span>{badge.icon}</span>}
              <span>{badge.text}</span>
            </div>
          )}

          {/* Subtitle */}
          {subtitle && (
            <p
              className={`text-sm md:text-base font-medium ${textColor} opacity-80 mb-2 tracking-wide uppercase`}
            >
              {subtitle}
            </p>
          )}

          {/* Main Title */}
          <h1
            className={`text-3xl md:text-5xl lg:text-6xl font-bold ${textColor} mb-6 leading-tight`}
          >
            {title}
          </h1>

          {/* Description */}
          {description && (
            <p
              className={`text-lg md:text-xl ${textColor} opacity-80 mb-8 max-w-2xl ${
                centerContent ? "mx-auto" : ""
              } leading-relaxed`}
            >
              {description}
            </p>
          )}

          {/* Custom Content */}
          {customContent && <div className="mb-8">{customContent}</div>}

          {/* Button */}
          {showButton && (
            <div className={centerContent ? "flex justify-center" : ""}>
              <a
                href={buttonLink}
                className="inline-flex items-center bg-black text-white px-8 py-4 rounded-full font-medium text-lg hover:bg-gray-800 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
              >
                {buttonText}
                <svg
                  className="ml-2 w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M17 8l4 4m0 0l-4 4m4-4H3"
                  />
                </svg>
              </a>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
