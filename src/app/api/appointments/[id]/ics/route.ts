import { NextRequest, NextResponse } from "next/server";
import { readCrmDb } from "@/lib/crm-store";
import { buildIcsContent } from "@/lib/notifications";

export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const db = readCrmDb();
  const appt = db.appointments.find((a) => a.id === id);

  if (!appt) {
    return NextResponse.json({ error: "Cita no encontrada" }, { status: 404 });
  }

  const ics = buildIcsContent(appt);
  return new NextResponse(ics, {
    status: 200,
    headers: {
      "Content-Type": "text/calendar; charset=utf-8",
      "Content-Disposition": `attachment; filename="cita-${appt.id}-jacqueline-barraza.ics"`,
    },
  });
}
