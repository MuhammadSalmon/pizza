import React from 'react';
import { ChevronLeft, ChevronRight, Sparkles, ShieldCheck, Flame, Gift } from 'lucide-react';

interface BannerCarouselProps {
  onPromoClick: (promoCode: string) => void;
  onHalalClick: () => void;
  onCombosClick: () => void;
}

export const BannerCarousel: React.FC<BannerCarouselProps> = ({
  onPromoClick,
  onHalalClick,
  onCombosClick,
}) => {
  const [currentIndex, setCurrentIndex] = React.useState(0);

  const banners = [
    {
      id: 'b1',
      badge: 'СУПЕР АКЦИЯ',
      title: 'Скидка 20% на весь заказ',
      subtitle: 'Примените промокод DODO20 в корзине при заказе от 80 TJS!',
      ctaText: 'Применить DODO20',
      action: () => onPromoClick('DODO20'),
      bgGradient: 'from-amber-600 to-[#FF6900]',
      icon: <Sparkles className="w-6 h-6 text-yellow-300" />,
      image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=600&q=80',
    },
    {
      id: 'b2',
      badge: 'ГАРАНТИЯ 100% ХАЛЯЛЬ',
      title: 'Сертифицированное Халяль мясо',
      subtitle: 'Курица, говядина и пепперони от проверенных поставщиков в Душанбе.',
      ctaText: 'Подробнее о сертификате',
      action: onHalalClick,
      bgGradient: 'from-emerald-700 to-teal-600',
      icon: <ShieldCheck className="w-6 h-6 text-emerald-300" />,
      image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=600&q=80',
    },
    {
      id: 'b3',
      badge: 'ВЫГОДА ДО 25%',
      title: 'Комбо из 3 пицц для компании',
      subtitle: 'Три горячие пиццы 30 см по специальной цене 149 сомони.',
      ctaText: 'Выбрать комбо',
      action: onCombosClick,
      bgGradient: 'from-purple-800 to-indigo-700',
      icon: <Gift className="w-6 h-6 text-pink-300" />,
      image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=600&q=80',
    },
  ];

  React.useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % banners.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [banners.length]);

  return (
    <div className="w-full max-w-7xl mx-auto px-4 py-2">
      <div className="relative rounded-3xl overflow-hidden shadow-lg bg-gray-900 min-h-[170px] sm:min-h-[220px] flex items-center">
        {banners.map((banner, index) => {
          const isActive = index === currentIndex;
          return (
            <div
              key={banner.id}
              className={`absolute inset-0 transition-opacity duration-700 flex items-center justify-between ${
                isActive ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
              } bg-gradient-to-r ${banner.bgGradient} p-6 sm:p-10`}
            >
              {/* Text content */}
              <div className="max-w-md sm:max-w-lg z-10 text-white space-y-2 sm:space-y-3">
                <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-white/20 backdrop-blur-sm text-xs font-black uppercase tracking-wider">
                  {banner.icon}
                  <span>{banner.badge}</span>
                </div>

                <h2 className="text-xl sm:text-3xl font-black leading-tight tracking-tight text-white drop-shadow">
                  {banner.title}
                </h2>

                <p className="text-white/90 text-xs sm:text-sm font-medium line-clamp-2 max-w-sm sm:max-w-md">
                  {banner.subtitle}
                </p>

                <button
                  id={`banner-cta-${banner.id}`}
                  onClick={banner.action}
                  className="mt-1 px-4 sm:px-6 py-2.5 rounded-2xl bg-white text-gray-950 hover:bg-orange-50 active:scale-95 font-black text-xs sm:text-sm shadow-md transition-all cursor-pointer"
                >
                  {banner.ctaText}
                </button>
              </div>

              {/* Banner Right Image */}
              <div className="hidden md:block w-64 h-48 relative rounded-2xl overflow-hidden shadow-xl border-2 border-white/20 flex-shrink-0">
                <img
                  src={banner.image}
                  alt={banner.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          );
        })}

        {/* Carousel Prev/Next buttons */}
        <button
          onClick={() => setCurrentIndex((c) => (c === 0 ? banners.length - 1 : c - 1))}
          className="absolute left-3 top-1/2 -translate-y-1/2 z-20 w-8 h-8 rounded-full bg-black/30 hover:bg-black/60 text-white flex items-center justify-center transition-colors"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>

        <button
          onClick={() => setCurrentIndex((c) => (c + 1) % banners.length)}
          className="absolute right-3 top-1/2 -translate-y-1/2 z-20 w-8 h-8 rounded-full bg-black/30 hover:bg-black/60 text-white flex items-center justify-center transition-colors"
        >
          <ChevronRight className="w-5 h-5" />
        </button>

        {/* Dots */}
        <div className="absolute bottom-3 left-1/2 -translate-x-1/2 z-20 flex space-x-1.5">
          {banners.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentIndex(idx)}
              className={`h-2 rounded-full transition-all ${
                idx === currentIndex ? 'w-6 bg-white' : 'w-2 bg-white/40'
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
};
