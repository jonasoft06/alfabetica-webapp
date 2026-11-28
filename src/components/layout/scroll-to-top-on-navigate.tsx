// src/components/layout/scroll-to-top-on-navigate.tsx
"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

/**
 * Ejecuta `callback` cuando el scroll del body no esté bloqueado.
 * El menú móvil (Sheet de Radix) bloquea el scroll mientras está abierto y al
 * cerrarse restaura la posición anterior; si subimos antes, esa restauración
 * nos regresa abajo. Por eso esperamos a que se libere el bloqueo.
 */
function whenScrollUnlocked(callback: () => void) {
  const isLocked = () => document.body.hasAttribute("data-scroll-locked");

  if (!isLocked()) {
    callback();
    return () => {};
  }

  let done = false;
  const finish = () => {
    if (done) return;
    done = true;
    observer.disconnect();
    window.clearTimeout(fallback);
    // Un frame extra para que termine la restauración del bloqueo.
    requestAnimationFrame(callback);
  };

  const observer = new MutationObserver(() => {
    if (!isLocked()) finish();
  });
  observer.observe(document.body, { attributes: true, attributeFilter: ["data-scroll-locked"] });

  // Respaldo por si el atributo nunca cambia.
  const fallback = window.setTimeout(finish, 1000);

  return () => {
    done = true;
    observer.disconnect();
    window.clearTimeout(fallback);
  };
}

/**
 * Lleva el scroll al inicio al cambiar de página (p. ej. del footer o del menú
 * móvil al cotizador o al aviso de privacidad).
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

    return whenScrollUnlocked(() => {
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    });
  }, [pathname]);

  return null;
}
