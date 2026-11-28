import { NextRequest, NextResponse } from "next/server";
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

function isAuthorized(req: NextRequest): boolean {
  const expected = process.env.CRM_ADMIN_PASSWORD || "jb2026master";
  return req.headers.get("x-admin-password") === expected;
}

export async function PATCH(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  if (!isAuthorized(req)) {
    return NextResponse.json({ error: "No autorizado" }, { status: 401 });
  }

  const { id } = await params;
  const body = await req.json();
  const nextStatus = body.status as AppointmentStatus | undefined;
  const notes = body.notes as string | undefined;

  const db = readCrmDb();
  const idx = db.appointments.findIndex((a) => a.id === id);
  if (idx === -1) {
    return NextResponse.json({ error: "Cita no encontrada" }, { status: 404 });
  }

  const appt = db.appointments[idx];
  if (nextStatus) appt.status = nextStatus;
  if (typeof notes === "string") appt.notes = notes;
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
