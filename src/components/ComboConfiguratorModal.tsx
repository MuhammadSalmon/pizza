import React from 'react';
import { X, Check, Gift, Sparkles } from 'lucide-react';
import { MenuItem } from '../types';
import { MENU_ITEMS } from '../data/menuData';

interface ComboConfiguratorModalProps {
  item: MenuItem | null;
  onClose: () => void;
  onAddToCart: (comboItem: MenuItem, selectedSelections: string[], totalPrice: number) => void;
}

export const ComboConfiguratorModal: React.FC<ComboConfiguratorModalProps> = ({
  item,
  onClose,
  onAddToCart,
}) => {
  const availablePizzas = MENU_ITEMS.filter((i) => i.category === 'pizzas' && !i.isCustomHalf);
  const availableDrinks = MENU_ITEMS.filter((i) => i.category === 'drinks');
  const availableSnacks = MENU_ITEMS.filter((i) => i.category === 'snacks');

  const [selectedPizzas, setSelectedPizzas] = React.useState<string[]>([]);
  const [selectedDrinks, setSelectedDrinks] = React.useState<string[]>([]);

  React.useEffect(() => {
    if (item) {
      if (item.id === 'combo-3-pizzas') {
        setSelectedPizzas([availablePizzas[0]?.id, availablePizzas[1]?.id, availablePizzas[2]?.id]);
      } else if (item.id === 'combo-pizza-wings') {
        setSelectedPizzas([availablePizzas[0]?.id]);
        setSelectedDrinks([availableDrinks[0]?.id]);
      } else if (item.id === 'combo-dodster-duet') {
        setSelectedDrinks([availableDrinks[0]?.id, availableDrinks[1]?.id]);
      } else {
        setSelectedPizzas([availablePizzas[0]?.id]);
      }
    }
  }, [item]);

  if (!item) return null;

  const handlePizzaSelect = (slotIndex: number, pizzaId: string) => {
    setSelectedPizzas((prev) => {
      const copy = [...prev];
      copy[slotIndex] = pizzaId;
      return copy;
    });
  };

  const handleDrinkSelect = (slotIndex: number, drinkId: string) => {
    setSelectedDrinks((prev) => {
      const copy = [...prev];
      copy[slotIndex] = drinkId;
      return copy;
    });
  };

  const slotsCount = item.id === 'combo-3-pizzas' ? 3 : item.id === 'combo-pizza-wings' ? 1 : 0;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-0 sm:p-4 overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-2xl bg-white sm:rounded-3xl shadow-2xl overflow-hidden flex flex-col my-auto max-h-full sm:max-h-[90vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-6 bg-gradient-to-r from-purple-900 to-indigo-900 text-white relative">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/20 hover:bg-white/30 text-white flex items-center justify-center transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex items-center space-x-2 mb-2">
            <span className="px-3 py-1 rounded-full bg-pink-500 text-white text-xs font-black uppercase">
              Спецпредложение
            </span>
          </div>

          <h2 className="text-2xl font-black">{item.name}</h2>
          <p className="text-xs sm:text-sm text-purple-200 mt-1 max-w-lg">
            {item.description}
          </p>
        </div>

        {/* Combo builder slots */}
        <div className="p-6 space-y-6 overflow-y-auto flex-1">
          {slotsCount > 0 && (
            <div className="space-y-4">
              <h3 className="text-sm font-black uppercase tracking-wider text-gray-400">
                Выберите пиццы в наборе:
              </h3>
              {Array.from({ length: slotsCount }).map((_, slotIdx) => {
                const currentId = selectedPizzas[slotIdx] || availablePizzas[0]?.id;
                const currentPizza = availablePizzas.find((p) => p.id === currentId) || availablePizzas[0];
                return (
                  <div key={slotIdx} className="p-4 bg-gray-50 rounded-2xl border border-gray-200">
                    <span className="text-xs font-bold text-gray-500 block mb-2">
                      Пицца #{slotIdx + 1}
                    </span>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                      {availablePizzas.slice(0, 6).map((pizza) => {
                        const isChosen = currentId === pizza.id;
                        return (
                          <button
                            key={pizza.id}
                            onClick={() => handlePizzaSelect(slotIdx, pizza.id)}
                            className={`p-2 rounded-xl text-left border flex items-center space-x-2 transition-all ${
                              isChosen
                                ? 'border-[#FF6900] bg-orange-50 font-bold text-[#FF6900]'
                                : 'border-gray-200 hover:border-gray-300 bg-white text-gray-700'
                            }`}
                          >
                            <img
                              src={pizza.image}
                              alt={pizza.name}
                              referrerPolicy="no-referrer"
                              className="w-8 h-8 rounded-lg object-cover"
                            />
                            <span className="text-xs truncate">{pizza.name}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {item.id === 'combo-dodster-duet' && (
            <div className="space-y-4">
              <div className="p-4 bg-orange-50 rounded-2xl border border-orange-200">
                <span className="text-xs font-bold text-[#FF6900] block mb-1">
                  В наборе уже включено:
                </span>
                <span className="text-sm font-extrabold text-gray-900">
                  2 шт. Додстер Классический (горячие из печи)
                </span>
              </div>

              <div className="space-y-2">
                <h3 className="text-sm font-black uppercase tracking-wider text-gray-400">
                  Выберите 2 напитка:
                </h3>
                <div className="grid grid-cols-2 gap-2">
                  {availableDrinks.slice(0, 4).map((drink) => (
                    <button
                      key={drink.id}
                      onClick={() => handleDrinkSelect(0, drink.id)}
                      className="p-3 rounded-xl border border-gray-200 bg-white text-left flex items-center space-x-2"
                    >
                      <img
                        src={drink.image}
                        alt={drink.name}
                        referrerPolicy="no-referrer"
                        className="w-8 h-8 rounded-lg object-cover"
                      />
                      <span className="text-xs font-bold text-gray-800">{drink.name}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {item.id === 'combo-kids-box' && (
            <div className="p-4 bg-pink-50 rounded-2xl border border-pink-200 space-y-2">
              <div className="flex items-center space-x-2 text-pink-700 font-extrabold text-sm">
                <Gift className="w-5 h-5" />
                <span>Фирменная коллекционная игрушка Papa Pizza в подарок!</span>
              </div>
              <ul className="text-xs text-gray-700 space-y-1 pl-4 list-disc">
                <li>Маленькая пицца «Сырная» 25 см</li>
                <li>Сок Rich Яблоко 0.2 л</li>
                <li>Рулетики с брусникой 4 шт</li>
                <li>Наклейки и развивающая игра внутри коробки</li>
              </ul>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-6 bg-gray-50 border-t border-gray-100 flex items-center justify-between">
          <div>
            <span className="text-xs text-gray-500 font-semibold block">Итого за комбо:</span>
            <span className="text-2xl font-black text-gray-950">{item.price} с.</span>
          </div>

          <button
            id="combo-add-btn"
            onClick={() => {
              const summary = [...selectedPizzas, ...selectedDrinks];
              onAddToCart(item, summary, item.price);
              onClose();
            }}
            className="py-3 px-8 rounded-2xl bg-[#FF6900] hover:bg-[#E05C00] text-white font-black text-sm shadow-lg shadow-orange-500/30 active:scale-95 transition-all"
          >
            Положить набор в корзину
          </button>
        </div>
      </div>
    </div>
  );
};
