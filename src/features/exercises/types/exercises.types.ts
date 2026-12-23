import type { Entity, Ref } from "@/types/api.types";
import type { Skill } from "@/features/skills/types/skills.types";
export interface Question {
  index: number;
  answer: string;
}

export interface Exercise extends Entity {
  title: string;
  unit: number;
  skillId: Ref<Skill>[];
  images: string[];
  questions: Question[];
  duration: number;
  totalQuestion: number;
}

/** What students receive: the kind of each question, never its answer. */
export interface ExercisePaper extends Omit<Exercise, "questions" | "images"> {
  questions: { index: number; isMultipleChoice: boolean }[];
}

export interface Attempt extends Entity {
  accountId: string;
  exerciseId: string;
  startTime: string;
  duration: number;
  totalQuestion: number;
  /** The paper is only sent once the attempt has started. */
  images: string[];
  /** Last draft saved on the server. */
  answers?: Question[];
}
