"use client";
import { useQuery } from "@tanstack/react-query";
import classes from "../services/class.service";
import schedules from "@/features/class-schedules/services/classSchedule.service";
import assignments from "@/features/exercise-assignments/services/exerciseClass.service";
import skills from "@/features/skills/services/skill.service";
import { loadEveryPage } from "@/lib/pagination";
export function usePublicClasses() {
  return useQuery({
    queryKey: ["public-classes"],
    queryFn: async () => (await classes.getPublicClasses()).data.data.classes,
  });
}
export function useClassSchedules(id: string) {
  return useQuery({
    queryKey: ["class-schedules", id],
    queryFn: () =>
      loadEveryPage(
        async (params) =>
          (await schedules.getClassSchedulesByClassId(id, params)).data.data,
      ),
    enabled: Boolean(id),
  });
}
export function useAssignments(id: string) {
  return useQuery({
    queryKey: ["class-assignments", id],
    queryFn: () =>
      loadEveryPage(
        async (params) =>
          (await assignments.getByClassIdClient(id, params)).data.data,
      ),
    enabled: Boolean(id),
  });
}
export function usePublicSkills() {
  return useQuery({
    queryKey: ["public-skills"],
    queryFn: async () => (await skills.getSkillsClient()).data.data.skills,
  });
}
