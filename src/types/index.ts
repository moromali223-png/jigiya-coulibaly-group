export type { Locale } from "@/i18n/config";
export type { Dictionary } from "@/i18n/get-dictionary";

export interface SiteConfig {
  name: string;
  url: string;
  defaultLocale: "fr" | "en";
}

export type InterventionMode =
  | "direct_supply"
  | "direct_service"
  | "partner_service";

export type ServiceCategoryKey =
  | "supply_procurement"
  | "specific_sourcing"
  | "it_hardware"
  | "installation_maintenance"
  | "delivery_distribution"
  | "service_coordination"
  | "specialized_providers"
  | "project_support";

export type RequesterCategory =
  | "individual"
  | "company"
  | "ngo"
  | "association"
  | "institution"
  | "partner";

export type RequestType = "quote" | "info";

export type RequestStatus =
  | "new"
  | "analyzing"
  | "sourcing"
  | "proposal_sent"
  | "in_progress"
  | "completed"
  | "cancelled";

export type AdminRole = "super_admin" | "admin" | "editor";

export type AdminPermission =
  | "dashboard"
  | "activities"
  | "services"
  | "products"
  | "requests"
  | "content"
  | "admins";

export interface Activity {
  id: string;
  slug: string;
  sortOrder: number;
  isActive: boolean;
  icon: string;
  imageUrl: string;
  titleFr: string;
  titleEn: string;
  summaryFr: string;
  summaryEn: string;
  descriptionFr: string;
  descriptionEn: string;
  productsFr: string[];
  productsEn: string[];
  servicesFr: string[];
  servicesEn: string[];
  interventionFr: string;
  interventionEn: string;
  updatedAt: string;
}

export interface ServiceItem {
  id: string;
  slug: string;
  categoryKey: ServiceCategoryKey;
  activitySlug: string;
  interventionMode: InterventionMode;
  imageUrl: string;
  isPublished: boolean;
  isArchived: boolean;
  sortOrder: number;
  titleFr: string;
  titleEn: string;
  descriptionFr: string;
  descriptionEn: string;
  needAddressedFr: string;
  needAddressedEn: string;
  itemsConcernedFr: string[];
  itemsConcernedEn: string[];
  createdAt: string;
  updatedAt: string;
}

export interface ProductCategory {
  id: string;
  activitySlug: string;
  imageUrl: string;
  sortOrder: number;
  isActive: boolean;
  nameFr: string;
  nameEn: string;
  descriptionFr: string;
  descriptionEn: string;
  examplesFr: string[];
  examplesEn: string[];
  updatedAt: string;
}

export interface ClientRequest {
  id: string;
  reference: string;
  requestType: RequestType;
  fullName: string;
  organization: string;
  phone: string;
  email: string;
  requesterCategory: RequesterCategory;
  domainSlug: string;
  serviceTitle: string;
  description: string;
  status: RequestStatus;
  internalNotes: string;
  createdAt: string;
  updatedAt: string;
}

export interface AdminUser {
  id: string;
  email: string;
  name: string;
  role: AdminRole;
  permissions: AdminPermission[];
  isActive: boolean;
  lastLoginAt: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface AuditLog {
  id: string;
  adminId: string | null;
  adminEmail: string | null;
  action: string;
  entity: string;
  entityId: string | null;
  details: string | null;
  ipAddress: string | null;
  createdAt: string;
}

export interface SiteSettings {
  companyName: string;
  sloganFr: string;
  sloganEn: string;
  signatureFr: string;
  signatureEn: string;
  heroTitleFr: string;
  heroTitleEn: string;
  heroSubtitleFr: string;
  heroSubtitleEn: string;
  aboutIntroFr: string;
  aboutIntroEn: string;
  logoUrl: string;
  primaryColor: string;
  accentColor: string;
  phone: string;
  whatsapp: string;
  email: string;
  addressFr: string;
  addressEn: string;
  cityCountry: string;
  mapLat: string;
  mapLng: string;
  googleMapsUrl: string;
  hoursFr: string;
  hoursEn: string;
  facebookUrl: string;
  linkedinUrl: string;
  instagramUrl: string;
  tiktokName: string;
  tiktokUrl: string;
  footerNoteFr: string;
  footerNoteEn: string;
  legalEntityInfoFr: string;
  legalEntityInfoEn: string;
  legalHostInfoFr: string;
  legalHostInfoEn: string;
}
