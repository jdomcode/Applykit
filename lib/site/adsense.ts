export function isAdsenseEnabled() {
  return process.env.NEXT_PUBLIC_ADSENSE_ENABLED === "true"
    && process.env.NEXT_PUBLIC_ADSENSE_SITE_APPROVED === "true"
    && process.env.NEXT_PUBLIC_ADSENSE_CONSENT_READY === "true";
}

export function shouldShowAdPlaceholders() {
  return false; // No placeholder-only content in review or production.
}

export function getAdsenseClient() {
  const client = process.env.NEXT_PUBLIC_ADSENSE_CLIENT?.trim();

  if (!client || !client.startsWith("ca-pub-")) {
    return null;
  }

  return client;
}

export function getAdsenseSlot(value: string | undefined) {
  const slot = value?.trim();
  return slot && /^\d+$/.test(slot) ? slot : null;
}

// Deliberately empty until the publisher records actual human editorial review.
const reviewedGeneratorIds: readonly string[] = [];
export function canMonetizeGenerator(slug: string) {
  return isAdsenseEnabled() && reviewedGeneratorIds.includes(slug);
}
