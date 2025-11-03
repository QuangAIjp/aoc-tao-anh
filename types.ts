export interface PromptAnswers {
  nationality: string;
  subject: string;
  clothing: string;
  aocLogo: string;
  action: string;
  setting: string;
  style: string;
}

export type View = 'home' | 'prompting' | 'generating' | 'editing' | 'remove_background' | 'edit_uploaded_image' | 'error';

export type PromptCategory = keyof PromptAnswers;