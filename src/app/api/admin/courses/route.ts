import { NextRequest, NextResponse } from "next/server";
import { verifyAdminToken } from "@/lib/auth-rbac";
import { readDynamicCourses, writeDynamicCourses } from "@/lib/courses-store";
import { AcademyCourse } from "@/lib/academy-data";

export async function GET() {
  const courses = readDynamicCourses();
  return NextResponse.json({ courses });
}

export async function POST(req: NextRequest) {
  const token = req.cookies.get("jb_admin_session")?.value;
  const auth = verifyAdminToken(token);
  if (!auth || auth.role !== "ADMIN") {
    return NextResponse.json({ error: "Solo el Administrador General puede crear o editar cursos" }, { status: 403 });
  }

  const body = (await req.json()) as AcademyCourse;
  if (!body.title || !body.slug || !body.priceClp) {
    return NextResponse.json({ error: "Título, slug y precio son obligatorios" }, { status: 400 });
  }

  const courses = readDynamicCourses();
  const existingIdx = courses.findIndex((c) => c.slug === body.slug);

  if (existingIdx >= 0) {
    courses[existingIdx] = {
      ...courses[existingIdx],
      ...body,
    };
  } else {
    courses.push({
      ...body,
      lessons: body.lessons || [],
      pdfs: body.pdfs || [],
      quiz: body.quiz || [],
      passingScore: body.passingScore || 75,
    });
  }

  writeDynamicCourses(courses);
  return NextResponse.json({ ok: true, course: body });
}
