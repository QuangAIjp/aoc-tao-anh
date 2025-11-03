import React, { useState } from 'react';

interface ImageEditorProps {
  imageBase64: string;
  onEdit: (editPrompt: string) => void;
  onStartOver: () => void;
  onGoHome: () => void;
}

const ImageEditor: React.FC<ImageEditorProps> = ({ imageBase64, onEdit, onStartOver, onGoHome }) => {
  const imageUrl = `data:image/png;base64,${imageBase64}`;
  const [isEditing, setIsEditing] = useState(false);
  const [editPrompt, setEditPrompt] = useState('');

  const handleDownload = () => {
    // Fix: Use window.document to fix "Cannot find name 'document'".
    const link = window.document.createElement('a');
    link.href = imageUrl;
    link.download = 'generated-image.png';
    // Fix: Use window.document to fix "Cannot find name 'document'".
    window.document.body.appendChild(link);
    link.click();
    // Fix: Use window.document to fix "Cannot find name 'document'".
    window.document.body.removeChild(link);
  };

  const handleApplyEdit = () => {
    if (editPrompt.trim()) {
      onEdit(editPrompt);
      setIsEditing(false);
      setEditPrompt('');
    }
  };

  return (
    <div className="w-full max-w-5xl flex flex-col lg:flex-row gap-8 items-center">
      <div className="w-full lg:w-2/3 flex-shrink-0">
        <div className="aspect-square bg-gray-200 rounded-2xl shadow-lg overflow-hidden border-2 border-gray-300 flex items-center justify-center">
          <img src={imageUrl} alt="Generated Art" className="max-w-full max-h-full object-contain" />
        </div>
      </div>
      <div className="w-full lg:w-1/3 flex flex-col gap-4">
        <h2 className="text-2xl font-bold text-center lg:text-left text-gray-800">編集ツール</h2>
        
        {isEditing ? (
          <div className="flex flex-col gap-3 p-4 bg-white rounded-lg border border-gray-200 shadow-sm">
             <textarea
                value={editPrompt}
                // Fix: Use e.currentTarget.value to correctly access the element's value.
                onChange={(e) => setEditPrompt(e.currentTarget.value)}
                placeholder="変更内容を入力してください...例：作業員に黄色のヘルメットを追加"
                className="w-full p-2 bg-gray-100 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors text-gray-800 placeholder-gray-400"
                rows={4}
            />
            <div className="flex gap-2">
               <button
                onClick={handleApplyEdit}
                disabled={!editPrompt.trim()}
                className="w-full px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg font-semibold transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                <i className="fa-solid fa-check"></i>
                適用
              </button>
              <button
                onClick={() => setIsEditing(false)}
                className="px-4 py-2 bg-gray-200 hover:bg-gray-300 rounded-lg font-semibold transition-colors flex items-center justify-center gap-2"
              >
                <i className="fa-solid fa-times"></i>
              </button>
            </div>
          </div>
        ) : (
          <button
            onClick={() => setIsEditing(true)}
            className="w-full px-4 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-semibold transition-colors flex items-center justify-center gap-2"
          >
            <i className="fa-solid fa-pen-ruler"></i>
            画像を編集
          </button>
        )}

        <button
          onClick={handleDownload}
          className="w-full px-4 py-3 bg-purple-600 hover:bg-purple-700 text-white rounded-lg font-semibold transition-colors flex items-center justify-center gap-2"
        >
          <i className="fa-solid fa-download"></i>
          ダウンロード
        </button>
        <div className="mt-4 border-t border-gray-200 pt-4 flex flex-col gap-2">
            <button
              onClick={onStartOver}
              className="w-full px-4 py-3 bg-gray-200 hover:bg-gray-300 rounded-lg font-semibold transition-colors flex items-center justify-center gap-2"
            >
              <i className="fa-solid fa-pen-to-square"></i>
              初めから作り直す
            </button>
            <button
              onClick={onGoHome}
              className="w-full px-4 py-3 bg-gray-100 hover:bg-gray-200 rounded-lg font-semibold transition-colors flex items-center justify-center gap-2"
            >
              <i className="fa-solid fa-house"></i>
              ホームに戻る
            </button>
        </div>
      </div>
    </div>
  );
};

export default ImageEditor;