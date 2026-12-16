import type { Question } from "@/features/exercises/types/exercises.types";
export interface ExerciseInput {
  title: string;
  unit: number;
  skillId: string[];
  images: string[];
  questions: Question[];
  duration: number;
  totalQuestion: number;
}

export interface SubmitInput {
  answers: Question[];
}
