import React from 'react';
import { Plus, ShieldCheck } from 'lucide-react';
import { MenuItem } from '../types';

interface ProductCardProps {
  item: MenuItem;
  onSelect: (item: MenuItem) => void;
  lang: 'ru' | 'tj' | 'en';
}

export const ProductCard: React.FC<ProductCardProps> = ({
  item,
  onSelect,
  lang,
}) => {
  const getBadgeStyle = (badge?: string) => {
    switch (badge) {
      case 'ХИТ':
        return 'bg-[#FF6900] text-white';
      case '100% ХАЛЯЛЬ':
        return 'bg-emerald-600 text-white';
      case 'ВЫГОДА':
        return 'bg-purple-600 text-white';
      case 'ОСТРОЕ':
        return 'bg-red-600 text-white';
      case 'НОВИНКА':
        return 'bg-blue-600 text-white';
      case 'VEGAN':
        return 'bg-green-600 text-white';
      case 'ДЕТЯМ':
        return 'bg-pink-600 text-white';
      default:
        return 'bg-gray-800 text-white';
    }
  };

  const title = lang === 'tj' && item.nameTj ? item.nameTj : item.name;
  const description = lang === 'tj' && item.descriptionTj ? item.descriptionTj : item.description;

  return (
    <div
      id={`product-card-${item.id}`}
      onClick={() => onSelect(item)}
      className="group bg-transparent hover:bg-white/80 p-1.5 sm:p-4 rounded-2xl sm:rounded-3xl flex flex-col justify-between transition-all duration-300 relative border border-transparent hover:border-orange-100 hover:shadow-lg cursor-pointer"
    >
      <div>
        {/* Image Container with Transparent Background & Floating PNG */}
        <div className="relative aspect-square w-full rounded-2xl bg-transparent flex items-center justify-center mb-2 sm:mb-3.5 overflow-visible">
          <img
            src={item.image}
            alt={title}
            referrerPolicy="no-referrer"
            className="w-full h-full object-contain drop-shadow-xl group-hover:scale-108 group-hover:-rotate-1 transition-all duration-500 select-none"
          />

          {/* Badges */}
          <div className="absolute top-1 sm:top-2 left-1 sm:left-2 flex flex-col space-y-1 z-10 pointer-events-none">
            {item.badge && (
              <span className={`px-1.5 sm:px-2.5 py-0.5 sm:py-1 rounded-md sm:rounded-xl text-[9px] sm:text-[11px] font-black uppercase tracking-wider shadow-xs ${getBadgeStyle(item.badge)}`}>
                {item.badge}
              </span>
            )}
            {item.tags.includes('halal') && item.badge !== '100% ХАЛЯЛЬ' && (
              <span className="hidden sm:inline-flex px-2 py-0.5 rounded-lg text-[10px] font-bold bg-emerald-100 text-emerald-800 border border-emerald-300/50 items-center space-x-1 shadow-xs">
                <ShieldCheck className="w-3 h-3 text-emerald-700" />
                <span>Халяль</span>
              </span>
            )}
          </div>

          {/* Weight badge if present */}
          {item.weight && (
            <span className="hidden sm:block absolute bottom-2 right-2 px-2 py-0.5 rounded-md bg-black/60 text-white text-[11px] font-medium backdrop-blur-xs">
              {item.weight}
            </span>
          )}
        </div>

        {/* Title */}
        <h3 className="text-xs sm:text-lg font-black text-gray-900 leading-tight group-hover:text-[#FF6900] transition-colors line-clamp-2 sm:line-clamp-1 mb-1 text-center sm:text-left">
          {title}
        </h3>

        {/* Ingredients description (shown on tablet/desktop, compact) */}
        <p className="hidden sm:block text-gray-500 text-xs sm:text-sm leading-relaxed line-clamp-2 sm:line-clamp-3 mb-3">
          {description}
        </p>
      </div>

      {/* Footer: Price & Action */}
      <div className="pt-1 sm:pt-2 flex flex-col sm:flex-row items-center sm:justify-between gap-1.5 sm:gap-2 mt-auto">
        <div className="flex items-center space-x-0.5">
          {(item.isPizza || item.isCustomHalf) && (
            <span className="text-[10px] sm:text-[11px] text-gray-400 font-semibold mr-0.5">
              от
            </span>
          )}
          <span className="text-xs sm:text-xl font-black text-gray-900 leading-none">
            {item.price}
          </span>
          <span className="text-[10px] sm:text-sm font-bold text-gray-600">с.</span>
        </div>

        {/* Button */}
        <button
          id={`product-btn-${item.id}`}
          onClick={(e) => {
            e.stopPropagation();
            onSelect(item);
          }}
          className={`w-full sm:w-auto px-2.5 sm:px-5 py-1.5 sm:py-2.5 rounded-xl sm:rounded-2xl text-[11px] sm:text-sm font-bold transition-all cursor-pointer flex items-center justify-center space-x-1 active:scale-95 ${
            item.isPizza || item.isCustomHalf || item.comboItemsCount
              ? 'bg-orange-50 hover:bg-[#FF6900] text-[#FF6900] hover:text-white border border-orange-200 hover:border-transparent shadow-2xs'
              : 'bg-[#FF6900] hover:bg-[#E05C00] text-white shadow-md shadow-orange-500/20'
          }`}
        >
          {item.isPizza || item.isCustomHalf ? (
            <span>Выбрать</span>
          ) : item.comboItemsCount ? (
            <span>Собрать</span>
          ) : (
            <>
              <Plus className="w-3 h-3 sm:w-3.5 sm:h-3.5 stroke-[3]" />
              <span className="hidden sm:inline">В корзину</span>
              <span className="sm:hidden">+</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
};

