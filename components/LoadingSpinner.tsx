
import React from 'react';

interface LoadingSpinnerProps {
    message: string;
}

const LoadingSpinner: React.FC<LoadingSpinnerProps> = ({ message }) => {
  return (
    <div className="flex flex-col items-center justify-center p-8 text-center">
      <div className="w-16 h-16 border-4 border-t-indigo-500 border-gray-200 rounded-full animate-spin mb-6"></div>
      <h2 className="text-2xl font-semibold text-gray-700">{message}</h2>
      <p className="text-gray-500 mt-2">しばらくお待ちください...</p>
    </div>
  );
};

export default LoadingSpinner;