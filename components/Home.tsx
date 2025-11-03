import React from 'react';
import { View } from '../types';

interface HomeProps {
  setView: (view: View) => void;
}

const Home: React.FC<HomeProps> = ({ setView }) => {
  const tools = [
    {
      view: 'prompting',
      icon: 'fa-wand-magic-sparkles',
      title: '画像生成',
      description: '説明やキーワードから新しい画像を生成します。',
      color: 'from-purple-500 to-indigo-600'
    },
    {
      view: 'remove_background',
      icon: 'fa-scissors',
      title: '背景削除',
      description: '画像の背景を自動で検出し、透明にします。',
      color: 'from-green-500 to-teal-600'
    },
    {
      view: 'edit_uploaded_image',
      icon: 'fa-pen-ruler',
      title: '画像編集',
      description: '画像をアップロードし、テキストの指示で編集します。',
      color: 'from-blue-500 to-sky-600'
    }
  ];

  return (
    <div className="w-full max-w-4xl p-6 bg-white/80 rounded-2xl shadow-lg border border-gray-200 backdrop-blur-sm">
      <h2 className="text-3xl font-bold text-center text-gray-900 mb-8">何をしますか？</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {tools.map(tool => (
          <button
            key={tool.view}
            onClick={() => setView(tool.view as View)}
            className={`p-6 rounded-lg text-left transition-all duration-300 transform hover:-translate-y-1 hover:shadow-2xl bg-white hover:bg-gray-50 border border-gray-200 flex flex-col items-start shadow-sm`}
          >
            <div className={`p-3 rounded-full bg-gradient-to-r ${tool.color} mb-4 text-white text-2xl`}>
                <i className={`fa-solid ${tool.icon}`}></i>
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">{tool.title}</h3>
            <p className="text-gray-600 text-sm flex-grow">{tool.description}</p>
          </button>
        ))}
      </div>
    </div>
  );
};

export default Home;