import type { Entity, Ref } from "@/types/api.types";
import type { Class } from "@/features/classes/types/classes.types";
import type { Session } from "@/features/class-sessions/types/class-sessions.types";
export interface Schedule extends Entity {
  classId: Ref<Class>;
  classSessionId: Ref<Session>;
  schedule: string;
  linkZoom?: string | null;
}
