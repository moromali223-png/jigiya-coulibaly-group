import { NextResponse } from "next/server";
import {
  clearAdminSessionCookie,
  getCurrentAdmin,
  recordAuditLog,
} from "@/lib/auth";

export async function POST() {
  const admin = await getCurrentAdmin();
  if (admin) {
    recordAuditLog({
      adminId: admin.id,
      adminEmail: admin.email,
      action: "LOGOUT",
      entity: "auth",
    });
  }
  await clearAdminSessionCookie();
  return NextResponse.json({ success: true });
}
