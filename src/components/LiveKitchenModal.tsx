import React from 'react';
import { X, Eye, Thermometer, ShieldCheck, Users, RefreshCw, Radio } from 'lucide-react';
import { DUSHANBE_RESTAURANTS } from '../data/restaurantsData';

interface LiveKitchenModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const LiveKitchenModal: React.FC<LiveKitchenModalProps> = ({ isOpen, onClose }) => {
  const [selectedCam, setSelectedCam] = React.useState<number>(1);
  const [selectedLocationId, setSelectedLocationId] = React.useState(DUSHANBE_RESTAURANTS[0].id);
  const [viewersCount, setViewersCount] = React.useState(148);

  const cameras = [
    {
      id: 1,
      name: 'Камера 1: Линия раскатки теста и начинки',
      image: 'https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=1200&q=80',
      action: 'Пиццамейкер бережно распределяет свежий сыр моцарелла',
    },
    {
      id: 2,
      name: 'Камера 2: Каменная печь (320°C)',
      image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=1200&q=80',
      action: 'Горячая выпечка до аппетитной хрустящей корочки',
    },
    {
      id: 3,
      name: 'Камера 3: Контроль качества и упаковка',
      image: 'https://images.unsplash.com/photo-1571407970349-bc81e7e96d47?auto=format&fit=crop&w=1200&q=80',
      action: 'Нарезка на 8 равных кусочков и передача в термосумку курьеру',
    },
  ];

  React.useEffect(() => {
    const timer = setInterval(() => {
      setViewersCount((prev) => prev + Math.floor(Math.random() * 5) - 2);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  if (!isOpen) return null;

  const currentCam = cameras.find((c) => c.id === selectedCam) || cameras[0];
  const currentLocation =
    DUSHANBE_RESTAURANTS.find((r) => r.id === selectedLocationId) || DUSHANBE_RESTAURANTS[0];

  return (
    <div
      className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-0 sm:p-4 overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl bg-gray-950 text-white sm:rounded-3xl shadow-2xl overflow-hidden flex flex-col my-auto max-h-full sm:max-h-[92vh] border border-gray-800"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Header */}
        <div className="p-4 sm:p-5 bg-gray-900 border-b border-gray-800 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="flex items-center space-x-2 px-3 py-1 bg-red-600/90 rounded-full text-xs font-black uppercase tracking-wider">
              <span className="w-2 h-2 rounded-full bg-white animate-ping"></span>
              <span>LIVE ЭФИР</span>
            </div>
            <div>
              <h2 className="text-base sm:text-lg font-black text-white leading-tight">
                Прямая трансляция с кухни Papa Pizza
              </h2>
              <span className="text-xs text-gray-400">
                100% открытость и соблюдение стандартов чистоты в Душанбе
              </span>
            </div>
          </div>

          <button
            id="kitchen-cam-close-btn"
            onClick={onClose}
            className="w-9 h-9 rounded-full bg-gray-800 hover:bg-gray-700 text-gray-200 flex items-center justify-center transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Video Player Canvas */}
        <div className="relative aspect-video w-full bg-black flex items-center justify-center overflow-hidden">
          <img
            src={currentCam.image}
            alt={currentCam.name}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover opacity-90 transition-all duration-700"
          />

          {/* Real-time Video Stream Overlay Info */}
          <div className="absolute top-4 left-4 flex flex-wrap gap-2 z-10">
            <span className="px-3 py-1 rounded-xl bg-black/70 backdrop-blur-md text-xs font-bold text-white flex items-center space-x-1.5 border border-white/10">
              <Radio className="w-3.5 h-3.5 text-red-500 animate-pulse" />
              <span>{currentCam.name}</span>
            </span>

            <span className="px-3 py-1 rounded-xl bg-black/70 backdrop-blur-md text-xs font-bold text-emerald-400 flex items-center space-x-1.5 border border-white/10">
              <Users className="w-3.5 h-3.5 text-emerald-400" />
              <span>{viewersCount} зрителей</span>
            </span>

            <span className="px-3 py-1 rounded-xl bg-black/70 backdrop-blur-md text-xs font-bold text-amber-400 flex items-center space-x-1.5 border border-white/10">
              <Thermometer className="w-3.5 h-3.5 text-amber-400" />
              <span>Печь: 320°C</span>
            </span>
          </div>

          {/* Location banner bottom */}
          <div className="absolute bottom-4 left-4 right-4 bg-gradient-to-r from-black/80 to-black/50 backdrop-blur-md p-3 rounded-2xl flex items-center justify-between text-xs border border-white/10">
            <div className="space-y-0.5">
              <span className="font-extrabold text-[#FF6900] block">{currentLocation.name}</span>
              <span className="text-gray-300 text-[11px]">{currentCam.action}</span>
            </div>

            <div className="hidden sm:flex items-center space-x-2 text-emerald-400 font-bold">
              <ShieldCheck className="w-4 h-4" />
              <span>Халяль сертифицировано</span>
            </div>
          </div>
        </div>

        {/* Camera Selector Tabs & Location Switcher */}
        <div className="p-4 sm:p-5 bg-gray-900 space-y-4">
          {/* Cameras */}
          <div className="space-y-2">
            <span className="text-xs font-black uppercase tracking-wider text-gray-400">
              Выберите камеру:
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              {cameras.map((cam) => {
                const isActive = selectedCam === cam.id;
                return (
                  <button
                    key={cam.id}
                    id={`cam-tab-${cam.id}`}
                    onClick={() => setSelectedCam(cam.id)}
                    className={`p-3 rounded-2xl border text-left transition-all ${
                      isActive
                        ? 'border-[#FF6900] bg-orange-600/20 text-[#FF6900]'
                        : 'border-gray-800 bg-gray-850 hover:bg-gray-800 text-gray-300'
                    }`}
                  >
                    <span className="text-xs font-bold block">{cam.name}</span>
                    <span className="text-[10px] text-gray-400 block mt-0.5">
                      Прямой поток 1080p
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Location select */}
          <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-gray-800 text-xs">
            <span className="text-gray-400 font-medium">Пиццерия:</span>
            <div className="flex flex-wrap gap-1.5">
              {DUSHANBE_RESTAURANTS.map((resto) => (
                <button
                  key={resto.id}
                  onClick={() => setSelectedLocationId(resto.id)}
                  className={`px-3 py-1.5 rounded-xl font-bold transition-colors ${
                    selectedLocationId === resto.id
                      ? 'bg-[#FF6900] text-white'
                      : 'bg-gray-800 text-gray-400 hover:text-white'
                  }`}
                >
                  {resto.name.replace('Папа Пицца ', '')}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
