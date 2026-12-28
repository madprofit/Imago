import { existsSync } from "node:fs";
import { join } from "node:path";
import Home from "./ImagoHome";
import { services } from "./services";

const publicDirectory = join(process.cwd(), "public");
const siteUrl = "https://imagomarketing.com";

// Structured data for search engines and AI answers (R10). No address on purpose.
const structuredData = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "IMAGO Marketing",
  url: siteUrl,
  logo: `${siteUrl}/imago-lockup-horizontal-blue.svg`,
  description:
    "IMAGO Marketing is a marketing and public relations firm. We help organizations build a clear brand, reach the right audiences and grow, with strategy, creative, digital and PR under one roof.",
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Marketing and public relations services",
    itemListElement: services.map((service) => ({
      "@type": "Offer",
      itemOffered: {
        "@type": "Service",
        name: service.name,
        description: service.description
      }
    }))
  }
};

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <Home
        logoMarkAvailable={existsSync(
          join(publicDirectory, "imago-flat-logol-blue.svg")
        )}
        wordmarkAvailable={existsSync(
          join(publicDirectory, "imago-wordmark-vertical-white.svg")
        )}
        butterflyScriptAvailable={existsSync(
          join(publicDirectory, "butterfly-loop.js")
        )}
      />
    </>
  );
}
