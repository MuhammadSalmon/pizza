import React from 'react';
import { X, Check, RotateCcw, Sparkles, AlertCircle } from 'lucide-react';
import { MenuItem, PizzaSize, DoughType, CrustType, ExtraTopping } from '../types';
import { COMMON_EXTRA_TOPPINGS } from '../data/menuData';

interface PizzaConfiguratorModalProps {
  item: MenuItem | null;
  onClose: () => void;
  onAddToCart: (
    item: MenuItem,
    size: PizzaSize,
    dough: DoughType,
    crust: CrustType,
    crustPrice: number,
    removedIngredients: string[],
    addedToppings: ExtraTopping[],
    totalPrice: number
  ) => void;
  lang: 'ru' | 'tj' | 'en';
}

export const PizzaConfiguratorModal: React.FC<PizzaConfiguratorModalProps> = ({
  item,
  onClose,
  onAddToCart,
  lang,
}) => {
  const [selectedSize, setSelectedSize] = React.useState<PizzaSize>(30);
  const [selectedDough, setSelectedDough] = React.useState<DoughType>('traditional');
  const [selectedCrust, setSelectedCrust] = React.useState<CrustType>('standard');
  const [removedIngredients, setRemovedIngredients] = React.useState<string[]>([]);
  const [selectedToppings, setSelectedToppings] = React.useState<ExtraTopping[]>([]);

  React.useEffect(() => {
    if (item) {
      setSelectedSize(30);
      setSelectedDough('traditional');
      setSelectedCrust('standard');
      setRemovedIngredients([]);
      setSelectedToppings([]);
    }
  }, [item]);

  if (!item) return null;

  // Calculate base price according to size
  let basePrice = item.price;
  if (selectedSize === 25) {
    basePrice = Math.max(35, item.price - 16);
  } else if (selectedSize === 35) {
    basePrice = item.price + 20;
  }

  // Crust price
  let crustPrice = 0;
  if (selectedCrust === 'cheese') {
    crustPrice = selectedSize === 25 ? 10 : selectedSize === 30 ? 14 : 18;
  } else if (selectedCrust === 'hotdog') {
    crustPrice = selectedSize === 25 ? 12 : selectedSize === 30 ? 16 : 20;
  }

  // Toppings price
  const toppingsPrice = selectedToppings.reduce((acc, t) => acc + t.price, 0);

  const totalPrice = basePrice + crustPrice + toppingsPrice;

  // Weight simulation
  const weight =
    selectedSize === 25
      ? '390 г'
      : selectedSize === 30
      ? '580 г'
      : '790 г';

  const handleToggleRemoveIngredient = (ingredientName: string) => {
    if (removedIngredients.includes(ingredientName)) {
      setRemovedIngredients((prev) => prev.filter((i) => i !== ingredientName));
    } else {
      setRemovedIngredients((prev) => [...prev, ingredientName]);
    }
  };

  const handleToggleTopping = (topping: ExtraTopping) => {
    const isAlready = selectedToppings.some((t) => t.id === topping.id);
    if (isAlready) {
      setSelectedToppings((prev) => prev.filter((t) => t.id !== topping.id));
    } else {
      setSelectedToppings((prev) => [...prev, topping]);
    }
  };

  // Ingredients breakdown for the inline text
  // Parse item ingredients or use removable ingredients list
  const defaultRemovable = item.removableIngredients || [
    { id: 'garlic', name: 'Чеснок', removable: true },
    { id: 'mozzarella', name: 'сыр моцарелла', removable: false },
    { id: 'red-onion', name: 'лук красный', removable: true },
    { id: 'tomatoes', name: 'томаты свежие', removable: true },
    { id: 'bell-pepper', name: 'перец болгарский', removable: true },
    { id: 'ranch-sauce', name: 'соус чесночный ранч', removable: false },
    { id: 'alfredo-sauce', name: 'соус альфредо', removable: false },
    { id: 'kebab-meat', name: 'кебаб', removable: true },
  ];

  // Extended toppings list matching image.png (Kebab mince, Feta cheese, Chicken ham, Meatballs, Red Onion, Grilled chicken)
  const dialogToppings: ExtraTopping[] = [
    {
      id: 'topping-kebab-meat',
      name: 'Кебаб фарш',
      price: 10,
      image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=200&q=80',
      category: 'meat',
    },
    {
      id: 'topping-feta',
      name: 'Брынза',
      price: 10,
      image: 'https://images.unsplash.com/photo-1559561853-08451507cbe7?auto=format&fit=crop&w=200&q=80',
      category: 'cheese',
    },
    {
      id: 'topping-chicken-ham',
      name: 'Ветчина из цыпленка',
      price: 10,
      image: 'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&w=200&q=80',
      category: 'meat',
    },
    {
      id: 'topping-spicy-beef',
      name: 'Пряная говядина',
      price: 12,
      image: 'https://images.unsplash.com/photo-1588168333986-5078d3ae3976?auto=format&fit=crop&w=200&q=80',
      category: 'meat',
    },
    {
      id: 'topping-red-onion',
      name: 'Красный лук',
      price: 6,
      image: 'https://images.unsplash.com/photo-1618512496248-a07fe83aa8cb?auto=format&fit=crop&w=200&q=80',
      category: 'veggie',
    },
    {
      id: 'topping-grilled-chicken',
      name: 'Нежный цыпленок',
      price: 10,
      image: 'https://images.unsplash.com/photo-1604503468506-a8da13d82791?auto=format&fit=crop&w=200&q=80',
      category: 'meat',
    },
    {
      id: 'topping-cheese-mozzarella',
      name: 'Сыр моцарелла',
      price: 9,
      image: 'https://images.unsplash.com/photo-1589881133595-a3c085cb731d?auto=format&fit=crop&w=200&q=80',
      category: 'cheese',
    },
    {
      id: 'topping-cheddar',
      name: 'Сыр чеддер',
      price: 11,
      image: 'https://images.unsplash.com/photo-1618164435735-413d3b066c9a?auto=format&fit=crop&w=200&q=80',
      category: 'cheese',
    },
    {
      id: 'topping-jalapeno',
      name: 'Острый халапеньо',
      price: 7,
      image: 'https://images.unsplash.com/photo-1563227812-0ea4c22e6cc8?auto=format&fit=crop&w=200&q=80',
      category: 'veggie',
    },
  ];

  return (
    <div
      className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-0 sm:p-4 overflow-y-auto"
      onClick={onClose}
    >
      {/* Modal Card - precisely matches image.png */}
      <div
        className="relative w-full max-w-4xl bg-white sm:rounded-[32px] shadow-2xl overflow-hidden flex flex-col md:flex-row my-auto max-h-full sm:max-h-[92vh] border border-gray-100"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Floating Close Button (Top Right as in image.png) */}
        <button
          id="pizza-modal-close-btn"
          onClick={onClose}
          className="absolute top-4 right-4 z-30 w-10 h-10 rounded-full bg-gray-100/90 hover:bg-gray-200 text-gray-800 flex items-center justify-center transition-colors shadow-xs"
        >
          <X className="w-5 h-5" />
        </button>

        {/* LEFT COLUMN: Pizza Plate Graphic with concentric dashed circles */}
        <div className="w-full md:w-[46%] p-6 sm:p-8 flex flex-col items-center justify-center bg-radial from-orange-50/40 via-white to-white relative overflow-hidden border-b md:border-b-0 md:border-r border-gray-100">
          <div className="relative w-64 h-64 sm:w-80 sm:h-80 flex items-center justify-center">
            {/* Concentric dashed guide circle from image.png */}
            <div
              className={`absolute rounded-full border border-dashed border-gray-300 transition-all duration-300 ${
                selectedSize === 25
                  ? 'w-56 h-56'
                  : selectedSize === 30
                  ? 'w-68 h-68 sm:w-76 sm:h-76'
                  : 'w-76 h-76 sm:w-84 sm:h-84'
              }`}
            ></div>

            {/* Outer faint dashed circle */}
            <div className="absolute w-72 h-72 sm:w-88 sm:h-88 rounded-full border border-dashed border-gray-200 opacity-60"></div>

            {/* High-res Pizza Image with Realistic Drop Shadow */}
            <img
              src={item.image}
              alt={item.name}
              referrerPolicy="no-referrer"
              className={`object-contain rounded-full transition-all duration-300 ease-out drop-shadow-2xl select-none pointer-events-none ${
                selectedSize === 25
                  ? 'w-52 h-52 scale-90'
                  : selectedSize === 30
                  ? 'w-64 h-64 sm:w-72 sm:h-72 scale-100'
                  : 'w-72 h-72 sm:w-80 sm:h-80 scale-105'
              }`}
            />
          </div>

          {/* Size & Weight Tag Bottom */}
          <div className="mt-4 text-center">
            <span className="text-xs font-bold text-gray-400">
              Диаметр {selectedSize} см • {weight}
            </span>
          </div>
        </div>

        {/* RIGHT COLUMN: Configurator Options & Add Button */}
        <div className="w-full md:w-[54%] p-6 sm:p-7 flex flex-col justify-between overflow-y-auto max-h-[55vh] md:max-h-[92vh] space-y-6">
          <div className="space-y-4">
            {/* 1. Header: Pizza Title & Subtitle */}
            <div className="space-y-1">
              <h2 className="text-2xl sm:text-[26px] font-black text-gray-950 tracking-tight leading-tight">
                {item.name}
              </h2>
              <p className="text-xs sm:text-sm text-gray-400 font-medium">
                {selectedSize} см, {selectedDough === 'traditional' ? 'традиционное' : 'тонкое'} тесто, {weight}
              </p>
            </div>

            {/* 2. Inline Ingredients List with Clickable (x) to remove */}
            <div className="text-xs sm:text-[13px] text-gray-700 leading-relaxed font-normal bg-gray-50/70 p-3 rounded-2xl border border-gray-100">
              {defaultRemovable.map((ing, idx) => {
                const isRemoved = removedIngredients.includes(ing.name);
                return (
                  <React.Fragment key={ing.id || idx}>
                    {ing.removable ? (
                      <button
                        type="button"
                        onClick={() => handleToggleRemoveIngredient(ing.name)}
                        className={`inline-flex items-center space-x-0.5 mx-0.5 px-1.5 py-0.5 rounded-md text-xs transition-colors group cursor-pointer ${
                          isRemoved
                            ? 'bg-red-50 text-red-500 line-through border border-red-200'
                            : 'bg-white hover:bg-gray-200 text-gray-800 border border-gray-200/80 font-medium'
                        }`}
                        title={isRemoved ? 'Нажмите, чтобы вернуть' : 'Нажмите, чтобы убрать'}
                      >
                        <span className="border-b border-dotted border-gray-400 group-hover:border-gray-800">
                          {ing.name}
                        </span>
                        <span className="text-[10px] font-bold text-gray-400 group-hover:text-red-500 ml-0.5">
                          {isRemoved ? '↩' : 'ⓧ'}
                        </span>
                      </button>
                    ) : (
                      <span className="text-gray-600 font-normal mx-0.5">{ing.name}</span>
                    )}
                    {idx < defaultRemovable.length - 1 && <span className="text-gray-400">, </span>}
                  </React.Fragment>
                );
              })}
            </div>

            {/* 3. Size Switcher (Segmented Tabs in Gray Container as in image.png) */}
            <div className="bg-gray-100 p-1 rounded-2xl flex">
              {([25, 30, 35] as PizzaSize[]).map((size) => {
                const isSelected = selectedSize === size;
                return (
                  <button
                    type="button"
                    key={size}
                    id={`pizza-size-${size}`}
                    onClick={() => {
                      setSelectedSize(size);
                      if (size === 25) setSelectedDough('traditional');
                    }}
                    className={`flex-1 py-2 text-xs sm:text-sm rounded-xl font-bold transition-all text-center ${
                      isSelected
                        ? 'bg-white text-gray-950 shadow-xs font-black'
                        : 'text-gray-600 hover:text-gray-900'
                    }`}
                  >
                    {size} см
                  </button>
                );
              })}
            </div>

            {/* 4. Dough Switcher (Segmented Tabs) */}
            <div className="bg-gray-100 p-1 rounded-2xl flex">
              <button
                type="button"
                id="pizza-dough-traditional"
                onClick={() => setSelectedDough('traditional')}
                className={`flex-1 py-2 text-xs sm:text-sm rounded-xl font-bold transition-all text-center ${
                  selectedDough === 'traditional'
                    ? 'bg-white text-gray-950 shadow-xs font-black'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                Традиционное
              </button>

              <button
                type="button"
                id="pizza-dough-thin"
                disabled={selectedSize === 25}
                onClick={() => setSelectedDough('thin')}
                className={`flex-1 py-2 text-xs sm:text-sm rounded-xl font-bold transition-all text-center ${
                  selectedSize === 25
                    ? 'text-gray-300 cursor-not-allowed'
                    : selectedDough === 'thin'
                    ? 'bg-white text-gray-950 shadow-xs font-black'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                Тонкое {selectedSize === 25 && '(от 30 см)'}
              </button>
            </div>

            {/* 5. Stuffed Crust Options (Cheese / Hot-dog border) */}
            <div className="space-y-1.5 pt-1">
              <span className="text-[11px] font-black uppercase tracking-wider text-gray-400 block">
                Бортик пиццы:
              </span>
              <div className="grid grid-cols-3 gap-2">
                <button
                  type="button"
                  onClick={() => setSelectedCrust('standard')}
                  className={`p-2 rounded-xl border text-center text-xs font-bold transition-all ${
                    selectedCrust === 'standard'
                      ? 'border-[#FF6900] bg-orange-50 text-[#FF6900]'
                      : 'border-gray-200 bg-white text-gray-700 hover:border-gray-300'
                  }`}
                >
                  Обычный
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedCrust('cheese')}
                  className={`p-2 rounded-xl border text-center text-xs font-bold transition-all ${
                    selectedCrust === 'cheese'
                      ? 'border-[#FF6900] bg-orange-50 text-[#FF6900]'
                      : 'border-gray-200 bg-white text-gray-700 hover:border-gray-300'
                  }`}
                >
                  🧀 Сырный (+14 с.)
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedCrust('hotdog')}
                  className={`p-2 rounded-xl border text-center text-xs font-bold transition-all ${
                    selectedCrust === 'hotdog'
                      ? 'border-[#FF6900] bg-orange-50 text-[#FF6900]'
                      : 'border-gray-200 bg-white text-gray-700 hover:border-gray-300'
                  }`}
                >
                  🌭 Хот-дог (+16 с.)
                </button>
              </div>
            </div>

            {/* 6. "Добавить по вкусу" (3-Column Grid as in image.png) */}
            <div className="space-y-3 pt-2">
              <h3 className="text-base sm:text-lg font-black text-gray-900">
                Добавить по вкусу
              </h3>

              <div className="grid grid-cols-3 gap-2.5 sm:gap-3">
                {dialogToppings.map((topping) => {
                  const isChecked = selectedToppings.some((t) => t.id === topping.id);
                  return (
                    <button
                      type="button"
                      key={topping.id}
                      onClick={() => handleToggleTopping(topping)}
                      className={`relative bg-white rounded-2xl p-2.5 border transition-all text-center flex flex-col items-center justify-between cursor-pointer group shadow-2xs hover:shadow-md ${
                        isChecked
                          ? 'border-[#FF6900] ring-2 ring-orange-100 bg-orange-50/20'
                          : 'border-gray-150 hover:border-gray-300'
                      }`}
                    >
                      {/* Active Checkmark Pill */}
                      {isChecked && (
                        <div className="absolute top-2 right-2 w-5 h-5 rounded-full bg-[#FF6900] text-white flex items-center justify-center shadow-xs">
                          <Check className="w-3.5 h-3.5 stroke-[3]" />
                        </div>
                      )}

                      {/* Topping Image */}
                      <div className="w-16 h-16 sm:w-18 sm:h-18 flex items-center justify-center my-1">
                        <img
                          src={topping.image}
                          alt={topping.name}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-contain group-hover:scale-105 transition-transform"
                        />
                      </div>

                      {/* Topping Title */}
                      <span className="text-[11px] sm:text-xs font-bold text-gray-900 leading-tight block mb-1.5 h-7 flex items-center justify-center">
                        {topping.name}
                      </span>

                      {/* Price in format "10,00 с" */}
                      <span className="text-xs sm:text-sm font-black text-gray-950 block">
                        {topping.price.toFixed(2).replace('.', ',')} с
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* 7. Sticky Bottom Full-Width Orange Button (image.png style) */}
          <div className="pt-3 sticky bottom-0 bg-white border-t border-gray-100 z-10">
            <button
              id="pizza-add-to-cart-btn"
              onClick={() => {
                onAddToCart(
                  item,
                  selectedSize,
                  selectedDough,
                  selectedCrust,
                  crustPrice,
                  removedIngredients,
                  selectedToppings,
                  totalPrice
                );
                onClose();
              }}
              className="w-full py-3.5 sm:py-4 px-6 rounded-2xl bg-[#FF6900] hover:bg-[#E05C00] active:scale-[0.99] text-white font-black text-sm sm:text-base shadow-xl shadow-orange-500/25 transition-all flex items-center justify-center cursor-pointer"
            >
              В корзину за {totalPrice.toFixed(2).replace('.', ',')} с
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
