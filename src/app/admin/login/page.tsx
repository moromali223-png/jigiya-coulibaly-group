"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Globe, Lock, ArrowLeft } from "lucide-react";
import { ADMIN_TEXT, type AdminLocale } from "@/features/admin/admin-i18n";

export default function AdminLoginPage() {
  const router = useRouter();
  const [lang, setLang] = useState<AdminLocale>("fr");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const t = ADMIN_TEXT[lang];

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/admin/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Authentication failed");
      } else {
        router.push("/admin");
        router.refresh();
      }
    } catch {
      setError("Network error");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col justify-center items-center p-4">
      <div className="w-full max-w-md bg-white rounded-2xl border border-slate-200 shadow-sm p-8 space-y-6">
        <div className="flex items-center justify-between">
          <Link
            href="/fr"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-[#0a1424]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>{t.backToSite}</span>
          </Link>
          <button
            type="button"
            onClick={() => setLang(lang === "fr" ? "en" : "fr")}
            className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1 text-xs font-semibold text-slate-700 hover:bg-slate-50"
          >
            <Globe className="h-3.5 w-3.5 text-[#d4a242]" />
            <span>{lang === "fr" ? "EN" : "FR"}</span>
          </button>
        </div>

        <div className="flex items-center gap-3">
          <div className="h-11 w-11 rounded-xl bg-[#0a1424] text-[#d4b46a] flex items-center justify-center">
            <Lock className="h-5 w-5" />
          </div>
          <div>
            <h1 className="text-xl font-extrabold text-[#0a1424]">
              {t.loginTitle}
            </h1>
            <p className="text-xs text-slate-500">{t.loginSubtitle}</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1.5">
            <label
              htmlFor="admin-email"
              className="block text-sm font-semibold text-slate-700"
            >
              {t.email}
            </label>
            <input
              id="admin-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-[#0a1424] focus:outline-none"
            />
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="admin-password"
              className="block text-sm font-semibold text-slate-700"
            >
              {t.password}
            </label>
            <input
              id="admin-password"
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-[#0a1424] focus:outline-none"
            />
          </div>

          {error && (
            <p className="rounded-xl bg-red-50 border border-red-200 px-3.5 py-2 text-xs font-medium text-red-700">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-xl bg-[#0a1424] hover:bg-[#132238] disabled:opacity-60 py-3 text-sm font-bold text-white transition-colors"
          >
            {loading ? t.signingIn : t.signIn}
          </button>
        </form>
      </div>
    </div>
  );
}
