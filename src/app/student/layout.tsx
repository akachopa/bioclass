import { StudentShell } from "@/components/shells";
import { requireUser } from "@/lib/session";
import { auth } from "@/auth";
import type { ReactNode } from "react";

export default async function StudentLayout({ children }: { children: ReactNode }) {
  const user = await requireUser(["STUDENT", "SUPER_ADMIN"]);
  const session = await auth();
  return <StudentShell name={session?.user?.name ?? user.id}>{children}</StudentShell>;
}
