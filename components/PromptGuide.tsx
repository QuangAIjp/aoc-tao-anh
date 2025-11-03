import React, { useState } from 'react';
import { PromptAnswers, PromptCategory } from '../types';
import { PROMPT_DATA, OTHER_OPTION_VALUE } from '../constants';

interface PromptGuideProps {
  answers: Partial<PromptAnswers>;
  selectedOptions: Partial<Record<PromptCategory, string>>;
  onOptionSelect: (category: PromptCategory, value: string) => void;
  onCustomAnswerChange: (category: PromptCategory, text: string) => void;
  onGenerateClick: (customPrompt: string) => void;
  isComplete: boolean;
  onBack: () => void;
  aspectRatio: string;
  onAspectRatioChange: (ratio: string) => void;
}

const PromptGuide: React.FC<PromptGuideProps> = ({ 
    answers,
    selectedOptions,
    onOptionSelect,
    onCustomAnswerChange,
    onGenerateClick, 
    isComplete, 
    onBack,
    aspectRatio,
    onAspectRatioChange
}) => {
  const [customPrompt, setCustomPrompt] = useState('');

  const canGenerate = isComplete && customPrompt.trim() !== '';

  return (
    <div className="w-full max-w-4xl p-6 bg-white/80 rounded-2xl shadow-lg border border-gray-200 backdrop-blur-sm">
      <div className="space-y-8">
        <div>
            <h3 className="text-xl font-semibold text-gray-700 mb-4">画像の内容を簡単に入力してください</h3>
            <textarea
                value={customPrompt}
                // Fix: Use e.currentTarget.value to correctly access the element's value.
                onChange={(e) => setCustomPrompt(e.currentTarget.value)}
                placeholder="例：ヘルメットを正しく着用していない危険な状況"
                className="w-full p-3 bg-gray-50 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors text-gray-800 placeholder-gray-400"
                rows={3}
            />
        </div>

        <div>
            <h3 className="text-xl font-semibold text-gray-700 mb-4">画像サイズを選択</h3>
            <div className="grid grid-cols-3 gap-3">
            {[
                { ratio: '1:1', label: '正方形', icon: 'fa-square' },
                { ratio: '9:16', label: '縦長', icon: 'fa-mobile-screen' },
                { ratio: '16:9', label: '横長', icon: 'fa-desktop' },
            ].map(({ ratio, label, icon }) => {
                const isSelected = aspectRatio === ratio;
                return (
                <button
                    key={ratio}
                    onClick={() => onAspectRatioChange(ratio)}
                    className={`p-3 rounded-lg text-center font-medium transition-all duration-200 flex flex-col items-center justify-center gap-2 text-sm sm:text-base
                    ${isSelected 
                        ? 'bg-indigo-600 text-white shadow-lg ring-2 ring-indigo-400' 
                        : 'bg-gray-200 hover:bg-gray-300 text-gray-700'
                    }`}
                >
                    <i className={`fa-solid ${icon} text-2xl`}></i>
                    <span>{label} ({ratio})</span>
                </button>
                );
            })}
            </div>
        </div>

        {PROMPT_DATA.map(({ id, question, options }) => {
          const isOtherSelected = selectedOptions[id] === OTHER_OPTION_VALUE;
          return (
            <div key={id}>
              <h3 className="text-xl font-semibold text-gray-700 mb-4">{question}</h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-7 gap-3">
                {options.map(option => {
                  const isSelected = selectedOptions[id] === option.en;
                  return (
                    <button
                      key={option.en}
                      onClick={() => onOptionSelect(id, option.en)}
                      className={`p-3 rounded-lg text-center font-medium transition-all duration-200 text-sm sm:text-base
                        ${isSelected 
                          ? 'bg-indigo-600 text-white shadow-lg ring-2 ring-indigo-400' 
                          : 'bg-gray-200 hover:bg-gray-300 text-gray-700'
                        }`}
                    >
                      {option.ja}
                    </button>
                  );
                })}
              </div>
              {isOtherSelected && (
                  <input
                    type="text"
                    value={answers[id] || ''}
                    // Fix: Use e.currentTarget.value to correctly access the element's value.
                    onChange={(e) => onCustomAnswerChange(id, e.currentTarget.value)}
                    placeholder="具体的に入力してください"
                    className="w-full mt-3 p-3 bg-gray-50 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors text-gray-800 placeholder-gray-400"
                  />
              )}
            </div>
          )
        })}
      </div>
      <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
        <button
          onClick={onBack}
          className="px-8 py-3 rounded-full font-bold text-lg bg-gray-200 hover:bg-gray-300 text-gray-800 transition-colors"
        >
            <i className="fa-solid fa-arrow-left mr-2"></i>
            戻る
        </button>
        <button
          onClick={() => onGenerateClick(customPrompt)}
          disabled={!canGenerate}
          className={`px-12 py-4 rounded-full font-bold text-lg transition-all duration-300
            ${canGenerate 
              ? 'bg-gradient-to-r from-purple-500 to-indigo-600 hover:from-purple-600 hover:to-indigo-700 text-white shadow-lg transform hover:scale-105' 
              : 'bg-gray-300 text-gray-500 cursor-not-allowed'
            }`}
        >
          <i className="fa-solid fa-wand-magic-sparkles mr-2"></i>
          画像を生成する
        </button>
      </div>
      {!canGenerate && (
        <p className="mt-3 text-sm text-gray-500 text-center">すべての質問に答えて、説明を入力してください</p>
      )}
    </div>
  );
};

export default PromptGuide;
