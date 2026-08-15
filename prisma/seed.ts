import {
  Difficulty,
  GlobalRole,
  PrismaClient,
  QuestionType,
  SchoolRole,
} from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();
const PASSWORD = "bioclass123";

const topicsSeed = [
  { chapter: "Sel dan Organisasi Kehidupan", slug: "sel", title: "Sel", summary: "Struktur dan fungsi sel." },
  { chapter: "Fotosintesis", slug: "fotosintesis", title: "Fotosintesis", summary: "Tumbuhan mengubah cahaya menjadi energi." },
  { chapter: "Sistem Pernapasan", slug: "sistem-pernapasan", title: "Sistem Pernapasan", summary: "Organ dan mekanisme bernapas." },
  { chapter: "Sistem Peredaran Darah", slug: "sistem-peredaran", title: "Sistem Peredaran Darah", summary: "Jantung, pembuluh, dan darah." },
  { chapter: "Sistem Pencernaan", slug: "sistem-pencernaan", title: "Sistem Pencernaan", summary: "Proses mengolah makanan." },
  { chapter: "Genetika", slug: "genetika", title: "Genetika", summary: "Pewarisan sifat dan DNA." },
  { chapter: "Ekosistem", slug: "ekosistem", title: "Ekosistem", summary: "Interaksi makhluk hidup dan lingkungan." },
  { chapter: "Keanekaragaman Hayati", slug: "kehati", title: "Keanekaragaman Hayati", summary: "Variasi makhluk hidup di sekitar kita." },
  { chapter: "Mikroorganisme", slug: "mikroorganisme", title: "Mikroorganisme", summary: "Dunia yang tak terlihat mata." },
  { chapter: "Evolusi", slug: "evolusi", title: "Evolusi", summary: "Perubahan makhluk hidup dari waktu ke waktu." },
];

const studentNames = [
  "Nabila",
  "Andi Pratama",
  "Siti Rahma",
  "Budi Santoso",
  "Dewi Lestari",
  "Fajar Nugroho",
  "Gita Putri",
  "Hendra Wijaya",
  "Intan Sari",
  "Joko Susilo",
  "Kirana Ayu",
  "Lutfi Hakim",
  "Maya Anggraini",
  "Naufal Rizky",
  "Olivia Tan",
  "Putra Mahendra",
  "Qori Aulia",
  "Raka Firmansyah",
  "Salsa Amelia",
  "Tegar Wibowo",
  "Umi Kalsum",
  "Vina Oktavia",
];

async function main() {
  await prisma.quizAnswer.deleteMany();
  await prisma.quizAttempt.deleteMany();
  await prisma.quizSession.deleteMany();
  await prisma.questionOption.deleteMany();
  await prisma.question.deleteMany();
  await prisma.quiz.deleteMany();
  await prisma.projectSubmission.deleteMany();
  await prisma.projectMilestone.deleteMany();
  await prisma.project.deleteMany();
  await prisma.observationEntry.deleteMany();
  await prisma.observationJournal.deleteMany();
  await prisma.experimentSubmission.deleteMany();
  await prisma.experiment.deleteMany();
  await prisma.activitySubmission.deleteMany();
  await prisma.activity.deleteMany();
  await prisma.teachingResponse.deleteMany();
  await prisma.teachingSession.deleteMany();
  await prisma.lessonStep.deleteMany();
  await prisma.lesson.deleteMany();
  await prisma.topicMastery.deleteMany();
  await prisma.studentProgress.deleteMany();
  await prisma.aIMessage.deleteMany();
  await prisma.aIConversation.deleteMany();
  await prisma.notification.deleteMany();
  await prisma.studentBadge.deleteMany();
  await prisma.xPTransaction.deleteMany();
  await prisma.libraryFavorite.deleteMany();
  await prisma.classroomMember.deleteMany();
  await prisma.classroom.deleteMany();
  await prisma.learningObjective.deleteMany();
  await prisma.topic.deleteMany();
  await prisma.chapter.deleteMany();
  await prisma.subject.deleteMany();
  await prisma.grade.deleteMany();
  await prisma.curriculum.deleteMany();
  await prisma.subscription.deleteMany();
  await prisma.subscriptionPlan.deleteMany();
  await prisma.teacherProfile.deleteMany();
  await prisma.studentProfile.deleteMany();
  await prisma.schoolUser.deleteMany();
  await prisma.account.deleteMany();
  await prisma.session.deleteMany();
  await prisma.media.deleteMany();
  await prisma.auditLog.deleteMany();
  await prisma.user.deleteMany();
  await prisma.school.deleteMany();
  await prisma.badge.deleteMany();

  const passwordHash = await bcrypt.hash(PASSWORD, 10);

  const school = await prisma.school.create({
    data: {
      name: "SMA BioClass Demo",
      slug: "sma-bioclass-demo",
      city: "Jakarta",
      address: "Jl. Biologi No. 1",
    },
  });

  const plans = await prisma.subscriptionPlan.createManyAndReturn({
    data: [
      {
        key: "FREE",
        name: "Free",
        description: "Dasar untuk mencoba BioClass",
        priceMonthly: 0,
        features: ["planner-demo", "quiz-limited"],
        limits: { classes: 2, aiCalls: 20 },
      },
      {
        key: "TEACHER_PRO",
        name: "Teacher Pro",
        description: "AI penuh dan analitik untuk guru",
        priceMonthly: 149000,
        features: ["ai-full", "analytics", "live-quiz"],
        limits: { classes: 20, aiCalls: 500 },
      },
      {
        key: "SCHOOL",
        name: "School",
        description: "Lisensi institusi tahunan",
        priceYearly: 12000000,
        features: ["multi-teacher", "admin", "analytics"],
        limits: { classes: 200, aiCalls: 5000 },
      },
    ],
  });

  await prisma.subscription.create({
    data: {
      schoolId: school.id,
      planId: plans.find((p) => p.key === "TEACHER_PRO")!.id,
      status: "ACTIVE",
    },
  });

  const admin = await prisma.user.create({
    data: {
      email: "admin@bioclass.local",
      name: "Super Admin",
      passwordHash,
      role: GlobalRole.SUPER_ADMIN,
    },
  });

  const teacher = await prisma.user.create({
    data: {
      email: "teacher@bioclass.local",
      name: "Bu Rina",
      passwordHash,
      role: GlobalRole.TEACHER,
      teacherProfile: { create: { title: "Guru Biologi", subject: "Biologi" } },
      schoolUsers: { create: { schoolId: school.id, role: SchoolRole.TEACHER } },
    },
  });

  const students = [];
  for (const [index, name] of studentNames.entries()) {
    const email = index === 0 ? "student@bioclass.local" : `siswa${index}@bioclass.local`;
    const user = await prisma.user.create({
      data: {
        email,
        name,
        passwordHash,
        role: GlobalRole.STUDENT,
        studentProfile: {
          create: {
            displayName: name,
            gradeLabel: index < 16 ? "XI IPA" : "X IPA",
            xp: 80 + index * 12,
            level: 1 + Math.floor(index / 6),
            streak: 2 + (index % 5),
          },
        },
        schoolUsers: { create: { schoolId: school.id, role: SchoolRole.STUDENT } },
      },
    });
    students.push(user);
  }

  const [xi1, xi2, x1] = await Promise.all([
    prisma.classroom.create({
      data: {
        schoolId: school.id,
        name: "XI IPA 1",
        gradeLabel: "XI IPA",
        schedule: "09:30–11:00",
        createdById: teacher.id,
      },
    }),
    prisma.classroom.create({
      data: {
        schoolId: school.id,
        name: "XI IPA 2",
        gradeLabel: "XI IPA",
        schedule: "13:00–14:30",
        createdById: teacher.id,
      },
    }),
    prisma.classroom.create({
      data: {
        schoolId: school.id,
        name: "X IPA 1",
        gradeLabel: "X IPA",
        schedule: "07:30–09:00",
        createdById: teacher.id,
      },
    }),
  ]);

  await prisma.classroomMember.create({
    data: { classroomId: xi1.id, userId: teacher.id, role: "TEACHER" },
  });
  await prisma.classroomMember.create({
    data: { classroomId: xi2.id, userId: teacher.id, role: "TEACHER" },
  });
  await prisma.classroomMember.create({
    data: { classroomId: x1.id, userId: teacher.id, role: "TEACHER" },
  });

  for (const [index, student] of students.entries()) {
    const classroomId = index < 12 ? xi1.id : index < 16 ? xi2.id : x1.id;
    await prisma.classroomMember.create({
      data: { classroomId, userId: student.id, role: "STUDENT" },
    });
  }

  const curriculum = await prisma.curriculum.create({
    data: { schoolId: school.id, name: "Kurikulum BioClass", year: "2026" },
  });
  const grade = await prisma.grade.create({
    data: { curriculumId: curriculum.id, name: "XI IPA", order: 11 },
  });
  const subject = await prisma.subject.create({
    data: { schoolId: school.id, gradeId: grade.id, name: "Biologi" },
  });

  const topicRecords = [];
  for (const [index, item] of topicsSeed.entries()) {
    const chapter = await prisma.chapter.create({
      data: { subjectId: subject.id, title: item.chapter, order: index },
    });
    const topic = await prisma.topic.create({
      data: {
        chapterId: chapter.id,
        title: item.title,
        slug: item.slug,
        summary: item.summary,
        order: index,
        objectives: {
          create: [{ statement: `Memahami konsep ${item.title} melalui observasi.`, order: 0 }],
        },
      },
    });
    topicRecords.push(topic);
  }
  const napas = topicRecords.find((t) => t.slug === "sistem-pernapasan")!;
  const foto = topicRecords.find((t) => t.slug === "fotosintesis")!;
  const ekosistem = topicRecords.find((t) => t.slug === "ekosistem")!;

  const lesson = await prisma.lesson.create({
    data: {
      schoolId: school.id,
      classroomId: xi1.id,
      topicId: napas.id,
      createdById: teacher.id,
      title: "Journey Sistem Pernapasan — XI IPA",
      topicTitle: "Sistem Pernapasan",
      gradeLabel: "XI IPA",
      durationMin: 90,
      studentCount: 32,
      facilities: "Proyektor + Smartphone",
      hasLab: false,
      learningModel: "Diskusi Kelompok",
      location: "Ruang kelas",
      abilityLevel: "Campuran",
      objectives: "Siswa mampu menjelaskan mekanisme pernapasan dan pertukaran gas pada alveolus.",
      status: "READY",
      journey: [],
      steps: {
        create: [
          { key: "hook", title: "Pembukaan", durationMin: 10, order: 0, content: "Pertanyaan pemantik: Apa yang terjadi jika kalian menahan napas 20 detik?" },
          { key: "visual", title: "Eksplorasi Visual", durationMin: 15, order: 1, content: "Buka visualizer sistem pernapasan. Klik hidung hingga alveolus." },
          { key: "activity", title: "Aktivitas", durationMin: 20, order: 2, content: "Hitung frekuensi pernapasan sebelum dan sesudah gerakan 1 menit." },
          { key: "experiment", title: "Eksperimen", durationMin: 15, order: 3, content: "Simulasi virtual fotosintesis sebagai pengantar gas O2/CO2." },
          { key: "discussion", title: "Diskusi", durationMin: 10, order: 4, content: "Kelompok mempresentasikan mengapa alveolus berbentuk seperti anggur." },
          { key: "quiz", title: "Quiz", durationMin: 15, order: 5, content: "Quiz formatif 5 soal sistem pernapasan." },
          { key: "conclusion", title: "Refleksi", durationMin: 5, order: 6, content: "Tulis 1 pemahaman baru dan 1 pertanyaan." },
        ],
      },
    },
    include: { steps: true },
  });

  const activity = await prisma.activity.create({
    data: {
      schoolId: school.id,
      classroomId: xi1.id,
      topicId: napas.id,
      lessonId: lesson.id,
      createdById: teacher.id,
      title: "Hitung Frekuensi Pernapasan",
      kind: "OBSERVATION",
      description: "Mengukur napas istirahat vs setelah aktivitas.",
      instructions: "Hitung jumlah napas selama 60 detik saat duduk, lalu setelah 20 kali jongkok. Bandingkan.",
      durationMin: 20,
      difficulty: Difficulty.EASY,
      xpReward: 25,
    },
  });

  await prisma.activity.create({
    data: {
      schoolId: school.id,
      classroomId: xi1.id,
      topicId: topicRecords.find((t) => t.slug === "kehati")!.id,
      createdById: teacher.id,
      title: "Keanekaragaman Hayati di Sekolah",
      kind: "NATURE",
      description: "Temukan 5 organisme di sekitar sekolah.",
      instructions: "Ambil foto, beri nama, ciri, habitat, dan dugaan klasifikasi.",
      durationMin: 30,
      xpReward: 30,
    },
  });

  const experiment = await prisma.experiment.create({
    data: {
      schoolId: school.id,
      classroomId: xi1.id,
      topicId: foto.id,
      createdById: teacher.id,
      title: "Simulasi Fotosintesis",
      kind: "VIRTUAL",
      simulator: "photosynthesis",
      topicTitle: "Fotosintesis",
      objective: "Menguji pengaruh cahaya, CO2, suhu, dan air terhadap laju fotosintesis.",
      durationMin: 25,
      tools: ["Simulator virtual", "Grafik"],
      materials: ["Tidak ada bahan fisik"],
      procedure: ["Atur slider", "Amati grafik", "Bandingkan 3 kombinasi"],
      safety: ["Tidak ada risiko laboratorium"],
      observation: "Catat laju fotosintesis pada tiap kombinasi variabel.",
      expected: "Laju tertinggi mendekati cahaya 100, CO2 400, suhu 25°C, air cukup.",
      discussion: ["Variabel mana yang paling membatasi?", "Mengapa suhu terlalu tinggi menurunkan laju?"],
    },
  });

  await prisma.experiment.create({
    data: {
      schoolId: school.id,
      classroomId: xi1.id,
      createdById: teacher.id,
      title: "Mengamati Sel Bawang",
      kind: "REAL_LAB",
      topicTitle: "Sel",
      objective: "Mengamati sel epidermis bawang merah di bawah mikroskop.",
      durationMin: 40,
      difficulty: Difficulty.MEDIUM,
      tools: ["Mikroskop", "Kaca objek", "Kaca penutup", "Pipet"],
      materials: ["Bawang merah", "Air", "Larutan iodin"],
      procedure: [
        "Kupas epidermis tipis bawang",
        "Letakkan di kaca objek + setetes air",
        "Tutup dengan kaca penutup",
        "Amati dengan perbesaran 10x lalu 40x",
      ],
      safety: ["Hati-hati kaca pecah", "Jangan menelan reagen"],
      observation: "Gambar sel, dinding sel, dan inti bila terlihat.",
      expected: "Sel berbentuk kotak beraturan dengan dinding sel jelas.",
      discussion: ["Mengapa sel tumbuhan berbentuk kotak?", "Apa fungsi dinding sel?"],
    },
  });

  const quiz = await prisma.quiz.create({
    data: {
      schoolId: school.id,
      classroomId: xi1.id,
      topicId: napas.id,
      lessonId: lesson.id,
      createdById: teacher.id,
      title: "Quiz Sistem Pernapasan",
      description: "Formatif 5 soal",
      published: true,
      durationMin: 10,
      questions: {
        create: [
          {
            type: QuestionType.MULTIPLE_CHOICE,
            prompt: "Tempat utama pertukaran gas O2 dan CO2 adalah…",
            explanation: "Alveolus memiliki dinding tipis dan banyak kapiler.",
            correctAnswer: "C",
            order: 0,
            options: {
              create: [
                { label: "A", text: "Trakea", isCorrect: false, order: 0 },
                { label: "B", text: "Bronkus", isCorrect: false, order: 1 },
                { label: "C", text: "Alveolus", isCorrect: true, order: 2 },
                { label: "D", text: "Laring", isCorrect: false, order: 3 },
              ],
            },
          },
          {
            type: QuestionType.MULTIPLE_CHOICE,
            prompt: "Otot yang membantu mengembangkan rongga dada saat inspirasi adalah…",
            explanation: "Diafragma berkontraksi dan mendatar saat inspirasi.",
            correctAnswer: "B",
            order: 1,
            options: {
              create: [
                { label: "A", text: "Otot bisep", isCorrect: false, order: 0 },
                { label: "B", text: "Diafragma", isCorrect: true, order: 1 },
                { label: "C", text: "Otot jantung", isCorrect: false, order: 2 },
                { label: "D", text: "Otot perut saja", isCorrect: false, order: 3 },
              ],
            },
          },
          {
            type: QuestionType.TRUE_FALSE,
            prompt: "Paru-paru kiri lebih besar daripada paru-paru kanan.",
            explanation: "Paru-paru kanan memiliki 3 lobus dan lebih besar.",
            correctAnswer: "F",
            order: 2,
            options: {
              create: [
                { label: "T", text: "Benar", isCorrect: false, order: 0 },
                { label: "F", text: "Salah", isCorrect: true, order: 1 },
              ],
            },
          },
          {
            type: QuestionType.SHORT_ANSWER,
            prompt: "Sebutkan pipa udara yang menghubungkan laring dengan bronkus.",
            explanation: "Trakea atau batang tenggorokan.",
            correctAnswer: "trakea",
            order: 3,
          },
          {
            type: QuestionType.ESSAY,
            prompt: "Mengapa alveolus berbentuk seperti kumpulan gelembung anggur?",
            explanation: "Memperluas permukaan pertukaran gas.",
            order: 4,
          },
        ],
      },
    },
    include: { questions: { include: { options: true } } },
  });

  const project = await prisma.project.create({
    data: {
      schoolId: school.id,
      classroomId: xi1.id,
      createdById: teacher.id,
      title: "Mini Ecosystem — Terrarium",
      description: "Bangun ekosistem mini dalam wadah kaca selama 14 hari.",
      objective: "Mengamati hubungan produsen, kelembapan, dan keseimbangan ekosistem.",
      mode: "GROUP",
      durationDays: 14,
      instructions: "Susun lapisan kerikil, tanah, tanaman, lalu amati setiap hari.",
      rubric: {
        observasi: 30,
        data: 30,
        analisis: 25,
        presentasi: 15,
      },
      deadline: new Date(Date.now() + 14 * 86400000),
      milestones: {
        create: [
          { title: "Rakit terrarium", dayOffset: 1, order: 0 },
          { title: "Observasi harian", dayOffset: 7, order: 1 },
          { title: "Laporan akhir", dayOffset: 14, order: 2 },
        ],
      },
    },
  });

  const nabila = students[0];
  await prisma.observationJournal.create({
    data: {
      schoolId: school.id,
      userId: nabila.id,
      title: "Pertumbuhan Kacang Hijau",
      objectName: "Kacang hijau",
      startDate: new Date(Date.now() - 7 * 86400000),
      hypothesis: "Semakin banyak cahaya, semakin cepat kecambah tumbuh.",
      entries: {
        create: [
          { observedAt: new Date(Date.now() - 7 * 86400000), measurement: 2, unit: "cm", notes: "Hari 1, kecambah muncul." },
          { observedAt: new Date(Date.now() - 4 * 86400000), measurement: 5.5, unit: "cm", notes: "Hari 3, batang memanjang." },
          { observedAt: new Date(Date.now() - 1 * 86400000), measurement: 12, unit: "cm", notes: "Hari 7, daun pertama terbuka." },
        ],
      },
    },
  });

  await prisma.activitySubmission.create({
    data: {
      activityId: activity.id,
      userId: nabila.id,
      answers: { istirahat: 18, setelah: 32 },
      notes: "Napas meningkat setelah jongkok.",
      status: "SUBMITTED",
    },
  });

  const correctQ = quiz.questions[0];
  await prisma.quizAttempt.create({
    data: {
      quizId: quiz.id,
      userId: nabila.id,
      status: "SUBMITTED",
      score: 4,
      maxScore: 5,
      submittedAt: new Date(),
      answers: {
        create: quiz.questions.map((q, i) => ({
          questionId: q.id,
          value: i === 0 ? "C" : i === 1 ? "B" : i === 2 ? "F" : i === 3 ? "trakea" : "memperluas permukaan",
          isCorrect: i < 4,
          points: i < 4 ? 1 : 0,
        })),
      },
    },
  });

  for (const student of students.slice(0, 12)) {
    const mastery = student.id === nabila.id ? 78 : 55 + (student.email.length % 35);
    await prisma.studentProgress.create({
      data: {
        userId: student.id,
        classroomId: xi1.id,
        completionPct: mastery,
        averageScore: mastery,
      },
    });
  }

  const masteryTopics = [
    { topic: topicRecords.find((t) => t.slug === "sel")!, value: 90 },
    { topic: topicRecords.find((t) => t.slug === "fotosintesis")!, value: 83 },
    { topic: napas, value: 78 },
    { topic: topicRecords.find((t) => t.slug === "genetika")!, value: 61 },
    { topic: ekosistem, value: 72 },
  ];
  for (const row of masteryTopics) {
    await prisma.topicMastery.create({
      data: { userId: nabila.id, topicId: row.topic.id, mastery: row.value },
    });
  }

  const badges = await prisma.badge.createManyAndReturn({
    data: [
      { key: "young-scientist", name: "Young Scientist", description: "Menyelesaikan aktivitas ilmiah", icon: "microscope" },
      { key: "nature-explorer", name: "Nature Explorer", description: "Membuat jurnal observasi", icon: "leaf" },
      { key: "biology-detective", name: "Biology Detective", description: "Menyelesaikan challenge", icon: "search" },
      { key: "lab-explorer", name: "Lab Explorer", description: "Menjalankan eksperimen", icon: "flask" },
      { key: "experiment-master", name: "Experiment Master", description: "Menguasai beberapa lab", icon: "award" },
    ],
  });
  await prisma.studentBadge.create({
    data: { userId: nabila.id, badgeId: badges[0].id },
  });
  await prisma.studentBadge.create({
    data: { userId: nabila.id, badgeId: badges[1].id },
  });

  await prisma.notification.createMany({
    data: [
      {
        schoolId: school.id,
        userId: teacher.id,
        type: "QUIZ",
        title: "Quiz Sistem Pernapasan selesai",
        body: "Nabila mengumpulkan quiz dengan skor 80%.",
        href: "/teacher/quizzes",
      },
      {
        schoolId: school.id,
        userId: teacher.id,
        type: "ASSIGNMENT",
        title: "Observation Journal masuk",
        body: "Jurnal Pertumbuhan Kacang Hijau diperbarui.",
        href: "/teacher/reports",
      },
      {
        schoolId: school.id,
        userId: nabila.id,
        type: "CLASS_REMINDER",
        title: "Pembelajaran hari ini",
        body: "Sistem Pernapasan — lanjutkan journey-mu.",
        href: `/student/lesson/${lesson.id}`,
      },
    ],
  });

  await prisma.projectSubmission.create({
    data: {
      projectId: project.id,
      userId: nabila.id,
      status: "SUBMITTED",
      logs: [
        { date: new Date().toISOString().slice(0, 10), condition: "Sehat", temperature: "27", humidity: "70", notes: "Daun masih segar." },
      ],
    },
  });

  await prisma.experimentSubmission.create({
    data: {
      experimentId: experiment.id,
      userId: nabila.id,
      result: { rate: 62.4, light: 80, co2: 350, temperature: 25, water: 40 },
      notes: "Laju naik saat cahaya ditambah.",
      conclusion: "Cahaya menjadi faktor pembatas pada percobaan ini.",
    },
  });

  console.log("BioClass seed complete.");
  console.log("Login demo (password: bioclass123)");
  console.log("  admin@bioclass.local");
  console.log("  teacher@bioclass.local");
  console.log("  student@bioclass.local");
  void correctQ;
  void admin;
}

main()
  .then(() => prisma.$disconnect())
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
