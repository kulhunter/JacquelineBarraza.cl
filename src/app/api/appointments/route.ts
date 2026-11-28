import { NextRequest, NextResponse } from "next/server";
import fs from "fs";
import path from "path";
import {
  AppointmentRecord,
  SedeType,
  buildClientToJacquelineWhatsAppUrl,
  calculateRetouchDates,
  getBookedSlots,
  readCrmDb,
  writeCrmDb,
} from "@/lib/crm-store";

function isAuthorized(req: NextRequest): boolean {
  const expected = process.env.CRM_ADMIN_PASSWORD || "jb2026master";
  const provided = req.headers.get("x-admin-password");
  return provided === expected;
}

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const date = searchParams.get("date");
  const sede = searchParams.get("sede") as SedeType | null;

  if (date && sede) {
    const bookedSlots = getBookedSlots(date, sede);
    return NextResponse.json({ bookedSlots });
  }

  if (!isAuthorized(req)) {
    return NextResponse.json({ error: "No autorizado" }, { status: 401 });
  }

  const db = readCrmDb();
  return NextResponse.json({
    appointments: db.appointments,
    automationLogs: db.automationLogs,
  });
}

export async function POST(req: NextRequest) {
  try {
    const contentType = req.headers.get("content-type") || "";
    const originUrl = req.nextUrl.origin;

    let clientName = "";
    let clientPhone = "";
    let clientEmail = "";
    let birthDate = "";
    let sede: SedeType = "Providencia, Santiago";
    let serviceSlug = "microblading";
    let date = "";
    let time = "";
    let hasPreviousProcedure = false;
    let previousDetails = "";
    let referencePhotoUrl = "/images/trabajo-cejas-1.jpg";
    let initialStatus: AppointmentRecord["status"] = "PENDIENTE_APROBACION";
    let notes = "";

    const id = `JB-${Math.floor(1000 + Math.random() * 9000)}`;

    if (contentType.includes("multipart/form-data")) {
      const formData = await req.formData();
      clientName = String(formData.get("clientName") || "").trim();
      clientPhone = String(formData.get("clientPhone") || "").trim();
      clientEmail = String(formData.get("clientEmail") || "").trim();
      birthDate = String(formData.get("birthDate") || "").trim();
      sede = (String(formData.get("sede") || "Providencia, Santiago") as SedeType);
      serviceSlug = String(formData.get("serviceSlug") || "microblading").trim();
      date = String(formData.get("date") || "").trim();
      time = String(formData.get("time") || "").trim();
      hasPreviousProcedure = formData.get("hasPreviousProcedure") === "true";
      previousDetails = String(formData.get("previousDetails") || "").trim();

      const photoFile = formData.get("referencePhoto");
      if (photoFile && photoFile instanceof File && photoFile.size > 0) {
        const uploadsDir = path.join(process.cwd(), "public", "uploads");
        if (!fs.existsSync(uploadsDir)) {
          fs.mkdirSync(uploadsDir, { recursive: true });
        }
        const ext = path.extname(photoFile.name) || ".jpg";
        const safeName = `${id}-${Date.now()}${ext.replace(/[^a-zA-Z0-9.]/g, "")}`;
        const buffer = Buffer.from(await photoFile.arrayBuffer());
        fs.writeFileSync(path.join(uploadsDir, safeName), buffer);
        referencePhotoUrl = `/uploads/${safeName}`;
      }
    } else {
      const body = await req.json();
      clientName = String(body.clientName || "").trim();
      clientPhone = String(body.clientPhone || "").trim();
      clientEmail = String(body.clientEmail || "").trim();
      birthDate = String(body.birthDate || "").trim();
      sede = (body.sede || "Providencia, Santiago") as SedeType;
      serviceSlug = String(body.serviceSlug || "microblading").trim();
      date = String(body.date || "").trim();
      time = String(body.time || "").trim();
      hasPreviousProcedure = Boolean(body.hasPreviousProcedure);
      previousDetails = String(body.previousDetails || "").trim();
      notes = String(body.notes || "").trim();
      if (isAuthorized(req) && body.status) {
        initialStatus = body.status;
      }
    }

    if (!clientName || !clientPhone || !clientEmail || !date || !time) {
      return NextResponse.json(
        { error: "Faltan campos obligatorios (nombre, teléfono, correo, fecha u hora)." },
        { status: 400 }
      );
    }

    const db = readCrmDb();
    const conflict = db.appointments.some(
      (a) => a.date === date && a.sede === sede && a.time === time && a.status !== "CANCELADA"
    );
    if (conflict) {
      return NextResponse.json(
        { error: "Ese bloque horario ya fue tomado. Por favor elige otro." },
        { status: 409 }
      );
    }

    const retouch = calculateRetouchDates(serviceSlug, date);

    const record: AppointmentRecord = {
      id,
      clientName,
      clientPhone,
      clientEmail,
      birthDate: birthDate || "1995-01-01",
      sede,
      serviceSlug: retouch.service.slug,
      serviceName: retouch.service.name,
      date,
      time,
      hasPreviousProcedure,
      previousDetails: hasPreviousProcedure ? previousDetails || "Sí, sin detalle adicional" : "No",
      referencePhotoUrl,
      status: initialStatus,
      depositAmount: retouch.service.depositClp,
      retouchDays: retouch.retouchDays,
      reminderLeadDays: retouch.reminderLeadDays,
      retouchDueDate: retouch.retouchDueDate,
      retouchReminderDate: retouch.retouchReminderDate,
      notes,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    db.appointments.unshift(record);
    writeCrmDb(db);

    const whatsappUrl = buildClientToJacquelineWhatsAppUrl(record, originUrl);

    return NextResponse.json({ appointment: record, whatsappUrl }, { status: 201 });
  } catch (err) {
    console.error("Error creating appointment:", err);
    return NextResponse.json({ error: "Error interno al crear la reserva." }, { status: 500 });
  }
}
