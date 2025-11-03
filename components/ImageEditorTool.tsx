import React, { useState, useCallback } from 'react';
import LoadingSpinner from './LoadingSpinner';

interface ImageEditorToolProps {
  toolTitle: string;
  toolDescription: string;
  processButtonText: string;
  onProcess: (base64Image: string, prompt: string, secondBase64Image?: string) => Promise<string>;
  onBack: () => void;
}

const ImageEditorTool: React.FC<ImageEditorToolProps> = ({ toolTitle, toolDescription, processButtonText, onProcess, onBack }) => {
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);
  const [resultImage, setResultImage] = useState<string | null>(null);
  const [prompt, setPrompt] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [secondUploadedImage, setSecondUploadedImage] = useState<string | null>(null);

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    // Fix: Use event.currentTarget.files to safely access the files property.
    const file = event.currentTarget.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = (reader.result as string).split(',')[1];
        setUploadedImage(base64String);
        setResultImage(null);
        setError(null);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSecondImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.currentTarget.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = (reader.result as string).split(',')[1];
        setSecondUploadedImage(base64String);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleProcessClick = useCallback(async () => {
    if (!uploadedImage || !prompt.trim()) return;
    setIsLoading(true);
    setError(null);
    try {
      const resultB64 = await onProcess(uploadedImage, prompt, secondUploadedImage ?? undefined);
      setResultImage(resultB64);
    } catch (err) {
      setError(err instanceof Error ? err.message : '不明なエラーが発生しました。');
    } finally {
      setIsLoading(false);
    }
  }, [uploadedImage, prompt, onProcess, secondUploadedImage]);

  const handleDownload = () => {
    if (!resultImage) return;
    // Fix: Use window.document to fix "Cannot find name 'document'".
    const link = window.document.createElement('a');
    link.href = `data:image/png;base64,${resultImage}`;
    link.download = 'edited-image.png';
    // Fix: Use window.document to fix "Cannot find name 'document'".
    window.document.body.appendChild(link);
    link.click();
    // Fix: Use window.document to fix "Cannot find name 'document'".
    window.document.body.removeChild(link);
  };
  
  const handleReset = () => {
      setUploadedImage(null);
      setResultImage(null);
      setError(null);
      setPrompt('');
      setSecondUploadedImage(null);
  }

  return (
    <div className="w-full max-w-4xl p-6 bg-white/80 rounded-2xl shadow-lg border border-gray-200 backdrop-blur-sm">
      <div className="flex justify-between items-center mb-6">
        <div>
            <h2 className="text-3xl font-bold text-gray-900">{toolTitle}</h2>
            <p className="text-gray-600 mt-1">{toolDescription}</p>
        </div>
        <button onClick={onBack} className="px-4 py-2 bg-gray-200 hover:bg-gray-300 rounded-lg font-semibold transition-colors">
            <i className="fa-solid fa-arrow-left mr-2"></i>
            戻る
        </button>
      </div>

      {isLoading && <LoadingSpinner message="処理中..." />}
      
      {!isLoading && (
        <div className="space-y-6">
          {error && <p className="text-red-700 bg-red-100/80 p-3 rounded-lg">{error}</p>}

          {!resultImage && !uploadedImage && (
             <div className="flex items-center justify-center w-full">
                <label htmlFor="dropzone-file" className="flex flex-col items-center justify-center w-full h-64 border-2 border-gray-300 border-dashed rounded-lg cursor-pointer bg-gray-50 hover:bg-gray-100">
                    <div className="flex flex-col items-center justify-center pt-5 pb-6">
                        <i className="fa-solid fa-cloud-arrow-up text-4xl text-gray-400 mb-4"></i>
                        <p className="mb-2 text-sm text-gray-600"><span className="font-semibold">クリックしてアップロード</span>またはドラッグ＆ドロップ</p>
                        <p className="text-xs text-gray-500">PNG, JPG, GIFなど</p>
                    </div>
                    <input id="dropzone-file" type="file" className="hidden" onChange={handleImageUpload} accept="image/*" />
                </label>
            </div> 
          )}

          {uploadedImage && !resultImage && (
            <div className='flex flex-col lg:flex-row gap-6 items-start'>
                <div className="w-full lg:w-1/2 aspect-square bg-gray-100 rounded-lg overflow-hidden flex items-center justify-center mx-auto">
                    <img src={`data:image/png;base64,${uploadedImage}`} alt="Uploaded Preview" className="max-w-full max-h-full object-contain" />
                </div>
                <div className="w-full lg:w-1/2 flex flex-col gap-4">
                    <h3 className="text-lg font-semibold text-gray-800">どのように編集しますか？</h3>
                    <textarea
                        value={prompt}
                        // Fix: Use e.currentTarget.value to correctly access the element's value.
                        onChange={(e) => setPrompt(e.currentTarget.value)}
                        placeholder="例：この男性の隣に、アップロードした犬の画像を追加してください"
                        className="w-full p-3 bg-gray-50 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors text-gray-800 placeholder-gray-400"
                        rows={5}
                    />
                    <div>
                        <label className="text-lg font-semibold text-gray-800">画像を合成する (任意)</label>
                        <div className="mt-2">
                            {secondUploadedImage ? (
                                <div className="relative group">
                                    <div className="aspect-video bg-gray-100 rounded-lg overflow-hidden flex items-center justify-center">
                                        <img src={`data:image/png;base64,${secondUploadedImage}`} alt="Second Uploaded Preview" className="max-w-full max-h-full object-contain" />
                                    </div>
                                    <button onClick={() => setSecondUploadedImage(null)} className="absolute top-2 right-2 bg-black/50 text-white rounded-full w-7 h-7 flex items-center justify-center hover:bg-black/70 opacity-0 group-hover:opacity-100 transition-opacity">
                                        <i className="fa-solid fa-times"></i>
                                    </button>
                                </div>
                            ) : (
                                <div>
                                   <label htmlFor="second-image-upload" className="flex flex-col items-center justify-center w-full h-32 border-2 border-gray-300 border-dashed rounded-lg cursor-pointer bg-gray-50 hover:bg-gray-100">
                                        <div className="flex flex-col items-center justify-center pt-5 pb-6">
                                            <i className="fa-solid fa-cloud-arrow-up text-3xl text-gray-400 mb-2"></i>
                                            <p className="text-sm text-gray-600">画像をアップロード</p>
                                        </div>
                                        <input id="second-image-upload" type="file" className="hidden" onChange={handleSecondImageUpload} accept="image/*" />
                                    </label>
                                </div>
                            )}
                        </div>
                    </div>
                    <button onClick={handleProcessClick} disabled={!prompt.trim()} className="px-8 py-3 bg-indigo-600 hover:bg-indigo-700 rounded-lg font-semibold text-white transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed">
                        {processButtonText}
                    </button>
                </div>
            </div>
          )}

          {resultImage && (
            <div className="text-center">
              <h3 className="text-xl font-semibold mb-4">処理が完了しました！</h3>
              <div className="aspect-square bg-gray-100 rounded-lg overflow-hidden flex items-center justify-center mx-auto max-w-md">
                <img src={`data:image/png;base64,${resultImage}`} alt="Processing Result" className="max-w-full max-h-full object-contain" />
              </div>
              <div className="mt-6 flex justify-center gap-4">
                <button onClick={handleDownload} className="px-6 py-3 bg-purple-600 hover:bg-purple-700 text-white rounded-lg font-semibold transition-colors flex items-center gap-2">
                  <i className="fa-solid fa-download"></i>
                  ダウンロード
                </button>
                <button onClick={handleReset} className="px-6 py-3 bg-gray-200 hover:bg-gray-300 rounded-lg font-semibold transition-colors flex items-center gap-2">
                    <i className="fa-solid fa-arrow-rotate-right"></i>
                    別の画像を試す
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default ImageEditorTool;
