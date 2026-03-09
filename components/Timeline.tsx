
import React from 'react';
import { MILESTONES } from '../constants';
import { Milestone } from '../types';

interface TimelineProps {
  onSelect: (m: Milestone) => void;
}

const Timeline: React.FC<TimelineProps> = ({ onSelect }) => {
  return (
    <div className="relative">
      {/* Vertical Line */}
      <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-amber-300 rounded-full hidden md:block"></div>
      
      <div className="space-y-12 relative">
        {MILESTONES.map((milestone, index) => {
          const isEven = index % 2 === 0;
          return (
            <div 
              key={milestone.id} 
              className={`flex flex-col md:flex-row items-center w-full ${isEven ? 'md:flex-row-reverse' : ''}`}
            >
              {/* Dot on Line */}
              <div className="absolute left-1/2 transform -translate-x-1/2 w-6 h-6 bg-amber-600 border-4 border-white rounded-full shadow-md z-10 hidden md:block"></div>

              {/* Content Card */}
              <div className="w-full md:w-5/12">
                <div 
                  onClick={() => onSelect(milestone)}
                  className="bg-white p-6 rounded-2xl shadow-lg border-b-4 border-amber-500 hover:shadow-2xl hover:-translate-y-1 transition cursor-pointer"
                >
                  <span className="inline-block px-3 py-1 bg-amber-100 text-amber-800 text-sm font-bold rounded-full mb-3">
                    {milestone.year}
                  </span>
                  <h3 className="text-xl font-bold text-gray-800 mb-2">{milestone.title}</h3>
                  <p className="text-gray-600 mb-4 line-clamp-2">{milestone.description}</p>
                  <div className="flex items-center gap-2 text-amber-700 font-medium text-sm">
                    Xem chi tiết 
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                </div>
              </div>

              {/* Spacer for desktop */}
              <div className="md:w-2/12 hidden md:block"></div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Timeline;
