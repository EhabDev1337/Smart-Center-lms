export interface Lesson {
  id: string;

  unitId: string;

  title: string;

  description: string;

  videoUrl: string;

  pdfUrl: string;

  duration: number;

  order: number;

  isPublished: boolean;
}