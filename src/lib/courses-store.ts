import fs from "fs";
import path from "path";
import { ACADEMY_COURSES as DEFAULT_COURSES, AcademyCourse } from "./academy-data";

const DATA_DIR = path.join(process.cwd(), "data");
const COURSES_PATH = path.join(DATA_DIR, "courses.json");

export function readDynamicCourses(): AcademyCourse[] {
  if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });
  if (!fs.existsSync(COURSES_PATH)) {
    fs.writeFileSync(COURSES_PATH, JSON.stringify(DEFAULT_COURSES, null, 2), "utf-8");
    return DEFAULT_COURSES;
  }
  try {
    return JSON.parse(fs.readFileSync(COURSES_PATH, "utf-8"));
  } catch {
    return DEFAULT_COURSES;
  }
}

export function writeDynamicCourses(courses: AcademyCourse[]): void {
  if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });
  fs.writeFileSync(COURSES_PATH, JSON.stringify(courses, null, 2), "utf-8");
}
