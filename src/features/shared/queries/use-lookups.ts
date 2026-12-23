"use client";
import { useQuery } from "@tanstack/react-query";
import type { Option } from "@/components/common/entity-form";
import roles from "@/features/roles/services/role.service";
import permissions from "@/features/permissions/services/permission.service";
import classes from "@/features/classes/services/class.service";
import students from "@/features/students/services/student.service";
import sessions from "@/features/class-sessions/services/classSession.service";
import exercises from "@/features/exercises/services/exercise.service";
import skills from "@/features/skills/services/skill.service";
import { loadEveryPage } from "@/lib/pagination";
import { usePermissions } from "@/features/auth/queries/use-permissions";
const loaders = {
  roles: async () =>
    (await roles.getRoles()).data.data.map((row) => ({
      value: row._id,
      label: row.name,
    })),
  permissions: async () =>
    (
      await loadEveryPage(
        async (params) =>
          (await permissions.getPermissions(params)).data.data.permissions,
      )
    ).map((row) => ({
      value: row._id,
      label: `${row.name} · ${row.method} ${row.apiPath}`,
    })),
  classes: async () =>
    (
      await loadEveryPage(
        async (params) => (await classes.getClasses(params)).data.data.classes,
      )
    ).map((row) => ({ value: row._id, label: row.className })),
  students: async () =>
    (
      await loadEveryPage(
        async (params) =>
          (await students.getStudents(params)).data.data.students,
      )
    ).map((row) => ({ value: row._id, label: row.name })),
  sessions: async () =>
    (await sessions.getSessions()).data.data.map((row) => ({
      value: row._id,
      label: row.classSessionName,
    })),
  exercises: async () =>
    (
      await loadEveryPage(
        async (params) =>
          (await exercises.getExercises(params)).data.data.exercises,
      )
    ).map((row) => ({ value: row._id, label: row.title })),
  skills: async () =>
    (await skills.getSkillsAdmin()).data.data.map((row) => ({
      value: row._id,
      label: row.skillName,
    })),
} satisfies Record<string, () => Promise<Option[]>>;
const needs: Record<keyof typeof loaders, string[]> = {
  roles: ["GET admin/role/roles"],
  permissions: ["GET admin/permission/permissions"],
  classes: ["GET admin/class/classes"],
  students: ["GET admin/student/students"],
  sessions: ["GET admin/class-session/class-sessions"],
  exercises: ["GET admin/exercise/exercises"],
  skills: [],
};
export function useLookup(kind: keyof typeof loaders) {
  const { can } = usePermissions();
  return useQuery({
    queryKey: ["lookup", kind],
    queryFn: loaders[kind],
    enabled: can(...needs[kind]),
  });
}
