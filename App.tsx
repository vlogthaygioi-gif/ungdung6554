
import React, { useState } from 'react';
import { MILESTONES } from './constants';
import { Milestone } from './types';
import Timeline from './components/Timeline';
import DetailModal from './components/DetailModal';
import Quiz from './components/Quiz';
import AITutor from './components/AITutor';

const App: React.FC = () => {
  const [selectedMilestone, setSelectedMilestone] = useState<Milestone | null>(null);
  const [activeTab, setActiveTab] = useState<'timeline' | 'quiz' | 'tutor'>('timeline');

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="historical-gradient text-white p-6 shadow-lg">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="bg-white p-3 rounded-full shadow-inner">
              <svg className="w-8 h-8 text-amber-700" fill="currentColor" viewBox="0 0 20 20">
                <path d="M10.394 2.827a1 1 0 00-.788 0l-7 3a1 1 0 000 1.848l7 3a1 1 0 00.788 0l7-3a1 1 0 000-1.848l-7-3zM14 9.581l-3.394 1.455a1 1 0 00-.788 0L6.42 9.58V12a1 1 0 00.325.74l3.125 2.5a1 1 0 001.1 0l3.125-2.5a1 1 0 00.325-.74V9.581z" />
              </svg>
            </div>
            <div>
              <h1 className="text-2xl md:text-3xl font-bold">Sử Việt 5: Ngàn Năm Bắc Thuộc</h1>
              <p className="text-amber-100 opacity-90">Kết nối tri thức với cuộc sống</p>
            </div>
          </div>
          <nav className="flex gap-2 bg-black/10 p-1 rounded-xl">
            <button 
              onClick={() => setActiveTab('timeline')}
              className={`px-4 py-2 rounded-lg transition ${activeTab === 'timeline' ? 'bg-white text-amber-800 font-bold' : 'hover:bg-white/10 text-white'}`}
            >
              Dòng Thời Gian
            </button>
            <button 
              onClick={() => setActiveTab('quiz')}
              className={`px-4 py-2 rounded-lg transition ${activeTab === 'quiz' ? 'bg-white text-amber-800 font-bold' : 'hover:bg-white/10 text-white'}`}
            >
              Thử Thách
            </button>
            <button 
              onClick={() => setActiveTab('tutor')}
              className={`px-4 py-2 rounded-lg transition ${activeTab === 'tutor' ? 'bg-white text-amber-800 font-bold' : 'hover:bg-white/10 text-white'}`}
            >
              Gia Sư AI
            </button>
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-grow max-w-6xl mx-auto w-full p-4 md:p-8">
        {activeTab === 'timeline' && (
          <div className="animate-fade-in">
            <div className="text-center mb-10">
              <h2 className="text-3xl font-bold text-amber-900 mb-2">Cuộc Đấu Tranh Giành Độc Lập</h2>
              <p className="text-amber-800 max-w-2xl mx-auto">
                Từ năm 179 TCN đến 938, nhân dân ta đã kiên cường đấu tranh bền bỉ chống lại ách đô hộ của phương Bắc để giữ gìn văn hóa và giành lại chủ quyền.
              </p>
            </div>
            <Timeline onSelect={setSelectedMilestone} />
          </div>
        )}

        {activeTab === 'quiz' && (
          <div className="animate-fade-in flex justify-center">
            <Quiz />
          </div>
        )}

        {activeTab === 'tutor' && (
          <div className="animate-fade-in">
             <AITutor />
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-amber-900 text-amber-100 p-6 text-center text-sm">
        <p>© 2024 - Ứng dụng học tập Lịch sử Việt Nam Lớp 5</p>
      </footer>

      {selectedMilestone && (
        <DetailModal 
          milestone={selectedMilestone} 
          onClose={() => setSelectedMilestone(null)} 
        />
      )}
    </div>
  );
};

export default App;
