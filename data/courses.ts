import { Course } from '../types/course';

const courses: Course[] = [
  {
    id: 'c1',
    title: 'React 19 From Zero to Hero',
    price: 1200000,
    thumbnail: 'https://images.unsplash.com/photo-1529245019870-59f98839b2d8?w=1200&q=80',
    level: 'Beginner',
    tags: ['React', 'Frontend'],
    description: 'Khóa học React 19 toàn diện: từ cơ bản đến nâng cao, hooks, state management và performance tuning.',
    rating: 4.5
  },
  {
    id: 'c2',
    title: 'Next.js 16 - App Router Deep Dive',
    price: 1500000,
    thumbnail: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=1200&q=80',
    level: 'Intermediate',
    tags: ['Next.js', 'SSR'],
    description: 'Học cách xây dựng ứng dụng hiện đại với Next.js 16 App Router, server components và tối ưu SEO.',
    rating: 4.7
  },
  {
    id: 'c3',
    title: 'TypeScript Strict Mode Mastery',
    price: 900000,
    thumbnail: 'https://images.unsplash.com/photo-1537432376769-00a9b7f5f2b2?w=1200&q=80',
    level: 'Advanced',
    tags: ['TypeScript', 'Safety'],
    description: 'Nâng cao kỹ năng TypeScript: advanced types, generics, utility types và best practices cho codebase lớn.',
    rating: 4.6
  },
  {
    id: 'c4',
    title: 'Material UI v7 Practical Guide',
    price: 800000,
    thumbnail: 'https://images.unsplash.com/photo-1517433456452-f9633a875f6f?w=1200&q=80',
    level: 'Beginner',
    tags: ['MUI', 'Design'],
    description: 'Thiết kế giao diện đẹp, tối ưu và responsive với Material UI v7 và Emotion.',
    rating: 4.4
  },
  {
    id: 'c5',
    title: 'Fullstack with LocalStorage (Simulated Backend)',
    price: 500000,
    thumbnail: 'https://images.unsplash.com/photo-1526378720482-7d4f79f001c2?w=1200&q=80',
    level: 'Beginner',
    tags: ['LocalStorage', 'Fullstack'],
    description: 'Mô phỏng backend bằng LocalStorage: authentication, cart, persistence và patterns để dạy demo cho học viên.',
    rating: 4.2
  },
  {
    id: 'c6',
    title: 'Advanced Frontend Performance',
    price: 1100000,
    thumbnail: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=1200&q=80',
    level: 'Advanced',
    tags: ['Performance', 'Optimization'],
    description: 'Chiến lược tối ưu tốc độ cho trang web: code splitting, caching, lazy loading, và tooling.',
    rating: 4.8
  },
  {
    id: 'c7',
    title: 'UX for Developers',
    price: 700000,
    thumbnail: 'https://images.unsplash.com/photo-1515879218367-8466d910aaa4?w=1200&q=80',
    level: 'Intermediate',
    tags: ['UX', 'Design'],
    description: 'Kinh nghiệm thiết kế trải nghiệm người dùng cho developer: layout, accessibility và thinking process.',
    rating: 4.1
  }
];

export default courses;
