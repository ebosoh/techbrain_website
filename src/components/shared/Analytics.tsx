import Script from "next/script";
import { siteConfig } from "@/content/site";

/**
 * Privacy-first analytics loader.
 * Configured via `siteConfig.brand.analytics` in `content/site.ts`.
 */
export function Analytics() {
  const { gtmId, ga4MeasurementId, plausibleDomain } = siteConfig.brand.analytics;
  const hasGa4 = ga4MeasurementId && ga4MeasurementId !== "G-PLACEHOLDER";

  return (
    <>
      {gtmId && (
        <>
          <Script
            src={`https://www.googletagmanager.com/gtm.js?id=${gtmId}`}
            strategy="afterInteractive"
          />
          <Script id="gtm-gtag-init" strategy="afterInteractive">
            {`
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
            `}
          </Script>
        </>
      )}
      {hasGa4 && (
        <>
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${ga4MeasurementId}`}
            strategy="afterInteractive"
          />
          <Script id="ga4-init" strategy="afterInteractive">
            {`
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', '${ga4MeasurementId}', { anonymize_ip: true });
            `}
          </Script>
        </>
      )}
      {plausibleDomain && (
        <Script
          defer
          data-domain={plausibleDomain}
          src="https://plausible.io/js/script.js"
          strategy="afterInteractive"
        />
      )}
    </>
  );
}
