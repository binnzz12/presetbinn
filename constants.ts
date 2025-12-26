
import { Preset, Category } from './types';

export const DEV_CREDENTIALS = {
  email: 'presetbinn.id',
  password: 'binnpreset1123'
};

export const CATEGORIES: Category[] = [
  'All',
  'Jedag-Jedug',
  'Cinematic',
  'Slow Motion',
  'Text Animation',
  'Beat Sync',
  'Velocity',
  'Aesthetic',
  'Shake & Transition'
];

export const INITIAL_PRESETS: Preset[] = [
  {
    id: '1',
    title: 'Neon Flash Velocity',
    category: 'Velocity',
    thumbnail: 'https://images.unsplash.com/photo-1614850523296-d8c1af93d400?auto=format&fit=crop&q=80&w=800',
    previewVideoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
    importUrl: 'https://alight.link/uV7qY9zN6Gf',
    recommendedVersion: 'v4.5+',
    isPro: false,
    author: 'EditorX',
    downloads: 1240,
    description: 'A smooth velocity preset with neon flash effects. Perfect for gaming montages and highlight reels.',
    tags: ['smooth', 'gaming', 'neon']
  },
  {
    id: '2',
    title: 'Cinematic Sunset Glow',
    category: 'Cinematic',
    thumbnail: 'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&q=80&w=800',
    previewVideoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
    importUrl: 'https://alight.link/hJ8kP2mW9Qx',
    recommendedVersion: 'v4.2+',
    isPro: true,
    author: 'VibeStudio',
    downloads: 850,
    description: 'Professional color grading for outdoor shots. Enhances golden hour light and skin tones.',
    tags: ['vlog', 'nature', 'pro']
  },
  {
    id: '3',
    title: 'Hard Beat Shake 2024',
    category: 'Jedag-Jedug',
    thumbnail: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&q=80&w=800',
    previewVideoUrl: 'https://www.w3schools.com/html/movie.mp4',
    importUrl: 'https://alight.link/kL0pA1bC2dE',
    recommendedVersion: 'v5.0+',
    isPro: false,
    author: 'AMKing',
    downloads: 3200,
    description: 'The ultimate Jedag-Jedug preset for viral TikTok trends. Intense shakes and synchronized flashes.',
    tags: ['tiktok', 'viral', 'bass']
  }
];
