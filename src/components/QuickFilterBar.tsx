import React from 'react';
import { Search, X, Sparkles, ShieldCheck, Flame, Leaf, Award, Baby } from 'lucide-react';

interface QuickFilterBarProps {
  searchQuery: string;
  onSearchChange: (q: string) => void;
  selectedTag: string | null;
  onSelectTag: (tag: string | null) => void;
  totalResultsCount: number;
}

export const QuickFilterBar: React.FC<QuickFilterBarProps> = ({
  searchQuery,
  onSearchChange,
  selectedTag,
  onSelectTag,
  totalResultsCount,
}) => {
  const filterTags = [
    { id: null, label: 'Все товары', icon: null },
    { id: 'hit', label: 'Популярное', icon: <Award className="w-3.5 h-3.5 text-amber-500" /> },
    { id: 'halal', label: '100% Халяль', icon: <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" /> },
    { id: 'spicy', label: 'Острое 🔥', icon: <Flame className="w-3.5 h-3.5 text-red-500" /> },
    { id: 'vegetarian', label: 'Без мяса', icon: <Leaf className="w-3.5 h-3.5 text-green-600" /> },
    { id: 'new', label: 'Новинки', icon: <Sparkles className="w-3.5 h-3.5 text-blue-500" /> },
    { id: 'kids', label: 'Детям', icon: <Baby className="w-3.5 h-3.5 text-pink-500" /> },
  ];

  return (
    <div className="w-full max-w-7xl mx-auto px-4 py-3 space-y-3">
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
        {/* Search Bar */}
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            id="menu-search-input"
            type="text"
            placeholder="Найти пиццу, додстер, напиток..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            className="w-full pl-10 pr-9 py-2 rounded-2xl bg-white border border-gray-200 focus:border-[#FF6900] focus:ring-2 focus:ring-orange-500/20 text-sm outline-none transition-all placeholder:text-gray-400 shadow-sm"
          />
          {searchQuery && (
            <button
              onClick={() => onSearchChange('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-700"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Results Counter if filtering */}
        {(searchQuery || selectedTag) && (
          <div className="text-xs text-gray-500 font-medium">
            Найдено: <strong className="text-gray-900 font-bold">{totalResultsCount}</strong> товаров
          </div>
        )}
      </div>

      {/* Filter Chips Bar */}
      <div className="flex items-center space-x-2 overflow-x-auto no-scrollbar py-1">
        {filterTags.map((tag) => {
          const isSelected = selectedTag === tag.id;
          return (
            <button
              key={tag.label}
              id={`filter-tag-${tag.id ?? 'all'}`}
              onClick={() => onSelectTag(tag.id)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all flex items-center space-x-1.5 cursor-pointer border ${
                isSelected
                  ? 'bg-gray-900 text-white border-gray-900 shadow-sm'
                  : 'bg-white hover:bg-gray-50 text-gray-700 border-gray-200 hover:border-gray-300'
              }`}
            >
              {tag.icon}
              <span>{tag.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
};
