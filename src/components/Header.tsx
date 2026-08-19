import React from 'react';
import { 
  Phone, 
  MapPin, 
  Clock, 
  Sparkles, 
  ShoppingBag, 
  User, 
  Coins, 
  Video, 
  Globe, 
  ShieldCheck, 
  Search,
  Menu,
  X,
  ChevronDown,
  ChevronRight,
  Star,
  Smartphone,
  Info,
  Gift,
  Check
} from 'lucide-react';
import { CategoryId } from '../types';
import { CATEGORIES } from '../data/menuData';
import { PapaFullLogo } from './PapaLogo';

interface HeaderProps {
  cartCount: number;
  cartTotal: number;
  onOpenCart: () => void;
  onOpenProfile: () => void;
  onOpenLocations: () => void;
  onOpenKitchenCam: () => void;
  onOpenHalalInfo: () => void;
  onOpenHalfAndHalf: () => void;
  activeCategory: CategoryId;
  onSelectCategory: (id: CategoryId) => void;
  deliveryType: 'delivery' | 'pickup';
  onToggleDeliveryType: (type: 'delivery' | 'pickup') => void;
  selectedCity: string;
  onSelectCity: (city: string) => void;
  lang: 'ru' | 'tj' | 'en';
  onToggleLang: (lang: 'ru' | 'tj' | 'en') => void;
  userCoins: number;
}

export const Header: React.FC<HeaderProps> = ({
  cartCount,
  cartTotal,
  onOpenCart,
  onOpenProfile,
  onOpenLocations,
  onOpenKitchenCam,
  onOpenHalalInfo,
  onOpenHalfAndHalf,
  activeCategory,
  onSelectCategory,
  deliveryType,
  onToggleDeliveryType,
  selectedCity,
  onSelectCity,
  lang,
  onToggleLang,
  userCoins,
}) => {
  const [isCityDropdownOpen, setIsCityDropdownOpen] = React.useState(false);
  const [isLangDropdownOpen, setIsLangDropdownOpen] = React.useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);
  const [isMobileLangPickerOpen, setIsMobileLangPickerOpen] = React.useState(false);
  const [isMobileCityPickerOpen, setIsMobileCityPickerOpen] = React.useState(false);
  const [isScrolled, setIsScrolled] = React.useState(false);

  React.useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const cities = ['Душанбе', 'Худжанд', 'Бохтар', 'Турсунзаде'];

  const getLangName = (l: 'ru' | 'tj' | 'en') => {
    switch (l) {
      case 'ru': return 'Русский';
      case 'tj': return 'Тоҷикӣ';
      case 'en': return 'English';
    }
  };

  return (
    <header className="w-full bg-white z-40 relative">
      {/* Top micro-bar for desktop */}
      <div className="border-b border-gray-100 bg-[#FAFAFA] text-xs text-gray-600 hidden md:block">
        <div className="max-w-7xl mx-auto px-4 py-2 flex items-center justify-between">
          <div className="flex items-center space-x-6">
            {/* City Selector */}
            <div className="relative">
              <button
                id="header-city-select-btn"
                onClick={() => setIsCityDropdownOpen(!isCityDropdownOpen)}
                className="flex items-center space-x-1 font-medium text-gray-800 hover:text-[#FF6900] transition-colors cursor-pointer"
              >
                <MapPin className="w-3.5 h-3.5 text-[#FF6900]" />
                <span>{selectedCity}</span>
                <ChevronDown className="w-3 h-3 text-gray-400" />
              </button>

              {isCityDropdownOpen && (
                <div className="absolute top-full left-0 mt-1.5 w-40 bg-white rounded-xl shadow-xl border border-gray-100 py-1.5 z-50">
                  {cities.map((city) => (
                    <button
                      key={city}
                      onClick={() => {
                        onSelectCity(city);
                        setIsCityDropdownOpen(false);
                      }}
                      className={`w-full text-left px-3.5 py-1.5 hover:bg-orange-50 hover:text-[#FF6900] transition-colors cursor-pointer ${
                        city === selectedCity ? 'font-bold text-[#FF6900] bg-orange-50/50' : 'text-gray-700'
                      }`}
                    >
                      {city}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Average Delivery Speed */}
            <div className="flex items-center space-x-1.5 text-gray-600">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
              <span>Доставка пиццы <strong className="text-gray-900 font-semibold">{selectedCity}</strong></span>
              <span className="text-gray-400">•</span>
              <span className="flex items-center text-gray-700 font-medium">
                <Clock className="w-3 h-3 mr-1 text-[#FF6900]" /> 30 мин
              </span>
              <span className="text-gray-400">•</span>
              <span className="flex items-center text-amber-500 font-bold">
                <Star className="w-3 h-3 mr-0.5 fill-amber-400" /> 4.75
              </span>
            </div>

            {/* Halal Badge */}
            <button
              id="header-halal-badge-btn"
              onClick={onOpenHalalInfo}
              className="flex items-center space-x-1 px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 font-semibold border border-emerald-200 hover:bg-emerald-100 transition-all cursor-pointer"
            >
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
              <span>100% Халяль</span>
            </button>

            {/* Live Kitchen Stream Link */}
            <button
              id="header-kitchen-cam-btn"
              onClick={onOpenKitchenCam}
              className="flex items-center space-x-1 text-gray-700 hover:text-[#FF6900] font-medium transition-colors cursor-pointer group"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span>
              </span>
              <Video className="w-3.5 h-3.5 text-red-500 group-hover:scale-110 transition-transform" />
              <span>Прямой эфир с кухни</span>
            </button>
          </div>

          <div className="flex items-center space-x-5">
            {/* 24/7 Phone */}
            <a
              href="tel:6600"
              className="flex items-center space-x-1 text-gray-900 font-bold hover:text-[#FF6900] transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-[#FF6900]" />
              <span>6600 (Звонок бесплатный)</span>
            </a>

            {/* Papa Coins Balance */}
            <button
              id="header-coins-btn"
              onClick={onOpenProfile}
              className="flex items-center space-x-1 px-2.5 py-1 bg-amber-50 text-amber-900 border border-amber-200 rounded-full font-bold hover:bg-amber-100 transition-colors cursor-pointer"
            >
              <Coins className="w-3.5 h-3.5 text-amber-500" />
              <span>{userCoins} коинов</span>
            </button>

            {/* Language Switcher */}
            <div className="relative">
              <button
                id="header-lang-btn"
                onClick={() => setIsLangDropdownOpen(!isLangDropdownOpen)}
                className="flex items-center space-x-1 text-gray-600 hover:text-gray-900 font-medium cursor-pointer"
              >
                <Globe className="w-3.5 h-3.5 text-gray-400" />
                <span className="uppercase">{lang}</span>
              </button>
              {isLangDropdownOpen && (
                <div className="absolute right-0 top-full mt-1.5 w-28 bg-white rounded-xl shadow-lg border border-gray-100 py-1 z-50">
                  <button
                    onClick={() => { onToggleLang('ru'); setIsLangDropdownOpen(false); }}
                    className="w-full text-left px-3 py-1.5 hover:bg-orange-50 hover:text-[#FF6900] text-gray-700 text-xs font-semibold cursor-pointer"
                  >
                    Русский
                  </button>
                  <button
                    onClick={() => { onToggleLang('tj'); setIsLangDropdownOpen(false); }}
                    className="w-full text-left px-3 py-1.5 hover:bg-orange-50 hover:text-[#FF6900] text-gray-700 text-xs font-semibold cursor-pointer"
                  >
                    Тоҷикӣ
                  </button>
                  <button
                    onClick={() => { onToggleLang('en'); setIsLangDropdownOpen(false); }}
                    className="w-full text-left px-3 py-1.5 hover:bg-orange-50 hover:text-[#FF6900] text-gray-700 text-xs font-semibold cursor-pointer"
                  >
                    English
                  </button>
                </div>
              )}
            </div>

            {/* Profile Login */}
            <button
              id="header-profile-btn"
              onClick={onOpenProfile}
              className="flex items-center space-x-1 text-gray-700 hover:text-[#FF6900] font-semibold transition-colors cursor-pointer"
            >
              <User className="w-3.5 h-3.5 text-gray-500" />
              <span>Кабинет</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Bar (Mobile + Desktop) */}
      <div className="max-w-7xl mx-auto px-3.5 sm:px-4 py-2.5 sm:py-3.5 flex items-center justify-between">
        <div className="flex items-center space-x-3 sm:space-x-6">
          {/* Papa Pizza Logo matching screenshots */}
          <a href="#" className="flex items-center space-x-2 group">
            <PapaFullLogo size="md" />
            <div className="hidden sm:block pl-2 border-l border-gray-200">
              <span className="text-[11px] text-gray-500 font-semibold block leading-tight">Сеть пиццерий №1</span>
              <span className="text-[10px] text-gray-400 font-medium">в г. Душанбе</span>
            </div>
          </a>

          {/* Delivery / Pick-up Switcher (Desktop) */}
          <div className="hidden lg:flex items-center p-1 bg-gray-100 rounded-full text-xs font-semibold">
            <button
              id="header-delivery-mode-btn"
              onClick={() => onToggleDeliveryType('delivery')}
              className={`px-3.5 py-1.5 rounded-full transition-all cursor-pointer ${
                deliveryType === 'delivery'
                  ? 'bg-white text-gray-900 shadow-sm font-bold'
                  : 'text-gray-500 hover:text-gray-900'
              }`}
            >
              🛵 Доставка
            </button>
            <button
              id="header-pickup-mode-btn"
              onClick={() => onToggleDeliveryType('pickup')}
              className={`px-3.5 py-1.5 rounded-full transition-all cursor-pointer ${
                deliveryType === 'pickup'
                  ? 'bg-white text-gray-900 shadow-sm font-bold'
                  : 'text-gray-500 hover:text-gray-900'
              }`}
            >
              🏪 В пиццерии
            </button>
          </div>
        </div>

        {/* Right side CTA & Cart & Mobile Hamburger */}
        <div className="flex items-center space-x-2 sm:space-x-3">
          {/* Half and half quick trigger (Desktop) */}
          <button
            id="header-half-half-btn"
            onClick={onOpenHalfAndHalf}
            className="hidden sm:flex items-center space-x-1.5 px-3 py-2 rounded-xl bg-orange-50 hover:bg-orange-100 text-[#FF6900] font-semibold text-xs transition-colors border border-orange-200 cursor-pointer"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>2 вкуса в 1 пицце</span>
          </button>

          {/* Locations Link (Desktop) */}
          <button
            id="header-locations-btn"
            onClick={onOpenLocations}
            className="hidden md:flex items-center space-x-1 text-xs font-semibold text-gray-700 hover:text-[#FF6900] px-3 py-2 rounded-xl hover:bg-gray-50 transition-colors cursor-pointer"
          >
            <MapPin className="w-3.5 h-3.5 text-gray-400" />
            <span>Пиццерии</span>
          </button>

          {/* Cart Button (Desktop) */}
          <button
            id="header-cart-btn"
            onClick={onOpenCart}
            className="hidden sm:flex items-center space-x-2.5 px-5 py-2.5 rounded-full bg-[#FF6900] hover:bg-[#E05C00] active:scale-95 text-white font-bold text-sm shadow-md shadow-orange-500/25 transition-all cursor-pointer group"
          >
            <ShoppingBag className="w-4 h-4 group-hover:scale-110 transition-transform" />
            <span>Корзина</span>
            {cartCount > 0 && (
              <>
                <span className="w-1 h-3.5 bg-white/30 rounded-full"></span>
                <span className="bg-white/20 px-1.5 py-0.5 rounded-md text-xs font-black">{cartCount}</span>
                <span className="font-extrabold">{cartTotal} c.</span>
              </>
            )}
          </button>

          {/* Mobile Hamburger Menu Toggle (Exact match to screenshot 2 & 6: ☰ icon) */}
          <button
            id="header-mobile-menu-btn"
            onClick={() => setIsMobileMenuOpen(true)}
            className="p-2 rounded-xl text-gray-900 hover:bg-gray-100 transition-colors cursor-pointer"
            aria-label="Open menu"
          >
            <Menu className="w-6 h-6 stroke-[2.2]" />
          </button>
        </div>
      </div>

      {/* Sticky Category Bar (Exact match to screenshots 2, 6, 11) */}
      <div className={`sticky top-0 z-30 bg-white/95 backdrop-blur-md transition-shadow border-b border-gray-100 ${
        isScrolled ? 'shadow-sm' : ''
      }`}>
        <div className="max-w-7xl mx-auto px-3 sm:px-4 flex items-center justify-between">
          <nav className="flex items-center space-x-1 sm:space-x-2 overflow-x-auto py-2.5 no-scrollbar scroll-smooth">
            {CATEGORIES.map((cat) => {
              const isActive = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  id={`cat-nav-${cat.id}`}
                  onClick={() => onSelectCategory(cat.id)}
                  className={`px-3.5 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm font-bold whitespace-nowrap transition-all flex items-center space-x-1 cursor-pointer ${
                    isActive
                      ? 'bg-[#181818] text-white shadow-xs'
                      : 'bg-transparent hover:bg-gray-100 text-gray-900 font-semibold'
                  }`}
                >
                  <span className="text-sm">{cat.icon}</span>
                  <span>{lang === 'tj' ? cat.nameTj : cat.name}</span>
                </button>
              );
            })}
          </nav>
        </div>
      </div>

      {/* MOBILE DARK SIDE DRAWER (Exact match to screenshots 1, 3, 7) */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          {/* Backdrop */}
          <div 
            className="absolute inset-0 bg-black/70 backdrop-blur-xs animate-in fade-in duration-200"
            onClick={() => {
              setIsMobileMenuOpen(false);
              setIsMobileLangPickerOpen(false);
              setIsMobileCityPickerOpen(false);
            }}
          />

          {/* Dark Drawer Content (Screenshot 3 style) */}
          <div 
            className="relative w-full max-w-sm bg-[#181818] text-white h-full shadow-2xl flex flex-col justify-between overflow-y-auto z-10 animate-in slide-in-from-right duration-300"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Top Bar inside drawer: Logo + Close X */}
            <div>
              <div className="p-4 flex items-center justify-between border-b border-white/10">
                <PapaFullLogo size="sm" isDarkBg={true} />
                <button
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    setIsMobileLangPickerOpen(false);
                    setIsMobileCityPickerOpen(false);
                  }}
                  className="w-9 h-9 rounded-full bg-white/10 text-white flex items-center justify-center hover:bg-white/20 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* City selector: 📍 Душанбе (Изменить) */}
              <div className="px-5 py-4 border-b border-white/10">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <MapPin className="w-4 h-4 text-gray-400" />
                    <span className="text-base font-bold text-white">{selectedCity}</span>
                  </div>
                  <button
                    onClick={() => setIsMobileCityPickerOpen(!isMobileCityPickerOpen)}
                    className="text-xs font-semibold text-gray-400 hover:text-white cursor-pointer"
                  >
                    Изменить
                  </button>
                </div>

                {isMobileCityPickerOpen && (
                  <div className="mt-3 bg-white/5 rounded-2xl p-2 space-y-1">
                    {cities.map((c) => (
                      <button
                        key={c}
                        onClick={() => {
                          onSelectCity(c);
                          setIsMobileCityPickerOpen(false);
                        }}
                        className={`w-full text-left px-3 py-2 rounded-xl text-sm font-medium flex items-center justify-between ${
                          selectedCity === c ? 'bg-[#FF6900] text-white font-bold' : 'text-gray-300 hover:bg-white/10'
                        }`}
                      >
                        <span>{c}</span>
                        {selectedCity === c && <Check className="w-4 h-4" />}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Speed & Rating: 30 мин • 4.75 ★★★★★ ℹ */}
              <div className="px-5 py-3.5 flex items-center space-x-3 border-b border-white/10 text-sm">
                <span className="text-gray-300 font-semibold">30 мин</span>
                <span className="text-gray-500">•</span>
                <div className="flex items-center space-x-1 text-amber-400 font-bold">
                  <span>4.75</span>
                  <div className="flex text-amber-400">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-amber-400" />
                    ))}
                  </div>
                </div>
                <Info className="w-4 h-4 text-gray-500 ml-auto" />
              </div>

              {/* Language Selector: 🌐 Язык  Русский > (Screenshot 7) */}
              <div className="px-5 py-4 border-b border-white/10">
                <button
                  onClick={() => setIsMobileLangPickerOpen(!isMobileLangPickerOpen)}
                  className="w-full flex items-center justify-between text-sm font-medium text-gray-300 hover:text-white cursor-pointer"
                >
                  <div className="flex items-center space-x-2.5">
                    <Globe className="w-4 h-4 text-gray-400" />
                    <span>Язык</span>
                  </div>
                  <div className="flex items-center space-x-1 text-gray-400">
                    <span>{getLangName(lang)}</span>
                    <ChevronRight className="w-4 h-4" />
                  </div>
                </button>

                {isMobileLangPickerOpen && (
                  <div className="mt-3 bg-white/5 rounded-2xl p-2 space-y-1 animate-in fade-in">
                    {(['ru', 'en', 'tj'] as const).map((l) => (
                      <button
                        key={l}
                        onClick={() => {
                          onToggleLang(l);
                          setIsMobileLangPickerOpen(false);
                        }}
                        className={`w-full text-left px-3 py-2 rounded-xl text-sm font-medium flex items-center justify-between ${
                          lang === l ? 'text-[#FF6900] font-bold' : 'text-gray-300 hover:bg-white/10'
                        }`}
                      >
                        <span>{getLangName(l)}</span>
                        {lang === l && <Check className="w-4 h-4 text-[#FF6900]" />}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Main Menu Links (Screenshot 3) */}
              <div className="py-2">
                <button
                  onClick={() => {
                    onOpenProfile();
                    setIsMobileMenuOpen(false);
                  }}
                  className="w-full text-left px-5 py-3.5 text-base font-semibold text-white hover:bg-white/5 transition-colors flex items-center justify-between cursor-pointer"
                >
                  <span>Войти / Профиль</span>
                </button>

                <button
                  onClick={() => {
                    onOpenHalfAndHalf();
                    setIsMobileMenuOpen(false);
                  }}
                  className="w-full text-left px-5 py-3.5 text-base font-semibold text-white hover:bg-white/5 transition-colors flex items-center justify-between cursor-pointer"
                >
                  <span>2 вкуса в 1 пицце</span>
                  <Sparkles className="w-4 h-4 text-[#FF6900]" />
                </button>

                <button
                  onClick={() => {
                    onOpenProfile();
                    setIsMobileMenuOpen(false);
                  }}
                  className="w-full text-left px-5 py-3.5 text-base font-semibold text-white hover:bg-white/5 transition-colors flex items-center justify-between cursor-pointer"
                >
                  <div className="flex items-center space-x-2">
                    <span>Папакоины</span>
                    <span className="px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-400 text-xs font-bold">
                      {userCoins} Ⓓ
                    </span>
                  </div>
                </button>

                <button
                  onClick={() => {
                    onOpenLocations();
                    setIsMobileMenuOpen(false);
                  }}
                  className="w-full text-left px-5 py-3.5 text-base font-semibold text-white hover:bg-white/5 transition-colors flex items-center justify-between cursor-pointer"
                >
                  <span>Контакты и пиццерии</span>
                </button>

                <button
                  onClick={() => {
                    onOpenKitchenCam();
                    setIsMobileMenuOpen(false);
                  }}
                  className="w-full text-left px-5 py-3.5 text-base font-semibold text-white hover:bg-white/5 transition-colors flex items-center justify-between cursor-pointer"
                >
                  <div className="flex items-center space-x-2">
                    <span>Прямой эфир с кухни</span>
                    <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></span>
                  </div>
                </button>

                <button
                  onClick={() => {
                    onOpenHalalInfo();
                    setIsMobileMenuOpen(false);
                  }}
                  className="w-full text-left px-5 py-3.5 text-base font-semibold text-white hover:bg-white/5 transition-colors flex items-center justify-between cursor-pointer"
                >
                  <span>Сертификат Халяль</span>
                  <ShieldCheck className="w-4 h-4 text-emerald-400" />
                </button>
              </div>
            </div>

            {/* Bottom Section: Phone + App Stores (Screenshot 3) */}
            <div className="p-5 border-t border-white/10 space-y-4">
              {/* Phone button: 📱 6600  Звонок по телефону */}
              <a
                href="tel:6600"
                className="flex items-center space-x-3 text-white hover:text-[#FF6900] transition-colors"
              >
                <Smartphone className="w-5 h-5 text-gray-400" />
                <div>
                  <span className="text-lg font-black block leading-none">6600</span>
                  <span className="text-[11px] text-gray-400">Звонок по телефону</span>
                </div>
              </a>

              {/* App badges */}
              <div className="grid grid-cols-2 gap-2 pt-1">
                <div className="px-3 py-2 rounded-xl bg-white/10 border border-white/10 flex items-center space-x-2">
                  <span className="text-sm">📥</span>
                  <div>
                    <span className="text-[9px] uppercase font-bold text-gray-400 block leading-none">GET IT ON</span>
                    <span className="text-xs font-bold text-white">Google Play</span>
                  </div>
                </div>
                <div className="px-3 py-2 rounded-xl bg-white/10 border border-white/10 flex items-center space-x-2">
                  <span className="text-sm">🍎</span>
                  <div>
                    <span className="text-[9px] uppercase font-bold text-gray-400 block leading-none">GET IT ON</span>
                    <span className="text-xs font-bold text-white">App Store</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
