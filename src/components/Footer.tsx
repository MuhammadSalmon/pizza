import React from 'react';
import { Phone, MapPin, ShieldCheck, Video, Heart, Globe, QrCode } from 'lucide-react';
import { PapaFullLogo } from './PapaLogo';

interface FooterProps {
  onOpenHalalInfo: () => void;
  onOpenKitchenCam: () => void;
  onOpenLocations: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  onOpenHalalInfo,
  onOpenKitchenCam,
  onOpenLocations,
}) => {
  return (
    <footer className="bg-[#18181B] text-gray-400 text-xs sm:text-sm pt-12 pb-8 border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-4 space-y-10">
        {/* Top Info Banner */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 pb-8 border-b border-gray-800">
          {/* Logo & Call Center */}
          <div className="space-y-3">
            <div className="flex items-center space-x-2">
              <PapaFullLogo variant="white" size="md" />
            </div>
            <p className="text-xs text-gray-400 leading-relaxed">
              Сеть пиццерий №1 в Душанбе. Доставим горячую пиццу за 60 минут или подарим сертификат на большую пиццу!
            </p>
            <div className="pt-1">
              <span className="text-[11px] text-gray-400 block">Бесплатный звонок 24/7:</span>
              <a
                href="tel:+992446000020"
                className="text-white font-black text-base hover:text-[#FF6900] transition-colors"
              >
                +992 44 600 00 20
              </a>
            </div>
          </div>

          {/* Links 1: Menu & Deliveries */}
          <div className="space-y-2.5">
            <h4 className="font-black text-white text-xs uppercase tracking-wider">
              Доставка и сервис
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <button
                  onClick={onOpenHalalInfo}
                  className="hover:text-white transition-colors text-emerald-400 font-semibold flex items-center space-x-1"
                >
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>Сертификат 100% Халяль</span>
                </button>
              </li>
              <li>
                <button
                  onClick={onOpenKitchenCam}
                  className="hover:text-white transition-colors text-red-400 font-semibold flex items-center space-x-1"
                >
                  <Video className="w-3.5 h-3.5" />
                  <span>Прямой эфир с кухни</span>
                </button>
              </li>
              <li>
                <button
                  onClick={onOpenLocations}
                  className="hover:text-white transition-colors flex items-center space-x-1"
                >
                  <MapPin className="w-3.5 h-3.5" />
                  <span>Пиццерии в Душанбе</span>
                </button>
              </li>
              <li>
                <a href="#pizzas" className="hover:text-white transition-colors">
                  Правило 60 минут
                </a>
              </li>
            </ul>
          </div>

          {/* Links 2: About Papa Pizza */}
          <div className="space-y-2.5">
            <h4 className="font-black text-white text-xs uppercase tracking-wider">
              О компании
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  О Папа Пицца
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Открытая кухня и контроль качества
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Работа в Папа Пицца (Вакансии в Душанбе)
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Франшиза Папа Пицца
                </a>
              </li>
            </ul>
          </div>

          {/* App download QR & Socials */}
          <div className="space-y-3">
            <h4 className="font-black text-white text-xs uppercase tracking-wider">
              Мобильное приложение
            </h4>
            <div className="flex items-center space-x-3 bg-gray-900 p-3 rounded-2xl border border-gray-800">
              <div className="w-12 h-12 bg-white p-1 rounded-xl flex items-center justify-center flex-shrink-0">
                <QrCode className="w-10 h-10 text-gray-900" />
              </div>
              <div className="text-[11px] leading-tight text-gray-300">
                <strong className="text-white block font-bold">Скачивайте Papa Pizza</strong>
                <span>Кешбэк Папакоинами и секретные акции в приложении</span>
              </div>
            </div>

            <div className="flex items-center space-x-2 pt-1">
              <span className="text-[11px] text-gray-400">Мы в соцсетях:</span>
              <div className="flex space-x-1.5">
                <a
                  href="https://instagram.com/papapizzatj"
                  target="_blank"
                  rel="noreferrer"
                  className="w-7 h-7 rounded-lg bg-gray-800 hover:bg-[#FF6900] text-white flex items-center justify-center transition-colors text-xs font-bold"
                >
                  IG
                </a>
                <a
                  href="https://t.me/papapizzatj"
                  target="_blank"
                  rel="noreferrer"
                  className="w-7 h-7 rounded-lg bg-gray-800 hover:bg-[#FF6900] text-white flex items-center justify-center transition-colors text-xs font-bold"
                >
                  TG
                </a>
                <a
                  href="https://facebook.com"
                  target="_blank"
                  rel="noreferrer"
                  className="w-7 h-7 rounded-lg bg-gray-800 hover:bg-[#FF6900] text-white flex items-center justify-center transition-colors text-xs font-bold"
                >
                  FB
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom copyright & legal */}
        <div className="flex flex-col sm:flex-row items-center justify-between text-xs text-gray-400 gap-3">
          <div>
            © 2026 Papa Pizza Tajikistan. Все права защищены.
          </div>
          <div className="flex items-center space-x-4">
            <a href="#" className="hover:text-gray-400">
              Правовая информация
            </a>
            <span>•</span>
            <a href="#" className="hover:text-gray-400">
              Политика конфиденциальности
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
