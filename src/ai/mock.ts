import type {
  AIProvider,
  GeneratedQuestion,
  InsightInput,
  LessonPlanInput,
  LessonPlanResult,
  QuizGenInput,
  TutorMessage,
} from "./types";

function splitDuration(total: number) {
  const weights = [10, 15, 20, 15, 10, 10, 5];
  const sum = weights.reduce((a, b) => a + b, 0);
  return weights.map((w) => Math.max(5, Math.round((total * w) / sum)));
}

export class MockAIProvider implements AIProvider {
  name = "mock";
  demo = true;

  async generateLessonPlan(input: LessonPlanInput): Promise<LessonPlanResult> {
    const [hook, visual, activity, experiment, discussion, quiz, close] = splitDuration(
      input.durationMin,
    );
    const labNote = input.hasLab
      ? "Gunakan laboratorium sekolah untuk observasi langsung."
      : "Laboratorium tidak tersedia — gunakan visualizer dan eksperimen virtual.";

    return {
      title: `Journey ${input.topic} — ${input.gradeLabel}`,
      topicTitle: input.topic,
      objectives:
        input.objectives ||
        `Siswa mampu menjelaskan, mengamati, dan menganalisis konsep ${input.topic} melalui pengalaman konkret.`,
      steps: [
        {
          key: "hook",
          title: "Pembukaan",
          durationMin: hook,
          content: `Pertanyaan pemantik: "Jika kalian menahan napas 20 detik, apa yang terjadi pada tubuh?" Ajak ${input.studentCount} siswa menjawab cepat. Model: ${input.learningModel ?? "Diskusi kelompok"}.`,
        },
        {
          key: "visual",
          title: "Eksplorasi Visual",
          durationMin: visual,
          content: `Buka Biology Visualizer. Siswa menandai organ/struktur terkait ${input.topic}. Fasilitas: ${input.facilities ?? "proyektor"}.`,
        },
        {
          key: "activity",
          title: "Aktivitas",
          durationMin: activity,
          content: `Aktivitas konkret: siswa mengukur, mencatat, atau membandingkan fenomena ${input.topic} secara berpasangan.`,
        },
        {
          key: "experiment",
          title: "Eksperimen",
          durationMin: experiment,
          content: `${labNote} Jalankan simulasi atau panduan praktikum singkat, lalu catat hasil.`,
        },
        {
          key: "discussion",
          title: "Diskusi",
          durationMin: discussion,
          content: "Kelompok mempresentasikan temuan. Guru menuliskan miskonsepsi yang muncul.",
        },
        {
          key: "quiz",
          title: "Quiz",
          durationMin: quiz,
          content: "5–8 soal formatif untuk mengecek pemahaman inti sebelum pulang.",
        },
        {
          key: "conclusion",
          title: "Refleksi",
          durationMin: close,
          content: "Siswa menuliskan 1 hal yang sudah dipahami dan 1 pertanyaan yang masih menggantung.",
        },
      ],
      demo: true,
    };
  }

  async generateQuiz(input: QuizGenInput): Promise<GeneratedQuestion[]> {
    return Array.from({ length: input.count }, (_, index) => {
      const n = index + 1;
      if (input.questionType === "TRUE_FALSE") {
        return {
          type: "TRUE_FALSE",
          prompt: `Pernyataan ${n}: ${input.topic} hanya dapat dipahami dengan menghafal istilah, bukan melalui observasi.`,
          options: [
            { label: "T", text: "Benar", isCorrect: false },
            { label: "F", text: "Salah", isCorrect: true },
          ],
          correctAnswer: "F",
          explanation: "BioClass menekankan observasi dan penalaran, bukan hafalan semata.",
        };
      }
      if (input.questionType === "SHORT_ANSWER") {
        return {
          type: "SHORT_ANSWER",
          prompt: `Sebutkan satu struktur penting pada topik ${input.topic} (soal ${n}).`,
          correctAnswer: input.topic.toLowerCase().includes("napas") ? "alveolus" : "inti sel",
          explanation: "Jawaban merujuk pada struktur kunci yang paling sering diuji.",
        };
      }
      if (input.questionType === "ESSAY") {
        return {
          type: "ESSAY",
          prompt: `Jelaskan bagaimana observasi sehari-hari membantu memahami ${input.topic}.`,
          explanation: "Nilai berdasarkan kelengkapan alasan dan contoh konkret.",
        };
      }
      const correct = ["A", "B", "C", "D"][index % 4];
      return {
        type: "MULTIPLE_CHOICE",
        prompt: `Soal ${n} (${input.difficulty}): Konsep utama ${input.topic} yang paling tepat adalah…`,
        options: [
          { label: "A", text: "Proses biologis yang dapat diamati dan diuji", isCorrect: correct === "A" },
          { label: "B", text: "Daftar istilah yang harus dihafal", isCorrect: correct === "B" },
          { label: "C", text: "Hanya terjadi di laboratorium modern", isCorrect: correct === "C" },
          { label: "D", text: "Tidak berhubungan dengan kehidupan sehari-hari", isCorrect: correct === "D" },
        ],
        correctAnswer: correct,
        explanation: "Biologi dipahami melalui fenomena yang dapat diamati, diuji, dan dianalisis.",
      };
    });
  }

  async teacherAssistant(prompt: string) {
    return [
      "Berikut usulan terstruktur (Demo AI):",
      "",
      "1. Tujuan: siswa mengamati fenomena, bukan hanya mendengar istilah.",
      "2. Aktivitas 20 menit: observasi → prediksi → uji sederhana → bandingkan hasil.",
      "3. Analogi: mitokondria seperti pembangkit listrik sekolah — kecil, banyak, dan terus memasok energi.",
      "4. Asesmen: 3 soal formatif + 1 pertanyaan terbuka.",
      "",
      `Permintaan Anda: ${prompt}`,
    ].join("\n");
  }

  async studentTutor(messages: TutorMessage[]) {
    const last = messages[messages.length - 1]?.content ?? "";
    const turns = messages.filter((m) => m.role === "user").length;
    if (turns <= 1) {
      return `Pertanyaan bagus. Sebelum saya jelaskan, coba pikirkan dulu: fenomena apa yang kamu lihat sehari-hari yang berhubungan dengan "${last}"?`;
    }
    if (turns === 2) {
      return "Menarik. Kalau kamu harus memilih satu bukti, mana yang lebih meyakinkan: hasil pengamatan atau definisi di buku? Mengapa?";
    }
    return `Mari rangkum. Intinya: makhluk hidup merespons lingkungan melalui proses yang bisa diamati. Jawaban untuk "${last}" sebaiknya kamu susun dari bukti, baru istilah ilmiahnya.`;
  }

  async generateInsight(input: InsightInput) {
    const weakest = [...input.mastery].sort((a, b) => a.value - b.value)[0];
    return {
      insight: weakest
        ? `${100 - weakest.value}% siswa masih kesulitan pada ${weakest.topic}. ${input.recentMisses[0] ?? "Fokuskan pada konsep yang paling sering salah."}`
        : `Pemahaman ${input.topic} cukup merata, lanjutkan dengan aplikasi kontekstual.`,
      recommendation:
        "Gunakan simulasi visual + latihan bertahap, lalu quiz formatif 5 soal sebelum topik berikutnya.",
    };
  }

  async naturePrompt(objectName: string, traits: string) {
    return `Perhatikan ${objectName}. Ciri yang kamu tulis: ${traits || "belum lengkap"}. Apakah tulang daunnya sejajar, menjari, atau menyirip? Apa arti pola itu bagi cara tumbuhan mendapatkan cahaya?`;
  }
}
