import { NextResponse } from "next/server";
import { z } from "zod";
import { getDb } from "@/lib/db";
import { getRequests } from "@/lib/site-data";
import { recordAuditLog } from "@/lib/auth";
import { requireAdminApi } from "@/lib/admin-api";

const updateRequestSchema = z.object({
  id: z.string().min(1),
  status: z.enum([
    "new",
    "analyzing",
    "sourcing",
    "proposal_sent",
    "in_progress",
    "completed",
    "cancelled",
  ]),
  internalNotes: z.string().max(4000).default(""),
});

export async function GET() {
  const auth = await requireAdminApi("requests");
  if ("error" in auth) return auth.error;
  return NextResponse.json({ requests: getRequests() });
}

export async function PATCH(request: Request) {
  const auth = await requireAdminApi("requests");
  if ("error" in auth) return auth.error;

  const body = await request.json();
  const parsed = updateRequestSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid data" }, { status: 400 });
  }

  const { id, status, internalNotes } = parsed.data;
  const db = getDb();
  db.prepare(
    "UPDATE requests SET status = ?, internal_notes = ?, updated_at = ? WHERE id = ?"
  ).run(status, internalNotes, new Date().toISOString(), id);

  recordAuditLog({
    adminId: auth.admin.id,
    adminEmail: auth.admin.email,
    action: "UPDATE_REQUEST_STATUS",
    entity: "requests",
    entityId: id,
    details: `status=${status}`,
  });

  return NextResponse.json({ requests: getRequests() });
}
