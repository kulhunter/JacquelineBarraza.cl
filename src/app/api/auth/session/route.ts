import { NextRequest, NextResponse } from "next/server";
import { signAdminToken, verifyAdminToken, verifyUserCredentials, readUsers } from "@/lib/auth-rbac";

const COOKIE_NAME = "jb_admin_session";

export async function GET(req: NextRequest) {
  const token = req.cookies.get(COOKIE_NAME)?.value;
  const verified = verifyAdminToken(token);
  if (!verified) {
    return NextResponse.json({ authenticated: false }, { status: 401 });
  }
  const users = readUsers();
  const user = users.find((u) => u.id === verified.userId);
  if (!user) {
    return NextResponse.json({ authenticated: false }, { status: 401 });
  }

  return NextResponse.json({
    authenticated: true,
    user: {
      id: user.id,
      name: user.name,
      username: user.username,
      role: user.role,
    },
  });
}

export async function POST(req: NextRequest) {
  try {
    const { username, password } = await req.json();
    if (!username || !password) {
      return NextResponse.json({ error: "Ingresa usuario y contraseña" }, { status: 400 });
    }

    const user = verifyUserCredentials(username, password);
    if (!user) {
      return NextResponse.json({ error: "Credenciales inválidas" }, { status: 401 });
    }

    const token = signAdminToken(user);
    const res = NextResponse.json({
      ok: true,
      user: {
        id: user.id,
        name: user.name,
        username: user.username,
        role: user.role,
      },
    });

    res.cookies.set(COOKIE_NAME, token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 24 * 7, // 7 días
    });

    return res;
  } catch {
    return NextResponse.json({ error: "Error de servidor" }, { status: 500 });
  }
}

export async function DELETE() {
  const res = NextResponse.json({ ok: true });
  res.cookies.delete(COOKIE_NAME);
  return res;
}
