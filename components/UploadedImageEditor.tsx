import React from 'react';
import ImageEditorTool from './ImageEditorTool';
import { editImage } from '../services/geminiService';

interface UploadedImageEditorProps {
    onBack: () => void;
}

const UploadedImageEditor: React.FC<UploadedImageEditorProps> = ({ onBack }) => {
    return (
        <ImageEditorTool
            toolTitle="画像編集"
            toolDescription="画像をアップロードし、テキストの指示で編集します。"
            processButtonText="編集を適用"
            onProcess={editImage}
            onBack={onBack}
        />
    );
};

export default UploadedImageEditor;