import { NextResponse } from "next/server";
import { z } from "zod";
import { getDb } from "@/lib/db";
import { ensureSeeded } from "@/lib/seed";
import {
  mapAdminRow,
  recordAuditLog,
  setAdminSessionCookie,
  verifyPassword,
} from "@/lib/auth";

const loginSchema = z.object({
  email: z.string().trim().email(),
  password: z.string().min(4),
});

export async function POST(request: Request) {
  try {
    ensureSeeded();
    const body = await request.json();
    const parsed = loginSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid credentials format" },
        { status: 400 }
      );
    }

    const db = getDb();
    const row = db
      .prepare("SELECT * FROM admins WHERE email = ?")
      .get(parsed.data.email.toLowerCase()) as
      | Record<string, unknown>
      | undefined;

    if (
      !row ||
      Number(row.is_active) !== 1 ||
      !verifyPassword(parsed.data.password, String(row.password_hash))
    ) {
      recordAuditLog({
        adminEmail: parsed.data.email.toLowerCase(),
        action: "LOGIN_FAILED",
        entity: "auth",
        ipAddress:
          request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || null,
      });
      return NextResponse.json(
        { error: "Identifiants invalides ou compte désactivé." },
        { status: 401 }
      );
    }

    const admin = mapAdminRow(row);
    const now = new Date().toISOString();
    db.prepare("UPDATE admins SET last_login_at = ? WHERE id = ?").run(
      now,
      admin.id
    );

    await setAdminSessionCookie(admin.id);

    recordAuditLog({
      adminId: admin.id,
      adminEmail: admin.email,
      action: "LOGIN_SUCCESS",
      entity: "auth",
      ipAddress:
        request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || null,
    });

    return NextResponse.json({ admin });
  } catch {
    return NextResponse.json({ error: "Login error" }, { status: 500 });
  }
}
