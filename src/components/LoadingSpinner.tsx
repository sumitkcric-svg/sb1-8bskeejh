import React from 'react';

export const LoadingSpinner: React.FC = () => {
  return (
    <div className="h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 to-slate-100">
      <div className="text-center">
        <div className="inline-block animate-spin rounded-full h-16 w-16 border-4 border-blue-200 border-t-blue-600 mb-6"></div>
        <h2 className="text-xl font-semibold text-slate-700 mb-2">Loading Latest News</h2>
        <p className="text-slate-500">Fetching the most recent articles...</p>
      </div>
    </div>
  );
};