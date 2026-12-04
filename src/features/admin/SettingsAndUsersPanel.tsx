"use client";

import { useState } from "react";
import { Plus, Save, Upload } from "lucide-react";
import type {
  AdminPermission,
  AdminRole,
  AdminUser,
  AuditLog,
  SiteSettings,
} from "@/types";
import { ADMIN_TEXT, type AdminLocale } from "./admin-i18n";

export function ContentSettingsPanel({
  lang,
  settings,
  onUpdated,
}: {
  lang: AdminLocale;
  settings: SiteSettings;
  onUpdated: (next: SiteSettings) => void;
}) {
  const t = ADMIN_TEXT[lang];
  const [form, setForm] = useState<SiteSettings>(settings);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setSaved(false);
    try {
      const res = await fetch("/api/admin/settings", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (res.ok) {
        onUpdated(data.settings);
        setSaved(true);
      }
    } finally {
      setSaving(false);
    }
  }

  async function uploadLogo(file: File) {
    const fd = new FormData();
    fd.append("file", file);
    const res = await fetch("/api/admin/upload", { method: "POST", body: fd });
    if (res.ok) {
      const data = await res.json();
      if (data.url) setForm({ ...form, logoUrl: data.url });
    }
  }

  return (
    <form
      onSubmit={handleSave}
      className="rounded-2xl border border-slate-200 bg-white p-6 space-y-6"
    >
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="space-y-1">
          <label className="text-xs font-bold text-slate-600">
            Company Name
          </label>
          <input
            value={form.companyName}
            onChange={(e) => setForm({ ...form, companyName: e.target.value })}
            className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
          />
        </div>
        <div className="space-y-1">
          <label className="text-xs font-bold text-slate-600">
            Primary Color
          </label>
          <input
            type="color"
            value={form.primaryColor}
            onChange={(e) => setForm({ ...form, primaryColor: e.target.value })}
            className="h-10 w-full rounded-xl border border-slate-300 px-1 py-1"
          />
        </div>
        <div className="space-y-1">
          <label className="text-xs font-bold text-slate-600">
            Accent Color
          </label>
          <input
            type="color"
            value={form.accentColor}
            onChange={(e) => setForm({ ...form, accentColor: e.target.value })}
            className="h-10 w-full rounded-xl border border-slate-300 px-1 py-1"
          />
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-4 border-y border-slate-100 py-4">
        <img
          src={form.logoUrl || "/logos/logo.svg"}
          alt="Logo"
          className="h-12 w-12 rounded-lg border border-slate-200 object-contain bg-white p-1"
        />
        <input
          value={form.logoUrl}
          onChange={(e) => setForm({ ...form, logoUrl: e.target.value })}
          placeholder="Logo URL"
          className="flex-1 rounded-xl border border-slate-300 px-3 py-2 text-sm"
        />
        <label className="inline-flex items-center gap-2 rounded-xl border border-slate-300 px-3 py-2 text-xs font-semibold cursor-pointer hover:bg-slate-50">
          <Upload className="h-4 w-4" />
          <span>{t.uploadImage}</span>
          <input
            type="file"
            accept="image/*"
            className="hidden"
            onChange={(e) => {
              const f = e.target.files?.[0];
              if (f) uploadLogo(f);
            }}
          />
        </label>
      </div>

      {/* Coordinates */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <input
          placeholder="Phone"
          value={form.phone}
          onChange={(e) => setForm({ ...form, phone: e.target.value })}
          className="rounded-xl border border-slate-300 px-3 py-2 text-sm"
        />
        <input
          placeholder="WhatsApp (digits, e.g. 223...)"
          value={form.whatsapp}
          onChange={(e) => setForm({ ...form, whatsapp: e.target.value })}
          className="rounded-xl border border-slate-300 px-3 py-2 text-sm"
        />
        <input
          placeholder="Email"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          className="rounded-xl border border-slate-300 px-3 py-2 text-sm"
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <input
          placeholder="Adresse (FR)"
          value={form.addressFr}
          onChange={(e) => setForm({ ...form, addressFr: e.target.value })}
          className="rounded-xl border border-slate-300 px-3 py-2 text-sm"
        />
        <input
          placeholder="Address (EN)"
          value={form.addressEn}
          onChange={(e) => setForm({ ...form, addressEn: e.target.value })}
          className="rounded-xl border border-slate-300 px-3 py-2 text-sm"
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <input
          placeholder="Latitude"
          value={form.mapLat}
          onChange={(e) => setForm({ ...form, mapLat: e.target.value })}
          className="rounded-xl border border-slate-300 px-3 py-2 text-sm"
        />
        <input
          placeholder="Longitude"
          value={form.mapLng}
          onChange={(e) => setForm({ ...form, mapLng: e.target.value })}
          className="rounded-xl border border-slate-300 px-3 py-2 text-sm"
        />
        <input
          placeholder="Google Maps URL"
          value={form.googleMapsUrl}
          onChange={(e) => setForm({ ...form, googleMapsUrl: e.target.value })}
          className="rounded-xl border border-slate-300 px-3 py-2 text-sm"
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <input
          placeholder="Horaires (FR)"
          value={form.hoursFr}
          onChange={(e) => setForm({ ...form, hoursFr: e.target.value })}
          className="rounded-xl border border-slate-300 px-3 py-2 text-sm"
        />
        <input
          placeholder="Opening hours (EN)"
          value={form.hoursEn}
          onChange={(e) => setForm({ ...form, hoursEn: e.target.value })}
          className="rounded-xl border border-slate-300 px-3 py-2 text-sm"
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <input
          placeholder="Nom TikTok"
          value={form.tiktokName || ""}
          onChange={(e) => setForm({ ...form, tiktokName: e.target.value })}
          className="rounded-xl border border-slate-300 px-3 py-2 text-sm"
        />
        <input
          placeholder="Lien TikTok (URL)"
          value={form.tiktokUrl || ""}
          onChange={(e) => setForm({ ...form, tiktokUrl: e.target.value })}
          className="rounded-xl border border-slate-300 px-3 py-2 text-sm"
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <textarea
          rows={2}
          placeholder="Hero Title (FR)"
          value={form.heroTitleFr}
          onChange={(e) => setForm({ ...form, heroTitleFr: e.target.value })}
          className="rounded-xl border border-slate-300 px-3 py-2 text-sm"
        />
        <textarea
          rows={2}
          placeholder="Hero Title (EN)"
          value={form.heroTitleEn}
          onChange={(e) => setForm({ ...form, heroTitleEn: e.target.value })}
          className="rounded-xl border border-slate-300 px-3 py-2 text-sm"
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <textarea
          rows={3}
          placeholder="Mentions légales / Immatriculation (FR)"
          value={form.legalEntityInfoFr}
          onChange={(e) =>
            setForm({ ...form, legalEntityInfoFr: e.target.value })
          }
          className="rounded-xl border border-slate-300 px-3 py-2 text-sm"
        />
        <textarea
          rows={3}
          placeholder="Legal Notice / Registration (EN)"
          value={form.legalEntityInfoEn}
          onChange={(e) =>
            setForm({ ...form, legalEntityInfoEn: e.target.value })
          }
          className="rounded-xl border border-slate-300 px-3 py-2 text-sm"
        />
      </div>

      <div className="flex items-center gap-4">
        <button
          type="submit"
          disabled={saving}
          className="inline-flex items-center gap-2 rounded-xl bg-[#0f243e] text-white px-5 py-2.5 text-sm font-bold hover:bg-[#1a365d]"
        >
          <Save className="h-4 w-4" />
          <span>{saving ? t.saving : t.save}</span>
        </button>
        {saved && (
          <span className="text-xs font-semibold text-emerald-700">
            {t.saved}
          </span>
        )}
      </div>
    </form>
  );
}

const ALL_PERMS: AdminPermission[] = [
  "dashboard",
  "activities",
  "services",
  "products",
  "requests",
  "content",
  "admins",
];

export function AdminsPanel({
  lang,
  admins,
  auditLogs,
  onUpdated,
}: {
  lang: AdminLocale;
  admins: AdminUser[];
  auditLogs: AuditLog[];
  onUpdated: (nextAdmins: AdminUser[], nextLogs: AuditLog[]) => void;
}) {
  const t = ADMIN_TEXT[lang];
  const [creating, setCreating] = useState(false);
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState<AdminRole>("editor");
  const [perms, setPerms] = useState<AdminPermission[]>([
    "dashboard",
    "requests",
  ]);
  const [error, setError] = useState("");

  function togglePerm(p: AdminPermission) {
    setPerms((prev) =>
      prev.includes(p) ? prev.filter((x) => x !== p) : [...prev, p]
    );
  }

  async function handleCreate(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    const res = await fetch("/api/admin/users", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        email,
        name,
        password,
        role,
        permissions: perms,
        isActive: true,
      }),
    });
    const data = await res.json();
    if (!res.ok) {
      setError(data.error || "Error");
    } else {
      onUpdated(data.admins, data.auditLogs);
      setCreating(false);
      setEmail("");
      setName("");
      setPassword("");
    }
  }

  async function toggleActive(admin: AdminUser) {
    const res = await fetch("/api/admin/users", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        id: admin.id,
        name: admin.name,
        role: admin.role,
        permissions: admin.permissions,
        isActive: !admin.isActive,
      }),
    });
    const data = await res.json();
    if (res.ok) {
      onUpdated(data.admins, data.auditLogs);
    }
  }

  return (
    <div className="space-y-8">
      <div className="flex justify-end">
        <button
          type="button"
          onClick={() => setCreating((v) => !v)}
          className="inline-flex items-center gap-2 rounded-xl bg-[#0f243e] text-white px-4 py-2 text-sm font-semibold"
        >
          <Plus className="h-4 w-4" />
          <span>{t.create}</span>
        </button>
      </div>

      {creating && (
        <form
          onSubmit={handleCreate}
          className="rounded-2xl border border-slate-200 bg-white p-6 space-y-4"
        >
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <input
              type="email"
              required
              placeholder={t.email}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="rounded-xl border border-slate-300 px-3 py-2 text-sm"
            />
            <input
              required
              placeholder="Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="rounded-xl border border-slate-300 px-3 py-2 text-sm"
            />
            <input
              type="password"
              required
              minLength={8}
              placeholder={`${t.password} (min 8)`}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="rounded-xl border border-slate-300 px-3 py-2 text-sm"
            />
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <select
              value={role}
              onChange={(e) => setRole(e.target.value as AdminRole)}
              className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
            >
              <option value="super_admin">{t.roles.super_admin}</option>
              <option value="admin">{t.roles.admin}</option>
              <option value="editor">{t.roles.editor}</option>
            </select>

            <div className="flex flex-wrap gap-3">
              {ALL_PERMS.map((p) => (
                <label key={p} className="flex items-center gap-1.5 text-xs">
                  <input
                    type="checkbox"
                    checked={perms.includes(p)}
                    onChange={() => togglePerm(p)}
                  />
                  <span>{t.permissions[p]}</span>
                </label>
              ))}
            </div>
          </div>

          {error && <p className="text-xs text-red-700">{error}</p>}

          <button
            type="submit"
            className="rounded-xl bg-[#0f243e] text-white px-4 py-2 text-sm font-semibold"
          >
            {t.save}
          </button>
        </form>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {admins.map((a) => (
          <div
            key={a.id}
            className="rounded-2xl border border-slate-200 bg-white p-5 flex items-center justify-between gap-4"
          >
            <div>
              <p className="font-bold text-[#0f243e]">{a.name}</p>
              <p className="text-xs text-slate-600">{a.email}</p>
              <p className="text-[11px] text-slate-500 mt-1">
                {t.roles[a.role]} • {a.isActive ? t.active : t.inactive}
              </p>
            </div>
            <button
              type="button"
              onClick={() => toggleActive(a)}
              className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold hover:bg-slate-50"
            >
              {a.isActive ? t.inactive : t.active}
            </button>
          </div>
        ))}
      </div>

      {/* Audit log */}
      <div className="rounded-2xl border border-slate-200 bg-white overflow-hidden">
        <div className="px-5 py-3 border-b border-slate-100 font-bold text-sm text-[#0f243e]">
          {t.auditLogTitle}
        </div>
        <div className="divide-y divide-slate-100 max-h-80 overflow-y-auto text-xs">
          {auditLogs.map((log) => (
            <div
              key={log.id}
              className="px-5 py-2.5 flex flex-wrap items-center justify-between gap-2"
            >
              <div>
                <span className="font-mono font-bold text-[#0f243e]">
                  {log.action}
                </span>{" "}
                <span className="text-slate-600">
                  ({log.entity}) — {log.adminEmail || "system"}
                </span>
                {log.details && (
                  <span className="text-slate-500"> • {log.details}</span>
                )}
              </div>
              <span className="text-slate-400">
                {new Date(log.createdAt).toLocaleString()}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
