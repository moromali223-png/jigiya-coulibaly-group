import { MessageCircle } from "lucide-react";

interface WhatsAppFloatProps {
  whatsapp: string;
  label: string;
}

export function WhatsAppFloat({ whatsapp, label }: WhatsAppFloatProps) {
  const clean = whatsapp.replace(/[^\d]/g, "");
  if (!clean) return null;

  return (
    <a
      href={`https://wa.me/${clean}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="fixed bottom-5 right-5 z-50 inline-flex items-center gap-2 rounded-full bg-emerald-600 px-4 py-3 text-sm font-semibold text-white shadow-lg hover:bg-emerald-700 transition-all hover:scale-105"
    >
      <MessageCircle className="h-5 w-5" />
      <span className="hidden sm:inline">{label}</span>
    </a>
  );
}
