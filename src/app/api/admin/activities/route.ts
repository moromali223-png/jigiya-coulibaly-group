import crypto from "node:crypto";
import { NextResponse } from "next/server";
import { z } from "zod";
import { getDb } from "@/lib/db";
import { getActivities } from "@/lib/site-data";
import { recordAuditLog } from "@/lib/auth";
import { invalidatePublicCache, requireAdminApi } from "@/lib/admin-api";

const activitySchema = z.object({
  id: z.string().optional(),
  slug: z.string().trim().min(2).max(100),
  sortOrder: z.number().int().min(0).max(999).default(1),
  isActive: z.boolean().default(true),
  icon: z.string().trim().min(1).max(50).default("Package"),
  imageUrl: z.string().trim().max(500).default("/images/activities/supplies.svg"),
  titleFr: z.string().trim().min(2).max(150),
  titleEn: z.string().trim().min(2).max(150),
  summaryFr: z.string().trim().min(2).max(400),
  summaryEn: z.string().trim().min(2).max(400),
  descriptionFr: z.string().trim().min(2).max(2500),
  descriptionEn: z.string().trim().min(2).max(2500),
  productsFr: z.array(z.string()).default([]),
  productsEn: z.array(z.string()).default([]),
  servicesFr: z.array(z.string()).default([]),
  servicesEn: z.array(z.string()).default([]),
  interventionFr: z.string().trim().min(2).max(600),
  interventionEn: z.string().trim().min(2).max(600),
});

export async function GET() {
  const auth = await requireAdminApi("activities");
  if ("error" in auth) return auth.error;
  return NextResponse.json({ activities: getActivities(true) });
}

export async function POST(request: Request) {
  const auth = await requireAdminApi("activities");
  if ("error" in auth) return auth.error;

  const body = await request.json();
  const parsed = activitySchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid data" }, { status: 400 });
  }

  const d = parsed.data;
  const id = crypto.randomUUID();
  const now = new Date().toISOString();
  const db = getDb();

  db.prepare(
    `INSERT INTO activities (
      id, slug, sort_order, is_active, icon, image_url,
      title_fr, title_en, summary_fr, summary_en,
      description_fr, description_en, products_fr, products_en,
      services_fr, services_en, intervention_fr, intervention_en, updated_at
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
  ).run(
    id,
    d.slug,
    d.sortOrder,
    d.isActive ? 1 : 0,
    d.icon,
    d.imageUrl,
    d.titleFr,
    d.titleEn,
    d.summaryFr,
    d.summaryEn,
    d.descriptionFr,
    d.descriptionEn,
    JSON.stringify(d.productsFr),
    JSON.stringify(d.productsEn),
    JSON.stringify(d.servicesFr),
    JSON.stringify(d.servicesEn),
    d.interventionFr,
    d.interventionEn,
    now
  );

  recordAuditLog({
    adminId: auth.admin.id,
    adminEmail: auth.admin.email,
    action: "CREATE_ACTIVITY",
    entity: "activities",
    entityId: id,
    details: d.titleFr,
  });

  invalidatePublicCache();
  return NextResponse.json({ activities: getActivities(true) }, { status: 201 });
}

export async function PATCH(request: Request) {
  const auth = await requireAdminApi("activities");
  if ("error" in auth) return auth.error;

  const body = await request.json();
  const parsed = activitySchema.safeParse(body);
  if (!parsed.success || !parsed.data.id) {
    return NextResponse.json({ error: "Invalid data" }, { status: 400 });
  }

  const d = parsed.data;
  const now = new Date().toISOString();
  const db = getDb();

  db.prepare(
    `UPDATE activities SET
      slug = ?, sort_order = ?, is_active = ?, icon = ?, image_url = ?,
      title_fr = ?, title_en = ?, summary_fr = ?, summary_en = ?,
      description_fr = ?, description_en = ?, products_fr = ?, products_en = ?,
      services_fr = ?, services_en = ?, intervention_fr = ?, intervention_en = ?,
      updated_at = ?
     WHERE id = ?`
  ).run(
    d.slug,
    d.sortOrder,
    d.isActive ? 1 : 0,
    d.icon,
    d.imageUrl,
    d.titleFr,
    d.titleEn,
    d.summaryFr,
    d.summaryEn,
    d.descriptionFr,
    d.descriptionEn,
    JSON.stringify(d.productsFr),
    JSON.stringify(d.productsEn),
    JSON.stringify(d.servicesFr),
    JSON.stringify(d.servicesEn),
    d.interventionFr,
    d.interventionEn,
    now,
    d.id
  );

  recordAuditLog({
    adminId: auth.admin.id,
    adminEmail: auth.admin.email,
    action: "UPDATE_ACTIVITY",
    entity: "activities",
    entityId: d.id,
    details: d.titleFr,
  });

  invalidatePublicCache();
  return NextResponse.json({ activities: getActivities(true) });
}
