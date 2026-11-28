import { NextRequest, NextResponse } from "next/server";
import { ACADEMY_COURSES } from "@/lib/academy-data";
import { readAcademyDb, signStudentToken, verifyStudentToken } from "@/lib/academy-store";

const COOKIE_NAME = "jb_student_session";

function sanitizeCourseForStudent(courseSlug: string) {
  const course = ACADEMY_COURSES.find((c) => c.slug === courseSlug);
  if (!course) return null;
  return {
    ...course,
    quiz: course.quiz.map((q) => ({
      id: q.id,
      question: q.question,
      options: q.options,
    })),
  };
}

export async function GET(req: NextRequest) {
  const token = req.cookies.get(COOKIE_NAME)?.value;
  const studentId = verifyStudentToken(token);
  if (!studentId) {
    return NextResponse.json({ authenticated: false }, { status: 401 });
  }

  const db = readAcademyDb();
  const student = db.students.find((s) => s.id === studentId);
  if (!student) {
    return NextResponse.json({ authenticated: false }, { status: 401 });
  }

  const courses = student.enrolledCourses
    .map((slug) => sanitizeCourseForStudent(slug))
    .filter(Boolean);

  return NextResponse.json({
    authenticated: true,
    student: {
      id: student.id,
      name: student.name,
      email: student.email,
      enrolledCourses: student.enrolledCourses,
      completedLessons: student.completedLessons,
      quizAttempts: student.quizAttempts,
      certificates: student.certificates,
    },
    courses,
  });
}

export async function POST(req: NextRequest) {
  const body = await req.json();
  const email = String(body.email || "").trim().toLowerCase();
  const accessKey = String(body.accessKey || "").trim();

  const db = readAcademyDb();
  const student = db.students.find(
    (s) => s.email.toLowerCase() === email && s.accessKey === accessKey
  );

  if (!student) {
    return NextResponse.json(
      { error: "Correo o clave personal incorrecta." },
      { status: 401 }
    );
  }

  const token = signStudentToken(student.id);
  const res = NextResponse.json({ ok: true, studentName: student.name });
  res.cookies.set(COOKIE_NAME, token, {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 30,
  });
  return res;
}

export async function DELETE() {
  const res = NextResponse.json({ ok: true });
  res.cookies.delete(COOKIE_NAME);
  return res;
}
