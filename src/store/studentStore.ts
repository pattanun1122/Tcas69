import { create } from "zustand";

export type Student = {
  id: number;
  firstName: string;
  lastName: string;
  address: string;
  phone: string;
  school: string;
  gpa: number;
  skills?: string;
  reason?: string;
  image?: string;
  activities: string[];
  awards: string[];
  works: string[];
};

export type StudentState = {
  students: Student[];
  addStudent: (s: Student) => void;
};

export const useStudentStore = create<StudentState>((set) => ({
  students: [],
  addStudent: (s: Student) => set((state) => ({ students: [...state.students, s] })),
}));
