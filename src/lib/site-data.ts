import "server-only";
import crypto from "node:crypto";
import { getDb } from "./db";
import { DEFAULT_SITE_SETTINGS, ensureSeeded } from "./seed";
import { mapAdminRow } from "./auth";
import type {
  Activity,
  AdminUser,
  AuditLog,
  ClientRequest,
  InterventionMode,
  ProductCategory,
  RequestStatus,
  RequestType,
  RequesterCategory,
  ServiceCategoryKey,
  ServiceItem,
  SiteSettings,
} from "@/types";

function parseJsonArray(val: unknown): string[] {
  try {
    const parsed = JSON.parse(String(val || "[]"));
    return Array.isArray(parsed) ? parsed.map(String) : [];
  } catch {
    return [];
  }
}

export function getSiteSettings(): SiteSettings {
  ensureSeeded();
  const db = getDb();
  const row = db
    .prepare("SELECT value FROM site_settings WHERE key = 'general'")
    .get() as { value: string } | undefined;

  if (!row) return DEFAULT_SITE_SETTINGS;
  try {
    return { ...DEFAULT_SITE_SETTINGS, ...JSON.parse(row.value) };
  } catch {
    return DEFAULT_SITE_SETTINGS;
  }
}

export function updateSiteSettings(partial: Partial<SiteSettings>): SiteSettings {
  ensureSeeded();
  const current = getSiteSettings();
  const merged = { ...current, ...partial };
  const db = getDb();
  db.prepare(
    `INSERT INTO site_settings (key, value, updated_at) VALUES ('general', ?, ?)
     ON CONFLICT(key) DO UPDATE SET value = excluded.value, updated_at = excluded.updated_at`
  ).run(JSON.stringify(merged), new Date().toISOString());
  return merged;
}

function mapActivityRow(row: Record<string, unknown>): Activity {
  return {
    id: String(row.id),
    slug: String(row.slug),
    sortOrder: Number(row.sort_order),
    isActive: Number(row.is_active) === 1,
    icon: String(row.icon),
    imageUrl: String(row.image_url),
    titleFr: String(row.title_fr),
    titleEn: String(row.title_en),
    summaryFr: String(row.summary_fr),
    summaryEn: String(row.summary_en),
    descriptionFr: String(row.description_fr),
    descriptionEn: String(row.description_en),
    productsFr: parseJsonArray(row.products_fr),
    productsEn: parseJsonArray(row.products_en),
    servicesFr: parseJsonArray(row.services_fr),
    servicesEn: parseJsonArray(row.services_en),
    interventionFr: String(row.intervention_fr),
    interventionEn: String(row.intervention_en),
    updatedAt: String(row.updated_at),
  };
}

export function getActivities(includeInactive = false): Activity[] {
  ensureSeeded();
  const db = getDb();
  const sql = includeInactive
    ? "SELECT * FROM activities ORDER BY sort_order ASC, title_fr ASC"
    : "SELECT * FROM activities WHERE is_active = 1 ORDER BY sort_order ASC, title_fr ASC";
  const rows = db.prepare(sql).all() as Record<string, unknown>[];
  return rows.map(mapActivityRow);
}

function mapServiceRow(row: Record<string, unknown>): ServiceItem {
  return {
    id: String(row.id),
    slug: String(row.slug),
    categoryKey: String(row.category_key) as ServiceCategoryKey,
    activitySlug: String(row.activity_slug),
    interventionMode: String(row.intervention_mode) as InterventionMode,
    imageUrl: String(row.image_url || ""),
    isPublished: Number(row.is_published) === 1,
    isArchived: Number(row.is_archived) === 1,
    sortOrder: Number(row.sort_order),
    titleFr: String(row.title_fr),
    titleEn: String(row.title_en),
    descriptionFr: String(row.description_fr),
    descriptionEn: String(row.description_en),
    needAddressedFr: String(row.need_addressed_fr),
    needAddressedEn: String(row.need_addressed_en),
    itemsConcernedFr: parseJsonArray(row.items_concerned_fr),
    itemsConcernedEn: parseJsonArray(row.items_concerned_en),
    createdAt: String(row.created_at),
    updatedAt: String(row.updated_at),
  };
}

export function getServices(options?: {
  includeUnpublished?: boolean;
  includeArchived?: boolean;
}): ServiceItem[] {
  ensureSeeded();
  const db = getDb();
  const clauses: string[] = [];
  if (!options?.includeUnpublished) clauses.push("is_published = 1");
  if (!options?.includeArchived) clauses.push("is_archived = 0");
  const where = clauses.length ? `WHERE ${clauses.join(" AND ")}` : "";
  const rows = db
    .prepare(`SELECT * FROM services ${where} ORDER BY sort_order ASC, created_at ASC`)
    .all() as Record<string, unknown>[];
  return rows.map(mapServiceRow);
}

function mapProductCategoryRow(row: Record<string, unknown>): ProductCategory {
  return {
    id: String(row.id),
    activitySlug: String(row.activity_slug),
    imageUrl: String(row.image_url || ""),
    sortOrder: Number(row.sort_order),
    isActive: Number(row.is_active) === 1,
    nameFr: String(row.name_fr),
    nameEn: String(row.name_en),
    descriptionFr: String(row.description_fr),
    descriptionEn: String(row.description_en),
    examplesFr: parseJsonArray(row.examples_fr),
    examplesEn: parseJsonArray(row.examples_en),
    updatedAt: String(row.updated_at),
  };
}

export function getProductCategories(includeInactive = false): ProductCategory[] {
  ensureSeeded();
  const db = getDb();
  const sql = includeInactive
    ? "SELECT * FROM product_categories ORDER BY sort_order ASC"
    : "SELECT * FROM product_categories WHERE is_active = 1 ORDER BY sort_order ASC";
  const rows = db.prepare(sql).all() as Record<string, unknown>[];
  return rows.map(mapProductCategoryRow);
}

function mapRequestRow(row: Record<string, unknown>): ClientRequest {
  return {
    id: String(row.id),
    reference: String(row.reference),
    requestType: String(row.request_type) as RequestType,
    fullName: String(row.full_name),
    organization: String(row.organization || ""),
    phone: String(row.phone),
    email: String(row.email),
    requesterCategory: String(row.requester_category) as RequesterCategory,
    domainSlug: String(row.domain_slug),
    serviceTitle: String(row.service_title || ""),
    description: String(row.description),
    status: String(row.status) as RequestStatus,
    internalNotes: String(row.internal_notes || ""),
    createdAt: String(row.created_at),
    updatedAt: String(row.updated_at),
  };
}

export function getRequests(): ClientRequest[] {
  ensureSeeded();
  const db = getDb();
  const rows = db
    .prepare("SELECT * FROM requests ORDER BY created_at DESC")
    .all() as Record<string, unknown>[];
  return rows.map(mapRequestRow);
}

export function createClientRequest(input: {
  requestType: RequestType;
  fullName: string;
  organization?: string;
  phone: string;
  email: string;
  requesterCategory: RequesterCategory;
  domainSlug: string;
  serviceTitle?: string;
  description: string;
}): ClientRequest {
  ensureSeeded();
  const db = getDb();
  const now = new Date().toISOString();
  const id = crypto.randomUUID();
  const countRow = db
    .prepare("SELECT COUNT(*) as count FROM requests")
    .get() as { count: number };
  const seq = String(countRow.count + 1).padStart(4, "0");
  const year = new Date().getFullYear();
  const reference = `JCG-${year}-${seq}`;

  db.prepare(
    `INSERT INTO requests (
      id, reference, request_type, full_name, organization, phone, email,
      requester_category, domain_slug, service_title, description,
      status, internal_notes, created_at, updated_at
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'new', '', ?, ?)`
  ).run(
    id,
    reference,
    input.requestType,
    input.fullName,
    input.organization ?? "",
    input.phone,
    input.email,
    input.requesterCategory,
    input.domainSlug,
    input.serviceTitle ?? "",
    input.description,
    now,
    now
  );

  const row = db
    .prepare("SELECT * FROM requests WHERE id = ?")
    .get(id) as Record<string, unknown>;
  return mapRequestRow(row);
}

export function getAdmins(): AdminUser[] {
  ensureSeeded();
  const db = getDb();
  const rows = db
    .prepare(
      "SELECT id, email, name, role, permissions, is_active, last_login_at, created_at, updated_at FROM admins ORDER BY created_at ASC"
    )
    .all() as Record<string, unknown>[];
  return rows.map(mapAdminRow);
}

export function getAuditLogs(limit = 50): AuditLog[] {
  ensureSeeded();
  const db = getDb();
  const rows = db
    .prepare("SELECT * FROM audit_logs ORDER BY created_at DESC LIMIT ?")
    .all(limit) as Record<string, unknown>[];
  return rows.map((row) => ({
    id: String(row.id),
    adminId: row.admin_id ? String(row.admin_id) : null,
    adminEmail: row.admin_email ? String(row.admin_email) : null,
    action: String(row.action),
    entity: String(row.entity),
    entityId: row.entity_id ? String(row.entity_id) : null,
    details: row.details ? String(row.details) : null,
    ipAddress: row.ip_address ? String(row.ip_address) : null,
    createdAt: String(row.created_at),
  }));
}

export function getDashboardStats() {
  ensureSeeded();
  const db = getDb();
  const totalRequests = (
    db.prepare("SELECT COUNT(*) as c FROM requests").get() as { c: number }
  ).c;
  const pendingRequests = (
    db
      .prepare(
        "SELECT COUNT(*) as c FROM requests WHERE status IN ('new', 'analyzing', 'sourcing', 'proposal_sent', 'in_progress')"
      )
      .get() as { c: number }
  ).c;
  const completedRequests = (
    db
      .prepare(
        "SELECT COUNT(*) as c FROM requests WHERE status IN ('completed', 'cancelled')"
      )
      .get() as { c: number }
  ).c;
  const publishedServices = (
    db
      .prepare(
        "SELECT COUNT(*) as c FROM services WHERE is_published = 1 AND is_archived = 0"
      )
      .get() as { c: number }
  ).c;
  const activeActivities = (
    db
      .prepare("SELECT COUNT(*) as c FROM activities WHERE is_active = 1")
      .get() as { c: number }
  ).c;

  return {
    totalRequests,
    pendingRequests,
    completedRequests,
    publishedServices,
    activeActivities,
  };
}
