import "server-only";
import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { cookies } from "next/headers";
import { getDb } from "./db";
import type { AdminPermission, AdminRole, AdminUser } from "@/types";

const COOKIE_NAME = "jcg_admin_session";
const SESSION_TTL_MS = 1000 * 60 * 60 * 12; // 12 hours

const globalForSecret = globalThis as unknown as { __jcgSecret?: string };

function getSessionSecret(): string {
  const envSecret = process.env.ADMIN_SESSION_SECRET;
  if (envSecret && envSecret.length >= 16) {
    return envSecret;
  }
  if (globalForSecret.__jcgSecret) {
    return globalForSecret.__jcgSecret;
  }
  const secretPath = process.env.VERCEL
    ? "/tmp/.session-secret"
    : path.join(process.cwd(), "data", ".session-secret");
  try {
    if (fs.existsSync(secretPath)) {
      const existing = fs.readFileSync(secretPath, "utf8").trim();
      if (existing.length >= 32) {
        globalForSecret.__jcgSecret = existing;
        return existing;
      }
    }
    const dir = path.dirname(secretPath);
    if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
    const generated = crypto.randomBytes(32).toString("hex");
    fs.writeFileSync(secretPath, generated, "utf8");
    globalForSecret.__jcgSecret = generated;
    return generated;
  } catch {
    const fallback = crypto.randomBytes(32).toString("hex");
    globalForSecret.__jcgSecret = fallback;
    return fallback;
  }
}

export function hashPassword(password: string): string {
  const salt = crypto.randomBytes(16).toString("hex");
  const derived = crypto.scryptSync(password, salt, 64).toString("hex");
  return `${salt}:${derived}`;
}

export function verifyPassword(password: string, storedHash: string): boolean {
  const parts = storedHash.split(":");
  if (parts.length !== 2) return false;
  const [salt, keyHex] = parts;
  if (!salt || !keyHex) return false;
  const keyBuf = Buffer.from(keyHex, "hex");
  const derivedBuf = crypto.scryptSync(password, salt, 64);
  if (keyBuf.length !== derivedBuf.length) return false;
  return crypto.timingSafeEqual(keyBuf, derivedBuf);
}

interface SessionPayload {
  sub: string;
  exp: number;
}

export function signSessionToken(adminId: string): string {
  const payload: SessionPayload = {
    sub: adminId,
    exp: Date.now() + SESSION_TTL_MS,
  };
  const encoded = Buffer.from(JSON.stringify(payload), "utf8").toString(
    "base64url"
  );
  const sig = crypto
    .createHmac("sha256", getSessionSecret())
    .update(encoded)
    .digest("base64url");
  return `${encoded}.${sig}`;
}

export function verifySessionToken(token: string): SessionPayload | null {
  const parts = token.split(".");
  if (parts.length !== 2) return null;
  const [encoded, sig] = parts;
  if (!encoded || !sig) return null;

  const expectedSig = crypto
    .createHmac("sha256", getSessionSecret())
    .update(encoded)
    .digest("base64url");

  const sigBuf = Buffer.from(sig);
  const expectedBuf = Buffer.from(expectedSig);
  if (
    sigBuf.length !== expectedBuf.length ||
    !crypto.timingSafeEqual(sigBuf, expectedBuf)
  ) {
    return null;
  }

  try {
    const parsed = JSON.parse(
      Buffer.from(encoded, "base64url").toString("utf8")
    ) as SessionPayload;
    if (!parsed.sub || typeof parsed.exp !== "number" || parsed.exp < Date.now()) {
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

export async function setAdminSessionCookie(adminId: string): Promise<void> {
  const token = signSessionToken(adminId);
  const cookieStore = await cookies();
  const isHttps =
    process.env.NEXT_PUBLIC_SITE_URL?.startsWith("https://") ?? false;
  cookieStore.set(COOKIE_NAME, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: isHttps,
    path: "/",
    maxAge: SESSION_TTL_MS / 1000,
  });
}

export async function clearAdminSessionCookie(): Promise<void> {
  const cookieStore = await cookies();
  cookieStore.delete(COOKIE_NAME);
}

export function mapAdminRow(row: Record<string, unknown>): AdminUser {
  let permissions: AdminPermission[] = [];
  try {
    permissions = JSON.parse(String(row.permissions || "[]")) as AdminPermission[];
  } catch {
    permissions = [];
  }
  return {
    id: String(row.id),
    email: String(row.email),
    name: String(row.name),
    role: String(row.role) as AdminRole,
    permissions,
    isActive: Number(row.is_active) === 1,
    lastLoginAt: row.last_login_at ? String(row.last_login_at) : null,
    createdAt: String(row.created_at),
    updatedAt: String(row.updated_at),
  };
}

export async function getCurrentAdmin(): Promise<AdminUser | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get(COOKIE_NAME)?.value;
  if (!token) return null;

  const payload = verifySessionToken(token);
  if (!payload) return null;

  const db = getDb();
  const row = db
    .prepare(
      "SELECT id, email, name, role, permissions, is_active, last_login_at, created_at, updated_at FROM admins WHERE id = ?"
    )
    .get(payload.sub) as Record<string, unknown> | undefined;

  if (!row || Number(row.is_active) !== 1) return null;
  return mapAdminRow(row);
}

export function hasPermission(
  admin: AdminUser,
  permission: AdminPermission
): boolean {
  if (admin.role === "super_admin") return true;
  return admin.permissions.includes(permission);
}

export function recordAuditLog(params: {
  adminId?: string | null;
  adminEmail?: string | null;
  action: string;
  entity: string;
  entityId?: string | null;
  details?: string | null;
  ipAddress?: string | null;
}): void {
  const db = getDb();
  db.prepare(
    `INSERT INTO audit_logs (id, admin_id, admin_email, action, entity, entity_id, details, ip_address, created_at)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`
  ).run(
    crypto.randomUUID(),
    params.adminId ?? null,
    params.adminEmail ?? null,
    params.action,
    params.entity,
    params.entityId ?? null,
    params.details ?? null,
    params.ipAddress ?? null,
    new Date().toISOString()
  );
}
