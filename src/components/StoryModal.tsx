import React from 'react';
import { X, ChevronLeft, ChevronRight, Sparkles } from 'lucide-react';
import { DodoStory } from '../types';

interface StoryModalProps {
  story: DodoStory | null;
  onClose: () => void;
  onAction: (actionType: string) => void;
}

export const StoryModal: React.FC<StoryModalProps> = ({ story, onClose, onAction }) => {
  const [currentSlideIndex, setCurrentSlideIndex] = React.useState(0);
  const [progress, setProgress] = React.useState(0);
  const [isPaused, setIsPaused] = React.useState(false);

  React.useEffect(() => {
    setCurrentSlideIndex(0);
    setProgress(0);
  }, [story]);

  React.useEffect(() => {
    if (!story) return;

    if (isPaused) return;

    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          if (currentSlideIndex < story.slides.length - 1) {
            setCurrentSlideIndex((c) => c + 1);
            return 0;
          } else {
            onClose();
            return 100;
          }
        }
        return prev + 2;
      });
    }, 100);

    return () => clearInterval(interval);
  }, [story, currentSlideIndex, isPaused, onClose]);

  if (!story) return null;

  const currentSlide = story.slides[currentSlideIndex] || story.slides[0];

  const handleNext = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    if (currentSlideIndex < story.slides.length - 1) {
      setCurrentSlideIndex((prev) => prev + 1);
      setProgress(0);
    } else {
      onClose();
    }
  };

  const handlePrev = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    if (currentSlideIndex > 0) {
      setCurrentSlideIndex((prev) => prev - 1);
      setProgress(0);
    }
  };

  return (
    <div 
      className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-0 sm:p-4"
      onClick={onClose}
    >
      <div 
        className="relative w-full max-w-md h-full sm:h-[650px] bg-black sm:rounded-3xl overflow-hidden shadow-2xl flex flex-col justify-between select-none"
        onClick={(e) => e.stopPropagation()}
        onMouseDown={() => setIsPaused(true)}
        onMouseUp={() => setIsPaused(false)}
        onTouchStart={() => setIsPaused(true)}
        onTouchEnd={() => setIsPaused(false)}
      >
        {/* Background Image */}
        <img
          src={currentSlide.image}
          alt={currentSlide.headline}
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover"
        />

        {/* Gradient overlays */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-transparent to-black/90 pointer-events-none"></div>

        {/* Top Controls: Progress Bars & Close */}
        <div className="relative z-20 p-4 space-y-3">
          {/* Progress Indicators */}
          <div className="flex items-center space-x-1.5 w-full">
            {story.slides.map((_, idx) => (
              <div key={idx} className="flex-1 h-1 bg-white/30 rounded-full overflow-hidden">
                <div
                  className="h-full bg-white transition-all duration-100 ease-linear"
                  style={{
                    width:
                      idx < currentSlideIndex
                        ? '100%'
                        : idx === currentSlideIndex
                        ? `${progress}%`
                        : '0%',
                  }}
                ></div>
              </div>
            ))}
          </div>

          {/* Header info */}
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 rounded-full bg-[#FF6900] flex items-center justify-center text-white font-black text-xs">
                🍕
              </div>
              <div>
                <span className="text-white font-bold text-sm block leading-none">{story.title}</span>
                {currentSlide.tag && (
                  <span className="text-orange-300 text-[11px] font-medium">{currentSlide.tag}</span>
                )}
              </div>
            </div>

            <button
              id="story-modal-close-btn"
              onClick={onClose}
              className="w-8 h-8 rounded-full bg-black/40 text-white flex items-center justify-center hover:bg-black/60 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Tap area left & right */}
        <div className="absolute inset-0 z-10 flex">
          <div className="w-1/3 h-full cursor-pointer" onClick={handlePrev}></div>
          <div className="w-2/3 h-full cursor-pointer" onClick={handleNext}></div>
        </div>

        {/* Prev / Next buttons for desktop */}
        <button
          onClick={handlePrev}
          disabled={currentSlideIndex === 0}
          className={`absolute left-2 top-1/2 -translate-y-1/2 z-20 w-8 h-8 rounded-full bg-black/40 text-white flex items-center justify-center transition-opacity ${
            currentSlideIndex === 0 ? 'opacity-0 pointer-events-none' : 'opacity-80 hover:opacity-100'
          }`}
        >
          <ChevronLeft className="w-5 h-5" />
        </button>

        <button
          onClick={handleNext}
          className="absolute right-2 top-1/2 -translate-y-1/2 z-20 w-8 h-8 rounded-full bg-black/40 text-white flex items-center justify-center opacity-80 hover:opacity-100 transition-opacity"
        >
          <ChevronRight className="w-5 h-5" />
        </button>

        {/* Bottom content & Action button */}
        <div className="relative z-20 p-5 space-y-4">
          <div className="space-y-1.5">
            <h3 className="text-white text-xl font-extrabold leading-tight">
              {currentSlide.headline}
            </h3>
            <p className="text-gray-200 text-xs sm:text-sm leading-relaxed">
              {currentSlide.description}
            </p>
          </div>

          {currentSlide.buttonText && (
            <button
              id="story-action-btn"
              onClick={() => {
                if (currentSlide.buttonAction) {
                  onAction(currentSlide.buttonAction);
                }
                onClose();
              }}
              className="w-full py-3 px-4 rounded-2xl bg-[#FF6900] hover:bg-[#E05C00] text-white font-bold text-sm shadow-lg shadow-orange-600/40 flex items-center justify-center space-x-2 transition-transform active:scale-98"
            >
              <Sparkles className="w-4 h-4" />
              <span>{currentSlide.buttonText}</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
