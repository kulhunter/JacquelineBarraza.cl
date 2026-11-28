import { NextRequest, NextResponse } from "next/server";
import { readCrmDb, todayIsoChile, writeCrmDb } from "@/lib/crm-store";
import {
  buildWhatsAppToClientUrl,
  createLogEntry,
  dispatchEmailIfConfigured,
  getBirthdayPromoText,
  getRetouchReminderText,
} from "@/lib/notifications";

function isAuthorized(req: NextRequest): boolean {
  const expected = process.env.CRM_ADMIN_PASSWORD || "jb2026master";
  const cronSecret = process.env.CRON_SECRET;
  const headerPass = req.headers.get("x-admin-password");
  const authBearer = req.headers.get("authorization");
  if (headerPass === expected) return true;
  if (cronSecret && authBearer === `Bearer ${cronSecret}`) return true;
  return false;
}

export async function POST(req: NextRequest) {
  if (!isAuthorized(req)) {
    return NextResponse.json({ error: "No autorizado" }, { status: 401 });
  }

  const db = readCrmDb();
  const today = todayIsoChile();
  const [currentYearStr, todayMm, todayDd] = today.split("-");
  const currentYear = Number(currentYearStr);
  const todayMmDd = `${todayMm}-${todayDd}`;

  const whatsappActions: Array<{
    appointmentId: string;
    clientName: string;
    type: "RECORDATORIO_RETOQUE" | "CUMPLEANOS_20_OFF";
    whatsappUrl: string;
    message: string;
  }> = [];

  for (const appt of db.appointments) {
    if (appt.status === "CANCELADA") continue;

    // 1. Retouch reminder check
    if (
      (appt.status === "COMPLETADA" || appt.status === "CONFIRMADA") &&
      !appt.retouchReminderSentAt &&
      today >= appt.retouchReminderDate
    ) {
      const msg = getRetouchReminderText(appt);
      const waUrl = buildWhatsAppToClientUrl(appt.clientPhone, msg);
      const emailSent = await dispatchEmailIfConfigured({
        to: appt.clientEmail,
        subject: `En ${appt.reminderLeadDays} días debes hacer tu retoque - Jacqueline Barraza`,
        text: msg,
      });

      appt.retouchReminderSentAt = new Date().toISOString();
      db.automationLogs.unshift(
        createLogEntry(
          appt,
          "RECORDATORIO_RETOQUE",
          emailSent ? "EMAIL+WHATSAPP" : "WHATSAPP_LINK",
          msg.slice(0, 140)
        )
      );
      whatsappActions.push({
        appointmentId: appt.id,
        clientName: appt.clientName,
        type: "RECORDATORIO_RETOQUE",
        whatsappUrl: waUrl,
        message: msg,
      });
    }

    // 2. Birthday 20% OFF check
    if (appt.birthDate && appt.birthDate.slice(5, 10) === todayMmDd && appt.birthdayPromoSentYear !== currentYear) {
      const msg = getBirthdayPromoText(appt);
      const waUrl = buildWhatsAppToClientUrl(appt.clientPhone, msg);
      const emailSent = await dispatchEmailIfConfigured({
        to: appt.clientEmail,
        subject: `¡Feliz Cumpleaños ${appt.clientName}! 20% OFF en Jacqueline Barraza Studio`,
        text: msg,
      });

      appt.birthdayPromoSentYear = currentYear;
      db.automationLogs.unshift(
        createLogEntry(
          appt,
          "CUMPLEANOS_20_OFF",
          emailSent ? "EMAIL+WHATSAPP" : "WHATSAPP_LINK",
          msg.slice(0, 140)
        )
      );
      whatsappActions.push({
        appointmentId: appt.id,
        clientName: appt.clientName,
        type: "CUMPLEANOS_20_OFF",
        whatsappUrl: waUrl,
        message: msg,
      });
    }
  }

  writeCrmDb(db);

  return NextResponse.json({
    checkedDate: today,
    triggeredCount: whatsappActions.length,
    whatsappActions,
  });
}
