import { NextResponse } from "next/server";
import { revalidateTag } from "next/cache";
import { getCurrentAdmin, hasPermission } from "./auth";
import type { AdminPermission, AdminUser } from "@/types";

export async function requireAdminApi(
  permission?: AdminPermission
): Promise<{ admin: AdminUser } | { error: NextResponse }> {
  const admin = await getCurrentAdmin();
  if (!admin) {
    return {
      error: NextResponse.json({ error: "Unauthorized" }, { status: 401 }),
    };
  }
  if (permission && !hasPermission(admin, permission)) {
    return {
      error: NextResponse.json({ error: "Forbidden" }, { status: 403 }),
    };
  }
  return { admin };
}

export function invalidatePublicCache(): void {
  revalidateTag("jcg-public", "max");
}
