import { NextRequest, NextResponse } from "next/server";
import { verifyAdminToken } from "@/lib/auth-rbac";
import { AppointmentStatus, readCrmDb, writeCrmDb } from "@/lib/crm-store";
import {
  buildGoogleCalendarUrl,
  buildIcsContent,
  buildWhatsAppToClientUrl,
  createLogEntry,
  dispatchEmailIfConfigured,
  getConfirmedMessageText,
  getTransferMessageText,
} from "@/lib/notifications";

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

  const db = readCrmDb();
  const idx = db.appointments.findIndex((a) => a.id === id);
  if (idx === -1) {
    return NextResponse.json({ error: "Cita no encontrada" }, { status: 404 });
  }

  const appt = db.appointments[idx];

  // Modificación de datos generales de la cita/clienta
  if (body.clientName !== undefined) appt.clientName = String(body.clientName).trim();
  if (body.clientPhone !== undefined) appt.clientPhone = String(body.clientPhone).trim();
  if (body.clientEmail !== undefined) appt.clientEmail = String(body.clientEmail).trim();
  if (body.date !== undefined) appt.date = String(body.date).trim();
  if (body.time !== undefined) appt.time = String(body.time).trim();
  if (body.sede !== undefined) appt.sede = body.sede;
  if (body.notes !== undefined) appt.notes = String(body.notes).trim();
  if (body.depositAmount !== undefined) appt.depositAmount = Number(body.depositAmount);

  const nextStatus = body.status as AppointmentStatus | undefined;
  if (nextStatus) appt.status = nextStatus;
  appt.updatedAt = new Date().toISOString();

  const originUrl = req.nextUrl.origin;
  let whatsappClientUrl: string | null = null;
  let googleCalendarUrl: string | null = null;
  let icsUrl: string | null = null;
  let notificationMessage: string | null = null;

  if (nextStatus === "ESPERANDO_ABONO") {
    const msg = getTransferMessageText(appt);
    notificationMessage = msg;
    whatsappClientUrl = buildWhatsAppToClientUrl(appt.clientPhone, msg);
    const emailSent = await dispatchEmailIfConfigured({
      to: appt.clientEmail,
      subject: `Pre-aprobación y datos de transferencia - ${appt.serviceName}`,
      text: msg,
    });
    db.automationLogs.unshift(
      createLogEntry(
        appt,
        "PRE_APROBACION_ABONO",
        emailSent ? "EMAIL+WHATSAPP" : "WHATSAPP_LINK",
        msg.slice(0, 140)
      )
    );
  } else if (nextStatus === "CONFIRMADA") {
    const msg = getConfirmedMessageText(appt, originUrl);
    notificationMessage = msg;
    whatsappClientUrl = buildWhatsAppToClientUrl(appt.clientPhone, msg);
    googleCalendarUrl = buildGoogleCalendarUrl(appt);
    icsUrl = `${originUrl}/api/appointments/${appt.id}/ics`;

    const icsContent = buildIcsContent(appt);
    const emailSent = await dispatchEmailIfConfigured({
      to: appt.clientEmail,
      subject: `¡Hora Confirmada! ${appt.serviceName} - Jacqueline Barraza`,
      text: msg,
      icsAttachment: {
        filename: `cita-${appt.id}.ics`,
        content: icsContent,
      },
    });
    db.automationLogs.unshift(
      createLogEntry(
        appt,
        "CONFIRMACION_CALENDARIO",
        emailSent ? "EMAIL+WHATSAPP" : "WHATSAPP_LINK",
        msg.slice(0, 140)
      )
    );
  }

  db.appointments[idx] = appt;
  writeCrmDb(db);

  return NextResponse.json({
    appointment: appt,
    whatsappClientUrl,
    googleCalendarUrl,
    icsUrl,
    notificationMessage,
  });
}

export async function DELETE(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const token = req.cookies.get("jb_admin_session")?.value;
  const auth = verifyAdminToken(token);
  if (!auth || auth.role !== "ADMIN") {
    return NextResponse.json({ error: "Solo un Administrador puede eliminar citas del historial" }, { status: 403 });
  }

  const { id } = await params;
  const db = readCrmDb();
  const idx = db.appointments.findIndex((a) => a.id === id);
  if (idx === -1) {
    return NextResponse.json({ error: "Cita no encontrada" }, { status: 404 });
  }

  db.appointments.splice(idx, 1);
  writeCrmDb(db);
  return NextResponse.json({ ok: true });
}
