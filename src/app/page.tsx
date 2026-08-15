import { auth } from "@/auth";
import { homePathForRole } from "@/lib/permissions";
import { Dna, FlaskConical, Leaf, Microscope, Sparkles, Users } from "lucide-react";
import Link from "next/link";
import { redirect } from "next/navigation";

export default async function LandingPage() {
  const session = await auth();
  if (session?.user) redirect(homePathForRole(session.user.role));

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top_left,#d5f0e4,transparent_35%),radial-gradient(circle_at_80%_20%,#c7efe8,transparent_30%),#f4faf7]">
      <header className="mx-auto flex max-w-6xl items-center justify-between px-4 py-5">
        <div className="flex items-center gap-2 text-xl font-extrabold text-brand">
          <span className="grid h-10 w-10 place-items-center rounded-2xl bg-brand text-white">🌿</span>
          BioClass
        </div>
        <div className="flex gap-2">
          <Link href="/login" className="rounded-full px-4 py-2 text-sm font-bold text-brand">
            Masuk
          </Link>
          <Link href="/register" className="btn-primary px-5 py-2 text-sm">
            Daftar
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 pb-20 pt-8">
        <section className="grid items-center gap-10 lg:grid-cols-2">
          <div>
            <p className="mb-3 inline-flex rounded-full bg-mint px-3 py-1 text-xs font-bold text-brand">
              Learning Experience Platform Biologi
            </p>
            <h1 className="text-4xl font-extrabold leading-tight text-ink md:text-5xl">
              Biologi tidak cukup dihafal. Ia harus dilihat, diamati, dan diuji.
            </h1>
            <p className="mt-4 max-w-xl text-lg text-muted">
              BioClass membantu guru mengubah materi menjadi pengalaman belajar yang hidup — dari
              rencana, mengajar, eksperimen, hingga insight AI.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href="/login" className="btn-primary px-6 py-3">
                Coba akun demo
              </Link>
              <Link href="/register" className="rounded-full border border-line bg-white px-6 py-3 text-sm font-bold">
                Buat akun guru
              </Link>
            </div>
            <p className="mt-4 text-sm text-muted">
              Demo: teacher@bioclass.local / student@bioclass.local — password <b>bioclass123</b>
            </p>
          </div>
          <div className="card overflow-hidden p-0">
            <div className="bg-brand px-6 py-5 text-white">
              <p className="text-sm text-emerald-100">Selamat pagi, Bu Rina</p>
              <p className="mt-2 text-2xl font-extrabold">XI IPA 1 · Sistem Pernapasan</p>
              <p className="text-emerald-100">09:30–11:00</p>
              <div className="mt-4 inline-flex rounded-full bg-white px-4 py-2 text-sm font-bold text-brand">
                Mulai Mengajar
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3 p-5">
              {[
                ["Lesson Planner", Sparkles],
                ["Visualizer", Dna],
                ["Virtual Lab", FlaskConical],
                ["Observasi", Microscope],
              ].map(([label, Icon]) => {
                const I = Icon as typeof Sparkles;
                return (
                  <div key={String(label)} className="rounded-2xl bg-mint p-4">
                    <I className="text-brand" size={20} />
                    <p className="mt-2 text-sm font-bold">{label as string}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        <section className="mt-16 grid gap-4 md:grid-cols-3">
          {[
            { icon: Users, title: "Untuk guru", text: "Rancang journey, jalankan Teaching Mode, pantau pemahaman." },
            { icon: Leaf, title: "Untuk siswa", text: "Eksplorasi, jurnal, challenge, quiz, dan tutor AI yang menuntun berpikir." },
            { icon: Sparkles, title: "AI sebagai asisten", text: "Membimbing, bukan menggantikan. Fallback Demo AI jika API belum siap." },
          ].map((item) => (
            <div key={item.title} className="card">
              <item.icon className="text-brand" />
              <h3 className="mt-3 text-lg font-bold">{item.title}</h3>
              <p className="mt-1 text-sm text-muted">{item.text}</p>
            </div>
          ))}
        </section>
      </main>
    </div>
  );
}
