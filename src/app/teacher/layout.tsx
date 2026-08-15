import { TeacherShell } from "@/components/shells";
import { requireUser } from "@/lib/session";
import type { ReactNode } from "react";

export default async function TeacherLayout({ children }: { children: ReactNode }) {
  const user = await requireUser(["TEACHER", "SUPER_ADMIN"]);
  const session = await import("@/auth").then((m) => m.auth());
  return <TeacherShell name={session?.user?.name ?? user.id}>{children}</TeacherShell>;
}
