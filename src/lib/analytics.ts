// src/lib/analytics.ts
// IDs públicos (no son secretos). Se dejan como constantes para no depender de
// variables NEXT_PUBLIC_* en el build de Docker/Dokku.

/** ID de medición de Google Analytics 4 (G-XXXXXXXXXX). Vacío = GA4 desactivado. */
export const GA_MEASUREMENT_ID = "G-VVCF7KD211";

/** Project ID de Microsoft Clarity. Vacío = Clarity desactivado. */
export const CLARITY_PROJECT_ID = "zki719ego0";

/** Clave en localStorage donde se guarda la elección del banner de cookies. */
export const CONSENT_STORAGE_KEY = "alf-analytics-consent";

export type ConsentValue = "granted" | "denied";

/** Evento interno para que el banner se entere de cambios en la misma pestaña. */
export const CONSENT_CHANGE_EVENT = "alf-consent-change";

type GtagFn = (...args: unknown[]) => void;
type ClarityFn = (...args: unknown[]) => void;

declare global {
  interface Window {
    gtag?: GtagFn;
    clarity?: ClarityFn;
  }
}

/** Lee la elección guardada (null si el visitante aún no decide). */
export function getStoredConsent(): ConsentValue | null {
  try {
    const value = window.localStorage.getItem(CONSENT_STORAGE_KEY);
    return value === "granted" || value === "denied" ? value : null;
  } catch {
    return null;
  }
}

/** Guarda la elección y la comunica a GA4 y Clarity. */
export function setAnalyticsConsent(value: ConsentValue) {
  try {
    window.localStorage.setItem(CONSENT_STORAGE_KEY, value);
  } catch {
    // localStorage puede no estar disponible (modo privado, etc.)
  }

  window.dispatchEvent(new Event(CONSENT_CHANGE_EVENT));
  window.gtag?.("consent", "update", { analytics_storage: value });
  window.clarity?.("consentv2", {
    ad_Storage: "denied",
    analytics_Storage: value,
  });
}

/** Envía un evento a GA4 (no hace nada si GA4 no está cargado o fue rechazado). */
export function trackEvent(name: string, params?: Record<string, unknown>) {
  window.gtag?.("event", name, params);
}
