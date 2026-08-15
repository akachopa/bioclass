import { generateQuizAction, publishQuizAction, startLiveQuizAction } from "@/features/quiz/actions";
import { prisma } from "@/db/prisma";
import { requireSchoolId } from "@/lib/session";
import { Badge, Button, Card, Input, Label, PageHeader, Select } from "@/components/ui";

export default async function QuizzesPage() {
  const { schoolId } = await requireSchoolId();
  const quizzes = await prisma.quiz.findMany({
    where: { schoolId },
    include: { questions: true, attempts: true, sessions: true, classroom: true },
    orderBy: { createdAt: "desc" },
  });
  const classes = await prisma.classroom.findMany({ where: { schoolId } });

  return (
    <div>
      <PageHeader title="Quiz" subtitle="Buat manual, generate AI, atau jalankan live quiz." />
      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <h2 className="mb-3 font-bold">AI Question Generator</h2>
          <form action={generateQuizAction} className="space-y-3">
            <div>
              <Label>Topik</Label>
              <Input name="topic" defaultValue="Genetika" />
            </div>
            <div>
              <Label>Kelas</Label>
              <Select name="classroomId">
                {classes.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </Select>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <Select name="difficulty" defaultValue="MEDIUM">
                <option value="EASY">Mudah</option>
                <option value="MEDIUM">Sedang</option>
                <option value="HARD">Sulit</option>
              </Select>
              <Select name="questionType" defaultValue="MULTIPLE_CHOICE">
                <option value="MULTIPLE_CHOICE">Pilihan ganda</option>
                <option value="TRUE_FALSE">Benar/salah</option>
                <option value="SHORT_ANSWER">Isian</option>
                <option value="ESSAY">Esai</option>
              </Select>
            </div>
            <Input name="count" type="number" defaultValue={5} />
            <Button type="submit">Generate soal</Button>
          </form>
        </Card>
        <div className="space-y-3">
          {quizzes.map((quiz) => (
            <Card key={quiz.id}>
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h3 className="font-bold">{quiz.title}</h3>
                  <p className="text-sm text-muted">
                    {quiz.questions.length} soal · {quiz.attempts.length} attempt · {quiz.classroom?.name}
                  </p>
                  {quiz.sessions[0] ? <Badge tone="gold">Live {quiz.sessions[0].code}</Badge> : null}
                </div>
                <div className="flex flex-col gap-2">
                  {!quiz.published ? (
                    <form
                      action={async () => {
                        "use server";
                        await publishQuizAction(quiz.id);
                      }}
                    >
                      <Button type="submit" variant="ghost">
                        Publish
                      </Button>
                    </form>
                  ) : (
                    <form
                      action={async () => {
                        "use server";
                        await startLiveQuizAction(quiz.id);
                      }}
                    >
                      <Button type="submit">Live Quiz</Button>
                    </form>
                  )}
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
