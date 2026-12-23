import type { Entity, Ref } from "./api.types";
export type * from "./api.types";
export type { Permission } from "@/features/permissions/types/permissions.types";
export type { Role } from "@/features/roles/types/roles.types";
export type { Account } from "@/features/accounts/types/accounts.types";
export type { Class } from "@/features/classes/types/classes.types";
export type { Student } from "@/features/students/types/students.types";
export type { Skill } from "@/features/skills/types/skills.types";
export type {
  Question,
  ExerciseQuestion,
  Exercise,
  ExercisePaper,
  Attempt,
} from "@/features/exercises/types/exercises.types";
export type {
  AnswerResult,
  Result,
} from "@/features/results/types/results.types";
export type { Session } from "@/features/class-sessions/types/class-sessions.types";
export type { Schedule } from "@/features/class-schedules/types/class-schedules.types";
export type { Assignment } from "@/features/exercise-assignments/types/exercise-assignments.types";
export type { Blog } from "@/features/blogs/types/blogs.types";
export type { Comment } from "@/features/comments/types/comments.types";
export type { Notification } from "@/features/notifications/types/notifications.types";
export type { Setting } from "@/features/settings/types/settings.types";
export type {
  LoginResult,
  SessionUser,
} from "@/features/auth/types/auth.types";
export type { UploadResult } from "@/features/uploads/types/uploads.types";
export const idOf = (
  value: string | { _id: string } | null | undefined,
): string => (typeof value === "string" ? value : (value?._id ?? ""));
export function refLabel(value: Ref<Entity> | undefined | null): string {
  if (!value) return "—";
  if (typeof value === "string") return value;
  const named = value as Entity &
    Partial<
      Record<
        | "className"
        | "skillName"
        | "classSessionName"
        | "title"
        | "name"
        | "username",
        string
      >
    >;
  for (const key of [
    "className",
    "skillName",
    "classSessionName",
    "title",
    "name",
    "username",
  ] as const) {
    if (typeof named[key] === "string") return named[key];
  }
  return value._id;
}
