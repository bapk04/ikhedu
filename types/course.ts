export type Course = {
  id: string;
  title: string;
  price: number;
  thumbnail: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  tags: string[];
  description: string;
  rating?: number;
};
