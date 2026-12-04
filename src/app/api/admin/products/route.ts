import crypto from "node:crypto";
import { NextResponse } from "next/server";
import { z } from "zod";
import { getDb } from "@/lib/db";
import { getProductCategories } from "@/lib/site-data";
import { recordAuditLog } from "@/lib/auth";
import { invalidatePublicCache, requireAdminApi } from "@/lib/admin-api";

const productSchema = z.object({
  id: z.string().optional(),
  activitySlug: z.string().trim().min(2).max(100),
  imageUrl: z.string().trim().max(500).default(""),
  sortOrder: z.number().int().min(0).max(999).default(0),
  isActive: z.boolean().default(true),
  nameFr: z.string().trim().min(2).max(200),
  nameEn: z.string().trim().min(2).max(200),
  descriptionFr: z.string().trim().min(2).max(1200),
  descriptionEn: z.string().trim().min(2).max(1200),
  examplesFr: z.array(z.string()).default([]),
  examplesEn: z.array(z.string()).default([]),
});

export async function GET() {
  const auth = await requireAdminApi("products");
  if ("error" in auth) return auth.error;
  return NextResponse.json({ products: getProductCategories(true) });
}

export async function POST(request: Request) {
  const auth = await requireAdminApi("products");
  if ("error" in auth) return auth.error;

  const body = await request.json();
  const parsed = productSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid data" }, { status: 400 });
  }

  const d = parsed.data;
  const id = crypto.randomUUID();
  const now = new Date().toISOString();
  const db = getDb();

  db.prepare(
    `INSERT INTO product_categories (
      id, activity_slug, image_url, sort_order, is_active,
      name_fr, name_en, description_fr, description_en,
      examples_fr, examples_en, updated_at
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
  ).run(
    id,
    d.activitySlug,
    d.imageUrl,
    d.sortOrder,
    d.isActive ? 1 : 0,
    d.nameFr,
    d.nameEn,
    d.descriptionFr,
    d.descriptionEn,
    JSON.stringify(d.examplesFr),
    JSON.stringify(d.examplesEn),
    now
  );

  recordAuditLog({
    adminId: auth.admin.id,
    adminEmail: auth.admin.email,
    action: "CREATE_PRODUCT_CATEGORY",
    entity: "product_categories",
    entityId: id,
    details: d.nameFr,
  });

  invalidatePublicCache();
  return NextResponse.json(
    { products: getProductCategories(true) },
    { status: 201 }
  );
}

export async function PATCH(request: Request) {
  const auth = await requireAdminApi("products");
  if ("error" in auth) return auth.error;

  const body = await request.json();
  const parsed = productSchema.safeParse(body);
  if (!parsed.success || !parsed.data.id) {
    return NextResponse.json({ error: "Invalid data" }, { status: 400 });
  }

  const d = parsed.data;
  const now = new Date().toISOString();
  const db = getDb();

  db.prepare(
    `UPDATE product_categories SET
      activity_slug = ?, image_url = ?, sort_order = ?, is_active = ?,
      name_fr = ?, name_en = ?, description_fr = ?, description_en = ?,
      examples_fr = ?, examples_en = ?, updated_at = ?
     WHERE id = ?`
  ).run(
    d.activitySlug,
    d.imageUrl,
    d.sortOrder,
    d.isActive ? 1 : 0,
    d.nameFr,
    d.nameEn,
    d.descriptionFr,
    d.descriptionEn,
    JSON.stringify(d.examplesFr),
    JSON.stringify(d.examplesEn),
    now,
    d.id
  );

  recordAuditLog({
    adminId: auth.admin.id,
    adminEmail: auth.admin.email,
    action: "UPDATE_PRODUCT_CATEGORY",
    entity: "product_categories",
    entityId: d.id,
    details: d.nameFr,
  });

  invalidatePublicCache();
  return NextResponse.json({ products: getProductCategories(true) });
}

export async function DELETE(request: Request) {
  const auth = await requireAdminApi("products");
  if ("error" in auth) return auth.error;

  const { searchParams } = new URL(request.url);
  const id = searchParams.get("id");
  if (!id) {
    return NextResponse.json({ error: "Missing id" }, { status: 400 });
  }

  const db = getDb();
  db.prepare("DELETE FROM product_categories WHERE id = ?").run(id);

  recordAuditLog({
    adminId: auth.admin.id,
    adminEmail: auth.admin.email,
    action: "DELETE_PRODUCT_CATEGORY",
    entity: "product_categories",
    entityId: id,
  });

  invalidatePublicCache();
  return NextResponse.json({ products: getProductCategories(true) });
}
