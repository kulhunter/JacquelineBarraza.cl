import { AppointmentRecord, AutomationLog } from "./crm-store";
import { SITE_CONFIG } from "./site-data";

export function getBankDetails() {
  return {
    bankName: process.env.BANK_NAME || "Banco de Chile",
    accountType: process.env.BANK_ACCOUNT_TYPE || "Cuenta Corriente",
    accountNumber: process.env.BANK_ACCOUNT_NUMBER || "Por confirmar vía WhatsApp",
    rut: process.env.BANK_RUT || "Por confirmar",
    holder: process.env.BANK_HOLDER || "Jacqueline Barraza Ibacache",
    email: process.env.BANK_EMAIL || "pagos@jacquelinebarraza.cl",
    depositClp: Number(process.env.DEPOSIT_AMOUNT_CLP || 30000),
  };
}

export function buildGoogleCalendarUrl(appt: AppointmentRecord): string {
  const startClean = `${appt.date.replace(/-/g, "")}T${appt.time.replace(":", "")}00`;
  const [hh, mm] = appt.time.split(":").map(Number);
  const endHour = String((hh + 2) % 24).padStart(2, "0");
  const endClean = `${appt.date.replace(/-/g, "")}T${endHour}${String(mm).padStart(2, "0")}00`;

  const location =
    appt.sede === "Providencia, Santiago"
      ? SITE_CONFIG.providenciaAddress
      : SITE_CONFIG.antofagastaAddress;

  const details = `Cita confirmada con Jacqueline Barraza (${appt.serviceName}). Código: ${appt.id}. Contacto: ${SITE_CONFIG.phoneDisplay}`;

  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: `Cita ${appt.serviceName} - Jacqueline Barraza`,
    dates: `${startClean}/${endClean}`,
    details,
    location,
    ctz: "America/Santiago",
  });

  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

export function buildIcsContent(appt: AppointmentRecord): string {
  const startClean = `${appt.date.replace(/-/g, "")}T${appt.time.replace(":", "")}00`;
  const [hh, mm] = appt.time.split(":").map(Number);
  const endHour = String((hh + 2) % 24).padStart(2, "0");
  const endClean = `${appt.date.replace(/-/g, "")}T${endHour}${String(mm).padStart(2, "0")}00`;

  const location =
    appt.sede === "Providencia, Santiago"
      ? SITE_CONFIG.providenciaAddress
      : SITE_CONFIG.antofagastaAddress;

  return [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Jacqueline Barraza Studio//CRM//ES",
    "CALSCALE:GREGORIAN",
    "BEGIN:VEVENT",
    `UID:${appt.id}@jacquelinebarraza.cl`,
    `DTSTAMP:${new Date().toISOString().replace(/[-:]/g, "").split(".")[0]}Z`,
    `DTSTART;TZID=America/Santiago:${startClean}`,
    `DTEND;TZID=America/Santiago:${endClean}`,
    `SUMMARY:Cita ${appt.serviceName} - Jacqueline Barraza`,
    `DESCRIPTION:Tu hora en Jacqueline Barraza Studio está confirmada. Servicio: ${appt.serviceName}. ID: ${appt.id}.`,
    `LOCATION:${location}`,
    "STATUS:CONFIRMED",
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");
}

function normalizePhoneForWa(phone: string): string {
  const digits = phone.replace(/\D/g, "");
  if (digits.startsWith("56")) return digits;
  if (digits.length === 9) return `56${digits}`;
  return digits;
}

export function buildWhatsAppToClientUrl(phone: string, text: string): string {
  return `https://wa.me/${normalizePhoneForWa(phone)}?text=${encodeURIComponent(text)}`;
}

export function getTransferMessageText(appt: AppointmentRecord): string {
  const bank = getBankDetails();
  const amountFormatted = new Intl.NumberFormat("es-CL").format(appt.depositAmount || bank.depositClp);
  return [
    `Hola ${appt.clientName} ✨`,
    `Tu solicitud de hora para *${appt.serviceName}* el *${appt.date} a las ${appt.time} hrs* (${appt.sede}) fue *PRE-APROBADA* por Jacqueline Barraza.`,
    ``,
    `Para confirmar tu reserva, realiza el abono de *$${amountFormatted} CLP* a:`,
    `• Banco: ${bank.bankName}`,
    `• Tipo: ${bank.accountType}`,
    `• N° Cuenta: ${bank.accountNumber}`,
    `• RUT: ${bank.rut}`,
    `• Titular: ${bank.holder}`,
    `• Correo: ${bank.email}`,
    ``,
    `Envíanos tu comprobante por este mismo WhatsApp para bloquear definitivamente tu hora 📅`,
  ].join("\n");
}

export function getConfirmedMessageText(appt: AppointmentRecord, originUrl: string): string {
  const location =
    appt.sede === "Providencia, Santiago"
      ? SITE_CONFIG.providenciaAddress
      : SITE_CONFIG.antofagastaAddress;
  const gcalUrl = buildGoogleCalendarUrl(appt);
  const icsUrl = `${originUrl}/api/appointments/${appt.id}/ics`;

  return [
    `¡Tu hora está *CONFIRMADA*, ${appt.clientName}! 🎉✨`,
    ``,
    `💎 *Servicio:* ${appt.serviceName}`,
    `📅 *Fecha y Hora:* ${appt.date} a las ${appt.time} hrs`,
    `📍 *Ubicación:* ${location}`,
    ``,
    `Agrega tu cita a tu calendario aquí:`,
    `• Google Calendar: ${gcalUrl}`,
    `• iPhone / Outlook (.ics): ${icsUrl}`,
    ``,
    `¡Te esperamos en Jacqueline Barraza Studio!`,
  ].join("\n");
}

export function getRetouchReminderText(appt: AppointmentRecord): string {
  return [
    `Hola ${appt.clientName} 💖`,
    `Te recordamos desde *Jacqueline Barraza Studio* que *EN ${appt.reminderLeadDays} DÍAS DEBES HACER TU RETOQUE* de *${appt.serviceName}* (fecha ideal: ${appt.retouchDueDate}).`,
    ``,
    `Agenda tu sesión de perfeccionamiento aquí: ${SITE_CONFIG.domain}/agendar`,
  ].join("\n");
}

export function getBirthdayPromoText(appt: AppointmentRecord): string {
  return [
    `¡Feliz Cumpleaños, ${appt.clientName}! 🎂✨`,
    `En *Jacqueline Barraza Studio* queremos celebrarte con un *20% DE DESCUENTO* en cualquiera de nuestros servicios de micropigmentación, microblading, microlabial o spa de cejas.`,
    ``,
    `Usa tu código *CUMPLEJB20* al agendar en ${SITE_CONFIG.domain}/agendar`,
  ].join("\n");
}

export async function dispatchEmailIfConfigured(params: {
  to: string;
  subject: string;
  text: string;
  icsAttachment?: { filename: string; content: string };
}): Promise<boolean> {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey || !params.to) return false;

  try {
    const body: Record<string, unknown> = {
      from: process.env.EMAIL_FROM || "Jacqueline Barraza Studio <citas@jacquelinebarraza.cl>",
      to: [params.to],
      subject: params.subject,
      text: params.text,
    };
    if (params.icsAttachment) {
      body.attachments = [
        {
          filename: params.icsAttachment.filename,
          content: Buffer.from(params.icsAttachment.content).toString("base64"),
        },
      ];
    }

    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(body),
    });
    return res.ok;
  } catch {
    return false;
  }
}

export function createLogEntry(
  appt: AppointmentRecord,
  type: AutomationLog["type"],
  channel: AutomationLog["channel"],
  messagePreview: string
): AutomationLog {
  return {
    id: `LOG-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
    appointmentId: appt.id,
    clientName: appt.clientName,
    type,
    channel,
    recipient: `${appt.clientEmail} / ${appt.clientPhone}`,
    messagePreview,
    sentAt: new Date().toISOString(),
  };
}
