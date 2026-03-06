import React from 'react';

const LoadingScreen: React.FC = () => {
  return (
    <div className="fixed inset-0 bg-white flex items-center justify-center z-[100]">
      <div className="relative w-12 h-12">
        {/* Background circle */}
        <div className="absolute inset-0 border-4 border-[#F3F3F3] rounded-full"></div>
        {/* Spinning blue part */}
        <div className="absolute inset-0 border-4 border-transparent border-t-[#276EF1] rounded-full animate-spin"></div>
      </div>
    </div>
  );
};

export default LoadingScreen;
