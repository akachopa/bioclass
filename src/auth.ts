import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import bcrypt from "bcryptjs";
import { prisma } from "@/db/prisma";
import type { GlobalRole } from "@prisma/client";

export const { handlers, auth, signIn, signOut } = NextAuth({
  trustHost: true,
  session: { strategy: "jwt" },
  pages: {
    signIn: "/login",
  },
  providers: [
    Credentials({
      name: "Email",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        const email = String(credentials?.email ?? "")
          .trim()
          .toLowerCase();
        const password = String(credentials?.password ?? "");
        if (!email || !password) return null;

        const user = await prisma.user.findUnique({
          where: { email },
          include: {
            schoolUsers: { include: { school: true }, take: 1 },
            classroomMembers: { select: { classroomId: true } },
          },
        });
        if (!user?.passwordHash) return null;

        const valid = await bcrypt.compare(password, user.passwordHash);
        if (!valid) return null;

        const school = user.schoolUsers[0];
        return {
          id: user.id,
          email: user.email,
          name: user.name,
          image: user.image,
          role: user.role,
          schoolId: school?.schoolId ?? null,
          schoolName: school?.school.name ?? null,
          classroomIds: user.classroomMembers.map((member) => member.classroomId),
        };
      },
    }),
  ],
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        const u = user as {
          id: string;
          role: GlobalRole;
          schoolId: string | null;
          schoolName: string | null;
          classroomIds: string[];
        };
        token.sub = u.id;
        token.role = u.role;
        token.schoolId = u.schoolId;
        token.schoolName = u.schoolName;
        token.classroomIds = u.classroomIds;
      }
      return token;
    },
    async session({ session, token }) {
      if (session.user) {
        session.user.id = token.sub ?? "";
        session.user.role = (token.role as GlobalRole) ?? "STUDENT";
        session.user.schoolId = typeof token.schoolId === "string" ? token.schoolId : null;
        session.user.schoolName = typeof token.schoolName === "string" ? token.schoolName : null;
        session.user.classroomIds = Array.isArray(token.classroomIds) ? token.classroomIds : [];
      }
      return session;
    },
  },
});
