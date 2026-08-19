import React from 'react';
import { X, ShieldCheck, CheckCircle2, Award, FileText } from 'lucide-react';

interface HalalCertificateModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const HalalCertificateModal: React.FC<HalalCertificateModalProps> = ({
  isOpen,
  onClose,
}) => {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/75 backdrop-blur-xs flex items-center justify-center p-0 sm:p-4 overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-xl bg-white sm:rounded-3xl shadow-2xl overflow-hidden flex flex-col my-auto max-h-full sm:max-h-[90vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header with Halal emblem */}
        <div className="p-6 bg-gradient-to-r from-emerald-800 to-teal-700 text-white relative">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex items-center space-x-3 mb-2">
            <div className="w-12 h-12 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center text-white">
              <ShieldCheck className="w-7 h-7" />
            </div>
            <div>
              <span className="text-xs uppercase font-black tracking-widest text-emerald-200 block">
                Гарантия качества
              </span>
              <h2 className="text-xl font-black">100% Халяль в Papa Pizza</h2>
            </div>
          </div>
        </div>

        {/* Certificate Details */}
        <div className="p-6 space-y-5 overflow-y-auto flex-1">
          <div className="p-4 bg-emerald-50 rounded-2xl border border-emerald-200 text-xs sm:text-sm text-emerald-900 space-y-2">
            <p className="font-bold">
              Вся продукция сети «Papa Pizza» в Республике Таджикистан (г. Душанбе) строго соответствует исламским нормам и стандарту «Халяль».
            </p>
            <p className="text-emerald-800 text-xs">
              Мы не используем свинину, алкоголь или сомнительные добавки в приготовлении наших пицц, закусок и соусов.
            </p>
          </div>

          <div className="space-y-3">
            <h4 className="text-xs font-black uppercase tracking-wider text-gray-400">
              Стандарты и поставщики:
            </h4>

            <div className="space-y-2 text-xs sm:text-sm text-gray-700">
              <div className="flex items-start space-x-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                <span>
                  <strong>Мясо цыпленка и говядина:</strong> Закупаются исключительно у сертифицированных халяльных фермерских хозяйств с полным циклом контроля забоя.
                </span>
              </div>

              <div className="flex items-start space-x-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                <span>
                  <strong>Пепперони и бекон:</strong> Изготавливаются только из 100% говядины со специальными пряностями по стандартам Халяль.
                </span>
              </div>

              <div className="flex items-start space-x-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                <span>
                  <strong>Сыры и молочные продукты:</strong> Сыр Моцарелла и Чеддер производятся на микробиологической (растительной) закваске без использования сычужного фермента животного происхождения.
                </span>
              </div>

              <div className="flex items-start space-x-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                <span>
                  <strong>Открытая кухня:</strong> Вы всегда можете проверить процесс приготовления на нашей открытой кухне или в прямом эфире веб-камеры.
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 bg-gray-50 border-t border-gray-100 flex justify-end">
          <button
            onClick={onClose}
            className="px-6 py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold transition-colors"
          >
            Понятно, спасибо!
          </button>
        </div>
      </div>
    </div>
  );
};
