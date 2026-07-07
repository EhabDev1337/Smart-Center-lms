export interface Teacher {
  id: string;

  name: string;

  slug: string;

  image: string;

  bio: string;

  subjectId: string;

  grades: string[];

  price: number;

  rating: number;

  studentsCount: number;

  lessonsCount: number;

  isActive: boolean;

  createdAt: string;
}