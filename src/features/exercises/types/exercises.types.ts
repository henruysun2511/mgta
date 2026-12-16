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

export interface Attempt extends Entity {
  accountId: string;
  exerciseId: string;
  startTime: string;
  duration: number;
  totalQuestion: number;
  expireAt: string;
}
