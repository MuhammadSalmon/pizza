import React from 'react';
import { X, Sparkles, Check, ArrowRight } from 'lucide-react';
import { MenuItem, PizzaSize, DoughType, CrustType } from '../types';
import { MENU_ITEMS } from '../data/menuData';

interface HalfAndHalfModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddToCart: (
    item: MenuItem,
    size: PizzaSize,
    dough: DoughType,
    crust: CrustType,
    crustPrice: number,
    leftHalf: MenuItem,
    rightHalf: MenuItem,
    totalPrice: number
  ) => void;
  lang: 'ru' | 'tj' | 'en';
}

export const HalfAndHalfModal: React.FC<HalfAndHalfModalProps> = ({
  isOpen,
  onClose,
  onAddToCart,
  lang,
}) => {
  const availablePizzas = MENU_ITEMS.filter((i) => i.category === 'pizzas' && !i.isCustomHalf);

  const [leftHalf, setLeftHalf] = React.useState<MenuItem>(availablePizzas[0]);
  const [rightHalf, setRightHalf] = React.useState<MenuItem>(availablePizzas[1] || availablePizzas[0]);
  const [selectedSize, setSelectedSize] = React.useState<PizzaSize>(30);
  const [selectedDough, setSelectedDough] = React.useState<DoughType>('traditional');
  const [selectedCrust, setSelectedCrust] = React.useState<CrustType>('standard');
  const [activeSide, setActiveSide] = React.useState<'left' | 'right'>('left');

  if (!isOpen) return null;

  const crustPrice = selectedCrust === 'cheese' ? 14 : selectedCrust === 'hotdog' ? 16 : 0;
  // Half-and-half price is calculated as max(left, right) or average + size offset
  const basePrice = Math.round((leftHalf.price + rightHalf.price) / 2) + (selectedSize === 35 ? 18 : 0);
  const totalPrice = basePrice + crustPrice;

  const customHalfItem: MenuItem = {
    id: `half-half-${leftHalf.id}-${rightHalf.id}`,
    name: `Половинки: ${leftHalf.name} + ${rightHalf.name}`,
    nameTj: `Нисфиҳо: ${leftHalf.nameTj || leftHalf.name} + ${rightHalf.nameTj || rightHalf.name}`,
    description: `Левая половина: ${leftHalf.name}. Правая половина: ${rightHalf.name}.`,
    price: totalPrice,
    category: 'pizzas',
    image: leftHalf.image,
    isPizza: true,
    isCustomHalf: true,
    tags: ['hit', 'halal'],
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-0 sm:p-4 overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl bg-white sm:rounded-3xl shadow-2xl overflow-hidden flex flex-col md:flex-row my-auto max-h-full sm:max-h-[90vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          id="half-modal-close-btn"
          onClick={onClose}
          className="absolute top-4 right-4 z-30 w-9 h-9 rounded-full bg-gray-100/90 hover:bg-gray-200 text-gray-700 flex items-center justify-center transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* LEFT COLUMN: Visual Half-and-Half Split Preview */}
        <div className="w-full md:w-1/2 bg-[#FAF7F2] p-6 sm:p-8 flex flex-col items-center justify-center relative border-b md:border-b-0 md:border-r border-gray-100">
          <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-[#FF6900]/10 text-[#FF6900] text-xs font-black uppercase mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Конструктор 2 вкусов</span>
          </div>

          {/* Visual Half-and-Half Pizza */}
          <div className="relative flex items-center justify-center w-64 h-64 sm:w-80 sm:h-80 my-2">
            <div
              className={`rounded-full shadow-2xl overflow-hidden relative border-4 flex ${
                selectedCrust === 'cheese'
                  ? 'border-amber-400 ring-4 ring-amber-200/60'
                  : selectedCrust === 'hotdog'
                  ? 'border-red-400 ring-4 ring-red-200/60'
                  : 'border-orange-200'
              }`}
              style={{
                width: selectedSize === 30 ? '260px' : '310px',
                height: selectedSize === 30 ? '260px' : '310px',
              }}
            >
              {/* Left Half */}
              <div 
                onClick={() => setActiveSide('left')}
                className={`w-1/2 h-full overflow-hidden relative cursor-pointer group ${
                  activeSide === 'left' ? 'ring-2 ring-inset ring-[#FF6900]' : ''
                }`}
              >
                <img
                  src={leftHalf.image}
                  alt={leftHalf.name}
                  referrerPolicy="no-referrer"
                  className="absolute left-0 top-0 h-full w-[200%] max-w-none object-cover"
                />
                <div className="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition-colors"></div>
                <div className="absolute bottom-2 left-2 px-2 py-0.5 rounded bg-black/60 text-white text-[10px] font-bold backdrop-blur-xs">
                  {leftHalf.name}
                </div>
              </div>

              {/* Center Divider Line */}
              <div className="w-[3px] h-full bg-white z-20 shadow-md"></div>

              {/* Right Half */}
              <div 
                onClick={() => setActiveSide('right')}
                className={`w-1/2 h-full overflow-hidden relative cursor-pointer group ${
                  activeSide === 'right' ? 'ring-2 ring-inset ring-[#FF6900]' : ''
                }`}
              >
                <img
                  src={rightHalf.image}
                  alt={rightHalf.name}
                  referrerPolicy="no-referrer"
                  className="absolute right-0 top-0 h-full w-[200%] max-w-none object-cover"
                />
                <div className="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition-colors"></div>
                <div className="absolute bottom-2 right-2 px-2 py-0.5 rounded bg-black/60 text-white text-[10px] font-bold backdrop-blur-xs">
                  {rightHalf.name}
                </div>
              </div>
            </div>
          </div>

          <div className="mt-3 text-center">
            <span className="text-xs text-gray-500 font-medium">
              Кликните на половинку пиццы или выберите из списка справа
            </span>
          </div>
        </div>

        {/* RIGHT COLUMN: Half Selectors and Controls */}
        <div className="w-full md:w-1/2 p-6 sm:p-8 flex flex-col justify-between overflow-y-auto max-h-[70vh] md:max-h-[90vh]">
          <div className="space-y-5">
            <div>
              <h2 className="text-xl sm:text-2xl font-black text-gray-950">
                Пицца из двух половин
              </h2>
              <p className="text-xs sm:text-sm text-gray-500 mt-1">
                Выберите разные вкусы для левой и правой половины
              </p>
            </div>

            {/* Active Half Switcher Tabs */}
            <div className="grid grid-cols-2 gap-2 bg-gray-100 p-1.5 rounded-2xl">
              <button
                id="half-select-left-tab"
                onClick={() => setActiveSide('left')}
                className={`py-2 px-3 rounded-xl text-xs font-black transition-all flex items-center justify-center space-x-1.5 ${
                  activeSide === 'left'
                    ? 'bg-white text-[#FF6900] shadow-md'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                <span>👈 Левая:</span>
                <strong className="truncate">{leftHalf.name}</strong>
              </button>

              <button
                id="half-select-right-tab"
                onClick={() => setActiveSide('right')}
                className={`py-2 px-3 rounded-xl text-xs font-black transition-all flex items-center justify-center space-x-1.5 ${
                  activeSide === 'right'
                    ? 'bg-white text-[#FF6900] shadow-md'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                <span>👉 Правая:</span>
                <strong className="truncate">{rightHalf.name}</strong>
              </button>
            </div>

            {/* Pizza selection list for active side */}
            <div className="space-y-1.5">
              <label className="text-xs font-black uppercase tracking-wider text-gray-400">
                Выберите пиццу для {activeSide === 'left' ? 'левой' : 'правой'} половины:
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-48 overflow-y-auto pr-1">
                {availablePizzas.map((pizza) => {
                  const isCurrent =
                    activeSide === 'left' ? leftHalf.id === pizza.id : rightHalf.id === pizza.id;
                  return (
                    <button
                      key={pizza.id}
                      onClick={() => {
                        if (activeSide === 'left') {
                          setLeftHalf(pizza);
                          setActiveSide('right');
                        } else {
                          setRightHalf(pizza);
                        }
                      }}
                      className={`p-2 rounded-2xl border text-left flex items-center space-x-2.5 transition-all ${
                        isCurrent
                          ? 'border-[#FF6900] bg-orange-50/60 shadow-xs'
                          : 'border-gray-200 hover:border-gray-300 bg-white'
                      }`}
                    >
                      <img
                        src={pizza.image}
                        alt={pizza.name}
                        referrerPolicy="no-referrer"
                        className="w-10 h-10 rounded-xl object-cover flex-shrink-0"
                      />
                      <div className="min-w-0">
                        <span className="text-xs font-black text-gray-900 block truncate">
                          {pizza.name}
                        </span>
                        <span className="text-[11px] text-gray-500 font-medium">
                          {pizza.price} с.
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* SIZE SELECTOR */}
            <div className="space-y-1.5">
              <label className="text-xs font-black uppercase tracking-wider text-gray-400">
                Размер (доступно для 30 и 35 см)
              </label>
              <div className="grid grid-cols-2 gap-2 bg-gray-100 p-1.5 rounded-2xl">
                <button
                  id="half-size-30-btn"
                  onClick={() => setSelectedSize(30)}
                  className={`py-2 rounded-xl text-xs font-black transition-all ${
                    selectedSize === 30 ? 'bg-white text-gray-950 shadow-md' : 'text-gray-600'
                  }`}
                >
                  Средняя 30 см
                </button>
                <button
                  id="half-size-35-btn"
                  onClick={() => setSelectedSize(35)}
                  className={`py-2 rounded-xl text-xs font-black transition-all ${
                    selectedSize === 35 ? 'bg-white text-gray-950 shadow-md' : 'text-gray-600'
                  }`}
                >
                  Большая 35 см (+18 с.)
                </button>
              </div>
            </div>

            {/* CRUST SELECTOR */}
            <div className="space-y-1.5">
              <label className="text-xs font-black uppercase tracking-wider text-gray-400">
                Бортик
              </label>
              <div className="grid grid-cols-3 gap-2">
                <button
                  onClick={() => setSelectedCrust('standard')}
                  className={`p-2 rounded-xl border text-xs font-bold text-center ${
                    selectedCrust === 'standard'
                      ? 'border-[#FF6900] bg-orange-50 text-[#FF6900]'
                      : 'border-gray-200 text-gray-700'
                  }`}
                >
                  Обычный
                </button>
                <button
                  onClick={() => setSelectedCrust('cheese')}
                  className={`p-2 rounded-xl border text-xs font-bold text-center ${
                    selectedCrust === 'cheese'
                      ? 'border-[#FF6900] bg-orange-50 text-[#FF6900]'
                      : 'border-gray-200 text-gray-700'
                  }`}
                >
                  🧀 Сырный +14 с.
                </button>
                <button
                  onClick={() => setSelectedCrust('hotdog')}
                  className={`p-2 rounded-xl border text-xs font-bold text-center ${
                    selectedCrust === 'hotdog'
                      ? 'border-[#FF6900] bg-orange-50 text-[#FF6900]'
                      : 'border-gray-200 text-gray-700'
                  }`}
                >
                  🌭 Хот-дог +16 с.
                </button>
              </div>
            </div>
          </div>

          {/* BOTTOM ACTION */}
          <div className="pt-5 mt-5 border-t border-gray-100 sticky bottom-0 bg-white">
            <button
              id="half-add-to-cart-btn"
              onClick={() => {
                onAddToCart(
                  customHalfItem,
                  selectedSize,
                  selectedDough,
                  selectedCrust,
                  crustPrice,
                  leftHalf,
                  rightHalf,
                  totalPrice
                );
                onClose();
              }}
              className="w-full py-3.5 px-6 rounded-2xl bg-[#FF6900] hover:bg-[#E05C00] active:scale-98 text-white font-black text-base shadow-xl shadow-orange-500/25 flex items-center justify-between transition-all cursor-pointer"
            >
              <span>Собрать и положить в корзину</span>
              <span className="bg-white/20 px-3 py-1 rounded-xl text-sm font-black">
                {totalPrice} с.
              </span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
