export enum Category {
  CareerGrowth = 'CareerGrowth',
  FinancialFreedom = 'FinancialFreedom',
  Mindfulness = 'Mindfulness',
  Productivity = 'Productivity',
  StartupStories = 'StartupStories',
  CreativeSkills = 'CreativeSkills'
}

export interface User {
  id: string;
  name: string;
  avatar: string;
  bio: string;
  followers: number;
}

export interface TranscriptLine {
  time: string;
  text: string;
}

export interface Nugget {
  id: string;
  title: string;
  description: string;
  duration: number; // in seconds
  audioUrl: string; // For mock, this might be a placeholder
  author: User;
  category: Category;
  plays: number;
  likes: number;
  createdAt: string;
  coverImage: string;
  // New "Micro-Masterclass" fields
  takeaways?: string[];
  actionItem?: string;
  seriesTitle?: string;
  seriesOrder?: number;
  transcript?: TranscriptLine[];
}

export interface Pathway {
  id: string;
  title: string;
  description: string;
  author: User;
  totalDuration: number; // minutes
  nuggetIds: string[];
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  coverImage: string;
}

export type Tab = 'home' | 'explore' | 'studio' | 'pathways' | 'profile';