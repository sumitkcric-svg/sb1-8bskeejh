import React from 'react';
import { RefreshCw, Wifi } from 'lucide-react';

interface ErrorStateProps {
  onRetry: () => void;
}

export const ErrorState: React.FC<ErrorStateProps> = ({ onRetry }) => {
  return (
    <div className="h-screen flex items-center justify-center bg-gradient-to-br from-red-50 to-red-100 p-8">
      <div className="text-center max-w-md">
        <div className="bg-red-100 rounded-full p-4 inline-block mb-6">
          <Wifi className="h-12 w-12 text-red-600" />
        </div>
        <h2 className="text-2xl font-bold text-red-900 mb-4">Connection Error</h2>
        <p className="text-red-700 mb-8 leading-relaxed">
          Unable to load the latest news. Please check your internet connection and try again.
        </p>
        <button
          onClick={onRetry}
          className="inline-flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors duration-200"
        >
          <RefreshCw className="h-5 w-5" />
          Try Again
        </button>
      </div>
    </div>
  );
};