import React from 'react';
import ImageTool from './ImageTool';
import { removeBackground } from '../services/geminiService';

interface BackgroundRemoverProps {
    onBack: () => void;
}

const BackgroundRemover: React.FC<BackgroundRemoverProps> = ({ onBack }) => {
    return (
        <ImageTool
            toolTitle="背景削除"
            toolDescription="画像をアップロードして背景を透明にします。"
            processButtonText="背景を削除"
            onProcess={removeBackground}
            onBack={onBack}
        />
    );
};

export default BackgroundRemover;
