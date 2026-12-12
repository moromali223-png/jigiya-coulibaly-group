import Link from "next/link";
import { ArrowLeft, Mail } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#0a1424] text-white flex flex-col items-center justify-center px-4 py-16">
      <div className="w-full max-w-lg rounded-3xl border border-[#d4a242]/30 bg-[#132238] p-8 sm:p-10 text-center space-y-6 shadow-2xl">
        <div className="mx-auto h-16 w-24 rounded-xl overflow-hidden border border-[#d4a242]/40 bg-[#0a1424]">
          <img
            src="/logos/official-logo.jpg"
            alt="JIGIYA COULIBALY GROUP"
            className="h-full w-full object-cover"
          />
        </div>

        <div className="space-y-2">
          <p className="font-mono text-sm font-bold tracking-[0.2em] text-[#d4a242]">
            ERREUR 404
          </p>
          <h1 className="text-2xl sm:text-3xl font-extrabold">
            Page introuvable
          </h1>
          <p className="text-sm text-slate-300 leading-relaxed">
            Le lien que vous avez ouvert est incomplet ou n&apos;existe plus.
            Vous pouvez revenir à l&apos;accueil ou nous contacter directement.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
          <Link
            href="/fr"
            className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl bg-[#d4a242] hover:bg-[#c39234] px-6 py-3 text-sm font-bold text-[#0a1424] transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Retour à l&apos;accueil</span>
          </Link>

          <Link
            href="/fr/contact"
            className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl border border-white/25 bg-white/5 hover:bg-white/10 px-6 py-3 text-sm font-semibold text-white transition-colors"
          >
            <Mail className="h-4 w-4 text-[#d4a242]" />
            <span>Nous contacter</span>
          </Link>
        </div>

        <p className="text-[11px] text-slate-400 pt-2">
          JIGIYA COULIBALY GROUP — Solutions • Services • Innovation
        </p>
      </div>
    </div>
  );
}
