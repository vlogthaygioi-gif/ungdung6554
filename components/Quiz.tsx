
import React, { useState } from 'react';
import { QUIZ_QUESTIONS } from '../constants';

const Quiz: React.FC = () => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);

  const handleAnswer = (index: number) => {
    if (isAnswered) return;
    setSelectedOption(index);
    setIsAnswered(true);
    if (index === QUIZ_QUESTIONS[currentQuestion].correctIndex) {
      setScore(score + 1);
    }
  };

  const nextQuestion = () => {
    if (currentQuestion + 1 < QUIZ_QUESTIONS.length) {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedOption(null);
      setIsAnswered(false);
    } else {
      setShowResult(true);
    }
  };

  const restartQuiz = () => {
    setCurrentQuestion(0);
    setScore(0);
    setShowResult(false);
    setSelectedOption(null);
    setIsAnswered(false);
  };

  if (showResult) {
    return (
      <div className="bg-white p-10 rounded-3xl shadow-xl text-center max-w-md w-full">
        <div className="mb-6 text-6xl">🎉</div>
        <h3 className="text-2xl font-bold text-amber-900 mb-2">Chúc mừng em!</h3>
        <p className="text-gray-600 mb-6">Em đã trả lời đúng {score}/{QUIZ_QUESTIONS.length} câu hỏi.</p>
        <div className="w-full bg-gray-200 rounded-full h-4 mb-8">
          <div 
            className="bg-amber-500 h-4 rounded-full transition-all duration-1000" 
            style={{ width: `${(score/QUIZ_QUESTIONS.length)*100}%` }}
          ></div>
        </div>
        <button 
          onClick={restartQuiz}
          className="w-full py-4 bg-amber-600 text-white font-bold rounded-2xl hover:bg-amber-700 transition"
        >
          Làm lại bài tập
        </button>
      </div>
    );
  }

  const q = QUIZ_QUESTIONS[currentQuestion];

  return (
    <div className="bg-white p-8 md:p-10 rounded-3xl shadow-xl max-w-2xl w-full">
      <div className="flex justify-between items-center mb-8">
        <span className="text-amber-600 font-bold uppercase tracking-widest text-sm">
          Câu {currentQuestion + 1} / {QUIZ_QUESTIONS.length}
        </span>
        <div className="h-2 w-32 bg-gray-100 rounded-full">
          <div 
            className="h-2 bg-amber-400 rounded-full transition-all"
            style={{ width: `${((currentQuestion + 1) / QUIZ_QUESTIONS.length) * 100}%` }}
          ></div>
        </div>
      </div>
      
      <h3 className="text-2xl font-bold text-gray-800 mb-10 leading-snug">
        {q.question}
      </h3>

      <div className="space-y-4">
        {q.options.map((option, idx) => {
          let bgColor = 'bg-gray-50 hover:bg-amber-50 border-gray-100';
          if (isAnswered) {
            if (idx === q.correctIndex) {
              bgColor = 'bg-green-100 border-green-500 text-green-800';
            } else if (idx === selectedOption) {
              bgColor = 'bg-red-100 border-red-500 text-red-800';
            }
          }

          return (
            <button
              key={idx}
              disabled={isAnswered}
              onClick={() => handleAnswer(idx)}
              className={`w-full p-5 text-left rounded-2xl border-2 transition-all font-medium text-lg flex justify-between items-center ${bgColor}`}
            >
              {option}
              {isAnswered && idx === q.correctIndex && (
                <svg className="w-6 h-6 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
              )}
            </button>
          );
        })}
      </div>

      {isAnswered && (
        <button
          onClick={nextQuestion}
          className="mt-10 w-full py-4 bg-amber-800 text-white font-bold rounded-2xl hover:bg-amber-900 transition flex items-center justify-center gap-2"
        >
          {currentQuestion + 1 === QUIZ_QUESTIONS.length ? 'Xem kết quả' : 'Câu hỏi tiếp theo'}
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7-7 7" />
          </svg>
        </button>
      )}
    </div>
  );
};

export default Quiz;
