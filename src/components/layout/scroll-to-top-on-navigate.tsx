// src/components/layout/scroll-to-top-on-navigate.tsx
"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

/**
 * Lleva el scroll al inicio al cambiar de página (p. ej. del footer al
 * cotizador o al aviso de privacidad).
 * - Si la URL trae un ancla (#contacto), no interviene: HashScrollOnLoad
 *   lleva a esa sección.
 * - Si el cambio viene de los botones atrás/adelante del navegador, respeta
 *   la posición que el navegador restaura.
 */
export function ScrollToTopOnNavigate() {
  const pathname = usePathname();
  const isHistoryNavigation = useRef(false);
  const isFirstRender = useRef(true);

  useEffect(() => {
    const onPopState = () => {
      isHistoryNavigation.current = true;
    };
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    if (isHistoryNavigation.current) {
      isHistoryNavigation.current = false;
      return;
    }
    if (window.location.hash) return;

    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [pathname]);

  return null;
}
