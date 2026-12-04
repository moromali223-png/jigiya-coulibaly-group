import { cacheTag } from "next/cache";
import {
  getActivities,
  getProductCategories,
  getServices,
  getSiteSettings,
} from "./site-data";

export async function getCachedSiteSettings() {
  "use cache";
  cacheTag("jcg-public");
  return getSiteSettings();
}

export async function getCachedActivities() {
  "use cache";
  cacheTag("jcg-public");
  return getActivities(false);
}

export async function getCachedServices() {
  "use cache";
  cacheTag("jcg-public");
  return getServices({ includeUnpublished: false, includeArchived: false });
}

export async function getCachedProductCategories() {
  "use cache";
  cacheTag("jcg-public");
  return getProductCategories(false);
}
