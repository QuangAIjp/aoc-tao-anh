import React, { useState, useCallback } from 'react';
import { PromptAnswers, View, PromptCategory } from './types';
import { PROMPT_DATA, OTHER_OPTION_VALUE } from './constants';
import { generateImage, editImage } from './services/geminiService';
import Home from './components/Home';
import PromptGuide from './components/PromptGuide';
import ImageEditor from './components/ImageEditor';
import LoadingSpinner from './components/LoadingSpinner';
import BackgroundRemover from './components/BackgroundRemover';
import UploadedImageEditor from './components/UploadedImageEditor';


const App: React.FC = () => {
  const [view, setView] = useState<View>('home');
  const [answers, setAnswers] = useState<Partial<PromptAnswers>>({});
  const [selectedOptions, setSelectedOptions] = useState<Partial<Record<PromptCategory, string>>>({});
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [loadingMessage, setLoadingMessage] = useState<string>('');
  const [aspectRatio, setAspectRatio] = useState<string>('1:1');

  const handleOptionSelect = (category: PromptCategory, value: string) => {
    setSelectedOptions(prev => ({ ...prev, [category]: value }));
    if (value !== OTHER_OPTION_VALUE) {
      setAnswers(prev => ({ ...prev, [category]: value }));
    } else {
      // Clear answer if "Other" is selected, wait for custom input
      setAnswers(prev => {
        const newAnswers = { ...prev };
        delete newAnswers[category];
        return newAnswers;
      });
    }
  };
  
  const handleCustomAnswerChange = (category: PromptCategory, text: string) => {
      setAnswers(prev => ({ ...prev, [category]: text }));
  };

  const isPromptComplete = PROMPT_DATA.every(q => {
      const answer = answers[q.id];
      return typeof answer === 'string' && answer.trim() !== '';
  });

  const handleGenerateClick = useCallback(async (customPrompt: string) => {
    if (!isPromptComplete) return;

    setView('generating');
    setLoadingMessage('画像を生成しています...');
    setErrorMessage(null);

    const finalAnswers = answers as PromptAnswers;
    const prompt = `An image in ${aspectRatio} aspect ratio. ${customPrompt}, a ${finalAnswers.nationality} ${finalAnswers.subject} ${finalAnswers.clothing}, ${finalAnswers.aocLogo}, ${finalAnswers.action}, ${finalAnswers.setting}, ${finalAnswers.style}, high detail, best quality`;
    
    try {
      const imageB64 = await generateImage(prompt);
      setGeneratedImage(imageB64);
      setView('editing');
    } catch (error) {
      const err = error as Error;
      setErrorMessage(err.message || '不明なエラーが発生しました。');
      setView('error');
    } finally {
      setLoadingMessage('');
    }
  }, [answers, isPromptComplete, aspectRatio]);

  const handleEditImage = useCallback(async (editPrompt: string) => {
    if (!generatedImage || !editPrompt) return;

    setView('generating');
    setLoadingMessage('画像を編集しています...');
    setErrorMessage(null);
    try {
      const imageB64 = await editImage(generatedImage, editPrompt);
      setGeneratedImage(imageB64);
      setView('editing');
    } catch (error) {
      const err = error as Error;
      setErrorMessage(err.message || '不明なエラーが発生しました。');
      setView('error');
    } finally {
      setLoadingMessage('');
    }
  }, [generatedImage]);


  const resetGenerator = () => {
    setAnswers({});
    setSelectedOptions({});
    setGeneratedImage(null);
    setErrorMessage(null);
    setAspectRatio('1:1');
  };

  const handleStartOver = () => {
    resetGenerator();
    setView('prompting');
  };
  
  const handleGoHome = () => {
    resetGenerator();
    setView('home');
  };

  const renderContent = () => {
    switch (view) {
      case 'home':
        return <Home setView={setView} />;
      case 'prompting':
        return <PromptGuide 
          answers={answers}
          selectedOptions={selectedOptions} 
          onOptionSelect={handleOptionSelect}
          onCustomAnswerChange={handleCustomAnswerChange} 
          onGenerateClick={handleGenerateClick}
          isComplete={isPromptComplete}
          onBack={handleGoHome}
          aspectRatio={aspectRatio}
          onAspectRatioChange={setAspectRatio}
          />;
      case 'generating':
        return <LoadingSpinner message={loadingMessage} />;
      case 'editing':
        return <ImageEditor 
          imageBase64={generatedImage!} 
          onEdit={handleEditImage}
          onStartOver={handleStartOver}
          onGoHome={handleGoHome}
          />;
      case 'remove_background':
        return <BackgroundRemover onBack={handleGoHome} />;
      case 'edit_uploaded_image':
        return <UploadedImageEditor onBack={handleGoHome} />;
      case 'error':
        return (
          <div className="text-center p-8 bg-red-100 border border-red-300 rounded-lg">
            <h2 className="text-2xl font-bold text-red-600 mb-4">エラーが発生しました</h2>
            <p className="text-red-500 mb-6">{errorMessage}</p>
            <button
              onClick={handleGoHome}
              className="px-6 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-md font-semibold transition-colors"
            >
              ホームに戻る
            </button>
          </div>
        );
      default:
        return <Home setView={setView} />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 text-gray-900 flex flex-col items-center p-4 sm:p-6">
      <header className="w-full max-w-5xl text-center mb-8">
        <h1 className="text-4xl sm:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-indigo-600">
          AOC 画像アシスタント
        </h1>
        <p className="text-gray-600 mt-2">AIの力で、創造力を解き放つ</p>
      </header>
      <main className="w-full max-w-5xl flex-grow flex items-center justify-center">
        {renderContent()}
      </main>
      <footer className="w-full max-w-5xl text-center mt-8 text-gray-500 text-sm">
        <p>設計：株式会社エーオーシー | Powered by Google Gemini</p>
      </footer>
    </div>
  );
};

export default App;
