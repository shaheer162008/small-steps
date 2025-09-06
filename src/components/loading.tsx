interface LoadingProps {
  size?: "sm" | "md" | "lg";
  color?: "black" | "pink" | "green" | "blue" | "white";
  text?: string;
  fullScreen?: boolean;
}

const Loading: React.FC<LoadingProps> = ({
  size = "md",
  color = "black",
  text = "Loading...",
  fullScreen = false
}) => {
  const getSizeClasses = () => {
    const sizeClasses = {
      sm: "h-4 w-4",
      md: "h-8 w-8",
      lg: "h-12 w-12"
    };
    return sizeClasses[size];
  };

  const getColorClasses = () => {
    const colorClasses = {
      black: "text-black",
      pink: "text-pink-500",
      green: "text-green-600",
      blue: "text-blue-600",
      white: "text-white"
    };
    return colorClasses[color];
  };

  const getTextColorClasses = () => {
    const colorClasses = {
      black: "text-black",
      pink: "text-pink-500",
      green: "text-green-600",
      blue: "text-blue-600",
      white: "text-white"
    };
    return colorClasses[color];
  };

  const spinner = (
    <div className="flex flex-col items-center space-y-3">
      <svg 
        className={`animate-spin ${getSizeClasses()} ${getColorClasses()}`} 
        xmlns="http://www.w3.org/2000/svg" 
        fill="none" 
        viewBox="0 0 24 24"
      >
        <circle 
          className="opacity-25" 
          cx="12" 
          cy="12" 
          r="10" 
          stroke="currentColor" 
          strokeWidth="4"
        ></circle>
        <path 
          className="opacity-75" 
          fill="currentColor" 
          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
        ></path>
      </svg>
      {text && (
        <p className={`text-sm font-medium ${getTextColorClasses()}`}>
          {text}
        </p>
      )}
    </div>
  );

  if (fullScreen) {
    return (
      <div className="fixed inset-0 bg-white bg-opacity-80 backdrop-blur-sm flex items-center justify-center z-50">
        {spinner}
      </div>
    );
  }

  return (
    <div className="flex items-center justify-center py-8">
      {spinner}
    </div>
  );
};

export default Loading;
