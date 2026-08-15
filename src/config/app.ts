export const appConfig = {
  name: process.env.NEXT_PUBLIC_APP_NAME ?? "BioClass",
  url: process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000",
  demoPassword: "bioclass123",
};

export const teacherNav = [
  { href: "/teacher", label: "Dashboard", icon: "home" },
  { href: "/teacher/teach", label: "Mengajar", icon: "presentation" },
  { href: "/teacher/classes", label: "Kelas", icon: "users" },
  { href: "/teacher/planner", label: "Lesson Planner", icon: "sparkles" },
  { href: "/teacher/lessons", label: "Pelajaran", icon: "book" },
  { href: "/teacher/activities", label: "Aktivitas", icon: "clipboard" },
  { href: "/teacher/experiments", label: "Eksperimen", icon: "flask" },
  { href: "/teacher/visualizer", label: "Visualizer", icon: "scan" },
  { href: "/teacher/quizzes", label: "Quiz", icon: "help" },
  { href: "/teacher/projects", label: "Project", icon: "folder" },
  { href: "/teacher/students", label: "Siswa", icon: "graduation" },
  { href: "/teacher/reports", label: "Laporan", icon: "chart" },
  { href: "/teacher/ai", label: "AI Assistant", icon: "bot" },
  { href: "/teacher/library", label: "Library", icon: "library" },
  { href: "/teacher/settings", label: "Pengaturan", icon: "settings" },
] as const;

export const studentNav = [
  { href: "/student", label: "Home", icon: "home" },
  { href: "/student/explore", label: "Explore", icon: "compass" },
  { href: "/student/journal", label: "Journal", icon: "notebook" },
  { href: "/student/challenge", label: "Challenge", icon: "target" },
  { href: "/student/profile", label: "Profil", icon: "user" },
] as const;

export const adminNav = [
  { href: "/admin", label: "Dashboard", icon: "home" },
  { href: "/admin/schools", label: "Sekolah", icon: "building" },
  { href: "/admin/users", label: "Pengguna", icon: "users" },
  { href: "/admin/content", label: "Konten", icon: "book" },
  { href: "/admin/subscription", label: "Subscription", icon: "credit" },
  { href: "/admin/settings", label: "Pengaturan", icon: "settings" },
] as const;
