"use client";

interface ButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  variant?: "primary" | "secondary" | "outline";
  size?: "sm" | "md" | "lg";
  color?: "black" | "pink" | "green" | "blue" | "red";
  disabled?: boolean;
  fullWidth?: boolean;
  loading?: boolean;
  type?: "button" | "submit" | "reset";
  className?: string;
}

const Button: React.FC<ButtonProps> = ({
  children,
  onClick,
  variant = "primary",
  size = "md",
  color = "black",
  disabled = false,
  fullWidth = false,
  loading = false,
  type = "button",
  className = "",
}) => {
  const getVariantClasses = () => {
    const baseClasses = "font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2";
    
    const colorClasses = {
      black: {
        primary: "bg-black text-white hover:bg-gray-800 focus:ring-black",
        secondary: "bg-gray-100 text-black hover:bg-gray-200 focus:ring-gray-500",
        outline: "border-2 border-black text-black hover:bg-black hover:text-white focus:ring-black"
      },
      pink: {
        primary: "bg-pink-500 text-white hover:bg-pink-600 focus:ring-pink-500",
        secondary: "bg-pink-100 text-pink-700 hover:bg-pink-200 focus:ring-pink-500",
        outline: "border-2 border-pink-500 text-pink-500 hover:bg-pink-500 hover:text-white focus:ring-pink-500"
      },
      green: {
        primary: "bg-green-600 text-white hover:bg-green-700 focus:ring-green-500",
        secondary: "bg-green-100 text-green-700 hover:bg-green-200 focus:ring-green-500",
        outline: "border-2 border-green-600 text-green-600 hover:bg-green-600 hover:text-white focus:ring-green-500"
      },
      blue: {
        primary: "bg-blue-600 text-white hover:bg-blue-700 focus:ring-blue-500",
        secondary: "bg-blue-100 text-blue-700 hover:bg-blue-200 focus:ring-blue-500",
        outline: "border-2 border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white focus:ring-blue-500"
      },
      red: {
        primary: "bg-red-600 text-white hover:bg-red-700 focus:ring-red-500",
        secondary: "bg-red-100 text-red-700 hover:bg-red-200 focus:ring-red-500",
        outline: "border-2 border-red-600 text-red-600 hover:bg-red-600 hover:text-white focus:ring-red-500"
      }
    };

    return `${baseClasses} ${colorClasses[color][variant]}`;
  };

  const getSizeClasses = () => {
    const sizeClasses = {
      sm: "px-3 py-1.5 text-sm rounded-md",
      md: "px-4 py-2 text-base rounded-lg",
      lg: "px-6 py-3 text-lg rounded-xl"
    };
    return sizeClasses[size];
  };

  const getDisabledClasses = () => {
    if (disabled || loading) {
      return "opacity-50 cursor-not-allowed";
    }
    return "hover:scale-105 active:scale-95 cursor-pointer";
  };

  const classes = `
    ${getVariantClasses()}
    ${getSizeClasses()}
    ${getDisabledClasses()}
    ${fullWidth ? "w-full" : ""}
    ${className}
  `.trim().replace(/\s+/g, ' ');

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled || loading}
      className={classes}
    >
      {loading && (
        <svg className="animate-spin -ml-1 mr-3 h-5 w-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
        </svg>
      )}
      {children}
    </button>
  );
};

export default Button;
