import { NextRequest, NextResponse } from "next/server";
import { ACADEMY_COURSES } from "@/lib/academy-data";
import { readAcademyDb, verifyStudentToken, writeAcademyDb } from "@/lib/academy-store";

export async function POST(req: NextRequest) {
  const token = req.cookies.get("jb_student_session")?.value;
  const studentId = verifyStudentToken(token);
  if (!studentId) {
    return NextResponse.json({ error: "No autorizado" }, { status: 401 });
  }

  const { courseSlug, lessonId } = await req.json();
  const db = readAcademyDb();
  const idx = db.students.findIndex((s) => s.id === studentId);
  if (idx === -1) {
    return NextResponse.json({ error: "Alumna no encontrada" }, { status: 404 });
  }

  const student = db.students[idx];
  if (!student.enrolledCourses.includes(courseSlug)) {
    return NextResponse.json({ error: "No estás matriculada en este curso" }, { status: 403 });
  }

  const course = ACADEMY_COURSES.find((c) => c.slug === courseSlug);
  if (!course || !course.lessons.some((l) => l.id === lessonId)) {
    return NextResponse.json({ error: "Lección inválida" }, { status: 400 });
  }

  const current = student.completedLessons[courseSlug] || [];
  if (!current.includes(lessonId)) {
    student.completedLessons[courseSlug] = [...current, lessonId];
  }

  db.students[idx] = student;
  writeAcademyDb(db);

  return NextResponse.json({
    completedLessons: student.completedLessons[courseSlug],
  });
}
