"use client";

import { logoutAction } from "@/features/auth/actions";
import { adminNav, studentNav, teacherNav } from "@/config/app";
import { cn, initials } from "@/lib/utils";
import {
  BookOpen,
  Bot,
  Building2,
  ClipboardList,
  Compass,
  CreditCard,
  FlaskConical,
  FolderKanban,
  GraduationCap,
  HelpCircle,
  Home,
  Library,
  LineChart,
  Menu,
  NotebookPen,
  Presentation,
  ScanSearch,
  Settings,
  Sparkles,
  Target,
  UserRound,
  Users,
  X,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, type ReactNode } from "react";

const icons = {
  home: Home,
  presentation: Presentation,
  users: Users,
  sparkles: Sparkles,
  book: BookOpen,
  clipboard: ClipboardList,
  flask: FlaskConical,
  scan: ScanSearch,
  help: HelpCircle,
  folder: FolderKanban,
  graduation: GraduationCap,
  chart: LineChart,
  bot: Bot,
  library: Library,
  settings: Settings,
  compass: Compass,
  notebook: NotebookPen,
  target: Target,
  user: UserRound,
  building: Building2,
  credit: CreditCard,
};

function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2 font-extrabold text-brand">
      <span className="grid h-9 w-9 place-items-center rounded-2xl bg-brand text-white">🌿</span>
      BioClass
    </Link>
  );
}

export function TeacherShell({
  name,
  children,
}: {
  name: string;
  children: ReactNode;
}) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const Nav = (
    <nav className="space-y-1">
      {teacherNav.map((item) => {
        const Icon = icons[item.icon];
        const active = pathname === item.href || (item.href !== "/teacher" && pathname.startsWith(item.href));
        return (
          <Link
            key={item.href}
            href={item.href}
            onClick={() => setOpen(false)}
            className={cn(
              "flex items-center gap-3 rounded-2xl px-3 py-2.5 text-sm font-semibold",
              active ? "bg-brand text-white" : "text-slate-600 hover:bg-mint",
            )}
          >
            <Icon size={18} />
            {item.label}
          </Link>
        );
      })}
    </nav>
  );

  return (
    <div className="min-h-screen bg-bg">
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-72 flex-col border-r border-line bg-white p-5 lg:flex">
        <Logo />
        <div className="mt-6 flex-1 overflow-y-auto pr-1">{Nav}</div>
        <div className="card mt-4 bg-mint p-4">
          <p className="text-sm font-bold text-brand">Tingkatkan pembelajaran</p>
          <p className="mt-1 text-xs text-muted">AI membantu merancang journey, bukan menggantikan guru.</p>
        </div>
      </aside>
      {open ? (
        <div className="fixed inset-0 z-40 bg-slate-900/40 lg:hidden" onClick={() => setOpen(false)}>
          <aside className="h-full w-72 bg-white p-5" onClick={(e) => e.stopPropagation()}>
            <div className="mb-4 flex items-center justify-between">
              <Logo />
              <button onClick={() => setOpen(false)} aria-label="Tutup menu">
                <X />
              </button>
            </div>
            {Nav}
          </aside>
        </div>
      ) : null}
      <div className="lg:pl-72">
        <header className="sticky top-0 z-20 flex items-center justify-between border-b border-line bg-white/90 px-4 py-3 backdrop-blur">
          <button className="lg:hidden" onClick={() => setOpen(true)} aria-label="Buka menu">
            <Menu />
          </button>
          <p className="hidden text-sm font-semibold text-muted lg:block">Ruang guru</p>
          <div className="flex items-center gap-3">
            <div className="grid h-9 w-9 place-items-center rounded-full bg-brand text-xs font-bold text-white">
              {initials(name)}
            </div>
            <form action={logoutAction}>
              <button className="text-sm font-semibold text-muted">Keluar</button>
            </form>
          </div>
        </header>
        <main className="mx-auto max-w-6xl px-4 py-6">{children}</main>
      </div>
    </div>
  );
}

export function StudentShell({
  name,
  children,
}: {
  name: string;
  children: ReactNode;
}) {
  const pathname = usePathname();
  return (
    <div className="min-h-screen bg-bg pb-24">
      <header className="sticky top-0 z-20 flex items-center justify-between border-b border-line bg-white/90 px-4 py-3 backdrop-blur">
        <Logo />
        <div className="flex items-center gap-2">
          <div className="grid h-9 w-9 place-items-center rounded-full bg-brand text-xs font-bold text-white">
            {initials(name)}
          </div>
          <form action={logoutAction}>
            <button className="text-xs font-semibold text-muted">Keluar</button>
          </form>
        </div>
      </header>
      <main className="mx-auto max-w-lg px-4 py-5">{children}</main>
      <nav className="fixed inset-x-0 bottom-0 z-30 border-t border-line bg-white/95 px-2 py-2 backdrop-blur">
        <div className="mx-auto flex max-w-lg items-center justify-around">
          {studentNav.map((item) => {
            const Icon = icons[item.icon];
            const active = pathname === item.href || (item.href !== "/student" && pathname.startsWith(item.href));
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex flex-col items-center gap-1 rounded-2xl px-3 py-1.5 text-[11px] font-bold",
                  active ? "text-brand" : "text-slate-400",
                )}
              >
                <Icon size={20} />
                {item.label}
              </Link>
            );
          })}
        </div>
      </nav>
    </div>
  );
}

export function AdminShell({
  name,
  children,
}: {
  name: string;
  children: ReactNode;
}) {
  const pathname = usePathname();
  return (
    <div className="min-h-screen bg-bg">
      <aside className="fixed inset-y-0 left-0 hidden w-64 border-r border-line bg-white p-5 lg:block">
        <Logo />
        <nav className="mt-6 space-y-1">
          {adminNav.map((item) => {
            const Icon = icons[item.icon];
            const active = pathname === item.href || (item.href !== "/admin" && pathname.startsWith(item.href));
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex items-center gap-3 rounded-2xl px-3 py-2.5 text-sm font-semibold",
                  active ? "bg-brand text-white" : "text-slate-600 hover:bg-mint",
                )}
              >
                <Icon size={18} />
                {item.label}
              </Link>
            );
          })}
        </nav>
      </aside>
      <div className="lg:pl-64">
        <header className="flex items-center justify-between border-b border-line bg-white px-4 py-3">
          <p className="font-semibold">Admin</p>
          <div className="flex items-center gap-3">
            <span className="text-sm">{name}</span>
            <form action={logoutAction}>
              <button className="text-sm font-semibold text-muted">Keluar</button>
            </form>
          </div>
        </header>
        <main className="mx-auto max-w-6xl px-4 py-6">{children}</main>
      </div>
    </div>
  );
}
