import type {
  ExerciseQuestion,
  Question,
} from "@/features/exercises/types/exercises.types";
export interface ExerciseInput {
  title: string;
  unit: number;
  skillId: string[];
  images: string[];
  questions: ExerciseQuestion[];
  duration: number;
  totalQuestion: number;
}

export interface SubmitInput {
  answers: Question[];
}
