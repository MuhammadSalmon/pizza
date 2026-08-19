import React from 'react';
import { X, Coins, Clock, MapPin, Gift, Copy, Check, Repeat, Phone, User } from 'lucide-react';
import { Order, UserProfile } from '../types';

interface UserProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
  user: UserProfile;
  ordersHistory: Order[];
  onReorder: (order: Order) => void;
}

export const UserProfileModal: React.FC<UserProfileModalProps> = ({
  isOpen,
  onClose,
  user,
  ordersHistory,
  onReorder,
}) => {
  const [copied, setCopied] = React.useState(false);
  const [activeTab, setActiveTab] = React.useState<'coins' | 'orders' | 'addresses'>('coins');

  if (!isOpen) return null;

  const handleCopyReferral = () => {
    navigator.clipboard.writeText(`https://papapizza.tj/invite/${user.referralCode}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/75 backdrop-blur-xs flex items-center justify-center p-0 sm:p-4 overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-2xl bg-white sm:rounded-3xl shadow-2xl overflow-hidden flex flex-col my-auto max-h-full sm:max-h-[90vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-5 sm:p-6 bg-gradient-to-r from-gray-900 to-gray-800 text-white flex items-center justify-between">
          <div className="flex items-center space-x-3.5">
            <div className="w-12 h-12 rounded-2xl bg-[#FF6900] text-white flex items-center justify-center text-xl font-black shadow-lg shadow-orange-500/30">
              {user.name.charAt(0)}
            </div>
            <div>
              <h2 className="text-lg sm:text-xl font-black">{user.name}</h2>
              <span className="text-xs text-gray-300 font-medium">{user.phone}</span>
            </div>
          </div>

          <button
            onClick={onClose}
            className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab navigation */}
        <div className="flex border-b border-gray-200 bg-gray-50 px-5 pt-2 text-xs sm:text-sm font-bold">
          <button
            onClick={() => setActiveTab('coins')}
            className={`pb-3 px-3 transition-colors border-b-2 flex items-center space-x-1.5 ${
              activeTab === 'coins'
                ? 'border-[#FF6900] text-[#FF6900]'
                : 'border-transparent text-gray-500 hover:text-gray-900'
            }`}
          >
            <Coins className="w-4 h-4 text-amber-500" />
            <span>Папакоины ({user.dodoCoins})</span>
          </button>

          <button
            onClick={() => setActiveTab('orders')}
            className={`pb-3 px-3 transition-colors border-b-2 flex items-center space-x-1.5 ${
              activeTab === 'orders'
                ? 'border-[#FF6900] text-[#FF6900]'
                : 'border-transparent text-gray-500 hover:text-gray-900'
            }`}
          >
            <Clock className="w-4 h-4" />
            <span>История заказов ({ordersHistory.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('addresses')}
            className={`pb-3 px-3 transition-colors border-b-2 flex items-center space-x-1.5 ${
              activeTab === 'addresses'
                ? 'border-[#FF6900] text-[#FF6900]'
                : 'border-transparent text-gray-500 hover:text-gray-900'
            }`}
          >
            <MapPin className="w-4 h-4" />
            <span>Мои адреса</span>
          </button>
        </div>

        {/* Tab Content */}
        <div className="p-5 sm:p-6 overflow-y-auto flex-1 space-y-5">
          {activeTab === 'coins' && (
            <div className="space-y-5">
              {/* Balance Card */}
              <div className="bg-gradient-to-br from-amber-400 to-orange-500 rounded-3xl p-6 text-white shadow-xl shadow-orange-500/20 flex items-center justify-between">
                <div>
                  <span className="text-xs uppercase font-black tracking-widest text-amber-100 block">
                    Ваш баланс Папакоинов
                  </span>
                  <div className="flex items-baseline space-x-2 mt-1">
                    <span className="text-4xl sm:text-5xl font-black">{user.dodoCoins}</span>
                    <span className="text-lg font-bold text-amber-100">коинов (TJS)</span>
                  </div>
                  <span className="text-xs text-white/90 font-medium block mt-2">
                    1 Папакоин = 1 сомони скидки на любой заказ
                  </span>
                </div>

                <div className="w-16 h-16 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-3xl">
                  🪙
                </div>
              </div>

              {/* Referral Friends Box */}
              <div className="bg-orange-50 rounded-2xl p-4 border border-orange-200 space-y-2">
                <div className="flex items-center space-x-2">
                  <Gift className="w-5 h-5 text-[#FF6900]" />
                  <h4 className="text-sm font-black text-gray-900">
                    Дарите 15 сомони друзьям и получайте 20 коинов!
                  </h4>
                </div>
                <p className="text-xs text-gray-600">
                  Поделитесь ссылкой с другом в Душанбе. Друг получит скидку 15 с., а вы — 20 коинов после его первого заказа.
                </p>

                <div className="flex items-center space-x-2 pt-1">
                  <input
                    type="text"
                    readOnly
                    value={`https://papapizza.tj/invite/${user.referralCode}`}
                    className="flex-1 px-3 py-2 rounded-xl bg-white border border-gray-200 text-xs font-mono text-gray-700 select-all"
                  />
                  <button
                    onClick={handleCopyReferral}
                    className="px-4 py-2 bg-[#FF6900] hover:bg-[#E05C00] text-white text-xs font-bold rounded-xl flex items-center space-x-1.5 transition-colors"
                  >
                    {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copied ? 'Скопировано!' : 'Копировать'}</span>
                  </button>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'orders' && (
            <div className="space-y-3">
              {ordersHistory.length === 0 ? (
                <div className="py-12 text-center text-gray-500 space-y-2">
                  <span className="text-3xl block">📦</span>
                  <p className="text-sm font-bold">Вы пока не делали заказов</p>
                  <p className="text-xs">Сделайте первый заказ, чтобы попробовать самую вкусную пиццу!</p>
                </div>
              ) : (
                ordersHistory.map((ord) => (
                  <div
                    key={ord.id}
                    className="p-4 rounded-2xl border border-gray-200 bg-white space-y-3 shadow-2xs"
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <span className="text-xs font-black text-gray-900 block">
                          Заказ #{ord.id}
                        </span>
                        <span className="text-[11px] text-gray-400">
                          {ord.createdAt} • {ord.deliveryType === 'delivery' ? 'Доставка' : 'Самовывоз'}
                        </span>
                      </div>

                      <div className="text-right">
                        <span className="text-sm font-black text-gray-950">{ord.total} с.</span>
                        <span className="text-[10px] text-emerald-600 font-bold block">
                          Выполнен
                        </span>
                      </div>
                    </div>

                    <div className="text-xs text-gray-600 space-y-1 border-t border-gray-100 pt-2">
                      {ord.items.map((it, idx) => (
                        <div key={idx} className="flex justify-between">
                          <span>
                            {it.quantity}x {it.item.name}
                          </span>
                          <span className="font-bold">{it.totalUnitPrice * it.quantity} с.</span>
                        </div>
                      ))}
                    </div>

                    <div className="pt-1 flex justify-end">
                      <button
                        onClick={() => {
                          onReorder(ord);
                          onClose();
                        }}
                        className="px-3.5 py-1.5 rounded-xl bg-orange-50 hover:bg-[#FF6900] text-[#FF6900] hover:text-white text-xs font-bold flex items-center space-x-1.5 transition-colors"
                      >
                        <Repeat className="w-3.5 h-3.5" />
                        <span>Повторить этот заказ</span>
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          )}

          {activeTab === 'addresses' && (
            <div className="space-y-3">
              {user.savedAddresses.map((addr) => (
                <div
                  key={addr.id}
                  className="p-4 rounded-2xl border border-gray-200 bg-white flex items-center justify-between"
                >
                  <div className="flex items-center space-x-3">
                    <div className="w-9 h-9 rounded-xl bg-orange-100 flex items-center justify-center text-[#FF6900]">
                      <MapPin className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="text-xs font-black text-gray-900 block">{addr.title}</span>
                      <span className="text-xs text-gray-500">{addr.fullAddress}</span>
                    </div>
                  </div>

                  <span className="text-xs font-bold text-gray-400">Основной</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
