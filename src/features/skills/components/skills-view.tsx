"use client";
import type { z } from "zod";
import type { Skill } from "@/types/domain";
import { skillSchema } from "@/features/skills/schemas/skills.schema";
import {
  ResourceView,
  type ResourceDefinition,
} from "@/features/shared/components/resource-view";
import { arrayPage } from "@/lib/pagination";
import service from "../services/skill.service";
const definition: ResourceDefinition<Skill, z.infer<typeof skillSchema>> = {
  key: "skills",
  api: "admin/skill",
  title: "Kỹ năng",
  description: "Quản lý các kỹ năng được sử dụng trong bài tập.",
  schema: skillSchema,
  fields: [{ name: "skillName", label: "Tên kỹ năng", required: true }],
  columns: [{ key: "name", title: "Kỹ năng", render: (row) => row.skillName }],
  load: async (params) =>
    arrayPage(
      (await service.getSkillsAdmin(params)).data.data.filter(
        (row) =>
          !params.skillName ||
          row.skillName
            .toLowerCase()
            .includes(String(params.skillName).toLowerCase()),
      ),
      params,
    ),
  initial: (row) => ({ skillName: row?.skillName ?? "" }),
  create: (values) => service.createSkill(values),
  update: (id, values) => service.updateSkill(id, values),
  remove: service.deleteSkill,
  filters: [{ name: "skillName", label: "Tìm kỹ năng" }],
};
export function SkillsView() {
  return <ResourceView definition={definition} />;
}
