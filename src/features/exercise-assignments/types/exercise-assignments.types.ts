import type { Entity, Ref } from "@/types/api.types";
import type { Class } from "@/features/classes/types/classes.types";
import type { Exercise } from "@/features/exercises/types/exercises.types";
export interface Assignment extends Entity {
  classId: Ref<Class>;
  exerciseId: Ref<Exercise>;
  due_date: string;
}
