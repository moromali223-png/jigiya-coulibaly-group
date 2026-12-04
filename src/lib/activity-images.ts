import type { Activity } from "@/types";

export const ACTIVITY_IMAGES_BY_SLUG: Record<string, string> = {
  "fournitures-commerce": "/images/activities/domain-commerce.jpg",
  "technologie-numerique": "/images/activities/domain-technology.jpg",
  "logistique-services": "/images/activities/domain-logistics.jpg",
  "projets-solutions": "/images/activities/domain-projects.jpg",
};

const LEGACY_DEFAULT_IMAGES_BY_SLUG: Record<string, string[]> = {
  "fournitures-commerce": [
    "/images/activities/supplies.png",
    "/images/activities/supplies.jpg",
    "/images/activities/supplies.svg",
  ],
  "technologie-numerique": [
    "/images/activities/technology.png",
    "/images/activities/technology.jpg",
    "/images/activities/technology.svg",
  ],
  "logistique-services": [
    "/images/activities/logistics.png",
    "/images/activities/logistics.jpg",
    "/images/activities/logistics.svg",
  ],
  "projets-solutions": [
    "/images/activities/projects.png",
    "/images/activities/projects.jpg",
    "/images/activities/projects.svg",
  ],
};

export function getActivityImageUrl(
  activity: Pick<Activity, "slug" | "imageUrl">
): string {
  const defaultImage = ACTIVITY_IMAGES_BY_SLUG[activity.slug];
  if (!defaultImage) {
    return activity.imageUrl || ACTIVITY_IMAGES_BY_SLUG["fournitures-commerce"];
  }

  const legacyImages = LEGACY_DEFAULT_IMAGES_BY_SLUG[activity.slug];
  if (!activity.imageUrl || legacyImages?.includes(activity.imageUrl)) {
    return defaultImage;
  }

  return activity.imageUrl;
}
