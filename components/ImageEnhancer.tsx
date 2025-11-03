import React from 'react';
import ImageTool from './ImageTool';
import { enhanceImage } from '../services/geminiService';

interface ImageEnhancerProps {
    onBack: () => void;
}

const ImageEnhancer: React.FC<ImageEnhancerProps> = ({ onBack }) => {
    return (
        <ImageTool
            toolTitle="画質向上"
            toolDescription="画像の解像度を上げ、ノイズを減らして鮮明にします。"
            processButtonText="画質を向上"
            onProcess={enhanceImage}
            onBack={onBack}
        />
    );
};

export default ImageEnhancer;