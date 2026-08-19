import React from 'react';
import { 
  X, 
  CheckCircle2, 
  Clock, 
  MapPin, 
  Phone, 
  Video, 
  ChefHat, 
  Flame, 
  PackageCheck, 
  Bike, 
  Sparkles,
  ChevronRight,
  Eye,
  Star
} from 'lucide-react';
import { Order, OrderStatus } from '../types';

interface OrderTrackerModalProps {
  order: Order | null;
  onClose: () => void;
  onOpenKitchenCam: () => void;
}

export const OrderTrackerModal: React.FC<OrderTrackerModalProps> = ({
  order,
  onClose,
  onOpenKitchenCam,
}) => {
  const [currentStepIndex, setCurrentStepIndex] = React.useState(1);
  const [secondsRemaining, setSecondsRemaining] = React.useState(1860); // ~31 mins
  const [courierRating, setCourierRating] = React.useState(0);
  const [isRatingSent, setIsRatingSent] = React.useState(false);

  const steps = [
    {
      id: 'accepted',
      title: 'Заказ принят',
      desc: 'Отправлен на кухню пиццерии',
      icon: <ChefHat className="w-5 h-5" />,
      time: '12:00',
    },
    {
      id: 'preparing',
      title: 'Раскатка теста и соус',
      desc: 'Пиццамейкер бережно раскатывает тесто',
      icon: <Sparkles className="w-5 h-5" />,
      time: '12:04',
    },
    {
      id: 'in_oven',
      title: 'В печи (320°C)',
      desc: 'Выпекается в горячей каменной печи',
      icon: <Flame className="w-5 h-5 text-orange-500" />,
      time: '12:10',
    },
    {
      id: 'packing',
      title: 'Контроль качества',
      desc: 'Проверка корочки и упаковка в термосумку',
      icon: <PackageCheck className="w-5 h-5 text-purple-500" />,
      time: '12:16',
    },
    {
      id: 'delivering',
      title: 'Курьер спешит к вам',
      desc: 'Доставка по городу Душанбе на скутере',
      icon: <Bike className="w-5 h-5 text-emerald-500" />,
      time: '12:22',
    },
    {
      id: 'delivered',
      title: 'Заказ доставлен!',
      desc: 'Приятного аппетита и отличного дня!',
      icon: <CheckCircle2 className="w-5 h-5 text-emerald-600" />,
      time: '12:31',
    },
  ];

  React.useEffect(() => {
    const timer = setInterval(() => {
      setSecondsRemaining((prev) => Math.max(0, prev - 1));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  if (!order) return null;

  const minutes = Math.floor(secondsRemaining / 60);
  const seconds = secondsRemaining % 60;
  const timeFormatted = `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/75 backdrop-blur-xs flex items-center justify-center p-0 sm:p-4 overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-3xl bg-[#F8F8FA] sm:rounded-3xl shadow-2xl overflow-hidden flex flex-col my-auto max-h-full sm:max-h-[92vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Header */}
        <div className="p-5 bg-white border-b border-gray-200 flex items-center justify-between sticky top-0 z-20">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-2xl bg-orange-100 flex items-center justify-center text-[#FF6900]">
              <Clock className="w-6 h-6 animate-spin-slow" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <h2 className="text-lg font-black text-gray-950">Заказ #{order.id}</h2>
                <span className="px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-[11px] font-extrabold border border-emerald-200">
                  Готовится в Душанбе
                </span>
              </div>
              <span className="text-xs text-gray-500 font-medium">
                Оформлен в {order.createdAt} • Сумма {order.total} с.
              </span>
            </div>
          </div>

          <button
            id="order-tracker-close-btn"
            onClick={onClose}
            className="w-9 h-9 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-700 flex items-center justify-center transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-5 sm:p-6 space-y-6 overflow-y-auto flex-1">
          {/* ESTIMATED TIME BANNER */}
          <div className="bg-gradient-to-r from-orange-600 to-amber-500 rounded-3xl p-6 text-white flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-lg shadow-orange-500/20">
            <div className="space-y-1">
              <span className="text-xs uppercase font-black tracking-widest text-orange-200">
                Гарантия 60 минут или пицца бесплатно
              </span>
              <h3 className="text-2xl sm:text-3xl font-black">
                {currentStepIndex >= 5 ? 'Уже у вас в руках!' : `Осталось ~ ${timeFormatted}`}
              </h3>
              <p className="text-xs text-orange-100 font-medium">
                Пицца выпекается и прибудет горячей прямо к вашей двери
              </p>
            </div>

            {/* Quick Live Kitchen Cam Trigger */}
            <button
              onClick={onOpenKitchenCam}
              className="px-4 py-2.5 rounded-2xl bg-white text-gray-900 hover:bg-orange-50 font-black text-xs shadow flex items-center space-x-2 transition-transform active:scale-95 flex-shrink-0"
            >
              <span className="w-2 h-2 rounded-full bg-red-500 animate-ping"></span>
              <Video className="w-4 h-4 text-red-500" />
              <span>Камера на кухне</span>
            </button>
          </div>

          {/* SIMULATION STEP CONTROLS (for test previewing) */}
          <div className="bg-white p-3 rounded-2xl border border-gray-100 flex items-center justify-between">
            <span className="text-xs font-bold text-gray-500">Симуляция статуса:</span>
            <div className="flex space-x-1.5 overflow-x-auto">
              {steps.map((s, idx) => (
                <button
                  key={s.id}
                  onClick={() => setCurrentStepIndex(idx)}
                  className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-colors ${
                    currentStepIndex === idx
                      ? 'bg-[#FF6900] text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {idx + 1}
                </button>
              ))}
            </div>
          </div>

          {/* STEP BY STEP TIMELINE */}
          <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-xs space-y-6">
            <h4 className="text-sm font-black uppercase tracking-wider text-gray-400">
              Этапы приготовления заказа
            </h4>

            <div className="space-y-4">
              {steps.map((step, idx) => {
                const isPassed = idx < currentStepIndex;
                const isCurrent = idx === currentStepIndex;
                const isFuture = idx > currentStepIndex;

                return (
                  <div key={step.id} className="flex items-start space-x-4 relative">
                    {/* Vertical connecting line */}
                    {idx < steps.length - 1 && (
                      <div
                        className={`absolute left-5 top-10 bottom-0 w-0.5 -mb-4 transition-colors ${
                          idx < currentStepIndex ? 'bg-emerald-500' : 'bg-gray-200'
                        }`}
                      ></div>
                    )}

                    {/* Step Icon Badge */}
                    <div
                      className={`w-10 h-10 rounded-2xl flex items-center justify-center flex-shrink-0 z-10 transition-all ${
                        isPassed
                          ? 'bg-emerald-500 text-white shadow-md shadow-emerald-500/20'
                          : isCurrent
                          ? 'bg-[#FF6900] text-white ring-4 ring-orange-100 shadow-lg shadow-orange-500/30'
                          : 'bg-gray-100 text-gray-400'
                      }`}
                    >
                      {isPassed ? <CheckCircle2 className="w-5 h-5" /> : step.icon}
                    </div>

                    {/* Step Details */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <span
                          className={`text-sm font-black leading-tight ${
                            isCurrent
                              ? 'text-[#FF6900]'
                              : isPassed
                              ? 'text-gray-900'
                              : 'text-gray-400'
                          }`}
                        >
                          {step.title}
                        </span>
                        {isCurrent && (
                          <span className="px-2 py-0.5 rounded-full bg-orange-100 text-[#FF6900] text-[10px] font-black uppercase tracking-wider animate-pulse">
                            Сейчас
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-gray-500 mt-0.5">{step.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* KITCHEN WEBCAM PREVIEW BOX */}
          <div className="bg-white p-5 rounded-3xl border border-gray-100 space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <span className="w-2.5 h-2.5 rounded-full bg-red-500 animate-ping"></span>
                <h4 className="text-sm font-black text-gray-900">
                  Прямой эфир с кухни (Душанбе)
                </h4>
              </div>

              <button
                onClick={onOpenKitchenCam}
                className="text-xs font-bold text-[#FF6900] hover:underline flex items-center space-x-1"
              >
                <span>Развернуть камеру</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            {/* Webcam Screen Simulation */}
            <div
              onClick={onOpenKitchenCam}
              className="relative aspect-video w-full rounded-2xl overflow-hidden bg-black cursor-pointer group shadow-md"
            >
              <img
                src="https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=800&q=80"
                alt="Кухня Papa Pizza"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover opacity-85 group-hover:scale-105 transition-transform duration-500"
              />

              <div className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-red-600 text-white text-[10px] font-black uppercase flex items-center space-x-1.5 shadow">
                <span className="w-1.5 h-1.5 rounded-full bg-white animate-ping"></span>
                <span>LIVE • Камера 1 (Раскатка)</span>
              </div>

              <div className="absolute bottom-3 left-3 bg-black/60 backdrop-blur-xs px-3 py-1.5 rounded-xl text-white text-xs font-bold">
                Пиццерия: пр. Рудаки 32 • Печь 320°C
              </div>

              <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent flex items-center justify-center">
                <div className="w-12 h-12 rounded-full bg-[#FF6900] text-white flex items-center justify-center shadow-xl group-hover:scale-110 transition-transform">
                  <Eye className="w-6 h-6" />
                </div>
              </div>
            </div>
          </div>

          {/* COURIER & DESTINATION INFO */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Courier info card */}
            <div className="bg-white p-4 rounded-2xl border border-gray-100 space-y-2">
              <span className="text-xs font-black uppercase tracking-wider text-gray-400">
                Ваш курьер
              </span>
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 rounded-2xl bg-orange-100 flex items-center justify-center font-black text-[#FF6900] text-lg">
                  🛵
                </div>
                <div>
                  <span className="text-sm font-black text-gray-900 block">Алишер С.</span>
                  <span className="text-xs text-gray-500">Скутер Papa #14 • Рейтинг 4.98 ⭐</span>
                </div>
              </div>
              <a
                href="tel:+992446000020"
                className="w-full py-2 bg-gray-50 hover:bg-gray-100 rounded-xl text-xs font-bold text-gray-800 flex items-center justify-center space-x-1.5 transition-colors block text-center"
              >
                <Phone className="w-3.5 h-3.5 text-[#FF6900]" />
                <span>Связаться с курьером</span>
              </a>
            </div>

            {/* Delivery address card */}
            <div className="bg-white p-4 rounded-2xl border border-gray-100 space-y-2">
              <span className="text-xs font-black uppercase tracking-wider text-gray-400">
                Адрес доставки
              </span>
              <div className="flex items-start space-x-2">
                <MapPin className="w-4 h-4 text-[#FF6900] mt-0.5 flex-shrink-0" />
                <span className="text-xs font-bold text-gray-800">
                  {order.address
                    ? `${order.address.street}, д. ${order.address.house}${
                        order.address.apartment ? `, кв. ${order.address.apartment}` : ''
                      }`
                    : 'Самовывоз из пиццерии'}
                </span>
              </div>
              <div className="text-[11px] text-gray-500 font-medium">
                Получатель: {order.customer.name} ({order.customer.phone})
              </div>
            </div>
          </div>

          {/* RATING SECTION IF DELIVERED */}
          {currentStepIndex === 5 && (
            <div className="bg-amber-50 p-5 rounded-3xl border border-amber-200 text-center space-y-3">
              <h4 className="text-base font-black text-amber-950">
                Оцените доставку и пиццу!
              </h4>
              <p className="text-xs text-amber-800">
                Ваш отзыв помогает пиццамейкерам и курьерам становиться лучше
              </p>

              <div className="flex items-center justify-center space-x-2">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    onClick={() => {
                      setCourierRating(star);
                      setIsRatingSent(true);
                    }}
                    className="p-1 text-2xl hover:scale-125 transition-transform"
                  >
                    <Star
                      className={`w-7 h-7 ${
                        star <= courierRating
                          ? 'fill-amber-400 text-amber-400'
                          : 'text-gray-300'
                      }`}
                    />
                  </button>
                ))}
              </div>

              {isRatingSent && (
                <span className="text-xs font-bold text-emerald-700 block">
                  Спасибо за вашу оценку! Вам начислено +10 Папакоинов 🪙
                </span>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
