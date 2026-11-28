import { NextRequest, NextResponse } from "next/server";
import { ACADEMY_COURSES } from "@/lib/academy-data";
import { readAcademyDb, verifyStudentToken, writeAcademyDb } from "@/lib/academy-store";

export async function POST(req: NextRequest) {
  const token = req.cookies.get("jb_student_session")?.value;
  const studentId = verifyStudentToken(token);
  if (!studentId) {
    return NextResponse.json({ error: "No autorizado" }, { status: 401 });
  }

  const { courseSlug, answers } = (await req.json()) as {
    courseSlug: string;
    answers: Record<string, number>;
  };

  const db = readAcademyDb();
  const idx = db.students.findIndex((s) => s.id === studentId);
  if (idx === -1) {
    return NextResponse.json({ error: "Alumna no encontrada" }, { status: 404 });
  }

  const student = db.students[idx];
  if (!student.enrolledCourses.includes(courseSlug)) {
    return NextResponse.json({ error: "Sin acceso a este curso" }, { status: 403 });
  }

  const course = ACADEMY_COURSES.find((c) => c.slug === courseSlug);
  if (!course) {
    return NextResponse.json({ error: "Curso no encontrado" }, { status: 404 });
  }

  const completed = student.completedLessons[courseSlug] || [];
  if (completed.length < course.lessons.length) {
    return NextResponse.json(
      { error: "Debes completar todas las clases en video antes de rendir el examen." },
      { status: 400 }
    );
  }

  let correctCount = 0;
  for (const q of course.quiz) {
    if (answers[q.id] === q.correctIndex) {
      correctCount++;
    }
  }

  const score = Math.round((correctCount / course.quiz.length) * 100);
  const passed = score >= course.passingScore;

  student.quizAttempts[courseSlug] = {
    score,
    passed,
    attemptedAt: new Date().toISOString(),
  };

  let certificate = student.certificates.find((c) => c.courseSlug === courseSlug) || null;
  if (passed && !certificate) {
    certificate = {
      code: `JB-${courseSlug.slice(0, 4).toUpperCase()}-${Math.floor(100000 + Math.random() * 900000)}`,
      courseSlug,
      courseTitle: course.title,
      studentName: student.name,
      studentEmail: student.email,
      score,
      issuedAt: new Date().toISOString().slice(0, 10),
    };
    student.certificates.push(certificate);
  }

  db.students[idx] = student;
  writeAcademyDb(db);

  return NextResponse.json({
    score,
    passed,
    passingScore: course.passingScore,
    certificate,
  });
}
