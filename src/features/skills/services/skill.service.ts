import type { Skill, DeleteResult, ListParams } from "@/types/domain";
import http from "@/lib/http";

const adminPrefix = "admin/skill";
const clientPrefix = "skill";

const skillService = {
  getSkillsAdmin: (params: ListParams = {}) =>
    http.get<Skill[]>(`${adminPrefix}/skills`, { params }),
  getSkillsClient: (params: ListParams = {}) =>
    http.get<{ skills: Skill[] }>(`${clientPrefix}/skills`, { params }),
  createSkill: (data: { skillName: string }) =>
    http.post<Skill>(adminPrefix, data),
  updateSkill: (id: string, data: { skillName: string }) =>
    http.patch<Skill>(`${adminPrefix}/${id}`, data),
  deleteSkill: (id: string) =>
    http.delete<DeleteResult>(`${adminPrefix}/${id}`),
};

export default skillService;
