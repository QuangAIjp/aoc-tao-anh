import { GoogleGenAI, Modality } from "@google/genai";

const API_KEY = process.env.API_KEY;
if (!API_KEY) {
    throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

const fileToGenerativePart = (base64: string, mimeType: string) => {
  return {
    inlineData: {
      data: base64,
      mimeType,
    },
  };
};

export const generateImage = async (prompt: string): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [{ text: prompt }],
      },
      config: {
        responseModalities: [Modality.IMAGE],
      },
    });

    const firstPart = response.candidates?.[0]?.content?.parts?.[0];
    if (firstPart && firstPart.inlineData) {
      return firstPart.inlineData.data;
    }
    throw new Error("画像が生成されませんでした。");
  } catch (error) {
    console.error("Error generating image:", error);
    throw new Error("画像の生成中にエラーが発生しました。");
  }
};


export const removeBackground = async (base64Image: string): Promise<string> => {
  try {
    const imagePart = fileToGenerativePart(base64Image, 'image/png');
    const promptPart = { text: "この画像の背景を削除し、背景を透明にしてください。被写体はそのままにしてください。" };

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [imagePart, promptPart],
      },
      config: {
        responseModalities: [Modality.IMAGE],
      },
    });

    const firstPart = response.candidates?.[0]?.content?.parts?.[0];
    if (firstPart && firstPart.inlineData) {
      return firstPart.inlineData.data;
    }
    throw new Error("背景の削除に失敗しました。");
  } catch (error) {
    console.error("Error removing background:", error);
    throw new Error("背景の削除中にエラーが発生しました。");
  }
};

export const editImage = async (
  base64Image: string,
  editPrompt: string,
  secondBase64Image?: string
): Promise<string> => {
  try {
    const imagePart = fileToGenerativePart(base64Image, 'image/png');
    const promptPart = { text: editPrompt };
    
    const parts: any[] = [imagePart];
    if (secondBase64Image) {
        const secondImagePart = fileToGenerativePart(secondBase64Image, 'image/png');
        parts.push(secondImagePart);
    }
    parts.push(promptPart);


    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts,
      },
      config: {
        responseModalities: [Modality.IMAGE],
      },
    });

    const firstPart = response.candidates?.[0]?.content?.parts?.[0];
    if (firstPart && firstPart.inlineData) {
      return firstPart.inlineData.data;
    }
    throw new Error("画像の編集に失敗しました。");
  } catch (error) {
    console.error("Error editing image:", error);
    throw new Error("画像の編集中にエラーが発生しました。");
  }
};

// Fix: Add missing 'enhanceImage' function to resolve import error.
export const enhanceImage = async (base64Image: string): Promise<string> => {
  try {
    const imagePart = fileToGenerativePart(base64Image, 'image/png');
    const promptPart = { text: "高画質化してください。ノイズを減らし、解像度を上げてください。" };

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [imagePart, promptPart],
      },
      config: {
        responseModalities: [Modality.IMAGE],
      },
    });

    const firstPart = response.candidates?.[0]?.content?.parts?.[0];
    if (firstPart && firstPart.inlineData) {
      return firstPart.inlineData.data;
    }
    throw new Error("画質の向上に失敗しました。");
  } catch (error) {
    console.error("Error enhancing image:", error);
    throw new Error("画質の向上中にエラーが発生しました。");
  }
};
