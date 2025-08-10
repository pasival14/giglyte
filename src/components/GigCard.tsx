import React from 'react';
import type { Gig } from '../types/gig';

interface GigCardProps {
  gig: Gig;
  isSelected?: boolean;
  onSelect?: () => void;
}

const GigCard: React.FC<GigCardProps> = ({ gig, isSelected = false, onSelect }) => {
  return (
    <div
      className={`
        card p-6 cursor-pointer transition-all duration-200 hover:shadow-lg
        ${isSelected ? 'ring-2 ring-blue-500 bg-blue-50' : 'hover:scale-[1.02]'}
      `}
      onClick={onSelect}
    >
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center space-x-3">
          <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center text-white font-bold text-lg">
            {gig.title.charAt(0).toUpperCase()}
          </div>
          <div>
            <h3 className="font-semibold text-lg text-gray-900 line-clamp-1">{gig.title}</h3>
            <p className="text-gray-600 text-sm">{gig.category}</p>
          </div>
        </div>
        <div className="text-right">
          <div className="text-2xl font-bold text-green-600">${gig.price}</div>
          <div className="text-gray-500 text-sm">per project</div>
        </div>
      </div>

      {/* Description */}
      <p className="text-gray-700 mb-4 line-clamp-2">{gig.description}</p>

      {/* Tags */}
      <div className="flex flex-wrap gap-2 mb-4">
        <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">
          {gig.category}
        </span>
        <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-medium">
          ${gig.price} Budget
        </span>
        <span className="bg-purple-100 text-purple-800 px-3 py-1 rounded-full text-sm font-medium">
          Project-based
        </span>
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2 text-gray-500 text-sm">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <span>Quick delivery</span>
        </div>
        <button className="btn-primary px-6 py-2 text-sm">
          Apply Now
        </button>
      </div>
    </div>
  );
};

export default GigCard; 