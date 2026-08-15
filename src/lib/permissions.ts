import type { GlobalRole } from "@prisma/client";

export type SessionUser = {
  id: string;
  role: GlobalRole;
  schoolId: string | null;
  classroomIds: string[];
};

export function canAccessSchool(user: SessionUser, schoolId: string) {
  if (user.role === "SUPER_ADMIN") return true;
  return user.schoolId === schoolId;
}

export function canManageSchool(user: SessionUser, schoolId: string) {
  if (user.role === "SUPER_ADMIN") return true;
  return user.role === "SCHOOL_ADMIN" && user.schoolId === schoolId;
}

export function canTeachClass(user: SessionUser, classroomId: string) {
  if (user.role === "SUPER_ADMIN") return true;
  if (user.role === "SCHOOL_ADMIN") return true;
  if (user.role === "TEACHER") return user.classroomIds.includes(classroomId);
  return false;
}

export function canViewStudent(user: SessionUser, studentClassroomIds: string[]) {
  if (user.role === "SUPER_ADMIN") return true;
  if (user.role === "SCHOOL_ADMIN") return true;
  if (user.role === "TEACHER") {
    return studentClassroomIds.some((id) => user.classroomIds.includes(id));
  }
  return false;
}

export function canAccessStudentOwn(user: SessionUser, studentId: string) {
  if (user.role === "STUDENT") return user.id === studentId;
  return true;
}

export function requireRole(user: SessionUser | null, roles: GlobalRole[]) {
  if (!user || !roles.includes(user.role)) {
    throw new Error("FORBIDDEN");
  }
}

export function homePathForRole(role: GlobalRole) {
  if (role === "SUPER_ADMIN" || role === "SCHOOL_ADMIN") return "/admin";
  if (role === "TEACHER") return "/teacher";
  return "/student";
}

export function isStaff(role: GlobalRole) {
  return role === "SUPER_ADMIN" || role === "SCHOOL_ADMIN" || role === "TEACHER";
}
