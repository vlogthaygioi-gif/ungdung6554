
import React from 'react';
import { Milestone } from '../types';

interface DetailModalProps {
  milestone: Milestone;
  onClose: () => void;
}

const DetailModal: React.FC<DetailModalProps> = ({ milestone, onClose }) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
      <div className="bg-white w-full max-w-2xl rounded-3xl overflow-hidden shadow-2xl animate-scale-up">
        <div className="relative h-64">
          <img 
            src={milestone.imageUrl} 
            alt={milestone.title}
            className="w-full h-full object-cover"
          />
          <button 
            onClick={onClose}
            className="absolute top-4 right-4 bg-black/30 hover:bg-black/50 text-white p-2 rounded-full transition"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
          <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/80 to-transparent text-white">
            <span className="text-amber-400 font-bold">{milestone.year}</span>
            <h2 className="text-3xl font-bold">{milestone.title}</h2>
          </div>
        </div>
        <div className="p-8">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 bg-amber-100 rounded-xl flex items-center justify-center">
              <svg className="w-6 h-6 text-amber-600" fill="currentColor" viewBox="0 0 20 20">
                <path d="M9 6a3 3 0 11-6 0 3 3 0 016 0zM17 6a3 3 0 11-6 0 3 3 0 016 0zM12.93 17c.046-.327.07-.66.07-1a6.97 6.97 0 00-1.5-4.33A5 5 0 0119 16v1h-6.07zM6 11a5 5 0 015 5v1H1v-1a5 5 0 015-5z" />
              </svg>
            </div>
            <div>
              <p className="text-sm text-gray-500 uppercase tracking-wide font-bold">Nhân vật tiêu biểu</p>
              <p className="text-lg font-bold text-amber-800">{milestone.hero}</p>
            </div>
          </div>
          <div className="prose prose-amber">
            <p className="text-gray-700 leading-relaxed text-lg italic mb-4">
              "{milestone.description}"
            </p>
            <div className="h-1 w-20 bg-amber-200 mb-4"></div>
            <p className="text-gray-600 text-lg leading-relaxed">
              {milestone.details}
            </p>
          </div>
          <button 
            onClick={onClose}
            className="mt-8 w-full py-4 bg-amber-600 hover:bg-amber-700 text-white font-bold rounded-2xl shadow-lg transition"
          >
            Quay lại hành trình
          </button>
        </div>
      </div>
    </div>
  );
};

export default DetailModal;
