// src/components/analytics/analytics-scripts.tsx
import Script from "next/script";

import {
  CLARITY_PROJECT_ID,
  CONSENT_STORAGE_KEY,
  GA_MEASUREMENT_ID,
} from "@/lib/analytics";

/**
 * Carga Google Analytics 4 y Microsoft Clarity.
 *
 * Consentimiento: la analítica inicia activa y el visitante puede rechazarla
 * desde el banner (modelo de aviso + oposición). Publicidad siempre denegada.
 * Si el visitante ya rechazó antes, se respeta desde la primera línea.
 */
export function AnalyticsScripts() {
  if (process.env.NODE_ENV !== "production" && process.env.NEXT_PUBLIC_ANALYTICS_DEV !== "1") {
    // En desarrollo no se carga para no ensuciar los datos, salvo que se
    // active con NEXT_PUBLIC_ANALYTICS_DEV=1 en .env.local para probar.
    return null;
  }

  const readConsent = `var __alfConsent=null;try{__alfConsent=localStorage.getItem('${CONSENT_STORAGE_KEY}');}catch(e){}var __alfAnalytics=__alfConsent==='denied'?'denied':'granted';`;

  return (
    <>
      {GA_MEASUREMENT_ID && (
        <>
          <Script id="ga4-init" strategy="afterInteractive">
            {`${readConsent}
window.dataLayer=window.dataLayer||[];
function gtag(){dataLayer.push(arguments);}
window.gtag=gtag;
gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:__alfAnalytics});
gtag('js',new Date());
gtag('config','${GA_MEASUREMENT_ID}');`}
          </Script>
          <Script
            id="ga4-src"
            src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
            strategy="afterInteractive"
          />
        </>
      )}

      {CLARITY_PROJECT_ID && (
        <Script id="clarity-init" strategy="afterInteractive">
          {`${readConsent}
(function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
})(window,document,"clarity","script","${CLARITY_PROJECT_ID}");
window.clarity('consentv2',{ad_Storage:'denied',analytics_Storage:__alfAnalytics});`}
        </Script>
      )}
    </>
  );
}
