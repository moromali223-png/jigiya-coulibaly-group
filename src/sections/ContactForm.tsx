"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  CheckCircle2,
  Copy,
  LoaderCircle,
  Send,
  ShieldCheck,
} from "lucide-react";
import type {
  Activity,
  Dictionary,
  Locale,
  RequesterCategory,
  RequestType,
} from "@/types";

interface ContactFormProps {
  locale: Locale;
  dict: Dictionary;
  activities: Activity[];
  isHomePage?: boolean;
}

export function ContactForm({
  locale,
  dict,
  activities,
  isHomePage = false,
}: ContactFormProps) {
  const searchParams = useSearchParams();
  const initialDomain =
    searchParams.get("domain") || activities[0]?.slug || "fournitures-commerce";
  const initialService = searchParams.get("service") || "";
  const categoryParam = searchParams.get("category") as RequesterCategory | null;
  const validCategories: RequesterCategory[] = [
    "individual",
    "company",
    "ngo",
    "association",
    "institution",
    "partner",
  ];
  const initialCategory =
    categoryParam && validCategories.includes(categoryParam)
      ? categoryParam
      : "company";

  const [requestType, setRequestType] = useState<RequestType>("info");
  const [fullName, setFullName] = useState("");
  const [organization, setOrganization] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [requesterCategory, setRequesterCategory] =
    useState<RequesterCategory>(initialCategory);
  const [domainSlug, setDomainSlug] = useState(initialDomain);
  const [serviceTitle] = useState(initialService);
  const [subject, setSubject] = useState("");
  const [description, setDescription] = useState(
    initialService ? `${initialService} — ` : ""
  );
  const [quantity, setQuantity] = useState("");
  const [budget, setBudget] = useState("");
  const [deadline, setDeadline] = useState("");
  const [website, setWebsite] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [reference, setReference] = useState("");
  const [copied, setCopied] = useState(false);

  const inputClass =
    "w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-sm text-[#0a1424] placeholder:text-slate-400 outline-none transition-all focus:border-[#d4a242] focus:bg-white focus:ring-4 focus:ring-[#d4a242]/10";
  const labelClass = "text-xs font-bold text-slate-700";

  function validateForm() {
    const errors: Record<string, string> = {};
    if (fullName.trim().length < 2) {
      errors.fullName = locale === "fr" ? "Indiquez votre nom complet." : "Enter your full name.";
    }
    if (phone.trim().length < 6) {
      errors.phone = locale === "fr" ? "Indiquez un numéro valide." : "Enter a valid phone number.";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      errors.email = locale === "fr" ? "Indiquez une adresse e-mail valide." : "Enter a valid email address.";
    }
    if (requestType === "info" && subject.trim().length < 2) {
      errors.subject = locale === "fr" ? "Indiquez le sujet de votre demande." : "Enter the subject of your request.";
    }
    if (description.trim().length < 10) {
      errors.description = locale === "fr" ? "Décrivez votre besoin en quelques détails." : "Describe your need in a few details.";
    }
    setFieldErrors(errors);

    const firstField = Object.keys(errors)[0];
    if (firstField) document.getElementById(firstField)?.focus();
    return Object.keys(errors).length === 0;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErrorMsg("");
    setFieldErrors({});
    if (!validateForm()) return;

    setSubmitting(true);
    try {
      const res = await fetch("/api/requests", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          requestType,
          fullName,
          organization,
          phone,
          email,
          requesterCategory,
          domainSlug,
          serviceTitle: requestType === "quote" ? serviceTitle : subject,
          description:
            requestType === "quote"
              ? `${description}\n\n[DÉTAILS DEVIS]\nQuantité: ${quantity}\nBudget: ${budget}\nDélai: ${deadline}`
              : description,
          website,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        setErrorMsg(data.error || dict.common.error);
      } else {
        setReference(data.reference);
        setFullName("");
        setOrganization("");
        setPhone("");
        setEmail("");
        setSubject("");
        setDescription(initialService ? `${initialService} — ` : "");
        setQuantity("");
        setBudget("");
        setDeadline("");
      }
    } catch {
      setErrorMsg(dict.common.error);
    } finally {
      setSubmitting(false);
    }
  }

  async function copyReference() {
    try {
      await navigator.clipboard.writeText(reference);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  }

  if (reference) {
    return (
      <div className="rounded-3xl border border-emerald-200 bg-emerald-50 p-8 sm:p-10 shadow-xl space-y-6">
        <div className="flex items-start gap-4">
          <div className="h-12 w-12 shrink-0 rounded-full bg-emerald-600 text-white flex items-center justify-center">
            <CheckCircle2 className="h-6 w-6" />
          </div>
          <div className="space-y-2">
            <h3 className="text-xl font-black text-emerald-950">
              {dict.contact.successTitle}
            </h3>
            <p className="text-sm leading-relaxed text-emerald-900">
              {dict.contact.successDesc}
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={copyReference}
          className="flex w-full items-center justify-between rounded-xl border border-emerald-300 bg-white px-4 py-3 text-left"
        >
          <span className="font-mono text-sm font-black text-emerald-950">
            {reference}
          </span>
          {copied ? (
            <CheckCircle2 className="h-4 w-4 text-emerald-700" />
          ) : (
            <Copy className="h-4 w-4 text-emerald-700" />
          )}
        </button>
        <button
          type="button"
          onClick={() => setReference("")}
          className="w-full rounded-xl bg-[#0a1424] px-5 py-3.5 text-sm font-bold text-white hover:bg-[#132238]"
        >
          {locale === "fr" ? "Soumettre une nouvelle demande" : "Submit another request"}
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className={`border border-slate-200 bg-white p-5 shadow-xl space-y-7 sm:p-8 lg:p-10 ${
        isHomePage ? "rounded-[2rem]" : "rounded-3xl"
      }`}
    >
      <div className="space-y-2">
        <h2 className="text-2xl font-black text-[#0a1424] tracking-tight">
          {isHomePage ? dict.home.ctaFormCardTitle : dict.contact.formTitle}
        </h2>
        <p className="text-sm leading-relaxed text-slate-500">
          {isHomePage ? dict.home.ctaFormCardDesc : dict.contact.formDesc}
        </p>
      </div>

      <fieldset className="space-y-3">
        <legend className="text-[10px] font-black uppercase tracking-[0.18em] text-[#b58932]">
          {dict.contact.requestTypeLabel}
        </legend>
        <div className="grid grid-cols-1 gap-2 rounded-2xl border border-slate-200 bg-slate-50 p-1.5 sm:grid-cols-2">
          {(["info", "quote"] as const).map((rt) => (
            <button
              key={rt}
              type="button"
              aria-pressed={requestType === rt}
              onClick={() => setRequestType(rt)}
              className={`rounded-xl px-4 py-3 text-xs font-black uppercase tracking-wider transition-all ${
                requestType === rt
                  ? "bg-[#0a1424] text-white shadow-md"
                  : "text-slate-500 hover:bg-white hover:text-[#0a1424]"
              }`}
            >
              {dict.contact.requestTypes[rt]}
            </button>
          ))}
        </div>
      </fieldset>

      <div className="hidden" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" value={website} onChange={(e) => setWebsite(e.target.value)} />
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        <div className="space-y-2">
          <label htmlFor="fullName" className={labelClass}>{dict.contact.fullNameLabel}</label>
          <input id="fullName" name="fullName" type="text" required autoComplete="name" value={fullName} onChange={(e) => setFullName(e.target.value)} placeholder={locale === "fr" ? "Votre nom complet" : "Your full name"} aria-invalid={!!fieldErrors.fullName} className={inputClass} />
          {fieldErrors.fullName && <p className="text-xs font-semibold text-red-600">{fieldErrors.fullName}</p>}
        </div>
        <div className="space-y-2">
          <label htmlFor="organization" className={labelClass}>{dict.contact.organizationLabel}</label>
          <input id="organization" name="organization" type="text" autoComplete="organization" value={organization} onChange={(e) => setOrganization(e.target.value)} placeholder={locale === "fr" ? "Entreprise ou structure" : "Company or organization"} className={inputClass} />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        <div className="space-y-2">
          <label htmlFor="phone" className={labelClass}>{dict.contact.phoneInputLabel}</label>
          <input id="phone" name="phone" type="tel" required autoComplete="tel" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="+223 ..." aria-invalid={!!fieldErrors.phone} className={inputClass} />
          {fieldErrors.phone && <p className="text-xs font-semibold text-red-600">{fieldErrors.phone}</p>}
        </div>
        <div className="space-y-2">
          <label htmlFor="email" className={labelClass}>{dict.contact.emailInputLabel}</label>
          <input id="email" name="email" type="email" required autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="nom@exemple.com" aria-invalid={!!fieldErrors.email} className={inputClass} />
          {fieldErrors.email && <p className="text-xs font-semibold text-red-600">{fieldErrors.email}</p>}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        <div className="space-y-2">
          <label htmlFor="requesterCategory" className={labelClass}>{dict.contact.requesterCategoryLabel}</label>
          <select id="requesterCategory" name="requesterCategory" value={requesterCategory} onChange={(e) => setRequesterCategory(e.target.value as RequesterCategory)} className={inputClass}>
            {Object.keys(dict.contact.requesterCategories).map((key) => (
              <option key={key} value={key}>{dict.contact.requesterCategories[key as RequesterCategory]}</option>
            ))}
          </select>
        </div>
        <div className="space-y-2">
          <label htmlFor="domainSlug" className={labelClass}>{dict.contact.domainLabel}</label>
          <select id="domainSlug" name="domainSlug" value={domainSlug} onChange={(e) => setDomainSlug(e.target.value)} className={inputClass}>
            {activities.map((act) => (
              <option key={act.id} value={act.slug}>{locale === "fr" ? act.titleFr : act.titleEn}</option>
            ))}
          </select>
        </div>
      </div>

      {requestType === "info" && (
        <div className="space-y-2">
          <label htmlFor="subject" className={labelClass}>{dict.contact.subjectLabel}</label>
          <input id="subject" name="subject" type="text" required value={subject} onChange={(e) => setSubject(e.target.value)} placeholder={locale === "fr" ? "Objet de votre demande" : "Subject of your request"} aria-invalid={!!fieldErrors.subject} className={inputClass} />
          {fieldErrors.subject && <p className="text-xs font-semibold text-red-600">{fieldErrors.subject}</p>}
        </div>
      )}

      <div className="space-y-2">
        <div className="flex items-center justify-between gap-3">
          <label htmlFor="description" className={labelClass}>{dict.contact.descriptionLabel}</label>
          <span className="text-[10px] font-bold tabular-nums text-slate-400">{description.length}/4000</span>
        </div>
        <textarea id="description" name="description" required rows={5} maxLength={4000} placeholder={requestType === "quote" ? (locale === "fr" ? "Décrivez le produit ou le projet, les spécifications et les contraintes..." : "Describe the product or project, specifications and constraints...") : (locale === "fr" ? "Expliquez-nous votre besoin avec les détails utiles..." : "Tell us about your need and useful details...")} value={description} onChange={(e) => setDescription(e.target.value)} aria-invalid={!!fieldErrors.description} className={`${inputClass} resize-y`} />
        {fieldErrors.description && <p className="text-xs font-semibold text-red-600">{fieldErrors.description}</p>}
      </div>

      {requestType === "quote" && (
        <div className="grid grid-cols-1 gap-5 rounded-2xl border border-slate-200 bg-slate-50 p-5 md:grid-cols-2">
          <div className="space-y-2">
            <label htmlFor="quantity" className={labelClass}>{dict.contact.quantityLabel}</label>
            <input id="quantity" name="quantity" type="text" value={quantity} onChange={(e) => setQuantity(e.target.value)} placeholder={locale === "fr" ? "Ex. 20 ordinateurs" : "E.g. 20 computers"} className={`${inputClass} bg-white`} />
          </div>
          <div className="space-y-2">
            <label htmlFor="deadline" className={labelClass}>{dict.contact.deadlineLabel}</label>
            <input id="deadline" name="deadline" type="text" value={deadline} onChange={(e) => setDeadline(e.target.value)} placeholder={locale === "fr" ? "Ex. 2 semaines" : "E.g. 2 weeks"} className={`${inputClass} bg-white`} />
          </div>
          <div className="space-y-2 md:col-span-2">
            <label htmlFor="budget" className={labelClass}>{dict.contact.budgetLabel}</label>
            <input id="budget" name="budget" type="text" value={budget} onChange={(e) => setBudget(e.target.value)} placeholder={locale === "fr" ? "Ex. 5 000 000 FCFA" : "E.g. 5,000,000 XOF"} className={`${inputClass} bg-white`} />
          </div>
        </div>
      )}

      {errorMsg && (
        <div role="alert" className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-bold text-red-700">
          {errorMsg}
        </div>
      )}

      <div className="space-y-3">
        <button type="submit" disabled={submitting} className="flex w-full items-center justify-center gap-3 rounded-xl bg-[#0a1424] px-5 py-4 text-xs font-black uppercase tracking-[0.16em] text-white shadow-lg transition-all hover:bg-[#d4a242] hover:text-[#0a1424] disabled:cursor-not-allowed disabled:opacity-60">
          {submitting ? <LoaderCircle className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
          <span>{submitting ? dict.contact.submittingBtn : dict.contact.submitBtn}</span>
        </button>
        <p className="flex items-center justify-center gap-2 text-center text-[11px] leading-relaxed text-slate-400">
          <ShieldCheck className="h-3.5 w-3.5 shrink-0" />
          {locale === "fr" ? "Vos informations sont utilisées uniquement pour répondre à votre demande." : "Your information is used only to respond to your request."}
        </p>
      </div>
    </form>
  );
}
