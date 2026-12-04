"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Activity as ActivityIcon,
  Briefcase,
  ExternalLink,
  FileText,
  Globe,
  Inbox,
  LayoutDashboard,
  LogOut,
  Package,
  Settings,
  Users,
} from "lucide-react";
import type {
  Activity,
  AdminPermission,
  AdminUser,
  AuditLog,
  ClientRequest,
  ProductCategory,
  ServiceItem,
  SiteSettings,
} from "@/types";
import { ADMIN_TEXT, type AdminLocale } from "./admin-i18n";
import { RequestsPanel } from "./RequestsPanel";
import {
  ActivitiesPanel,
  ProductsPanel,
  ServicesPanel,
} from "./CatalogPanel";
import {
  AdminsPanel,
  ContentSettingsPanel,
} from "./SettingsAndUsersPanel";

interface AdminDashboardProps {
  currentAdmin: AdminUser;
  initialStats: {
    totalRequests: number;
    pendingRequests: number;
    completedRequests: number;
    publishedServices: number;
    activeActivities: number;
  };
  initialActivities: Activity[];
  initialServices: ServiceItem[];
  initialProducts: ProductCategory[];
  initialRequests: ClientRequest[];
  initialSettings: SiteSettings;
  initialAdmins: AdminUser[];
  initialAuditLogs: AuditLog[];
}

export function AdminDashboard({
  currentAdmin,
  initialStats,
  initialActivities,
  initialServices,
  initialProducts,
  initialRequests,
  initialSettings,
  initialAdmins,
  initialAuditLogs,
}: AdminDashboardProps) {
  const router = useRouter();
  const [lang, setLang] = useState<AdminLocale>("fr");
  const [activeTab, setActiveTab] = useState<AdminPermission>("dashboard");

  const [activities, setActivities] = useState(initialActivities);
  const [services, setServices] = useState(initialServices);
  const [products, setProducts] = useState(initialProducts);
  const [requests, setRequests] = useState(initialRequests);
  const [settings, setSettings] = useState(initialSettings);
  const [admins, setAdmins] = useState(initialAdmins);
  const [auditLogs, setAuditLogs] = useState(initialAuditLogs);

  const t = ADMIN_TEXT[lang];

  function canAccess(perm: AdminPermission): boolean {
    if (currentAdmin.role === "super_admin") return true;
    return currentAdmin.permissions.includes(perm);
  }

  async function handleLogout() {
    await fetch("/api/admin/auth/logout", { method: "POST" });
    router.push("/admin/login");
    router.refresh();
  }

  const tabs: { key: AdminPermission; label: string; icon: React.ReactNode }[] = [
    { key: "dashboard", label: t.tabs.dashboard, icon: <LayoutDashboard className="h-4 w-4" /> },
    { key: "requests", label: t.tabs.requests, icon: <Inbox className="h-4 w-4" /> },
    { key: "activities", label: t.tabs.activities, icon: <ActivityIcon className="h-4 w-4" /> },
    { key: "services", label: t.tabs.services, icon: <Briefcase className="h-4 w-4" /> },
    { key: "products", label: t.tabs.products, icon: <Package className="h-4 w-4" /> },
    { key: "content", label: t.tabs.content, icon: <Settings className="h-4 w-4" /> },
    { key: "admins", label: t.tabs.admins, icon: <Users className="h-4 w-4" /> },
  ].filter((tab) => canAccess(tab.key as AdminPermission)) as {
    key: AdminPermission;
    label: string;
    icon: React.ReactNode;
  }[];

  const liveStats = {
    totalRequests: requests.length,
    pendingRequests: requests.filter((r) =>
      ["new", "analyzing", "sourcing", "proposal_sent", "in_progress"].includes(
        r.status
      )
    ).length,
    completedRequests: requests.filter((r) =>
      ["completed", "cancelled"].includes(r.status)
    ).length,
    publishedServices: services.filter((s) => s.isPublished && !s.isArchived)
      .length,
    activeActivities: activities.filter((a) => a.isActive).length,
  };

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col">
      {/* Topbar */}
      <header className="bg-[#0a1424] text-white border-b border-slate-800 px-4 sm:px-6 py-3.5">
        <div className="mx-auto max-w-7xl flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <img
              src={settings.logoUrl || "/logos/logo.svg"}
              alt={settings.companyName}
              className="h-9 w-9 rounded-lg bg-white p-0.5 object-contain"
            />
            <div>
              <p className="text-sm font-extrabold">{t.brand}</p>
              <p className="text-xs text-slate-300">
                {currentAdmin.name} ({t.roles[currentAdmin.role]})
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => setLang(lang === "fr" ? "en" : "fr")}
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/20 px-3 py-1.5 text-xs font-semibold hover:bg-white/10"
            >
              <Globe className="h-3.5 w-3.5 text-[#d4b46a]" />
              <span>{lang === "fr" ? "EN" : "FR"}</span>
            </button>

            <Link
              href={`/${lang}`}
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/20 px-3 py-1.5 text-xs font-semibold hover:bg-white/10"
            >
              <span>{t.backToSite}</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </Link>

            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 rounded-lg bg-red-600/90 hover:bg-red-700 px-3 py-1.5 text-xs font-semibold text-white"
            >
              <LogOut className="h-3.5 w-3.5" />
              <span>{t.logout}</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Layout */}
      <div className="mx-auto max-w-7xl w-full px-4 sm:px-6 py-8 grid grid-cols-1 lg:grid-cols-12 gap-8 flex-1">
        <aside className="lg:col-span-3 space-y-1.5">
          {tabs.map((tab) => (
            <button
              key={tab.key}
              type="button"
              onClick={() => setActiveTab(tab.key)}
              className={`w-full flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold transition-colors ${
                activeTab === tab.key
                  ? "bg-[#0a1424] text-white shadow-xs"
                  : "bg-white text-slate-700 hover:bg-slate-50 border border-slate-200/80"
              }`}
            >
              {tab.icon}
              <span>{tab.label}</span>
            </button>
          ))}
        </aside>

        <section className="lg:col-span-9">
          {activeTab === "dashboard" && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                <div className="rounded-2xl border border-slate-200 bg-white p-5">
                  <p className="text-xs font-bold uppercase text-slate-500">
                    {t.kpi.totalRequests}
                  </p>
                  <p className="text-3xl font-extrabold text-[#0a1424] mt-1">
                    {liveStats.totalRequests || initialStats.totalRequests}
                  </p>
                </div>
                <div className="rounded-2xl border border-slate-200 bg-white p-5">
                  <p className="text-xs font-bold uppercase text-amber-600">
                    {t.kpi.pendingRequests}
                  </p>
                  <p className="text-3xl font-extrabold text-[#0a1424] mt-1">
                    {liveStats.pendingRequests}
                  </p>
                </div>
                <div className="rounded-2xl border border-slate-200 bg-white p-5">
                  <p className="text-xs font-bold uppercase text-emerald-700">
                    {t.kpi.completedRequests}
                  </p>
                  <p className="text-3xl font-extrabold text-[#0a1424] mt-1">
                    {liveStats.completedRequests}
                  </p>
                </div>
                <div className="rounded-2xl border border-slate-200 bg-white p-5">
                  <p className="text-xs font-bold uppercase text-slate-500">
                    {t.kpi.publishedServices}
                  </p>
                  <p className="text-3xl font-extrabold text-[#0a1424] mt-1">
                    {liveStats.publishedServices}
                  </p>
                </div>
                <div className="rounded-2xl border border-slate-200 bg-white p-5">
                  <p className="text-xs font-bold uppercase text-slate-500">
                    {t.kpi.activeActivities}
                  </p>
                  <p className="text-3xl font-extrabold text-[#0a1424] mt-1">
                    {liveStats.activeActivities}
                  </p>
                </div>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white overflow-hidden">
                <div className="px-5 py-4 border-b border-slate-100 flex items-center gap-2 font-bold text-sm text-[#0a1424]">
                  <FileText className="h-4 w-4 text-[#d4a242]" />
                  <span>{t.recentRequests}</span>
                </div>
                <div className="divide-y divide-slate-100">
                  {requests.slice(0, 6).map((req) => (
                    <div
                      key={req.id}
                      className="px-5 py-3.5 flex flex-wrap items-center justify-between gap-2 text-sm"
                    >
                      <div>
                        <span className="font-mono text-xs font-bold text-[#d4a242] mr-2">
                          {req.reference}
                        </span>
                        <span className="font-semibold text-slate-800">
                          {req.fullName}
                        </span>
                        <span className="text-xs text-slate-500 ml-2">
                          ({req.domainSlug})
                        </span>
                      </div>
                      <span className="rounded-full bg-slate-100 px-3 py-0.5 text-xs font-semibold text-slate-700">
                        {t.statuses[req.status]}
                      </span>
                    </div>
                  ))}
                  {requests.length === 0 && (
                    <p className="p-6 text-sm text-slate-500">0</p>
                  )}
                </div>
              </div>
            </div>
          )}

          {activeTab === "requests" && (
            <RequestsPanel
              lang={lang}
              requests={requests}
              activities={activities}
              onUpdated={setRequests}
            />
          )}

          {activeTab === "activities" && (
            <ActivitiesPanel
              lang={lang}
              activities={activities}
              onUpdated={setActivities}
            />
          )}

          {activeTab === "services" && (
            <ServicesPanel
              lang={lang}
              services={services}
              activities={activities}
              onUpdated={setServices}
            />
          )}

          {activeTab === "products" && (
            <ProductsPanel
              lang={lang}
              products={products}
              activities={activities}
              onUpdated={setProducts}
            />
          )}

          {activeTab === "content" && (
            <ContentSettingsPanel
              lang={lang}
              settings={settings}
              onUpdated={setSettings}
            />
          )}

          {activeTab === "admins" && (
            <AdminsPanel
              lang={lang}
              admins={admins}
              auditLogs={auditLogs}
              onUpdated={(nextAdmins, nextLogs) => {
                setAdmins(nextAdmins);
                setAuditLogs(nextLogs);
              }}
            />
          )}
        </section>
      </div>
    </div>
  );
}
