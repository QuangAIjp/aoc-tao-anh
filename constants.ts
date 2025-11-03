import { PromptCategory } from './types';

interface PromptOption {
  ja: string;
  en: string;
}

interface PromptQuestion {
  id: PromptCategory;
  question: string;
  options: PromptOption[];
}

export const OTHER_OPTION_VALUE = '__OTHER__';

export const PROMPT_DATA: PromptQuestion[] = [
  {
    id: 'nationality',
    question: '被写体の国籍は？',
    options: [
        { ja: '日本人', en: 'Japanese' },
        { ja: 'ベトナム人', en: 'Vietnamese' },
        { ja: 'ミャンマー人', en: 'Myanmarese' },
        { ja: 'その他', en: OTHER_OPTION_VALUE },
    ],
  },
  {
    id: 'subject',
    question: '主な被写体は何ですか？',
    options: [
      { ja: '作業員', en: 'a factory worker' },
      { ja: 'フォークリフト', en: 'a forklift' },
      { ja: '安全ヘルメット', en: 'safety helmet and gear' },
      { ja: 'ロボットアーム', en: 'a robotic arm on an assembly line' },
      { ja: '品質管理スタッフ', en: 'a quality control staff' },
      { ja: '警告サイン', en: 'a warning sign' },
      { ja: 'その他', en: OTHER_OPTION_VALUE },
    ],
  },
  {
    id: 'clothing',
    question: 'どのような服装ですか？',
    options: [
      { ja: '安全ベスト', en: 'wearing a safety vest' },
      { ja: '作業服', en: 'wearing work clothes' },
      { ja: '普段着', en: 'wearing casual attire' },
      { ja: 'その他', en: OTHER_OPTION_VALUE },
    ],
  },
  {
    id: 'aocLogo',
    question: '服装に「AOC」のロゴを入れますか？',
    options: [
      { ja: 'はい', en: 'with the "AOC" logo clearly visible on the chest' },
      { ja: 'いいえ', en: 'with no logos on the clothing' },
    ],
  },
  {
    id: 'action',
    question: '被写体は何をしていますか？',
    options: [
      { ja: '機械を操作', en: 'operating machinery' },
      { ja: '安全確認', en: 'performing a safety check' },
      { ja: '重い物を運ぶ', en: 'carrying a heavy object' },
      { ja: '指差し確認', en: 'pointing and calling for confirmation' },
      { ja: '清掃作業', en: 'cleaning the workspace' },
      { ja: '不安全行動', en: 'demonstrating an unsafe action' },
      { ja: 'その他', en: OTHER_OPTION_VALUE },
    ],
  },
  {
    id: 'setting',
    question: '背景はどこですか？',
    options: [
      { ja: '工場の組立ライン', en: 'on a factory assembly line' },
      { ja: '倉庫', en: 'in a warehouse' },
      { ja: 'クリーンルーム', en: 'in a clean room environment' },
      { ja: '溶接エリア', en: 'in a welding area' },
      { ja: '検査室', en: 'in an inspection room' },
      { ja: '荷捌きエリア', en: 'in a loading dock area' },
      { ja: 'その他', en: OTHER_OPTION_VALUE },
    ],
  },
  {
    id: 'style',
    question: 'どのような画風にしますか？',
    options: [
      { ja: 'リアルな写真風', en: 'realistic photo style, 4k' },
      { ja: 'シンプルなイラスト', en: 'simple, clear illustration style for manuals' },
      { ja: '説明用の図解', en: 'instructional diagram with clear lines' },
      { ja: '3Dレンダリング風', en: '3D render style' },
      { ja: '青写真風', en: 'blueprint style' },
      { ja: '警告（赤で強調）', en: 'style with red circles and arrows to highlight danger' },
      { ja: 'その他', en: OTHER_OPTION_VALUE },
    ],
  },
];