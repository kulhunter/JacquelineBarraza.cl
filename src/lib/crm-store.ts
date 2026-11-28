import fs from "fs";
import path from "path";
import { SERVICES, SITE_CONFIG } from "./site-data";

export type AppointmentStatus =
  | "PENDIENTE_APROBACION"
  | "ESPERANDO_ABONO"
  | "CONFIRMADA"
  | "COMPLETADA"
  | "CANCELADA";

export type SedeType = "Providencia, Santiago" | "Antofagasta";

export interface AppointmentRecord {
  id: string;
  clientName: string;
  clientPhone: string;
  clientEmail: string;
  birthDate: string; // YYYY-MM-DD
  sede: SedeType;
  serviceSlug: string;
  serviceName: string;
  date: string; // YYYY-MM-DD
  time: string; // HH:mm
  hasPreviousProcedure: boolean;
  previousDetails: string;
  referencePhotoUrl: string;
  status: AppointmentStatus;
  depositAmount: number;
  retouchDays: number;
  reminderLeadDays: number;
  retouchDueDate: string; // YYYY-MM-DD
  retouchReminderDate: string; // YYYY-MM-DD
  retouchReminderSentAt?: string;
  birthdayPromoSentYear?: number;
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

export interface AutomationLog {
  id: string;
  appointmentId: string;
  clientName: string;
  type: "PRE_APROBACION_ABONO" | "CONFIRMACION_CALENDARIO" | "RECORDATORIO_RETOQUE" | "CUMPLEANOS_20_OFF";
  channel: "EMAIL" | "WHATSAPP_LINK" | "EMAIL+WHATSAPP";
  recipient: string;
  messagePreview: string;
  sentAt: string;
}

interface CrmDatabase {
  appointments: AppointmentRecord[];
  automationLogs: AutomationLog[];
}

const DATA_DIR = path.join(process.cwd(), "data");
const DB_PATH = path.join(DATA_DIR, "crm.json");

export function addDays(dateStr: string, days: number): string {
  const [y, m, d] = dateStr.split("-").map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d));
  dt.setUTCDate(dt.getUTCDate() + days);
  return dt.toISOString().slice(0, 10);
}

export function todayIsoChile(): string {
  const now = new Date();
  const chile = new Date(now.toLocaleString("en-US", { timeZone: "America/Santiago" }));
  const y = chile.getFullYear();
  const m = String(chile.getMonth() + 1).padStart(2, "0");
  const d = String(chile.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export function calculateRetouchDates(serviceSlug: string, appointmentDate: string) {
  const service = SERVICES.find((s) => s.slug === serviceSlug) || SERVICES[0];
  const retouchDueDate = addDays(appointmentDate, service.retouchDays);
  const retouchReminderDate = addDays(
    appointmentDate,
    Math.max(1, service.retouchDays - service.reminderLeadDays)
  );
  return {
    service,
    retouchDays: service.retouchDays,
    reminderLeadDays: service.reminderLeadDays,
    retouchDueDate,
    retouchReminderDate,
  };
}

function getSeedDatabase(): CrmDatabase {
  const today = todayIsoChile();
  const twentyDaysAgo = addDays(today, -20);
  const tomorrow = addDays(today, 1);
  const inThreeDays = addDays(today, 3);
  const [, mm, dd] = today.split("-");

  const sample1 = calculateRetouchDates("microblading", twentyDaysAgo);
  const sample2 = calculateRetouchDates("hair-strokes", tomorrow);
  const sample3 = calculateRetouchDates("microlabial", inThreeDays);

  return {
    appointments: [
      {
        id: "JB-1001",
        clientName: "Camila Valenzuela",
        clientPhone: "+56987654321",
        clientEmail: "camila.valenzuela@ejemplo.cl",
        birthDate: `1993-${mm}-${dd}`, // Hoy es su cumpleaños para demostrar el 20% OFF
        sede: "Providencia, Santiago",
        serviceSlug: "microblading",
        serviceName: sample1.service.name,
        date: twentyDaysAgo,
        time: "11:00",
        hasPreviousProcedure: false,
        previousDetails: "Sin procedimientos previos",
        referencePhotoUrl: "/images/trabajo-cejas-1.jpg",
        status: "COMPLETADA",
        depositAmount: 30000,
        retouchDays: sample1.retouchDays,
        reminderLeadDays: sample1.reminderLeadDays,
        retouchDueDate: sample1.retouchDueDate,
        retouchReminderDate: sample1.retouchReminderDate,
        notes: "Retoque toca en 10 días (Día 20 desde su atención).",
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      },
      {
        id: "JB-1002",
        clientName: "Valentina Rojas",
        clientPhone: "+56991234567",
        clientEmail: "valentina.rojas@ejemplo.cl",
        birthDate: "1990-05-14",
        sede: "Providencia, Santiago",
        serviceSlug: "hair-strokes",
        serviceName: sample2.service.name,
        date: tomorrow,
        time: "15:00",
        hasPreviousProcedure: false,
        previousDetails: "Piel mixta, busca efecto natural",
        referencePhotoUrl: "/images/trabajo-cejas-2.jpg",
        status: "PENDIENTE_APROBACION",
        depositAmount: 30000,
        retouchDays: sample2.retouchDays,
        reminderLeadDays: sample2.reminderLeadDays,
        retouchDueDate: sample2.retouchDueDate,
        retouchReminderDate: sample2.retouchReminderDate,
        notes: "Pendiente de revisión de foto por Jacqueline.",
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      },
      {
        id: "JB-1003",
        clientName: "Francisca Araya",
        clientPhone: "+56977665544",
        clientEmail: "francisca.araya@ejemplo.cl",
        birthDate: "1988-09-22",
        sede: "Antofagasta",
        serviceSlug: "microlabial",
        serviceName: sample3.service.name,
        date: inThreeDays,
        time: "10:00",
        hasPreviousProcedure: true,
        previousDetails: "Tuvo delineado labial hace 4 años, muy tenue",
        referencePhotoUrl: "/images/trabajo-cejas-3.jpg",
        status: "ESPERANDO_ABONO",
        depositAmount: 30000,
        retouchDays: sample3.retouchDays,
        reminderLeadDays: sample3.reminderLeadDays,
        retouchDueDate: sample3.retouchDueDate,
        retouchReminderDate: sample3.retouchReminderDate,
        notes: "Aprobada, esperando comprobante de transferencia.",
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      },
    ],
    automationLogs: [],
  };
}

export function readCrmDb(): CrmDatabase {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (!fs.existsSync(DB_PATH)) {
    const seed = getSeedDatabase();
    fs.writeFileSync(DB_PATH, JSON.stringify(seed, null, 2), "utf-8");
    return seed;
  }
  try {
    const raw = fs.readFileSync(DB_PATH, "utf-8");
    return JSON.parse(raw) as CrmDatabase;
  } catch {
    const seed = getSeedDatabase();
    fs.writeFileSync(DB_PATH, JSON.stringify(seed, null, 2), "utf-8");
    return seed;
  }
}

export function writeCrmDb(db: CrmDatabase): void {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  fs.writeFileSync(DB_PATH, JSON.stringify(db, null, 2), "utf-8");
}

export function getBookedSlots(date: string, sede: SedeType): string[] {
  const db = readCrmDb();
  return db.appointments
    .filter(
      (a) =>
        a.date === date &&
        a.sede === sede &&
        a.status !== "CANCELADA"
    )
    .map((a) => a.time);
}

export function buildClientToJacquelineWhatsAppUrl(appt: AppointmentRecord, originUrl: string): string {
  const photoFull = appt.referencePhotoUrl.startsWith("http")
    ? appt.referencePhotoUrl
    : `${originUrl}${appt.referencePhotoUrl}`;

  const msg = [
    `Hola Jacqueline ✨ Quiero solicitar una hora desde *jacquelinebarraza.cl*:`,
    ``,
    `👤 *Nombre:* ${appt.clientName}`,
    `📍 *Sede:* ${appt.sede}`,
    `💎 *Servicio:* ${appt.serviceName}`,
    `📅 *Fecha:* ${appt.date} a las ${appt.time} hrs`,
    `📱 *Teléfono:* ${appt.clientPhone}`,
    `📧 *Correo:* ${appt.clientEmail}`,
    `🎂 *Nacimiento:* ${appt.birthDate}`,
    `📝 *Servicio anterior:* ${appt.hasPreviousProcedure ? `Sí (${appt.previousDetails})` : "No"}`,
    `📸 *Foto de referencia:* ${photoFull}`,
    ``,
    `ID de solicitud: *${appt.id}*`,
  ].join("\n");

  return `${SITE_CONFIG.whatsappBase}?text=${encodeURIComponent(msg)}`;
}
