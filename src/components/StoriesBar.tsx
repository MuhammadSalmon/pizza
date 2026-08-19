import React from 'react';
import { DodoStory } from '../types';
import { DODO_STORIES } from '../data/storiesData';

interface StoriesBarProps {
  onSelectStory: (story: DodoStory, initialSlideIndex?: number) => void;
}

export const StoriesBar: React.FC<StoriesBarProps> = ({ onSelectStory }) => {
  return (
    <div className="w-full py-4 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center space-x-3 sm:space-x-4 overflow-x-auto no-scrollbar py-1">
          {DODO_STORIES.map((story) => (
            <button
              key={story.id}
              id={`story-card-${story.id}`}
              onClick={() => onSelectStory(story)}
              className="flex-shrink-0 group relative w-24 sm:w-32 h-36 sm:h-44 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-all cursor-pointer transform hover:-translate-y-1"
            >
              {/* Image */}
              <img
                src={story.previewImage}
                alt={story.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />

              {/* Gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>

              {/* Badge if present */}
              {story.badge && (
                <div className="absolute top-2 left-2 px-1.5 py-0.5 rounded-md bg-[#FF6900] text-white text-[10px] font-black uppercase tracking-wider shadow">
                  {story.badge}
                </div>
              )}

              {/* Title */}
              <div className="absolute bottom-2.5 left-2.5 right-2.5 text-left">
                <span className="text-white text-xs sm:text-sm font-bold leading-tight line-clamp-2 drop-shadow-md">
                  {story.title}
                </span>
              </div>

              {/* Orange interactive border */}
              <div className="absolute inset-0 rounded-2xl border-2 border-transparent group-hover:border-[#FF6900] transition-colors pointer-events-none"></div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
