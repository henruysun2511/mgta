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
export function useLookup(kind: keyof typeof loaders) {
  return useQuery({ queryKey: ["lookup", kind], queryFn: loaders[kind] });
}
