import { NextRequest, NextResponse } from "next/server";
import { verifyAdminToken, readCrmConfig, writeCrmConfig } from "@/lib/auth-rbac";

export async function GET(req: NextRequest) {
  const token = req.cookies.get("jb_admin_session")?.value;
  const auth = verifyAdminToken(token);
  if (!auth) {
    return NextResponse.json({ error: "No autorizado" }, { status: 401 });
  }
  const cfg = readCrmConfig();
  return NextResponse.json({ config: cfg });
}

export async function POST(req: NextRequest) {
  const token = req.cookies.get("jb_admin_session")?.value;
  const auth = verifyAdminToken(token);
  if (!auth || auth.role !== "ADMIN") {
    return NextResponse.json({ error: "Solo el Administrador General puede modificar la configuración" }, { status: 403 });
  }

  const body = await req.json();
  const current = readCrmConfig();

  const updated = {
    ...current,
    bankName: body.bankName || current.bankName,
    accountType: body.accountType || current.accountType,
    accountNumber: body.accountNumber || current.accountNumber,
    rut: body.rut || current.rut,
    holder: body.holder || current.holder,
    email: body.email || current.email,
    defaultDepositClp: Number(body.defaultDepositClp || current.defaultDepositClp),
  };

  writeCrmConfig(updated);
  return NextResponse.json({ ok: true, config: updated });
}
