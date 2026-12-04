"use client";

import { useState } from "react";
import { Mail, MessageCircle, Phone, Save } from "lucide-react";
import type { Activity, ClientRequest, RequestStatus } from "@/types";
import { ADMIN_TEXT, type AdminLocale } from "./admin-i18n";

interface RequestsPanelProps {
  lang: AdminLocale;
  requests: ClientRequest[];
  activities: Activity[];
  onUpdated: (next: ClientRequest[]) => void;
}

const STATUSES: RequestStatus[] = [
  "new",
  "analyzing",
  "sourcing",
  "proposal_sent",
  "in_progress",
  "completed",
  "cancelled",
];

export function RequestsPanel({
  lang,
  requests,
  activities,
  onUpdated,
}: RequestsPanelProps) {
  const t = ADMIN_TEXT[lang];
  const [domainFilter, setDomainFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [selected, setSelected] = useState<ClientRequest | null>(
    requests[0] || null
  );
  const [editStatus, setEditStatus] = useState<RequestStatus>(
    requests[0]?.status || "new"
  );
  const [editNotes, setEditNotes] = useState<string>(
    requests[0]?.internalNotes || ""
  );
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState("");

  const filtered = requests.filter((r) => {
    if (domainFilter !== "all" && r.domainSlug !== domainFilter) return false;
    if (statusFilter !== "all" && r.status !== statusFilter) return false;
    return true;
  });

  function selectItem(req: ClientRequest) {
    setSelected(req);
    setEditStatus(req.status);
    setEditNotes(req.internalNotes || "");
    setFeedback("");
  }

  async function saveRequest() {
    if (!selected) return;
    setSaving(true);
    setFeedback("");
    try {
      const res = await fetch("/api/admin/requests", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id: selected.id,
          status: editStatus,
          internalNotes: editNotes,
        }),
      });
      const data = await res.json();
      if (res.ok) {
        onUpdated(data.requests);
        const updated = (data.requests as ClientRequest[]).find(
          (x) => x.id === selected.id
        );
        if (updated) setSelected(updated);
        setFeedback(t.saved);
      }
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-3">
        <select
          value={domainFilter}
          onChange={(e) => setDomainFilter(e.target.value)}
          className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
        >
          <option value="all">{t.allDomains}</option>
          {activities.map((a) => (
            <option key={a.id} value={a.slug}>
              {lang === "fr" ? a.titleFr : a.titleEn}
            </option>
          ))}
        </select>

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
        >
          <option value="all">{t.allStatuses}</option>
          {STATUSES.map((st) => (
            <option key={st} value={st}>
              {t.statuses[st]}
            </option>
          ))}
        </select>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* List */}
        <div className="lg:col-span-5 rounded-2xl border border-slate-200 bg-white overflow-hidden divide-y divide-slate-100 max-h-[600px] overflow-y-auto">
          {filtered.length === 0 ? (
            <p className="p-6 text-sm text-slate-500">0</p>
          ) : (
            filtered.map((req) => (
              <button
                key={req.id}
                type="button"
                onClick={() => selectItem(req)}
                className={`w-full text-left p-4 hover:bg-slate-50 transition-colors ${
                  selected?.id === req.id ? "bg-slate-100" : ""
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs font-bold text-[#0f243e]">
                    {req.reference}
                  </span>
                  <span className="rounded-full bg-slate-200 px-2.5 py-0.5 text-[11px] font-semibold text-slate-800">
                    {t.statuses[req.status]}
                  </span>
                </div>
                <p className="mt-1 font-semibold text-sm text-slate-900">
                  {req.fullName}
                  {req.organization ? ` — ${req.organization}` : ""}
                </p>
                <p className="text-xs text-slate-500 truncate mt-0.5">
                  {req.description}
                </p>
              </button>
            ))
          )}
        </div>

        {/* Detail */}
        <div className="lg:col-span-7">
          {selected ? (
            <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
                <div>
                  <span className="font-mono text-xs font-bold text-[#b59449]">
                    {selected.reference} • {selected.requestType.toUpperCase()}
                  </span>
                  <h3 className="text-lg font-extrabold text-[#0f243e]">
                    {selected.fullName}
                  </h3>
                  {selected.organization && (
                    <p className="text-sm text-slate-600">
                      {selected.organization}
                    </p>
                  )}
                </div>

                <div className="flex flex-wrap gap-2">
                  <a
                    href={`mailto:${selected.email}`}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                  >
                    <Mail className="h-3.5 w-3.5" />
                    <span>Email</span>
                  </a>
                  <a
                    href={`tel:${selected.phone.replace(/\s+/g, "")}`}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                  >
                    <Phone className="h-3.5 w-3.5" />
                    <span>{selected.phone}</span>
                  </a>
                  <a
                    href={`https://wa.me/${selected.phone.replace(/[^\d]/g, "")}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-emerald-700"
                  >
                    <MessageCircle className="h-3.5 w-3.5" />
                    <span>WhatsApp</span>
                  </a>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs bg-slate-50 p-4 rounded-xl">
                <div>
                  <span className="font-bold text-slate-500">Email:</span>{" "}
                  {selected.email}
                </div>
                <div>
                  <span className="font-bold text-slate-500">Domain:</span>{" "}
                  {selected.domainSlug}
                </div>
                <div>
                  <span className="font-bold text-slate-500">Category:</span>{" "}
                  {selected.requesterCategory}
                </div>
                <div>
                  <span className="font-bold text-slate-500">Date:</span>{" "}
                  {new Date(selected.createdAt).toLocaleString()}
                </div>
              </div>

              <div className="space-y-1.5">
                <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  {t.needDetails}
                </p>
                <p className="text-sm text-slate-800 whitespace-pre-wrap rounded-xl border border-slate-200 p-4 bg-slate-50/50">
                  {selected.description}
                </p>
              </div>

              <div className="space-y-4 pt-2 border-t border-slate-100">
                <div className="space-y-1.5">
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-600">
                    Status
                  </label>
                  <select
                    value={editStatus}
                    onChange={(e) =>
                      setEditStatus(e.target.value as RequestStatus)
                    }
                    className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
                  >
                    {STATUSES.map((st) => (
                      <option key={st} value={st}>
                        {t.statuses[st]}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-600">
                    {t.internalNotes}
                  </label>
                  <textarea
                    rows={3}
                    value={editNotes}
                    onChange={(e) => setEditNotes(e.target.value)}
                    className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                  />
                </div>

                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    disabled={saving}
                    onClick={saveRequest}
                    className="inline-flex items-center gap-2 rounded-xl bg-[#0f243e] text-white px-4 py-2.5 text-sm font-semibold hover:bg-[#1a365d]"
                  >
                    <Save className="h-4 w-4" />
                    <span>{saving ? t.saving : t.save}</span>
                  </button>
                  {feedback && (
                    <span className="text-xs font-semibold text-emerald-700">
                      {feedback}
                    </span>
                  )}
                </div>
              </div>
            </div>
          ) : (
            <div className="rounded-2xl border border-slate-200 bg-white p-8 text-sm text-slate-500">
              —
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
