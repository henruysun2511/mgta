import { describe, expect, it } from "vitest";
import { getSessionUser } from "@/lib/session";
import { getAttemptDeadline, inputDate, inputTime } from "@/lib/date";
import {
  isAdminRole,
  isManagerRole,
  permissionKey,
  ADMIN_ROLE_ID,
  STUDENT_ROLE_ID,
} from "@/config/roles";
import {
  exerciseSchema,
  profileSchema,
  registerSchema,
} from "@/features/shared/schemas/forms";
import { loadEveryPage } from "@/lib/pagination";
const token = (value: object) => `e30.${btoa(JSON.stringify(value))}.signature`;
describe("typed foundations", () => {
  it("uses MGTA claims and keeps username only for the same account", () => {
    expect(
      getSessionUser(token({ sub: "a1", roleId: "r1" }), {
        accountId: "a1",
        roleId: "old",
        username: "A",
      }),
    ).toEqual({ accountId: "a1", roleId: "r1", username: "A" });
    expect(
      getSessionUser(token({ sub: "a2", roleId: "r1" }), {
        accountId: "a1",
        roleId: "old",
        username: "A",
      }).username,
    ).toBeUndefined();
    expect(() => getSessionUser(token({ username: "A" }))).toThrow();
  });
  it("recognizes the backend admin and rejects missing/student roles", () => {
    expect(isAdminRole(ADMIN_ROLE_ID)).toBe(true);
    expect(isAdminRole(undefined)).toBe(false);
    expect(isAdminRole("student")).toBe(false);
  });
  it("treats every other role as staff, who may enter the admin area", () => {
    expect(isManagerRole(ADMIN_ROLE_ID)).toBe(true);
    expect(isManagerRole("teacher")).toBe(true);
    expect(isManagerRole(STUDENT_ROLE_ID)).toBe(false);
    expect(isManagerRole(undefined)).toBe(false);
  });
  it("compares permissions whatever the backend calls the id", () => {
    expect(
      permissionKey("PATCH /api/v1/admin/account/change-status/:accountId"),
    ).toBe("PATCH admin/account/change-status/:id");
    expect(permissionKey("GET /api/v1/admin/class/classes")).toBe(
      "GET admin/class/classes",
    );
  });
  it("keeps duration in minutes and separates the exam deadline from TTL expiry", () => {
    expect(
      getAttemptDeadline({ startTime: "2026-12-16T00:00:00Z", duration: 60 }),
    ).toBe(Date.parse("2026-12-16T01:00:00Z"));
    expect(() =>
      getAttemptDeadline({ startTime: "bad", duration: 60 }),
    ).toThrow();
  });
  it("preserves calendar dates and minute-based session times", () => {
    expect(inputDate("31/12/2026")).toBe("2026-12-31");
    expect(inputTime(90)).toBe("01:30");
  });
  it("rejects mismatched question totals and duplicate question indexes", () => {
    const valid = {
      title: "A",
      unit: 1,
      skillId: ["s"],
      images: ["a.png"],
      duration: 30,
      totalQuestion: 1,
      questions: [{ index: 1, answer: "A", options: ["A", "B"] }],
    };
    expect(exerciseSchema.safeParse(valid).success).toBe(true);
    expect(
      exerciseSchema.safeParse({ ...valid, totalQuestion: 2 }).success,
    ).toBe(false);
    expect(
      exerciseSchema.safeParse({
        ...valid,
        totalQuestion: 2,
        questions: [...valid.questions, ...valid.questions],
      }).success,
    ).toBe(false);
  });
  it("names the questions whose answer is missing or not one of the choices", () => {
    const parsed = exerciseSchema.safeParse({
      title: "A",
      unit: 1,
      skillId: ["s"],
      images: ["a.png"],
      duration: 30,
      totalQuestion: 4,
      questions: [
        { index: 1, answer: "Not given", options: ["True", "Not given"] },
        { index: 2, answer: "E", options: ["A", "B"] },
        { index: 3, answer: " ", options: [] },
        { index: 4, answer: "is not", options: [] },
      ],
    });
    expect(parsed.error?.issues).toMatchObject([
      { path: ["questions"], message: "Chưa có đáp án cho câu 2, 3" },
    ]);
  });
  it("rejects an array where the backend expects a single profile image URL", () => {
    const valid = {
      name: "A",
      school: "S",
      class: "6",
      address: "H",
      phone: "",
      image: "",
      parentName: "P",
      parentPhone: "0901234567",
      parentEmail: "",
    };
    expect(profileSchema.safeParse(valid).success).toBe(true);
    expect(
      profileSchema.safeParse({ ...valid, image: ["x.png"] }).success,
    ).toBe(false);
  });
  it("registers only with matching confirmation and the required student information", () => {
    expect(registerSchema.safeParse({ username: "A" }).success).toBe(false);
  });
  it("loads all lookup pages so later-page students/classes do not disappear", async () => {
    const seen: number[] = [];
    const items = await loadEveryPage(async (params) => {
      const page = Number(params.page);
      seen.push(page);
      return {
        items: [page],
        pagination: { currentPage: page, count: 3, limit: 1, totalPage: 3 },
      };
    });
    expect(items).toEqual([1, 2, 3]);
    expect(seen).toEqual([1, 2, 3]);
  });
});
