
import React from 'react';
import { Category } from '../types';
// Fix: CATEGORIES is exported from constants.ts, not types.ts
import { CATEGORIES } from '../constants';

interface CategoryFilterProps {
  selectedCategory: Category;
  onSelect: (category: Category) => void;
}

const CategoryFilter: React.FC<CategoryFilterProps> = ({ selectedCategory, onSelect }) => {
  return (
    <div className="flex overflow-x-auto pb-4 gap-3 no-scrollbar -mx-4 px-4 sm:mx-0 sm:px-0">
      {CATEGORIES.map((cat) => (
        <button
          key={cat}
          onClick={() => onSelect(cat)}
          className={`
            whitespace-nowrap px-6 py-2.5 rounded-full text-sm font-medium category-transition
            ${selectedCategory === cat 
              ? 'bg-cyan-500 text-white shadow-lg shadow-cyan-500/20 ring-2 ring-cyan-500/50' 
              : 'bg-slate-800 text-slate-400 hover:bg-slate-700 hover:text-slate-200 border border-slate-700'}
          `}
        >
          {cat}
        </button>
      ))}
    </div>
  );
};

export default CategoryFilter;
