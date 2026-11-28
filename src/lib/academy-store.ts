import fs from "fs";
import path from "path";
import crypto from "crypto";

export interface StudentCertificate {
  code: string;
  courseSlug: string;
  courseTitle: string;
  studentName: string;
  studentEmail: string;
  score: number;
  issuedAt: string;
}

export interface StudentRecord {
  id: string;
  name: string;
  email: string;
  accessKey: string;
  enrolledCourses: string[];
  completedLessons: Record<string, string[]>;
  quizAttempts: Record<string, { score: number; passed: boolean; attemptedAt: string }>;
  certificates: StudentCertificate[];
  createdAt: string;
}

interface AcademyDatabase {
  students: StudentRecord[];
}

const DATA_DIR = path.join(process.cwd(), "data");
const ACADEMY_DB_PATH = path.join(DATA_DIR, "academy.json");

function getSessionSecret(): string {
  return process.env.ACADEMY_SECRET || process.env.CRM_ADMIN_PASSWORD || "jb-academy-secret-2026";
}

export function signStudentToken(studentId: string): string {
  const sig = crypto.createHmac("sha256", getSessionSecret()).update(studentId).digest("hex");
  return `${studentId}.${sig}`;
}

export function verifyStudentToken(token: string | undefined): string | null {
  if (!token || !token.includes(".")) return null;
  const [studentId, sig] = token.split(".");
  const expected = crypto.createHmac("sha256", getSessionSecret()).update(studentId).digest("hex");
  if (sig.length !== expected.length) return null;
  if (!crypto.timingSafeEqual(Buffer.from(sig), Buffer.from(expected))) return null;
  return studentId;
}

function getSeedAcademyDb(): AcademyDatabase {
  return {
    students: [
      {
        id: "ALU-1001",
        name: "Sofía Méndez (Demo Alumna)",
        email: "alumna@ejemplo.cl",
        accessKey: "JB-ALUMNA-2026",
        enrolledCourses: ["visagismo-compas-aureo", "microblading-metodo-winart"],
        completedLessons: {
          "visagismo-compas-aureo": ["vis-1", "vis-2", "vis-3"],
        },
        quizAttempts: {},
        certificates: [],
        createdAt: new Date().toISOString(),
      },
    ],
  };
}

export function readAcademyDb(): AcademyDatabase {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (!fs.existsSync(ACADEMY_DB_PATH)) {
    const seed = getSeedAcademyDb();
    fs.writeFileSync(ACADEMY_DB_PATH, JSON.stringify(seed, null, 2), "utf-8");
    return seed;
  }
  try {
    return JSON.parse(fs.readFileSync(ACADEMY_DB_PATH, "utf-8")) as AcademyDatabase;
  } catch {
    const seed = getSeedAcademyDb();
    fs.writeFileSync(ACADEMY_DB_PATH, JSON.stringify(seed, null, 2), "utf-8");
    return seed;
  }
}

export function writeAcademyDb(db: AcademyDatabase): void {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  fs.writeFileSync(ACADEMY_DB_PATH, JSON.stringify(db, null, 2), "utf-8");
}

export function findCertificateByCode(code: string): StudentCertificate | null {
  const db = readAcademyDb();
  for (const s of db.students) {
    const found = s.certificates.find((c) => c.code.toUpperCase() === code.toUpperCase());
    if (found) return found;
  }
  return null;
}
