import { AdminShell } from "@/components/shells";
import { requireUser } from "@/lib/session";
import { auth } from "@/auth";
import type { ReactNode } from "react";

export default async function AdminLayout({ children }: { children: ReactNode }) {
  const user = await requireUser(["SUPER_ADMIN", "SCHOOL_ADMIN"]);
  const session = await auth();
  return <AdminShell name={session?.user?.name ?? user.id}>{children}</AdminShell>;
}
