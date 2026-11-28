import { NextRequest, NextResponse } from "next/server";
import { verifyAdminToken } from "@/lib/auth-rbac";
import { readAcademyDb, writeAcademyDb } from "@/lib/academy-store";

export async function PATCH(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const token = req.cookies.get("jb_admin_session")?.value;
  const auth = verifyAdminToken(token);
  if (!auth) {
    return NextResponse.json({ error: "No autorizado" }, { status: 401 });
  }

  const { id } = await params;
  const body = await req.json();
  const db = readAcademyDb();
  const idx = db.students.findIndex((s) => s.id === id);

  if (idx === -1) {
    return NextResponse.json({ error: "Alumna no encontrada" }, { status: 404 });
  }

  const student = db.students[idx];

  // Actualizar campos
  if (body.name !== undefined) student.name = String(body.name).trim();
  if (body.email !== undefined) student.email = String(body.email).trim().toLowerCase();
  if (body.accessKey !== undefined) student.accessKey = String(body.accessKey).trim();
  if (Array.isArray(body.enrolledCourses)) student.enrolledCourses = body.enrolledCourses;

  db.students[idx] = student;
  writeAcademyDb(db);

  return NextResponse.json({ ok: true, student });
}

export async function DELETE(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const token = req.cookies.get("jb_admin_session")?.value;
  const auth = verifyAdminToken(token);
  if (!auth || auth.role !== "ADMIN") {
    return NextResponse.json({ error: "Solo un Administrador puede eliminar alumnas" }, { status: 403 });
  }

  const { id } = await params;
  const db = readAcademyDb();
  const idx = db.students.findIndex((s) => s.id === id);

  if (idx === -1) {
    return NextResponse.json({ error: "Alumna no encontrada" }, { status: 404 });
  }

  db.students.splice(idx, 1);
  writeAcademyDb(db);

  return NextResponse.json({ ok: true });
}
