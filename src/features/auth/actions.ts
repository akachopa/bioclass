"use server";

import { signIn, signOut } from "@/auth";
import { prisma } from "@/db/prisma";
import { homePathForRole } from "@/lib/permissions";
import bcrypt from "bcryptjs";
import { AuthError } from "next-auth";
import { redirect } from "next/navigation";
import { z } from "zod";

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
});

const registerSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  password: z.string().min(6),
  role: z.enum(["TEACHER", "STUDENT"]),
});

export async function loginAction(formData: FormData) {
  const parsed = loginSchema.safeParse({
    email: formData.get("email"),
    password: formData.get("password"),
  });
  if (!parsed.success) redirect("/login?error=invalid");

  try {
    await signIn("credentials", {
      email: parsed.data.email,
      password: parsed.data.password,
      redirect: false,
    });
  } catch (error) {
    if (error instanceof AuthError) redirect("/login?error=credentials");
    throw error;
  }

  const user = await prisma.user.findUnique({ where: { email: parsed.data.email.toLowerCase() } });
  redirect(homePathForRole(user?.role ?? "STUDENT"));
}

export async function registerAction(formData: FormData) {
  const parsed = registerSchema.safeParse({
    name: formData.get("name"),
    email: formData.get("email"),
    password: formData.get("password"),
    role: formData.get("role"),
  });
  if (!parsed.success) redirect("/register?error=invalid");

  const email = parsed.data.email.toLowerCase();
  const exists = await prisma.user.findUnique({ where: { email } });
  if (exists) redirect("/register?error=exists");

  const school = await prisma.school.findFirst({ orderBy: { createdAt: "asc" } });
  const passwordHash = await bcrypt.hash(parsed.data.password, 10);
  const user = await prisma.user.create({
    data: {
      email,
      name: parsed.data.name,
      passwordHash,
      role: parsed.data.role,
      schoolUsers: school
        ? { create: { schoolId: school.id, role: parsed.data.role } }
        : undefined,
      teacherProfile: parsed.data.role === "TEACHER" ? { create: { title: "Guru" } } : undefined,
      studentProfile: parsed.data.role === "STUDENT" ? { create: { displayName: parsed.data.name } } : undefined,
    },
  });

  await signIn("credentials", {
    email: user.email,
    password: parsed.data.password,
    redirect: false,
  });
  redirect(homePathForRole(user.role));
}

export async function logoutAction() {
  await signOut({ redirectTo: "/login" });
}
