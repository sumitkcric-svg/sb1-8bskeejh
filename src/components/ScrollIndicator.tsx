import React from 'react';

interface ScrollIndicatorProps {
  currentIndex: number;
  totalPosts: number;
}

export const ScrollIndicator: React.FC<ScrollIndicatorProps> = ({ currentIndex, totalPosts }) => {
  return (
    <div className="fixed right-4 top-1/2 transform -translate-y-1/2 z-10 bg-black/20 backdrop-blur-sm rounded-full p-3">
      <div className="flex flex-col gap-1">
        {Array.from({ length: Math.min(totalPosts, 5) }, (_, index) => {
          const isActive = index === currentIndex % 5;
          const showIndex = currentIndex < 5 ? index : (currentIndex % 5 === index ? currentIndex : index);
          
          return (
            <div
              key={index}
              className={`w-2 h-2 rounded-full transition-all duration-300 ${
                isActive ? 'bg-white scale-125' : 'bg-white/50'
              }`}
            />
          );
        })}
      </div>
      <div className="text-white text-xs font-medium mt-2 text-center">
        {currentIndex + 1}/{totalPosts}
      </div>
    </div>
  );
};