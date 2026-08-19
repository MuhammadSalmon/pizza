import React from 'react';
import { 
  X, 
  Trash2, 
  Plus, 
  Minus, 
  ShoppingBag, 
  Sparkles, 
  Coins, 
  ArrowRight, 
  Tag, 
  Check, 
  AlertCircle 
} from 'lucide-react';
import { CartItem, MenuItem, PromoCode } from '../types';
import { MENU_ITEMS, PROMO_CODES } from '../data/menuData';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQuantity: (cartItemId: string, newQuantity: number) => void;
  onRemoveItem: (cartItemId: string) => void;
  onQuickAddItem: (item: MenuItem) => void;
  onProceedToCheckout: () => void;
  appliedPromo: PromoCode | null;
  onApplyPromo: (code: string) => { success: boolean; message: string };
  onRemovePromo: () => void;
  userCoins: number;
  useCoins: boolean;
  onToggleUseCoins: (val: boolean) => void;
  lang: 'ru' | 'tj' | 'en';
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  items,
  onUpdateQuantity,
  onRemoveItem,
  onQuickAddItem,
  onProceedToCheckout,
  appliedPromo,
  onApplyPromo,
  onRemovePromo,
  userCoins,
  useCoins,
  onToggleUseCoins,
  lang,
}) => {
  const [promoInput, setPromoInput] = React.useState('');
  const [promoError, setPromoError] = React.useState<string | null>(null);

  if (!isOpen) return null;

  const subtotal = items.reduce((acc, item) => acc + item.totalUnitPrice * item.quantity, 0);

  let discountAmount = 0;
  if (appliedPromo) {
    if (appliedPromo.discountType === 'percentage') {
      discountAmount = Math.round((subtotal * appliedPromo.value) / 100);
    } else if (appliedPromo.discountType === 'fixed') {
      discountAmount = Math.min(subtotal, appliedPromo.value);
    }
  }

  const maxCoinsToSpend = Math.min(userCoins, Math.max(0, subtotal - discountAmount - 10));
  const coinsDiscount = useCoins ? maxCoinsToSpend : 0;

  const deliveryFee = subtotal >= 50 ? 0 : 10;
  const finalTotal = Math.max(0, subtotal - discountAmount - coinsDiscount + deliveryFee);
  const earnedCoins = Math.round(finalTotal * 0.05);

  const upsellItems = MENU_ITEMS.filter((i) =>
    ['sauce-cheese', 'snack-dodster-classic', 'drink-dodo-mors', 'dessert-cheesecake'].includes(i.id)
  );

  const handleApplyPromoCode = (e: React.FormEvent) => {
    e.preventDefault();
    if (!promoInput.trim()) return;
    const res = onApplyPromo(promoInput.trim());
    if (!res.success) {
      setPromoError(res.message);
    } else {
      setPromoError(null);
      setPromoInput('');
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-black/60 backdrop-blur-xs flex justify-end">
      {/* Backdrop click */}
      <div className="absolute inset-0" onClick={onClose}></div>

      {/* Drawer Container */}
      <div 
        className="relative w-full max-w-lg bg-[#F8F8F9] h-full shadow-2xl flex flex-col justify-between z-10 animate-in slide-in-from-right duration-300"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-4 sm:p-5 bg-white border-b border-gray-200 flex items-center justify-between">
          <div className="flex items-center space-x-2.5">
            <div className="w-9 h-9 rounded-full bg-orange-100 flex items-center justify-center text-[#FF6900]">
              <ShoppingBag className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-black text-gray-950 leading-tight">Корзина</h2>
              <span className="text-xs text-gray-500 font-medium">
                {items.length > 0
                  ? `${items.reduce((a, b) => a + b.quantity, 0)} товаров на ${subtotal} с.`
                  : 'Корзина пуста'}
              </span>
            </div>
          </div>

          <button
            id="cart-drawer-close-btn"
            onClick={onClose}
            className="w-9 h-9 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-700 flex items-center justify-center transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body Content */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-5">
          {items.length === 0 ? (
            /* Empty State */
            <div className="py-16 text-center space-y-4">
              <div className="w-24 h-24 rounded-full bg-orange-50 mx-auto flex items-center justify-center text-4xl shadow-inner">
                🍕
              </div>
              <div className="space-y-1">
                <h3 className="text-xl font-black text-gray-900">Ой, тут пусто!</h3>
                <p className="text-xs sm:text-sm text-gray-500 max-w-xs mx-auto">
                  Ваша корзина пуста. Выберите любимую горячую пиццу, додстер или сочный комбо из нашего меню.
                </p>
              </div>
              <button
                id="cart-empty-cta-btn"
                onClick={onClose}
                className="px-6 py-2.5 rounded-2xl bg-[#FF6900] text-white font-bold text-sm shadow-md hover:bg-[#E05C00] transition-colors"
              >
                Перейти к меню
              </button>
            </div>
          ) : (
            <>
              {/* Items List */}
              <div className="space-y-3">
                {items.map((cartItem) => {
                  const { item, quantity, options, totalUnitPrice, cartItemId } = cartItem;
                  return (
                    <div
                      key={cartItemId}
                      className="p-3.5 sm:p-4 bg-white rounded-2xl border border-gray-100 shadow-xs space-y-2.5"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex items-center space-x-3 min-w-0">
                          <img
                            src={item.image}
                            alt={item.name}
                            referrerPolicy="no-referrer"
                            className="w-14 h-14 rounded-xl object-cover flex-shrink-0"
                          />
                          <div className="min-w-0">
                            <h4 className="text-sm font-black text-gray-900 leading-tight">
                              {item.name}
                            </h4>

                            {/* Modifiers description */}
                            {options && (
                              <div className="text-[11px] text-gray-500 font-medium space-y-0.5 mt-0.5">
                                {options.size && (
                                  <span>
                                    {options.size} см, {options.dough === 'traditional' ? 'традиционное' : 'тонкое'} тесто
                                  </span>
                                )}
                                {options.crust && options.crust !== 'standard' && (
                                  <span className="block text-[#FF6900] font-semibold">
                                    + {options.crust === 'cheese' ? 'Сырный борт' : 'Хот-дог борт'}
                                  </span>
                                )}
                                {options.addedToppings && options.addedToppings.length > 0 && (
                                  <span className="block text-gray-600">
                                    + {options.addedToppings.map((t) => t.name).join(', ')}
                                  </span>
                                )}
                                {options.removedIngredients && options.removedIngredients.length > 0 && (
                                  <span className="block text-red-500 line-through">
                                    без: {options.removedIngredients.join(', ')}
                                  </span>
                                )}
                              </div>
                            )}
                          </div>
                        </div>

                        {/* Remove button */}
                        <button
                          onClick={() => onRemoveItem(cartItemId)}
                          className="text-gray-400 hover:text-red-500 p-1 transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>

                      {/* Line Item Bottom: Price & Quantity Controls */}
                      <div className="pt-2 border-t border-gray-50 flex items-center justify-between">
                        <div className="flex items-center space-x-2 bg-gray-100 rounded-xl p-1">
                          <button
                            id={`qty-minus-${cartItemId}`}
                            onClick={() => onUpdateQuantity(cartItemId, quantity - 1)}
                            className="w-6 h-6 rounded-lg bg-white text-gray-800 flex items-center justify-center font-bold hover:bg-gray-200 transition-colors"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="text-xs font-black px-1.5 text-gray-900">{quantity}</span>
                          <button
                            id={`qty-plus-${cartItemId}`}
                            onClick={() => onUpdateQuantity(cartItemId, quantity + 1)}
                            className="w-6 h-6 rounded-lg bg-white text-gray-800 flex items-center justify-center font-bold hover:bg-gray-200 transition-colors"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>

                        <div className="text-right">
                          <span className="text-sm font-black text-gray-950">
                            {totalUnitPrice * quantity} с.
                          </span>
                          {quantity > 1 && (
                            <span className="text-[10px] text-gray-400 block">
                              {totalUnitPrice} с. / шт
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* "Добавить к заказу" Upsell Carousel */}
              <div className="space-y-2 pt-2">
                <span className="text-xs font-black uppercase tracking-wider text-gray-500 block">
                  Добавить к заказу
                </span>
                <div className="flex space-x-2.5 overflow-x-auto no-scrollbar py-1">
                  {upsellItems.map((upItem) => (
                    <div
                      key={upItem.id}
                      className="flex-shrink-0 w-36 bg-white p-2.5 rounded-2xl border border-gray-100 shadow-2xs flex flex-col justify-between"
                    >
                      <img
                        src={upItem.image}
                        alt={upItem.name}
                        referrerPolicy="no-referrer"
                        className="w-full h-16 rounded-xl object-cover mb-2"
                      />
                      <span className="text-[11px] font-bold text-gray-900 line-clamp-1 block mb-1">
                        {upItem.name}
                      </span>
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-black text-gray-950">{upItem.price} с.</span>
                        <button
                          onClick={() => onQuickAddItem(upItem)}
                          className="w-6 h-6 rounded-lg bg-orange-100 hover:bg-[#FF6900] text-[#FF6900] hover:text-white flex items-center justify-center transition-colors font-bold"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Promo Code Box */}
              <div className="bg-white p-3.5 rounded-2xl border border-gray-100 space-y-2">
                <span className="text-xs font-bold text-gray-700 flex items-center space-x-1.5">
                  <Tag className="w-3.5 h-3.5 text-[#FF6900]" />
                  <span>Промокод на скидку</span>
                </span>

                {appliedPromo ? (
                  <div className="flex items-center justify-between p-2.5 rounded-xl bg-emerald-50 border border-emerald-200">
                    <div className="flex items-center space-x-2">
                      <Check className="w-4 h-4 text-emerald-600 font-bold" />
                      <div>
                        <span className="text-xs font-extrabold text-emerald-900 block">
                          Промокод {appliedPromo.code} применен!
                        </span>
                        <span className="text-[11px] text-emerald-700">
                          {appliedPromo.description} (-{discountAmount} с.)
                        </span>
                      </div>
                    </div>
                    <button
                      onClick={onRemovePromo}
                      className="text-xs font-bold text-gray-500 hover:text-red-500"
                    >
                      Отменить
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleApplyPromoCode} className="flex space-x-2">
                    <input
                      type="text"
                      placeholder="DODO20, DUSHANBE, HALAL10"
                      value={promoInput}
                      onChange={(e) => setPromoInput(e.target.value.toUpperCase())}
                      className="flex-1 px-3 py-2 rounded-xl bg-gray-50 border border-gray-200 text-xs font-bold uppercase tracking-wider outline-none focus:border-[#FF6900]"
                    />
                    <button
                      type="submit"
                      className="px-4 py-2 bg-gray-900 hover:bg-black text-white text-xs font-bold rounded-xl transition-colors"
                    >
                      Применить
                    </button>
                  </form>
                )}

                {promoError && (
                  <div className="flex items-center space-x-1 text-[11px] text-red-500 font-medium">
                    <AlertCircle className="w-3 h-3" />
                    <span>{promoError}</span>
                  </div>
                )}
              </div>

              {/* Dodo Coins Loyalty Toggle */}
              {userCoins > 0 && (
                <div className="bg-gradient-to-r from-amber-50 to-orange-50 p-3.5 rounded-2xl border border-amber-200 flex items-center justify-between">
                  <div className="flex items-center space-x-2.5">
                    <div className="w-8 h-8 rounded-full bg-amber-400 text-white flex items-center justify-center font-bold">
                      <Coins className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="text-xs font-black text-gray-900 block">
                        Списать {maxCoinsToSpend} коинов
                      </span>
                      <span className="text-[11px] text-gray-500">
                        У вас {userCoins} коинов (1 коин = 1 с.)
                      </span>
                    </div>
                  </div>

                  <button
                    onClick={() => onToggleUseCoins(!useCoins)}
                    className={`w-11 h-6 rounded-full transition-colors relative ${
                      useCoins ? 'bg-[#FF6900]' : 'bg-gray-300'
                    }`}
                  >
                    <span
                      className={`block w-4 h-4 rounded-full bg-white transition-transform ${
                        useCoins ? 'translate-x-6' : 'translate-x-1'
                      }`}
                    />
                  </button>
                </div>
              )}

              {/* Free delivery threshold meter */}
              <div className="p-3 bg-white rounded-2xl border border-gray-100 space-y-1.5">
                <div className="flex items-center justify-between text-xs font-bold">
                  <span>Доставка:</span>
                  <span className={subtotal >= 50 ? 'text-emerald-600' : 'text-gray-700'}>
                    {subtotal >= 50 ? 'Бесплатно 🎉' : '10 с. (Бесплатно от 50 с.)'}
                  </span>
                </div>
                <div className="w-full h-1.5 bg-gray-100 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-[#FF6900] transition-all duration-300"
                    style={{ width: `${Math.min(100, (subtotal / 50) * 100)}%` }}
                  ></div>
                </div>
                {subtotal < 50 && (
                  <span className="text-[10px] text-gray-400 block">
                    Добавьте еще товаров на {50 - subtotal} с. для бесплатной доставки!
                  </span>
                )}
              </div>
            </>
          )}
        </div>

        {/* Footer Checkout Summary */}
        {items.length > 0 && (
          <div className="p-4 sm:p-5 bg-white border-t border-gray-200 space-y-3">
            {/* Price lines */}
            <div className="space-y-1 text-xs">
              <div className="flex justify-between text-gray-500 font-medium">
                <span>Товары ({items.reduce((a, b) => a + b.quantity, 0)} шт)</span>
                <span>{subtotal} с.</span>
              </div>
              {discountAmount > 0 && (
                <div className="flex justify-between text-emerald-600 font-bold">
                  <span>Скидка по промокоду</span>
                  <span>-{discountAmount} с.</span>
                </div>
              )}
              {coinsDiscount > 0 && (
                <div className="flex justify-between text-amber-600 font-bold">
                  <span>Оплата Папакоинами</span>
                  <span>-{coinsDiscount} с.</span>
                </div>
              )}
              <div className="flex justify-between text-gray-500 font-medium">
                <span>Доставка курьером</span>
                <span>{deliveryFee === 0 ? 'Бесплатно' : `${deliveryFee} с.`}</span>
              </div>
            </div>

            {/* Total Row & Cashback Badge */}
            <div className="flex items-center justify-between pt-1">
              <div>
                <span className="text-xs text-gray-400 font-bold block">Сумма заказа</span>
                <div className="flex items-baseline space-x-1">
                  <span className="text-2xl font-black text-gray-950">{finalTotal}</span>
                  <span className="text-sm font-bold text-gray-700">сомони</span>
                </div>
              </div>

              <div className="px-2.5 py-1 rounded-xl bg-amber-50 text-amber-900 border border-amber-200 text-xs font-bold flex items-center space-x-1">
                <Coins className="w-3.5 h-3.5 text-amber-500" />
                <span>+{earnedCoins} коинов</span>
              </div>
            </div>

            {/* Checkout Action Button */}
            <button
              id="cart-checkout-proceed-btn"
              onClick={() => {
                onProceedToCheckout();
              }}
              className="w-full py-3.5 px-6 rounded-2xl bg-[#FF6900] hover:bg-[#E05C00] active:scale-98 text-white font-black text-base shadow-xl shadow-orange-500/30 flex items-center justify-center space-x-2 transition-all cursor-pointer"
            >
              <span>К оформлению заказа</span>
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
