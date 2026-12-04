import { NextResponse } from "next/server";
import { getSiteSettings, updateSiteSettings } from "@/lib/site-data";
import { recordAuditLog } from "@/lib/auth";
import { invalidatePublicCache, requireAdminApi } from "@/lib/admin-api";

export async function GET() {
  const auth = await requireAdminApi("content");
  if ("error" in auth) return auth.error;
  return NextResponse.json({ settings: getSiteSettings() });
}

export async function PATCH(request: Request) {
  const auth = await requireAdminApi("content");
  if ("error" in auth) return auth.error;

  const body = await request.json();
  if (!body || typeof body !== "object") {
    return NextResponse.json({ error: "Invalid payload" }, { status: 400 });
  }

  const updated = updateSiteSettings(body);

  recordAuditLog({
    adminId: auth.admin.id,
    adminEmail: auth.admin.email,
    action: "UPDATE_SITE_SETTINGS",
    entity: "site_settings",
    entityId: "general",
  });

  invalidatePublicCache();
  return NextResponse.json({ settings: updated });
}
