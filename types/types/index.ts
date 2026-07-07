export interface Teacher {
  id: number;
  name: string;
  subject: string;
  students: number;
  rating: number;
}

export interface Student {
  id: number;
  fullName: string;
  email: string;
  phone: string;
  parentPhone: string;
  grade: string;
  division: string;
}

export interface Subject {
  id: number;
  name: string;
}