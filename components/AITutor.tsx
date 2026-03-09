
import React, { useState, useRef, useEffect } from 'react';
import { askTutor } from '../geminiService';

const AITutor: React.FC = () => {
  const [messages, setMessages] = useState<{role: 'user' | 'ai', text: string}[]>([
    { role: 'ai', text: 'Chào em! Thầy là trợ lý lịch sử. Em muốn tìm hiểu thêm về cuộc khởi nghĩa nào hay nhân vật lịch sử nào trong thời Bắc thuộc không?' }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMsg = input;
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setIsLoading(true);

    const aiResponse = await askTutor(userMsg);
    setMessages(prev => [...prev, { role: 'ai', text: aiResponse || '' }]);
    setIsLoading(false);
  };

  return (
    <div className="max-w-3xl mx-auto flex flex-col h-[600px] bg-white rounded-3xl shadow-xl overflow-hidden border border-amber-100">
      <div className="bg-amber-100 p-4 border-b border-amber-200 flex items-center gap-3">
        <div className="w-10 h-10 bg-amber-600 rounded-full flex items-center justify-center text-white">
          <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
            <path d="M10.394 2.827a1 1 0 00-.788 0l-7 3a1 1 0 000 1.848l7 3a1 1 0 00.788 0l7-3a1 1 0 000-1.848l-7-3zM14 9.581l-3.394 1.455a1 1 0 00-.788 0L6.42 9.58V12a1 1 0 00.325.74l3.125 2.5a1 1 0 001.1 0l3.125-2.5a1 1 0 00.325-.74V9.581z" />
          </svg>
        </div>
        <div>
          <h3 className="font-bold text-amber-900">Thầy giáo Lịch sử AI</h3>
          <p className="text-xs text-amber-700">Đang trực tuyến - Sẵn sàng giải đáp</p>
        </div>
      </div>

      <div className="flex-grow overflow-y-auto p-6 space-y-4">
        {messages.map((msg, i) => (
          <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div 
              className={`max-w-[80%] p-4 rounded-2xl ${
                msg.role === 'user' 
                  ? 'bg-amber-600 text-white rounded-br-none' 
                  : 'bg-gray-100 text-gray-800 rounded-bl-none'
              }`}
            >
              {msg.text}
            </div>
          </div>
        ))}
        {isLoading && (
          <div className="flex justify-start">
            <div className="bg-gray-100 p-4 rounded-2xl rounded-bl-none flex gap-1">
              <div className="w-2 h-2 bg-amber-400 rounded-full animate-bounce"></div>
              <div className="w-2 h-2 bg-amber-400 rounded-full animate-bounce [animation-delay:-0.3s]"></div>
              <div className="w-2 h-2 bg-amber-400 rounded-full animate-bounce [animation-delay:-0.5s]"></div>
            </div>
          </div>
        )}
        <div ref={chatEndRef} />
      </div>

      <div className="p-4 bg-gray-50 border-t flex gap-2">
        <input 
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && handleSend()}
          placeholder="Hỏi thầy về trận Bạch Đằng, Hai Bà Trưng..."
          className="flex-grow p-4 bg-white border border-gray-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-amber-500 transition"
        />
        <button 
          onClick={handleSend}
          disabled={isLoading || !input.trim()}
          className="bg-amber-600 hover:bg-amber-700 disabled:opacity-50 text-white p-4 rounded-2xl transition"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
          </svg>
        </button>
      </div>
    </div>
  );
};

export default AITutor;
