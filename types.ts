
export type Category = 
  | 'All'
  | 'Jedag-Jedug' 
  | 'Cinematic' 
  | 'Slow Motion' 
  | 'Text Animation' 
  | 'Beat Sync' 
  | 'Velocity' 
  | 'Aesthetic' 
  | 'Shake & Transition';

export interface Preset {
  id: string;
  title: string;
  category: Category;
  thumbnail: string;
  previewVideoUrl: string;
  importUrl: string;
  recommendedVersion: string;
  isPro: boolean;
  author: string;
  downloads: number;
  description: string;
  tags: string[];
}

export interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
}
