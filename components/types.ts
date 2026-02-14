export type LetterCategory = 'Birthday' | 'Anniversary' | 'Love' | 'Family' | 'Custom';

export interface Letter {
  id: string;
  recipient: string;
  category: LetterCategory;
  customCategory?: string;
  topic: string;
  body: string;
  secretCode: string;
  createdAt: string;
}

