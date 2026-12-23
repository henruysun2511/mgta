import type { Entity, Ref } from "@/types/api.types";
import type { Student } from "@/features/students/types/students.types";
import type { Exercise } from "@/features/exercises/types/exercises.types";
export interface AnswerResult {
  index: number;
  studentAnswer: string;
  correctAnswer: string;
  isCorrect: boolean;
}

export interface Result extends Entity {
  exerciseId: Ref<Exercise>;
  studentId: Ref<Student>;
  score: number;
  duration: number;
  correctCount: number;
  incorrectCount: number;
  endTime: string;
  /** Handed in after the due date. */
  isLate?: boolean;
  answers: AnswerResult[];
}
