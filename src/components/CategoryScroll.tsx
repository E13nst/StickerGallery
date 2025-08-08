import { useState } from 'react';

interface Category {
  id: string;
  name: string;
  count?: number;
}

interface CategoryScrollProps {
  categories: Category[];
  activeCategory: string;
  onCategoryChange: (categoryId: string) => void;
}

const CategoryScroll = ({ categories, activeCategory, onCategoryChange }: CategoryScrollProps) => {
  return (
    <div className="px-4 mb-4">
      <div className="flex gap-2 overflow-x-auto scrollbar-hide pb-2">
        {categories.map((category) => (
          <button
            key={category.id}
            onClick={() => onCategoryChange(category.id)}
            className={`
              flex-shrink-0 px-4 py-2 rounded-full text-sm font-medium transition-all duration-200
              ${activeCategory === category.id
                ? 'bg-primary text-primary-foreground shadow-md'
                : 'bg-muted text-muted-foreground hover:bg-muted/80 hover:text-foreground'
              }
            `}
          >
            {category.name}
            {category.count && (
              <span className="ml-1 opacity-75">({category.count})</span>
            )}
          </button>
        ))}
      </div>
    </div>
  );
};

export default CategoryScroll;