import React from 'react';
import { 
  X, 
  MapPin, 
  Phone, 
  User, 
  CreditCard, 
  Banknote, 
  Smartphone, 
  Clock, 
  CheckCircle2, 
  ShieldCheck, 
  Sparkles,
  ChevronRight
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { CartItem, Order, OrderStatus } from '../types';
import { DUSHANBE_RESTAURANTS } from '../data/restaurantsData';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  subtotal: number;
  discount: number;
  coinsDiscount: number;
  deliveryFee: number;
  finalTotal: number;
  onOrderPlaced: (newOrder: Order) => void;
  selectedCity: string;
}

export const CheckoutModal: React.FC<CheckoutModalProps> = ({
  isOpen,
  onClose,
  items,
  subtotal,
  discount,
  coinsDiscount,
  deliveryFee,
  finalTotal,
  onOrderPlaced,
  selectedCity,
}) => {
  const [deliveryType, setDeliveryType] = React.useState<'delivery' | 'pickup'>('delivery');
  const [pickupRestaurantId, setPickupRestaurantId] = React.useState(DUSHANBE_RESTAURANTS[0].id);

  // Address inputs
  const [street, setStreet] = React.useState('');
  const [house, setHouse] = React.useState('');
  const [apartment, setApartment] = React.useState('');
  const [entrance, setEntrance] = React.useState('');
  const [floor, setFloor] = React.useState('');
  const [intercom, setIntercom] = React.useState('');
  const [comment, setComment] = React.useState('');

  // Time & Contact
  const [timeMode, setTimeMode] = React.useState<'asap' | 'scheduled'>('asap');
  const [scheduledTime, setScheduledTime] = React.useState('18:00');
  const [customerName, setCustomerName] = React.useState('Сомон');
  const [customerPhone, setCustomerPhone] = React.useState('+992 90 000 00 00');

  // Payment
  const [paymentMethod, setPaymentMethod] = React.useState<'cash' | 'card_online' | 'korti_milli' | 'alif_dc'>('cash');
  const [cashChange, setCashChange] = React.useState('exact');

  const popularStreets = [
    'пр. Рудаки',
    'пр. Айни',
    'пр. Исмоили Сомони',
    'ул. Нусратулло Махсум (82 мкр)',
    'ул. Негмата Карабаева',
    'ул. Борбад',
    'ул. Бехзод (ТРЦ Душанбе Молл)',
    'ул. Шевченко',
  ];

  if (!isOpen) return null;

  const handleSubmitOrder = (e: React.FormEvent) => {
    e.preventDefault();

    // Trigger celebration confetti
    try {
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#FF6900', '#FF9F00', '#10B981', '#6366F1'],
      });
    } catch {
      // ignore
    }

    const orderId = `TJ-${Math.floor(100000 + Math.random() * 900000)}`;
    const newOrder: Order = {
      id: orderId,
      createdAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      status: 'accepted',
      items: [...items],
      subtotal,
      discount,
      coinsSpent: coinsDiscount,
      coinsEarned: Math.round(finalTotal * 0.05),
      deliveryFee,
      total: finalTotal,
      deliveryType,
      address:
        deliveryType === 'delivery'
          ? {
              street: street || 'пр. Рудаки',
              house: house || '15',
              apartment,
              entrance,
              floor,
              intercom,
              comment,
            }
          : undefined,
      pickupLocationId: deliveryType === 'pickup' ? pickupRestaurantId : undefined,
      scheduledTime: timeMode === 'scheduled' ? scheduledTime : undefined,
      customer: {
        name: customerName || 'Гость Papa',
        phone: customerPhone || '+992 44 600 00 20',
      },
      paymentMethod,
      cashChangeFrom: paymentMethod === 'cash' ? cashChange : undefined,
      estimatedMinutes: deliveryType === 'delivery' ? 32 : 15,
    };

    onOrderPlaced(newOrder);
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/75 backdrop-blur-xs flex items-center justify-center p-0 sm:p-4 overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-2xl bg-[#F8F8FA] sm:rounded-3xl shadow-2xl overflow-hidden flex flex-col my-auto max-h-full sm:max-h-[92vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-5 bg-white border-b border-gray-200 flex items-center justify-between sticky top-0 z-20">
          <div>
            <h2 className="text-xl font-black text-gray-950">Оформление заказа</h2>
            <span className="text-xs text-gray-500 font-medium">
              Доставка пиццы за 60 минут или бесплатно!
            </span>
          </div>

          <button
            id="checkout-close-btn"
            onClick={onClose}
            className="w-9 h-9 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-700 flex items-center justify-center transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Form Body */}
        <form onSubmit={handleSubmitOrder} className="p-5 sm:p-6 space-y-6 overflow-y-auto flex-1">
          {/* 1. DELIVERY VS PICKUP */}
          <div className="bg-white p-4 rounded-2xl border border-gray-100 space-y-3">
            <span className="text-xs font-black uppercase tracking-wider text-gray-400">
              1. Способ получения
            </span>
            <div className="grid grid-cols-2 gap-2 bg-gray-100 p-1.5 rounded-2xl">
              <button
                type="button"
                id="checkout-type-delivery-btn"
                onClick={() => setDeliveryType('delivery')}
                className={`py-2.5 rounded-xl text-xs font-black transition-all flex items-center justify-center space-x-1.5 ${
                  deliveryType === 'delivery'
                    ? 'bg-white text-gray-950 shadow-md font-black'
                    : 'text-gray-600'
                }`}
              >
                <span>🛵 Доставка курьером</span>
              </button>
              <button
                type="button"
                id="checkout-type-pickup-btn"
                onClick={() => setDeliveryType('pickup')}
                className={`py-2.5 rounded-xl text-xs font-black transition-all flex items-center justify-center space-x-1.5 ${
                  deliveryType === 'pickup'
                    ? 'bg-white text-gray-950 shadow-md font-black'
                    : 'text-gray-600'
                }`}
              >
                <span>🏪 Самовывоз (скидка)</span>
              </button>
            </div>

            {deliveryType === 'delivery' ? (
              /* Delivery Address Fields */
              <div className="space-y-3 pt-2">
                <div>
                  <label className="text-xs font-bold text-gray-700 block mb-1">
                    Улица в {selectedCity} *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Например: пр. Рудаки или ул. Айни"
                    value={street}
                    onChange={(e) => setStreet(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-gray-50 border border-gray-200 text-sm font-medium outline-none focus:border-[#FF6900]"
                  />

                  {/* Popular streets quick chips */}
                  <div className="flex flex-wrap gap-1.5 mt-2">
                    {popularStreets.map((s) => (
                      <button
                        type="button"
                        key={s}
                        onClick={() => setStreet(s)}
                        className="px-2.5 py-1 rounded-lg bg-gray-100 hover:bg-orange-50 hover:text-[#FF6900] text-[11px] font-semibold text-gray-600 transition-colors"
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  <div>
                    <label className="text-[11px] font-bold text-gray-600 block mb-1">Дом *</label>
                    <input
                      type="text"
                      required
                      placeholder="15"
                      value={house}
                      onChange={(e) => setHouse(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl bg-gray-50 border border-gray-200 text-xs font-medium outline-none focus:border-[#FF6900]"
                    />
                  </div>
                  <div>
                    <label className="text-[11px] font-bold text-gray-600 block mb-1">Кв / Офис</label>
                    <input
                      type="text"
                      placeholder="42"
                      value={apartment}
                      onChange={(e) => setApartment(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl bg-gray-50 border border-gray-200 text-xs font-medium outline-none focus:border-[#FF6900]"
                    />
                  </div>
                  <div>
                    <label className="text-[11px] font-bold text-gray-600 block mb-1">Подъезд</label>
                    <input
                      type="text"
                      placeholder="2"
                      value={entrance}
                      onChange={(e) => setEntrance(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl bg-gray-50 border border-gray-200 text-xs font-medium outline-none focus:border-[#FF6900]"
                    />
                  </div>
                  <div>
                    <label className="text-[11px] font-bold text-gray-600 block mb-1">Этаж</label>
                    <input
                      type="text"
                      placeholder="4"
                      value={floor}
                      onChange={(e) => setFloor(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl bg-gray-50 border border-gray-200 text-xs font-medium outline-none focus:border-[#FF6900]"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-[11px] font-bold text-gray-600 block mb-1">
                    Комментарий для курьера
                  </label>
                  <input
                    type="text"
                    placeholder="Код домофона, оставить у двери, позвонить..."
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    className="w-full px-3.5 py-2 rounded-xl bg-gray-50 border border-gray-200 text-xs font-medium outline-none focus:border-[#FF6900]"
                  />
                </div>
              </div>
            ) : (
              /* Pickup location selector */
              <div className="space-y-2 pt-2">
                <label className="text-xs font-bold text-gray-700 block">
                  Выберите пиццерию в Душанбе:
                </label>
                <div className="space-y-2">
                  {DUSHANBE_RESTAURANTS.map((resto) => {
                    const isSelected = pickupRestaurantId === resto.id;
                    return (
                      <button
                        type="button"
                        key={resto.id}
                        onClick={() => setPickupRestaurantId(resto.id)}
                        className={`w-full p-3 rounded-2xl border text-left flex items-start space-x-3 transition-all ${
                          isSelected
                            ? 'border-[#FF6900] bg-orange-50/60 shadow-xs'
                            : 'border-gray-200 bg-white hover:border-gray-300'
                        }`}
                      >
                        <MapPin className={`w-5 h-5 mt-0.5 ${isSelected ? 'text-[#FF6900]' : 'text-gray-400'}`} />
                        <div>
                          <span className="text-xs font-black text-gray-900 block">{resto.name}</span>
                          <span className="text-[11px] text-gray-500">{resto.address}</span>
                          <span className="text-[10px] text-emerald-600 font-bold block mt-0.5">
                            {resto.hours}
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {/* 2. TIME OF DELIVERY */}
          <div className="bg-white p-4 rounded-2xl border border-gray-100 space-y-3">
            <span className="text-xs font-black uppercase tracking-wider text-gray-400">
              2. Время доставки
            </span>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setTimeMode('asap')}
                className={`p-3 rounded-xl border text-left transition-all ${
                  timeMode === 'asap'
                    ? 'border-[#FF6900] bg-orange-50/60 font-bold text-[#FF6900]'
                    : 'border-gray-200 text-gray-700'
                }`}
              >
                <div className="flex items-center space-x-1.5">
                  <Clock className="w-4 h-4 text-[#FF6900]" />
                  <span className="text-xs font-bold">Как можно быстрее</span>
                </div>
                <span className="text-[11px] text-gray-500 block mt-0.5">~ 30-40 минут</span>
              </button>

              <button
                type="button"
                onClick={() => setTimeMode('scheduled')}
                className={`p-3 rounded-xl border text-left transition-all ${
                  timeMode === 'scheduled'
                    ? 'border-[#FF6900] bg-orange-50/60 font-bold text-[#FF6900]'
                    : 'border-gray-200 text-gray-700'
                }`}
              >
                <div className="flex items-center space-x-1.5">
                  <Clock className="w-4 h-4 text-gray-400" />
                  <span className="text-xs font-bold">Ко времени</span>
                </div>
                <span className="text-[11px] text-gray-500 block mt-0.5">Сегодня к {scheduledTime}</span>
              </button>
            </div>
          </div>

          {/* 3. CONTACT DATA */}
          <div className="bg-white p-4 rounded-2xl border border-gray-100 space-y-3">
            <span className="text-xs font-black uppercase tracking-wider text-gray-400">
              3. Контактные данные
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="text-[11px] font-bold text-gray-600 block mb-1">Имя *</label>
                <div className="relative">
                  <User className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    required
                    placeholder="Ваше имя"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-gray-50 border border-gray-200 text-xs font-medium outline-none focus:border-[#FF6900]"
                  />
                </div>
              </div>

              <div>
                <label className="text-[11px] font-bold text-gray-600 block mb-1">Телефон *</label>
                <div className="relative">
                  <Phone className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    required
                    placeholder="+992 90 123 45 67"
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                    className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-gray-50 border border-gray-200 text-xs font-medium outline-none focus:border-[#FF6900]"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* 4. PAYMENT METHOD */}
          <div className="bg-white p-4 rounded-2xl border border-gray-100 space-y-3">
            <span className="text-xs font-black uppercase tracking-wider text-gray-400">
              4. Способ оплаты
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              <button
                type="button"
                onClick={() => setPaymentMethod('cash')}
                className={`p-3 rounded-xl border text-left transition-all ${
                  paymentMethod === 'cash'
                    ? 'border-[#FF6900] bg-orange-50 text-[#FF6900]'
                    : 'border-gray-200 text-gray-700 bg-white'
                }`}
              >
                <Banknote className="w-5 h-5 mb-1 text-emerald-600" />
                <span className="text-xs font-black block">Наличными</span>
                <span className="text-[10px] text-gray-500">Курьеру при получении</span>
              </button>

              <button
                type="button"
                onClick={() => setPaymentMethod('korti_milli')}
                className={`p-3 rounded-xl border text-left transition-all ${
                  paymentMethod === 'korti_milli'
                    ? 'border-[#FF6900] bg-orange-50 text-[#FF6900]'
                    : 'border-gray-200 text-gray-700 bg-white'
                }`}
              >
                <CreditCard className="w-5 h-5 mb-1 text-blue-600" />
                <span className="text-xs font-black block">Корти Милли</span>
                <span className="text-[10px] text-gray-500">Банковской картой онлайн</span>
              </button>

              <button
                type="button"
                onClick={() => setPaymentMethod('alif_dc')}
                className={`p-3 rounded-xl border text-left transition-all ${
                  paymentMethod === 'alif_dc'
                    ? 'border-[#FF6900] bg-orange-50 text-[#FF6900]'
                    : 'border-gray-200 text-gray-700 bg-white'
                }`}
              >
                <Smartphone className="w-5 h-5 mb-1 text-purple-600" />
                <span className="text-xs font-black block">Alif / DC</span>
                <span className="text-[10px] text-gray-500">Через QR или кошелек</span>
              </button>
            </div>

            {paymentMethod === 'cash' && (
              <div className="pt-2 flex items-center space-x-2">
                <span className="text-xs text-gray-600 font-bold">Сдача с:</span>
                {['exact', '100', '200', '500'].map((opt) => (
                  <button
                    type="button"
                    key={opt}
                    onClick={() => setCashChange(opt)}
                    className={`px-3 py-1 rounded-lg text-xs font-bold border transition-colors ${
                      cashChange === opt
                        ? 'bg-gray-900 text-white border-gray-900'
                        : 'bg-gray-50 border-gray-200 text-gray-700'
                    }`}
                  >
                    {opt === 'exact' ? 'Без сдачи' : `${opt} с.`}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Sticky Bottom Order Placer */}
          <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm flex items-center justify-between sticky bottom-0 z-20">
            <div>
              <span className="text-xs text-gray-400 font-bold block">К оплате</span>
              <div className="flex items-baseline space-x-1">
                <span className="text-2xl font-black text-gray-950">{finalTotal}</span>
                <span className="text-sm font-bold text-gray-700">сомони</span>
              </div>
            </div>

            <button
              type="submit"
              id="checkout-confirm-order-btn"
              className="py-3.5 px-8 rounded-2xl bg-[#FF6900] hover:bg-[#E05C00] active:scale-98 text-white font-black text-base shadow-xl shadow-orange-500/30 transition-all cursor-pointer"
            >
              Оформить заказ на {finalTotal} с.
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
