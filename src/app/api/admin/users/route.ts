import crypto from "node:crypto";
import { NextResponse } from "next/server";
import { z } from "zod";
import { getDb } from "@/lib/db";
import { getAdmins, getAuditLogs } from "@/lib/site-data";
import { hashPassword, recordAuditLog } from "@/lib/auth";
import { requireAdminApi } from "@/lib/admin-api";

const createAdminSchema = z.object({
  email: z.string().trim().email(),
  name: z.string().trim().min(2).max(120),
  password: z.string().min(8).max(128),
  role: z.enum(["super_admin", "admin", "editor"]),
  permissions: z.array(
    z.enum([
      "dashboard",
      "activities",
      "services",
      "products",
      "requests",
      "content",
      "admins",
    ])
  ),
  isActive: z.boolean().default(true),
});

const updateAdminSchema = z.object({
  id: z.string().min(1),
  name: z.string().trim().min(2).max(120),
  role: z.enum(["super_admin", "admin", "editor"]),
  permissions: z.array(
    z.enum([
      "dashboard",
      "activities",
      "services",
      "products",
      "requests",
      "content",
      "admins",
    ])
  ),
  isActive: z.boolean(),
  newPassword: z.string().min(8).max(128).optional().or(z.literal("")),
});

export async function GET() {
  const auth = await requireAdminApi("admins");
  if ("error" in auth) return auth.error;
  return NextResponse.json({
    admins: getAdmins(),
    auditLogs: getAuditLogs(60),
  });
}

export async function POST(request: Request) {
  const auth = await requireAdminApi("admins");
  if ("error" in auth) return auth.error;

  const body = await request.json();
  const parsed = createAdminSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid admin data" }, { status: 400 });
  }

  const d = parsed.data;
  const db = getDb();
  const existing = db
    .prepare("SELECT id FROM admins WHERE email = ?")
    .get(d.email.toLowerCase());
  if (existing) {
    return NextResponse.json(
      { error: "Email already exists" },
      { status: 409 }
    );
  }

  const id = crypto.randomUUID();
  const now = new Date().toISOString();

  db.prepare(
    `INSERT INTO admins (id, email, name, password_hash, role, permissions, is_active, created_at, updated_at)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`
  ).run(
    id,
    d.email.toLowerCase(),
    d.name,
    hashPassword(d.password),
    d.role,
    JSON.stringify(d.permissions),
    d.isActive ? 1 : 0,
    now,
    now
  );

  recordAuditLog({
    adminId: auth.admin.id,
    adminEmail: auth.admin.email,
    action: "CREATE_ADMIN",
    entity: "admins",
    entityId: id,
    details: `${d.email} (${d.role})`,
  });

  return NextResponse.json(
    { admins: getAdmins(), auditLogs: getAuditLogs(60) },
    { status: 201 }
  );
}

export async function PATCH(request: Request) {
  const auth = await requireAdminApi("admins");
  if ("error" in auth) return auth.error;

  const body = await request.json();
  const parsed = updateAdminSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid admin update" }, { status: 400 });
  }

  const d = parsed.data;
  // Prevent self-deactivation
  if (d.id === auth.admin.id && !d.isActive) {
    return NextResponse.json(
      { error: "Cannot deactivate your own active account" },
      { status: 400 }
    );
  }

  const db = getDb();
  const now = new Date().toISOString();

  if (d.newPassword && d.newPassword.length >= 8) {
    db.prepare(
      `UPDATE admins SET name = ?, role = ?, permissions = ?, is_active = ?, password_hash = ?, updated_at = ? WHERE id = ?`
    ).run(
      d.name,
      d.role,
      JSON.stringify(d.permissions),
      d.isActive ? 1 : 0,
      hashPassword(d.newPassword),
      now,
      d.id
    );
  } else {
    db.prepare(
      `UPDATE admins SET name = ?, role = ?, permissions = ?, is_active = ?, updated_at = ? WHERE id = ?`
    ).run(
      d.name,
      d.role,
      JSON.stringify(d.permissions),
      d.isActive ? 1 : 0,
      now,
      d.id
    );
  }

  recordAuditLog({
    adminId: auth.admin.id,
    adminEmail: auth.admin.email,
    action: "UPDATE_ADMIN",
    entity: "admins",
    entityId: d.id,
    details: `${d.name} (${d.role}, active=${d.isActive})`,
  });

  return NextResponse.json({
    admins: getAdmins(),
    auditLogs: getAuditLogs(60),
  });
}
