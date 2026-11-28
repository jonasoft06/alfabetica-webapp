// src/components/analytics/cookie-banner.tsx
"use client";

import { useSyncExternalStore } from "react";
import Link from "next/link";

import {
  CLARITY_PROJECT_ID,
  CONSENT_CHANGE_EVENT,
  GA_MEASUREMENT_ID,
  getStoredConsent,
  setAnalyticsConsent,
  type ConsentValue,
} from "@/lib/analytics";

const analyticsEnabled = Boolean(GA_MEASUREMENT_ID || CLARITY_PROJECT_ID);

function subscribe(onChange: () => void) {
  window.addEventListener("storage", onChange);
  window.addEventListener(CONSENT_CHANGE_EVENT, onChange);
  return () => {
    window.removeEventListener("storage", onChange);
    window.removeEventListener(CONSENT_CHANGE_EVENT, onChange);
  };
}

// En el servidor no se muestra; en el cliente solo si aún no hay elección.
const getSnapshot = () => getStoredConsent() === null;
const getServerSnapshot = () => false;

export function CookieBanner() {
  const pending = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  if (!analyticsEnabled || !pending) return null;

  const choose = (value: ConsentValue) => setAnalyticsConsent(value);

  return (
    <div
      role="region"
      aria-label="Aviso de cookies"
      className="fixed inset-x-4 bottom-4 z-50 mx-auto max-w-xl rounded-2xl border-2 border-alf-tangerine bg-alf-crema p-5 text-sm text-alf-eerie-black shadow-lg"
    >
      <p>
        Usamos cookies de análisis para entender cómo se usa el sitio y
        mejorarlo. Puedes rechazarlas sin que afecte tu navegación. Más
        información en nuestro{" "}
        <Link href="/aviso-de-privacidad" className="font-semibold underline">
          aviso de privacidad
        </Link>
        .
      </p>
      <div className="mt-4 flex justify-end gap-3">
        <button
          type="button"
          onClick={() => choose("denied")}
          className="cursor-pointer rounded-full border-2 border-alf-tangerine px-5 py-2 transition-colors hover:bg-alf-tangerine/10"
        >
          Rechazar
        </button>
        <button
          type="button"
          onClick={() => choose("granted")}
          className="cursor-pointer rounded-full bg-alf-tangerine px-5 py-2 text-alf-near-white transition-colors hover:bg-alf-tangerine/90"
        >
          Aceptar
        </button>
      </div>
    </div>
  );
}
