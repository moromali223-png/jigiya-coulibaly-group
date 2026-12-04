"use client";

import { useState } from "react";
import { Plus, Save, Trash2, Upload } from "lucide-react";
import type {
  Activity,
  InterventionMode,
  ProductCategory,
  ServiceCategoryKey,
  ServiceItem,
} from "@/types";
import { ADMIN_TEXT, type AdminLocale } from "./admin-i18n";

async function uploadMediaFile(file: File): Promise<string | null> {
  const fd = new FormData();
  fd.append("file", file);
  const res = await fetch("/api/admin/upload", { method: "POST", body: fd });
  if (!res.ok) return null;
  const data = await res.json();
  return data.url || null;
}

/* ---------------- ACTIVITIES ---------------- */
export function ActivitiesPanel({
  lang,
  activities,
  onUpdated,
}: {
  lang: AdminLocale;
  activities: Activity[];
  onUpdated: (next: Activity[]) => void;
}) {
  const t = ADMIN_TEXT[lang];
  const [editing, setEditing] = useState<Activity | null>(null);
  const [saving, setSaving] = useState(false);

  function startNew() {
    setEditing({
      id: "",
      slug: "nouvelle-activite",
      sortOrder: activities.length + 1,
      isActive: true,
      icon: "Briefcase",
      imageUrl: "/images/activities/supplies.svg",
      titleFr: "",
      titleEn: "",
      summaryFr: "",
      summaryEn: "",
      descriptionFr: "",
      descriptionEn: "",
      productsFr: [],
      productsEn: [],
      servicesFr: [],
      servicesEn: [],
      interventionFr: "",
      interventionEn: "",
      updatedAt: "",
    });
  }

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    if (!editing) return;
    setSaving(true);
    try {
      const method = editing.id ? "PATCH" : "POST";
      const res = await fetch("/api/admin/activities", {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(editing),
      });
      const data = await res.json();
      if (res.ok) {
        onUpdated(data.activities);
        setEditing(null);
      }
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-end">
        <button
          type="button"
          onClick={startNew}
          className="inline-flex items-center gap-2 rounded-xl bg-[#0f243e] text-white px-4 py-2 text-sm font-semibold"
        >
          <Plus className="h-4 w-4" />
          <span>{t.create}</span>
        </button>
      </div>

      {editing && (
        <form
          onSubmit={handleSave}
          className="rounded-2xl border border-slate-200 bg-white p-6 space-y-4"
        >
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <input
              placeholder="Slug"
              required
              value={editing.slug}
              onChange={(e) => setEditing({ ...editing, slug: e.target.value })}
              className="rounded-xl border border-slate-300 px-3 py-2 text-sm"
            />
            <input
              type="number"
              placeholder="Order"
              value={editing.sortOrder}
              onChange={(e) =>
                setEditing({ ...editing, sortOrder: Number(e.target.value) })
              }
              className="rounded-xl border border-slate-300 px-3 py-2 text-sm"
            />
            <label className="flex items-center gap-2 text-sm font-semibold">
              <input
                type="checkbox"
                checked={editing.isActive}
                onChange={(e) =>
                  setEditing({ ...editing, isActive: e.target.checked })
                }
              />
              <span>{t.active}</span>
            </label>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <input
              placeholder="Titre (FR)"
              required
              value={editing.titleFr}
              onChange={(e) =>
                setEditing({ ...editing, titleFr: e.target.value })
              }
              className="rounded-xl border border-slate-300 px-3 py-2 text-sm"
            />
            <input
              placeholder="Title (EN)"
              required
              value={editing.titleEn}
              onChange={(e) =>
                setEditing({ ...editing, titleEn: e.target.value })
              }
              className="rounded-xl border border-slate-300 px-3 py-2 text-sm"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <textarea
              placeholder="Résumé (FR)"
              rows={2}
              required
              value={editing.summaryFr}
              onChange={(e) =>
                setEditing({ ...editing, summaryFr: e.target.value })
              }
              className="rounded-xl border border-slate-300 px-3 py-2 text-sm"
            />
            <textarea
              placeholder="Summary (EN)"
              rows={2}
              required
              value={editing.summaryEn}
              onChange={(e) =>
                setEditing({ ...editing, summaryEn: e.target.value })
              }
              className="rounded-xl border border-slate-300 px-3 py-2 text-sm"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <textarea
              placeholder="Description complète (FR)"
              rows={3}
              required
              value={editing.descriptionFr}
              onChange={(e) =>
                setEditing({ ...editing, descriptionFr: e.target.value })
              }
              className="rounded-xl border border-slate-300 px-3 py-2 text-sm"
            />
            <textarea
              placeholder="Full description (EN)"
              rows={3}
              required
              value={editing.descriptionEn}
              onChange={(e) =>
                setEditing({ ...editing, descriptionEn: e.target.value })
              }
              className="rounded-xl border border-slate-300 px-3 py-2 text-sm"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <input
              placeholder="Modalités d'intervention (FR)"
              required
              value={editing.interventionFr}
              onChange={(e) =>
                setEditing({ ...editing, interventionFr: e.target.value })
              }
              className="rounded-xl border border-slate-300 px-3 py-2 text-sm"
            />
            <input
              placeholder="Intervention terms (EN)"
              required
              value={editing.interventionEn}
              onChange={(e) =>
                setEditing({ ...editing, interventionEn: e.target.value })
              }
              className="rounded-xl border border-slate-300 px-3 py-2 text-sm"
            />
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <input
              placeholder="Image URL"
              value={editing.imageUrl}
              onChange={(e) =>
                setEditing({ ...editing, imageUrl: e.target.value })
              }
              className="flex-1 rounded-xl border border-slate-300 px-3 py-2 text-sm"
            />
            <label className="inline-flex items-center gap-2 rounded-xl border border-slate-300 px-3 py-2 text-xs font-semibold cursor-pointer hover:bg-slate-50">
              <Upload className="h-4 w-4" />
              <span>{t.uploadImage}</span>
              <input
                type="file"
                accept="image/*"
                className="hidden"
                onChange={async (e) => {
                  const f = e.target.files?.[0];
                  if (!f) return;
                  const url = await uploadMediaFile(f);
                  if (url) setEditing({ ...editing, imageUrl: url });
                }}
              />
            </label>
          </div>

          <div className="flex gap-3">
            <button
              type="submit"
              disabled={saving}
              className="inline-flex items-center gap-2 rounded-xl bg-[#0f243e] text-white px-4 py-2 text-sm font-semibold"
            >
              <Save className="h-4 w-4" />
              <span>{saving ? t.saving : t.save}</span>
            </button>
            <button
              type="button"
              onClick={() => setEditing(null)}
              className="rounded-xl border border-slate-300 px-4 py-2 text-sm font-semibold"
            >
              {t.cancel}
            </button>
          </div>
        </form>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {activities.map((act) => (
          <div
            key={act.id}
            className="rounded-2xl border border-slate-200 bg-white p-5 flex items-start justify-between gap-4"
          >
            <div>
              <span className="text-xs font-mono text-slate-400">
                #{act.sortOrder} • {act.isActive ? t.active : t.inactive}
              </span>
              <h3 className="font-bold text-[#0f243e]">
                {lang === "fr" ? act.titleFr : act.titleEn}
              </h3>
              <p className="text-xs text-slate-600 mt-1">
                {lang === "fr" ? act.summaryFr : act.summaryEn}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setEditing(act)}
              className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold hover:bg-slate-50"
            >
              {t.edit}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ---------------- SERVICES ---------------- */
export function ServicesPanel({
  lang,
  services,
  activities,
  onUpdated,
}: {
  lang: AdminLocale;
  services: ServiceItem[];
  activities: Activity[];
  onUpdated: (next: ServiceItem[]) => void;
}) {
  const t = ADMIN_TEXT[lang];
  const [editing, setEditing] = useState<ServiceItem | null>(null);
  const [saving, setSaving] = useState(false);

  function startNew() {
    setEditing({
      id: "",
      slug: `service-${Date.now()}`,
      categoryKey: "supply_procurement",
      activitySlug: activities[0]?.slug || "fournitures-commerce",
      interventionMode: "direct_supply",
      imageUrl: "",
      isPublished: true,
      isArchived: false,
      sortOrder: services.length + 1,
      titleFr: "",
      titleEn: "",
      descriptionFr: "",
      descriptionEn: "",
      needAddressedFr: "",
      needAddressedEn: "",
      itemsConcernedFr: [],
      itemsConcernedEn: [],
      createdAt: "",
      updatedAt: "",
    });
  }

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    if (!editing) return;
    setSaving(true);
    try {
      const method = editing.id ? "PATCH" : "POST";
      const res = await fetch("/api/admin/services", {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(editing),
      });
      const data = await res.json();
      if (res.ok) {
        onUpdated(data.services);
        setEditing(null);
      }
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(id: string) {
    const res = await fetch(`/api/admin/services?id=${encodeURIComponent(id)}`, {
      method: "DELETE",
    });
    const data = await res.json();
    if (res.ok) onUpdated(data.services);
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-end">
        <button
          type="button"
          onClick={startNew}
          className="inline-flex items-center gap-2 rounded-xl bg-[#0f243e] text-white px-4 py-2 text-sm font-semibold"
        >
          <Plus className="h-4 w-4" />
          <span>{t.create}</span>
        </button>
      </div>

      {editing && (
        <form
          onSubmit={handleSave}
          className="rounded-2xl border border-slate-200 bg-white p-6 space-y-4"
        >
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <select
              value={editing.categoryKey}
              onChange={(e) =>
                setEditing({
                  ...editing,
                  categoryKey: e.target.value as ServiceCategoryKey,
                })
              }
              className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
            >
              <option value="supply_procurement">1. Fourniture & approvisionnement</option>
              <option value="specific_sourcing">2. Recherche de produits spécifiques</option>
              <option value="it_hardware">3. Matériel informatique</option>
              <option value="installation_maintenance">4. Installation & maintenance</option>
              <option value="delivery_distribution">5. Livraison & distribution</option>
              <option value="service_coordination">6. Coordination de prestations</option>
              <option value="specialized_providers">7. Prestataires spécialisés</option>
              <option value="project_support">8. Accompagnement de projets</option>
            </select>

            <select
              value={editing.activitySlug}
              onChange={(e) =>
                setEditing({ ...editing, activitySlug: e.target.value })
              }
              className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
            >
              {activities.map((a) => (
                <option key={a.id} value={a.slug}>
                  {lang === "fr" ? a.titleFr : a.titleEn}
                </option>
              ))}
            </select>

            <select
              value={editing.interventionMode}
              onChange={(e) =>
                setEditing({
                  ...editing,
                  interventionMode: e.target.value as InterventionMode,
                })
              }
              className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
            >
              <option value="direct_supply">Fourniture directe</option>
              <option value="direct_service">Prestation directe</option>
              <option value="partner_service">Avec partenaires</option>
            </select>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <input
              placeholder="Titre du service (FR)"
              required
              value={editing.titleFr}
              onChange={(e) =>
                setEditing({ ...editing, titleFr: e.target.value })
              }
              className="rounded-xl border border-slate-300 px-3 py-2 text-sm"
            />
            <input
              placeholder="Service title (EN)"
              required
              value={editing.titleEn}
              onChange={(e) =>
                setEditing({ ...editing, titleEn: e.target.value })
              }
              className="rounded-xl border border-slate-300 px-3 py-2 text-sm"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <textarea
              placeholder="Description (FR)"
              rows={3}
              required
              value={editing.descriptionFr}
              onChange={(e) =>
                setEditing({ ...editing, descriptionFr: e.target.value })
              }
              className="rounded-xl border border-slate-300 px-3 py-2 text-sm"
            />
            <textarea
              placeholder="Description (EN)"
              rows={3}
              required
              value={editing.descriptionEn}
              onChange={(e) =>
                setEditing({ ...editing, descriptionEn: e.target.value })
              }
              className="rounded-xl border border-slate-300 px-3 py-2 text-sm"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <input
              placeholder="Besoin adressé (FR)"
              required
              value={editing.needAddressedFr}
              onChange={(e) =>
                setEditing({ ...editing, needAddressedFr: e.target.value })
              }
              className="rounded-xl border border-slate-300 px-3 py-2 text-sm"
            />
            <input
              placeholder="Need addressed (EN)"
              required
              value={editing.needAddressedEn}
              onChange={(e) =>
                setEditing({ ...editing, needAddressedEn: e.target.value })
              }
              className="rounded-xl border border-slate-300 px-3 py-2 text-sm"
            />
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <label className="flex items-center gap-2 text-sm font-semibold">
              <input
                type="checkbox"
                checked={editing.isPublished}
                onChange={(e) =>
                  setEditing({ ...editing, isPublished: e.target.checked })
                }
              />
              <span>{t.published}</span>
            </label>
            <label className="flex items-center gap-2 text-sm font-semibold">
              <input
                type="checkbox"
                checked={editing.isArchived}
                onChange={(e) =>
                  setEditing({ ...editing, isArchived: e.target.checked })
                }
              />
              <span>{t.archived}</span>
            </label>
            <label className="inline-flex items-center gap-2 rounded-xl border border-slate-300 px-3 py-1.5 text-xs font-semibold cursor-pointer">
              <Upload className="h-4 w-4" />
              <span>{t.uploadImage}</span>
              <input
                type="file"
                accept="image/*"
                className="hidden"
                onChange={async (e) => {
                  const f = e.target.files?.[0];
                  if (!f) return;
                  const url = await uploadMediaFile(f);
                  if (url) setEditing({ ...editing, imageUrl: url });
                }}
              />
            </label>
          </div>

          <div className="flex gap-3">
            <button
              type="submit"
              disabled={saving}
              className="inline-flex items-center gap-2 rounded-xl bg-[#0f243e] text-white px-4 py-2 text-sm font-semibold"
            >
              <Save className="h-4 w-4" />
              <span>{saving ? t.saving : t.save}</span>
            </button>
            <button
              type="button"
              onClick={() => setEditing(null)}
              className="rounded-xl border border-slate-300 px-4 py-2 text-sm font-semibold"
            >
              {t.cancel}
            </button>
          </div>
        </form>
      )}

      <div className="space-y-3">
        {services.map((srv) => (
          <div
            key={srv.id}
            className="rounded-2xl border border-slate-200 bg-white p-4 flex flex-wrap items-center justify-between gap-4"
          >
            <div>
              <div className="flex items-center gap-2 text-xs">
                <span className="font-mono text-slate-400">{srv.categoryKey}</span>
                <span
                  className={`rounded-full px-2 py-0.5 font-semibold ${
                    srv.isPublished && !srv.isArchived
                      ? "bg-emerald-50 text-emerald-700"
                      : "bg-slate-100 text-slate-600"
                  }`}
                >
                  {srv.isArchived
                    ? t.archived
                    : srv.isPublished
                    ? t.published
                    : t.unpublished}
                </span>
              </div>
              <h3 className="font-bold text-[#0f243e] mt-1">
                {lang === "fr" ? srv.titleFr : srv.titleEn}
              </h3>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setEditing(srv)}
                className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold hover:bg-slate-50"
              >
                {t.edit}
              </button>
              <button
                type="button"
                onClick={() => handleDelete(srv.id)}
                className="rounded-lg border border-red-200 px-2.5 py-1.5 text-xs font-semibold text-red-700 hover:bg-red-50"
                aria-label={t.delete}
              >
                <Trash2 className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ---------------- PRODUCT CATEGORIES ---------------- */
export function ProductsPanel({
  lang,
  products,
  activities,
  onUpdated,
}: {
  lang: AdminLocale;
  products: ProductCategory[];
  activities: Activity[];
  onUpdated: (next: ProductCategory[]) => void;
}) {
  const t = ADMIN_TEXT[lang];
  const [editing, setEditing] = useState<ProductCategory | null>(null);
  const [saving, setSaving] = useState(false);

  function startNew() {
    setEditing({
      id: "",
      activitySlug: activities[0]?.slug || "fournitures-commerce",
      imageUrl: "",
      sortOrder: products.length + 1,
      isActive: true,
      nameFr: "",
      nameEn: "",
      descriptionFr: "",
      descriptionEn: "",
      examplesFr: [],
      examplesEn: [],
      updatedAt: "",
    });
  }

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    if (!editing) return;
    setSaving(true);
    try {
      const method = editing.id ? "PATCH" : "POST";
      const res = await fetch("/api/admin/products", {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(editing),
      });
      const data = await res.json();
      if (res.ok) {
        onUpdated(data.products);
        setEditing(null);
      }
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(id: string) {
    const res = await fetch(`/api/admin/products?id=${encodeURIComponent(id)}`, {
      method: "DELETE",
    });
    const data = await res.json();
    if (res.ok) onUpdated(data.products);
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-end">
        <button
          type="button"
          onClick={startNew}
          className="inline-flex items-center gap-2 rounded-xl bg-[#0f243e] text-white px-4 py-2 text-sm font-semibold"
        >
          <Plus className="h-4 w-4" />
          <span>{t.create}</span>
        </button>
      </div>

      {editing && (
        <form
          onSubmit={handleSave}
          className="rounded-2xl border border-slate-200 bg-white p-6 space-y-4"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <input
              placeholder="Nom catégorie (FR)"
              required
              value={editing.nameFr}
              onChange={(e) => setEditing({ ...editing, nameFr: e.target.value })}
              className="rounded-xl border border-slate-300 px-3 py-2 text-sm"
            />
            <input
              placeholder="Category name (EN)"
              required
              value={editing.nameEn}
              onChange={(e) => setEditing({ ...editing, nameEn: e.target.value })}
              className="rounded-xl border border-slate-300 px-3 py-2 text-sm"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <textarea
              placeholder="Description (FR)"
              rows={2}
              required
              value={editing.descriptionFr}
              onChange={(e) =>
                setEditing({ ...editing, descriptionFr: e.target.value })
              }
              className="rounded-xl border border-slate-300 px-3 py-2 text-sm"
            />
            <textarea
              placeholder="Description (EN)"
              rows={2}
              required
              value={editing.descriptionEn}
              onChange={(e) =>
                setEditing({ ...editing, descriptionEn: e.target.value })
              }
              className="rounded-xl border border-slate-300 px-3 py-2 text-sm"
            />
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <label className="flex items-center gap-2 text-sm font-semibold">
              <input
                type="checkbox"
                checked={editing.isActive}
                onChange={(e) =>
                  setEditing({ ...editing, isActive: e.target.checked })
                }
              />
              <span>{t.active}</span>
            </label>
            <label className="inline-flex items-center gap-2 rounded-xl border border-slate-300 px-3 py-1.5 text-xs font-semibold cursor-pointer">
              <Upload className="h-4 w-4" />
              <span>{t.uploadImage}</span>
              <input
                type="file"
                accept="image/*"
                className="hidden"
                onChange={async (e) => {
                  const f = e.target.files?.[0];
                  if (!f) return;
                  const url = await uploadMediaFile(f);
                  if (url) setEditing({ ...editing, imageUrl: url });
                }}
              />
            </label>
          </div>

          <div className="flex gap-3">
            <button
              type="submit"
              disabled={saving}
              className="inline-flex items-center gap-2 rounded-xl bg-[#0f243e] text-white px-4 py-2 text-sm font-semibold"
            >
              <Save className="h-4 w-4" />
              <span>{saving ? t.saving : t.save}</span>
            </button>
            <button
              type="button"
              onClick={() => setEditing(null)}
              className="rounded-xl border border-slate-300 px-4 py-2 text-sm font-semibold"
            >
              {t.cancel}
            </button>
          </div>
        </form>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {products.map((prod) => (
          <div
            key={prod.id}
            className="rounded-2xl border border-slate-200 bg-white p-5 flex items-start justify-between gap-4"
          >
            <div>
              <span className="text-xs font-semibold text-slate-400">
                {prod.isActive ? t.active : t.inactive}
              </span>
              <h3 className="font-bold text-[#0f243e]">
                {lang === "fr" ? prod.nameFr : prod.nameEn}
              </h3>
              <p className="text-xs text-slate-600 mt-1">
                {lang === "fr" ? prod.descriptionFr : prod.descriptionEn}
              </p>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setEditing(prod)}
                className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold"
              >
                {t.edit}
              </button>
              <button
                type="button"
                onClick={() => handleDelete(prod.id)}
                className="rounded-lg border border-red-200 px-2.5 py-1.5 text-xs text-red-700"
              >
                <Trash2 className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
