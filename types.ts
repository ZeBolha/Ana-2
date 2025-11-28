export interface ServiceItem {
  title: string;
  description: string;
  icon: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
}

export enum Section {
  HOME = 'home',
  ABOUT = 'about',
  BENEFITS = 'benefits',
  CARE = 'care',
  CONTACT = 'contact'
}