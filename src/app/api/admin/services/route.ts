import crypto from "node:crypto";
import { NextResponse } from "next/server";
import { z } from "zod";
import { getDb } from "@/lib/db";
import { getServices } from "@/lib/site-data";
import { recordAuditLog } from "@/lib/auth";
import { invalidatePublicCache, requireAdminApi } from "@/lib/admin-api";

const serviceSchema = z.object({
  id: z.string().optional(),
  slug: z.string().trim().min(2).max(120),
  categoryKey: z.enum([
    "supply_procurement",
    "specific_sourcing",
    "it_hardware",
    "installation_maintenance",
    "delivery_distribution",
    "service_coordination",
    "specialized_providers",
    "project_support",
  ]),
  activitySlug: z.string().trim().min(2).max(100),
  interventionMode: z.enum([
    "direct_supply",
    "direct_service",
    "partner_service",
  ]),
  imageUrl: z.string().trim().max(500).default(""),
  isPublished: z.boolean().default(true),
  isArchived: z.boolean().default(false),
  sortOrder: z.number().int().min(0).max(999).default(0),
  titleFr: z.string().trim().min(2).max(200),
  titleEn: z.string().trim().min(2).max(200),
  descriptionFr: z.string().trim().min(2).max(2000),
  descriptionEn: z.string().trim().min(2).max(2000),
  needAddressedFr: z.string().trim().min(2).max(1000),
  needAddressedEn: z.string().trim().min(2).max(1000),
  itemsConcernedFr: z.array(z.string()).default([]),
  itemsConcernedEn: z.array(z.string()).default([]),
});

export async function GET() {
  const auth = await requireAdminApi("services");
  if ("error" in auth) return auth.error;
  return NextResponse.json({
    services: getServices({ includeUnpublished: true, includeArchived: true }),
  });
}

export async function POST(request: Request) {
  const auth = await requireAdminApi("services");
  if ("error" in auth) return auth.error;

  const body = await request.json();
  const parsed = serviceSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid data" }, { status: 400 });
  }

  const d = parsed.data;
  const id = crypto.randomUUID();
  const now = new Date().toISOString();
  const db = getDb();

  db.prepare(
    `INSERT INTO services (
      id, slug, category_key, activity_slug, intervention_mode, image_url,
      is_published, is_archived, sort_order, title_fr, title_en,
      description_fr, description_en, need_addressed_fr, need_addressed_en,
      items_concerned_fr, items_concerned_en, created_at, updated_at
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
  ).run(
    id,
    d.slug,
    d.categoryKey,
    d.activitySlug,
    d.interventionMode,
    d.imageUrl,
    d.isPublished ? 1 : 0,
    d.isArchived ? 1 : 0,
    d.sortOrder,
    d.titleFr,
    d.titleEn,
    d.descriptionFr,
    d.descriptionEn,
    d.needAddressedFr,
    d.needAddressedEn,
    JSON.stringify(d.itemsConcernedFr),
    JSON.stringify(d.itemsConcernedEn),
    now,
    now
  );

  recordAuditLog({
    adminId: auth.admin.id,
    adminEmail: auth.admin.email,
    action: "CREATE_SERVICE",
    entity: "services",
    entityId: id,
    details: d.titleFr,
  });

  invalidatePublicCache();
  return NextResponse.json(
    {
      services: getServices({
        includeUnpublished: true,
        includeArchived: true,
      }),
    },
    { status: 201 }
  );
}

export async function PATCH(request: Request) {
  const auth = await requireAdminApi("services");
  if ("error" in auth) return auth.error;

  const body = await request.json();
  const parsed = serviceSchema.safeParse(body);
  if (!parsed.success || !parsed.data.id) {
    return NextResponse.json({ error: "Invalid data" }, { status: 400 });
  }

  const d = parsed.data;
  const now = new Date().toISOString();
  const db = getDb();

  db.prepare(
    `UPDATE services SET
      slug = ?, category_key = ?, activity_slug = ?, intervention_mode = ?,
      image_url = ?, is_published = ?, is_archived = ?, sort_order = ?,
      title_fr = ?, title_en = ?, description_fr = ?, description_en = ?,
      need_addressed_fr = ?, need_addressed_en = ?,
      items_concerned_fr = ?, items_concerned_en = ?, updated_at = ?
     WHERE id = ?`
  ).run(
    d.slug,
    d.categoryKey,
    d.activitySlug,
    d.interventionMode,
    d.imageUrl,
    d.isPublished ? 1 : 0,
    d.isArchived ? 1 : 0,
    d.sortOrder,
    d.titleFr,
    d.titleEn,
    d.descriptionFr,
    d.descriptionEn,
    d.needAddressedFr,
    d.needAddressedEn,
    JSON.stringify(d.itemsConcernedFr),
    JSON.stringify(d.itemsConcernedEn),
    now,
    d.id
  );

  recordAuditLog({
    adminId: auth.admin.id,
    adminEmail: auth.admin.email,
    action: "UPDATE_SERVICE",
    entity: "services",
    entityId: d.id,
    details: d.titleFr,
  });

  invalidatePublicCache();
  return NextResponse.json({
    services: getServices({ includeUnpublished: true, includeArchived: true }),
  });
}

export async function DELETE(request: Request) {
  const auth = await requireAdminApi("services");
  if ("error" in auth) return auth.error;

  const { searchParams } = new URL(request.url);
  const id = searchParams.get("id");
  if (!id) {
    return NextResponse.json({ error: "Missing id" }, { status: 400 });
  }

  const db = getDb();
  db.prepare("DELETE FROM services WHERE id = ?").run(id);

  recordAuditLog({
    adminId: auth.admin.id,
    adminEmail: auth.admin.email,
    action: "DELETE_SERVICE",
    entity: "services",
    entityId: id,
  });

  invalidatePublicCache();
  return NextResponse.json({
    services: getServices({ includeUnpublished: true, includeArchived: true }),
  });
}
