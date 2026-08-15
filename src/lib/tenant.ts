import type { Prisma } from "@prisma/client";
import type { SessionUser } from "@/lib/permissions";

export function schoolScope(user: SessionUser): Prisma.SchoolWhereInput {
  if (user.role === "SUPER_ADMIN") return {};
  return { id: user.schoolId ?? "__none__" };
}

export function classroomScope(user: SessionUser): Prisma.ClassroomWhereInput {
  if (user.role === "SUPER_ADMIN") return {};
  if (user.role === "SCHOOL_ADMIN") return { schoolId: user.schoolId ?? "__none__" };
  if (user.role === "TEACHER") return { id: { in: user.classroomIds } };
  return { members: { some: { userId: user.id } } };
}
