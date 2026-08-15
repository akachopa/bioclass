import { auth } from "@/auth";
import { prisma } from "@/db/prisma";
import { homePathForRole, type SessionUser } from "@/lib/permissions";
import { redirect } from "next/navigation";

export async function getSessionUser(): Promise<SessionUser | null> {
  const session = await auth();
  if (!session?.user?.id) return null;
  return {
    id: session.user.id,
    role: session.user.role,
    schoolId: session.user.schoolId,
    classroomIds: session.user.classroomIds,
  };
}

export async function requireUser(roles?: SessionUser["role"][]) {
  const user = await getSessionUser();
  if (!user) redirect("/login");
  if (roles && !roles.includes(user.role)) {
    redirect(homePathForRole(user.role));
  }
  return user;
}

export async function requireSchoolId() {
  const user = await requireUser();
  if (user.role === "SUPER_ADMIN") {
    const school = await prisma.school.findFirst({ orderBy: { createdAt: "asc" } });
    if (!school) throw new Error("NO_SCHOOL");
    return { user, schoolId: school.id };
  }
  if (!user.schoolId) throw new Error("NO_SCHOOL");
  return { user, schoolId: user.schoolId };
}
