// components/FloatingMenu.tsx
import React from 'react';

interface FloatingMenuProps {
  items: string[];
  onItemClick: (item: string) => void;
}

export const FloatingMenu: React.FC<FloatingMenuProps> = ({ items, onItemClick }) => {
  return (
    <div className="fixed top-4 left-0 right-0 z-50 overflow-x-auto whitespace-nowrap px-4 py-2 bg-black/50 backdrop-blur-md rounded-md shadow-lg">
      {items.map((item, idx) => (
        <button
          key={idx}
          onClick={() => onItemClick(item)}
          className="inline-block mr-4 px-4 py-2 text-white font-medium hover:bg-white/20 rounded-md transition-colors duration-200"
        >
          {item}
        </button>
      ))}
    </div>
  );
};
