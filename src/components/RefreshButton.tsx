import React from 'react';
import { RefreshCw } from 'lucide-react';

interface RefreshButtonProps {
  onRefresh: () => void;
  isRefreshing: boolean;
}

export const RefreshButton: React.FC<RefreshButtonProps> = ({ onRefresh, isRefreshing }) => {
  return (
    <button
      onClick={onRefresh}
      disabled={isRefreshing}
      className="fixed top-4 right-4 z-20 bg-white/90 backdrop-blur-sm hover:bg-white 
                 text-slate-700 p-3 rounded-full shadow-lg hover:shadow-xl 
                 transition-all duration-300 hover:scale-105 disabled:opacity-50 
                 disabled:cursor-not-allowed border border-white/20"
      aria-label="Refresh posts"
    >
      <RefreshCw 
        className={`h-5 w-5 ${isRefreshing ? 'animate-spin' : ''}`} 
      />
    </button>
  );
};