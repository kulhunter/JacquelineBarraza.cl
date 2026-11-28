import fs from "fs";
import path from "path";
import crypto from "crypto";

export type UserRole = "ADMIN" | "SPECIALIST"; // ADMIN = Admin General, SPECIALIST = Jacqueline Barraza

export interface SystemUser {
  id: string;
  name: string;
  username: string;
  role: UserRole;
  passwordHash: string;
}

export interface CrmConfig {
  bankName: string;
  accountType: string;
  accountNumber: string;
  rut: string;
  holder: string;
  email: string;
  defaultDepositClp: number;
}

const DATA_DIR = path.join(process.cwd(), "data");
const USERS_PATH = path.join(DATA_DIR, "users.json");
const CONFIG_PATH = path.join(DATA_DIR, "config.json");

function hashPassword(pwd: string): string {
  return crypto.createHash("sha256").update(pwd).digest("hex");
}

function getSeedUsers(): SystemUser[] {
  return [
    {
      id: "usr-admin",
      name: "Administrador del Sistema",
      username: "admin",
      role: "ADMIN",
      passwordHash: hashPassword(process.env.INITIAL_ADMIN_PASSWORD || "admin2026!"),
    },
    {
      id: "usr-jacqueline",
      name: "Jacqueline Barraza",
      username: "jacqueline",
      role: "SPECIALIST",
      passwordHash: hashPassword(process.env.INITIAL_SPECIALIST_PASSWORD || "jbmaster2026!"),
    },
  ];
}

export function readUsers(): SystemUser[] {
  if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });
  if (!fs.existsSync(USERS_PATH)) {
    const seed = getSeedUsers();
    fs.writeFileSync(USERS_PATH, JSON.stringify(seed, null, 2), "utf-8");
    return seed;
  }
  try {
    return JSON.parse(fs.readFileSync(USERS_PATH, "utf-8"));
  } catch {
    return getSeedUsers();
  }
}

export function writeUsers(users: SystemUser[]): void {
  if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });
  fs.writeFileSync(USERS_PATH, JSON.stringify(users, null, 2), "utf-8");
}

export function verifyUserCredentials(username: string, passwordPlain: string): SystemUser | null {
  const users = readUsers();
  const inputHash = hashPassword(passwordPlain);
  const found = users.find((u) => u.username.toLowerCase() === username.toLowerCase().trim());
  if (found && found.passwordHash === inputHash) {
    return found;
  }
  return null;
}

export function signAdminToken(user: SystemUser): string {
  const secret = process.env.AUTH_SECRET || "jb-secret-key-prod-994";
  const payload = `${user.id}:${user.role}:${Date.now()}`;
  const sig = crypto.createHmac("sha256", secret).update(payload).digest("hex");
  return `${Buffer.from(payload).toString("base64")}.${sig}`;
}

export function verifyAdminToken(token: string | undefined): { userId: string; role: UserRole } | null {
  if (!token || !token.includes(".")) return null;
  const secret = process.env.AUTH_SECRET || "jb-secret-key-prod-994";
  const [b64, sig] = token.split(".");
  const payload = Buffer.from(b64, "base64").toString("utf-8");
  const expectedSig = crypto.createHmac("sha256", secret).update(payload).digest("hex");
  if (sig !== expectedSig) return null;
  const [userId, role] = payload.split(":");
  return { userId, role: role as UserRole };
}

export function readCrmConfig(): CrmConfig {
  const def: CrmConfig = {
    bankName: "Banco de Chile",
    accountType: "Cuenta Corriente",
    accountNumber: "00-000-00000-00",
    rut: "12.345.678-9",
    holder: "Jacqueline Barraza Ibacache",
    email: "pagos@jacquelinebarraza.cl",
    defaultDepositClp: 30000,
  };
  if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });
  if (!fs.existsSync(CONFIG_PATH)) {
    fs.writeFileSync(CONFIG_PATH, JSON.stringify(def, null, 2), "utf-8");
    return def;
  }
  try {
    return JSON.parse(fs.readFileSync(CONFIG_PATH, "utf-8"));
  } catch {
    return def;
  }
}

export function writeCrmConfig(cfg: CrmConfig): void {
  if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });
  fs.writeFileSync(CONFIG_PATH, JSON.stringify(cfg, null, 2), "utf-8");
}
