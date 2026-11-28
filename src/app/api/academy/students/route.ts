import { NextRequest, NextResponse } from "next/server";
import { readAcademyDb, StudentRecord, writeAcademyDb } from "@/lib/academy-store";

function isAdmin(req: NextRequest): boolean {
  const expected = process.env.CRM_ADMIN_PASSWORD || "jb2026master";
  return req.headers.get("x-admin-password") === expected;
}

export async function GET(req: NextRequest) {
  if (!isAdmin(req)) {
    return NextResponse.json({ error: "No autorizado" }, { status: 401 });
  }
  const db = readAcademyDb();
  return NextResponse.json({ students: db.students });
}

export async function POST(req: NextRequest) {
  if (!isAdmin(req)) {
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
