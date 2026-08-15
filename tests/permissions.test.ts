import { describe, expect, it } from "vitest";
import {
  canAccessSchool,
  canTeachClass,
  canViewStudent,
  homePathForRole,
} from "@/lib/permissions";

const teacher = {
  id: "t1",
  role: "TEACHER" as const,
  schoolId: "s1",
  classroomIds: ["c1"],
};

describe("permissions", () => {
  it("isolates school data from other tenants", () => {
    expect(canAccessSchool(teacher, "s1")).toBe(true);
    expect(canAccessSchool(teacher, "s2")).toBe(false);
    expect(canAccessSchool({ ...teacher, role: "SUPER_ADMIN" }, "s2")).toBe(true);
  });

  it("allows teachers only their classes", () => {
    expect(canTeachClass(teacher, "c1")).toBe(true);
    expect(canTeachClass(teacher, "c9")).toBe(false);
  });

  it("hides students outside a teacher class", () => {
    expect(canViewStudent(teacher, ["c1"])).toBe(true);
    expect(canViewStudent(teacher, ["c9"])).toBe(false);
  });

  it("routes roles home correctly", () => {
    expect(homePathForRole("TEACHER")).toBe("/teacher");
    expect(homePathForRole("STUDENT")).toBe("/student");
    expect(homePathForRole("SUPER_ADMIN")).toBe("/admin");
  });
});
