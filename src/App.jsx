import React, { useState, useEffect } from 'react';
import { quizData } from './data';

export default function App() {
  const [currentCategory, setCurrentCategory] = useState('全部');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showExplanation, setShowExplanation] = useState(false);
  const [history, setHistory] = useState({}); // 格式: { [questionId]: { isCorrect: boolean, selected: number } }

  // 初始化：從本地讀取紀錄
  useEffect(() => {
    const saved = localStorage.getItem('noah_quiz_progress');
    if (saved) setHistory(JSON.parse(saved));
  }, []);

  // 過濾當前分類題目
  const filteredData = currentCategory === '全部' 
    ? quizData 
    : quizData.filter(q => q.category === currentCategory);

  const q = filteredData[currentIndex];
  
  // 取得所有分類 (不重複)
  const categories = ['全部', ...new Set(quizData.map(item => item.category))];

  const handleAnswer = (optionIdx) => {
    if (history[q.id]) return; // 已答過的不能重複點擊

    const isCorrect = optionIdx === q.answer;
    const newHistory = { 
      ...history, 
      [q.id]: { isCorrect, selected: optionIdx } 
    };
    
    setHistory(newHistory);
    localStorage.setItem('noah_quiz_progress', JSON.stringify(newHistory));
    setShowExplanation(true);
  };

  const nextQuestion = () => {
    if (currentIndex < filteredData.length - 1) {
      setCurrentIndex(currentIndex + 1);
      setShowExplanation(false);
    }
  };

  const prevQuestion = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
      // 如果上一題已經答過，顯示解析；沒答過則不顯示
      setShowExplanation(!!history[filteredData[currentIndex - 1].id]);
    }
  };

  // 新增：重置紀錄功能
  const handleReset = () => {
    if (window.confirm('⚠️ 確定要清除所有紀錄嗎？\n\n這將會歸零您的所有作答進度，且無法復原。')) {
      setHistory({});
      localStorage.removeItem('noah_quiz_progress');
      setShowExplanation(false);
      setCurrentIndex(0); // 可選：重置後回到第一題
    }
  };

  // 計算進度
  const progress = Object.keys(history).length;
  const accuracy = progress > 0 
    ? Math.round((Object.values(history).filter(h => h.isCorrect).length / progress) * 100) 
    : 0;

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 font-sans pb-10">
      {/* Header */}
      <header className="sticky top-0 bg-white/95 backdrop-blur-sm border-b border-gray-200 px-4 py-3 z-20 shadow-sm">
        <div className="max-w-2xl mx-auto">
          <div className="flex justify-between items-center mb-2">
            <h1 className="text-xl font-bold text-blue-700 tracking-tight">CHT 招考題庫</h1>
            
            {/* 清除紀錄按鈕 */}
            <button 
              onClick={handleReset}
              className="text-xs font-medium text-gray-400 hover:text-red-500 transition-colors flex items-center gap-1"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
              </svg>
              清除紀錄
            </button>
          </div>
          
          <div className="flex justify-between items-center text-sm">
            <div className="flex gap-3">
              <span className="font-medium bg-blue-50 text-blue-700 px-2.5 py-0.5 rounded-md">
                已答: {progress} / {quizData.length}
              </span>
              <span className={`font-medium px-2.5 py-0.5 rounded-md ${accuracy >= 80 ? 'bg-green-50 text-green-700' : 'bg-gray-100 text-gray-600'}`}>
                正確率: {accuracy}%
              </span>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-2xl mx-auto p-4">
        {/* 分類導覽列 */}
        <div className="flex gap-2 overflow-x-auto pb-4 pt-2 no-scrollbar touch-pan-x">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => { setCurrentCategory(cat); setCurrentIndex(0); setShowExplanation(false); }}
              className={`px-4 py-2 rounded-xl whitespace-nowrap text-sm font-bold transition-all shadow-sm ${
                currentCategory === cat 
                  ? 'bg-blue-600 text-white ring-2 ring-blue-300 ring-offset-1' 
                  : 'bg-white text-gray-500 border border-gray-200 hover:bg-gray-50'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* 題目卡片 */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5 md:p-8 mt-2">
          <div className="flex justify-between items-center mb-6 text-xs font-bold text-gray-400 tracking-widest uppercase border-b border-gray-100 pb-4">
            <span className="bg-gray-100 px-2 py-1 rounded text-gray-500">{q.category}</span>
            <span>NO. {q.id}</span>
          </div>
          
          <h2 className="text-lg md:text-xl font-bold mb-8 leading-snug text-gray-800">
            {q.question}
          </h2>

          <div className="space-y-3">
            {q.options.map((opt, idx) => {
              const isAnswered = !!history[q.id];
              const isCorrect = idx === q.answer;
              const isSelected = history[q.id]?.selected === idx;

              let btnStyle = "border-gray-200 hover:border-blue-300 hover:bg-blue-50";
              let icon = String.fromCharCode(65 + idx);

              if (isAnswered) {
                if (isCorrect) {
                  btnStyle = "bg-green-50 border-green-500 text-green-800 ring-1 ring-green-500";
                  icon = "✓";
                } else if (isSelected) {
                  btnStyle = "bg-red-50 border-red-500 text-red-800 ring-1 ring-red-500";
                  icon = "✕";
                } else {
                  btnStyle = "opacity-40 border-gray-100 bg-gray-50";
                }
              }

              return (
                <button
                  key={idx}
                  disabled={isAnswered}
                  onClick={() => handleAnswer(idx)}
                  className={`w-full text-left p-4 rounded-xl border-2 font-medium transition-all duration-200 flex items-start group ${btnStyle}`}
                >
                  <span className={`flex-shrink-0 w-7 h-7 rounded-lg flex items-center justify-center mr-3 text-sm font-bold transition-colors ${
                    isAnswered && (isCorrect || isSelected) ? 'bg-transparent' : 'bg-gray-100 group-hover:bg-blue-100 text-gray-500 group-hover:text-blue-600'
                  }`}>
                    {icon}
                  </span>
                  <span className="mt-0.5">{opt}</span>
                </button>
              );
            })}
          </div>

          {/* 解析區塊 */}
          {(showExplanation || history[q.id]) && (
            <div className="mt-8 animate-in fade-in slide-in-from-bottom-2 duration-300">
              <div className="bg-amber-50 rounded-xl p-5 border border-amber-100 shadow-sm">
                <div className="flex items-center text-amber-800 font-bold mb-2">
                  <span className="mr-2 text-xl">💡</span> 
                  <span>解析</span>
                </div>
                <p className="text-gray-700 text-sm leading-relaxed text-justify">
                  {q.explanation}
                </p>
              </div>
            </div>
          )}

          {/* 底部導覽按鈕 */}
          <div className="flex gap-3 mt-8 pt-4 border-t border-gray-100">
            <button
              onClick={prevQuestion}
              disabled={currentIndex === 0}
              className={`flex-1 py-3 rounded-xl font-bold text-sm transition-colors ${
                currentIndex === 0 
                  ? 'bg-gray-100 text-gray-400 cursor-not-allowed' 
                  : 'bg-white border-2 border-gray-200 text-gray-600 hover:bg-gray-50 hover:border-gray-300'
              }`}
            >
              上一題
            </button>
            <button
              onClick={nextQuestion}
              disabled={currentIndex === filteredData.length - 1}
              className={`flex-[2] py-3 rounded-xl font-bold text-sm shadow-md transition-all active:scale-95 ${
                currentIndex === filteredData.length - 1
                  ? 'bg-gray-200 text-gray-400 shadow-none cursor-not-allowed'
                  : 'bg-blue-600 text-white hover:bg-blue-700 hover:shadow-lg shadow-blue-200'
              }`}
            >
              {history[q.id] ? '下一題' : '跳過 / 下一題'}
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}