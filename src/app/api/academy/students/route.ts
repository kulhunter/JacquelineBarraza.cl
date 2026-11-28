import { NextRequest, NextResponse } from "next/server";
import { verifyAdminToken } from "@/lib/auth-rbac";
import { readAcademyDb, writeAcademyDb, StudentRecord } from "@/lib/academy-store";

export async function GET(req: NextRequest) {
  const token = req.cookies.get("jb_admin_session")?.value;
  const auth = verifyAdminToken(token);
  if (!auth) {
    return NextResponse.json({ error: "No autorizado" }, { status: 401 });
  }
  const db = readAcademyDb();
  return NextResponse.json({ students: db.students });
}

export async function POST(req: NextRequest) {
  const token = req.cookies.get("jb_admin_session")?.value;
  const auth = verifyAdminToken(token);
  if (!auth) {
    return NextResponse.json({ error: "No autorizado" }, { status: 401 });
  }

  const body = await req.json();
  const name = String(body.name || "").trim();
  const email = String(body.email || "").trim().toLowerCase();
  const accessKey = String(body.accessKey || "").trim();
  const enrolledCourses = Array.isArray(body.enrolledCourses) ? body.enrolledCourses : [];

  if (!name || !email || !accessKey) {
    return NextResponse.json({ error: "Nombre, correo y clave personal son obligatorios." }, { status: 400 });
  }

  const db = readAcademyDb();
  const existingIdx = db.students.findIndex((s) => s.email.toLowerCase() === email);

  if (existingIdx >= 0) {
    db.students[existingIdx].name = name;
    db.students[existingIdx].accessKey = accessKey;
    db.students[existingIdx].enrolledCourses = enrolledCourses;
    writeAcademyDb(db);
    return NextResponse.json({ student: db.students[existingIdx] });
  }

  const newStudent: StudentRecord = {
    id: `ALU-${Math.floor(1000 + Math.random() * 9000)}`,
    name,
    email,
    accessKey,
    enrolledCourses,
    completedLessons: {},
    quizAttempts: {},
    certificates: [],
    createdAt: new Date().toISOString(),
  };

  db.students.unshift(newStudent);
  writeAcademyDb(db);
  return NextResponse.json({ student: newStudent }, { status: 201 });
}
