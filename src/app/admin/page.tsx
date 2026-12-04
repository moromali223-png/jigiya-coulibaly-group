import { Suspense } from "react";
import { redirect } from "next/navigation";
import { getCurrentAdmin, hasPermission } from "@/lib/auth";
import {
  getActivities,
  getAdmins,
  getAuditLogs,
  getDashboardStats,
  getProductCategories,
  getRequests,
  getServices,
  getSiteSettings,
} from "@/lib/site-data";
import { AdminDashboard } from "@/features/admin/AdminDashboard";

async function AdminContent() {
  const admin = await getCurrentAdmin();
  if (!admin) {
    redirect("/admin/login");
  }

  const stats = getDashboardStats();
  const activities = getActivities(true);
  const services = getServices({
    includeUnpublished: true,
    includeArchived: true,
  });
  const products = getProductCategories(true);
  const requests = getRequests();
  const settings = getSiteSettings();
  const admins = hasPermission(admin, "admins") ? getAdmins() : [];
  const auditLogs = hasPermission(admin, "admins") ? getAuditLogs(60) : [];

  return (
    <AdminDashboard
      currentAdmin={admin}
      initialStats={stats}
      initialActivities={activities}
      initialServices={services}
      initialProducts={products}
      initialRequests={requests}
      initialSettings={settings}
      initialAdmins={admins}
      initialAuditLogs={auditLogs}
    />
  );
}

export default function AdminPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-slate-100 flex items-center justify-center text-sm text-slate-600">
          Chargement de l&apos;administration...
        </div>
      }
    >
      <AdminContent />
    </Suspense>
  );
}
