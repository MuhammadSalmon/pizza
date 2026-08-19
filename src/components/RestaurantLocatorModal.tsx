import React from 'react';
import { X, MapPin, Phone, Clock, Star, ShieldCheck, Check, Navigation } from 'lucide-react';
import { DUSHANBE_RESTAURANTS } from '../data/restaurantsData';
import { RestaurantLocation } from '../types';

interface RestaurantLocatorModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectForPickup?: (location: RestaurantLocation) => void;
}

export const RestaurantLocatorModal: React.FC<RestaurantLocatorModalProps> = ({
  isOpen,
  onClose,
  onSelectForPickup,
}) => {
  const [selectedId, setSelectedId] = React.useState(DUSHANBE_RESTAURANTS[0].id);

  if (!isOpen) return null;

  const activeResto =
    DUSHANBE_RESTAURANTS.find((r) => r.id === selectedId) || DUSHANBE_RESTAURANTS[0];

  return (
    <div
      className="fixed inset-0 z-50 bg-black/75 backdrop-blur-xs flex items-center justify-center p-0 sm:p-4 overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl bg-white sm:rounded-3xl shadow-2xl overflow-hidden flex flex-col md:flex-row my-auto max-h-full sm:max-h-[90vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-30 w-9 h-9 rounded-full bg-gray-100/90 hover:bg-gray-200 text-gray-700 flex items-center justify-center transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* LEFT COLUMN: Locations List */}
        <div className="w-full md:w-1/2 p-5 sm:p-6 border-b md:border-b-0 md:border-r border-gray-100 flex flex-col justify-between overflow-y-auto max-h-[45vh] md:max-h-[90vh]">
          <div className="space-y-4">
            <div>
              <div className="flex items-center space-x-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#FF6900]"></span>
                <h2 className="text-xl font-black text-gray-950">Пиццерии в Душанбе</h2>
              </div>
              <p className="text-xs text-gray-500 mt-1">
                4 уютных ресторана и точки самовывоза по всему городу
              </p>
            </div>

            <div className="space-y-2.5">
              {DUSHANBE_RESTAURANTS.map((resto) => {
                const isSelected = selectedId === resto.id;
                return (
                  <button
                    key={resto.id}
                    onClick={() => setSelectedId(resto.id)}
                    className={`w-full p-4 rounded-2xl border text-left transition-all relative ${
                      isSelected
                        ? 'border-[#FF6900] bg-orange-50/50 shadow-sm'
                        : 'border-gray-200 hover:border-gray-300 bg-white'
                    }`}
                  >
                    <div className="flex items-start justify-between">
                      <div className="space-y-1">
                        <span className="text-sm font-black text-gray-900 block leading-tight">
                          {resto.name}
                        </span>
                        <span className="text-xs text-gray-500 block">{resto.address}</span>
                      </div>

                      <span className="flex items-center space-x-1 text-xs font-black text-amber-500 bg-amber-50 px-2 py-0.5 rounded-lg">
                        <Star className="w-3.5 h-3.5 fill-amber-400" />
                        <span>{resto.rating}</span>
                      </span>
                    </div>

                    <div className="mt-2.5 flex items-center space-x-3 text-[11px] text-gray-600 font-medium">
                      <span className="text-emerald-700 font-bold bg-emerald-50 px-2 py-0.5 rounded">
                        {resto.hours}
                      </span>
                      {resto.is24h && (
                        <span className="bg-purple-100 text-purple-800 px-1.5 py-0.5 rounded font-black">
                          24/7
                        </span>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: Active Location Details & Map Preview */}
        <div className="w-full md:w-1/2 p-5 sm:p-6 bg-[#FAF9F6] flex flex-col justify-between overflow-y-auto max-h-[50vh] md:max-h-[90vh]">
          <div className="space-y-4">
            {/* Location Photo */}
            <div className="relative aspect-video w-full rounded-2xl overflow-hidden shadow-md">
              <img
                src={activeResto.image}
                alt={activeResto.name}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              <div className="absolute bottom-2 left-2 px-2.5 py-1 rounded-xl bg-black/60 backdrop-blur-xs text-white text-xs font-bold flex items-center space-x-1">
                <MapPin className="w-3.5 h-3.5 text-[#FF6900]" />
                <span>{activeResto.district}</span>
              </div>
            </div>

            {/* Info details */}
            <div className="space-y-2">
              <h3 className="text-lg font-black text-gray-900">{activeResto.name}</h3>
              <p className="text-xs text-gray-600 font-medium flex items-center space-x-1.5">
                <MapPin className="w-4 h-4 text-[#FF6900] flex-shrink-0" />
                <span>{activeResto.address}</span>
              </p>
              <p className="text-xs text-gray-600 font-medium flex items-center space-x-1.5">
                <Clock className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                <span>Режим работы: {activeResto.hours}</span>
              </p>
              <p className="text-xs text-gray-600 font-medium flex items-center space-x-1.5">
                <Phone className="w-4 h-4 text-[#FF6900] flex-shrink-0" />
                <span>Телефон: {activeResto.phone}</span>
              </p>
            </div>

            {/* Features Tags */}
            <div className="space-y-1.5">
              <span className="text-[11px] font-black uppercase tracking-wider text-gray-400 block">
                Удобства пиццерии:
              </span>
              <div className="flex flex-wrap gap-1.5">
                {activeResto.features.map((feat) => (
                  <span
                    key={feat}
                    className="px-2.5 py-1 rounded-xl bg-white border border-gray-200 text-xs font-semibold text-gray-700 shadow-2xs"
                  >
                    ✓ {feat}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Action button */}
          <div className="pt-4 mt-4 border-t border-gray-200">
            <button
              onClick={() => {
                if (onSelectForPickup) onSelectForPickup(activeResto);
                onClose();
              }}
              className="w-full py-3 rounded-2xl bg-[#FF6900] hover:bg-[#E05C00] text-white font-black text-xs sm:text-sm shadow-md transition-all flex items-center justify-center space-x-2 active:scale-95"
            >
              <Navigation className="w-4 h-4" />
              <span>Заберу заказ отсюда (Самовывоз)</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
