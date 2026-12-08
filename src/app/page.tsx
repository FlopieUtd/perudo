import { Game } from "../components/Game";

const structuredData = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Perudo Online",
  alternateName: ["Dudo", "Liar's Dice"],
  url: "https://peru.do/",
  description:
    "Play Perudo (Dudo, Liar's Dice) with friends at the table. Every player opens peru.do on their phone, so no dice are needed.",
  applicationCategory: "GameApplication",
  operatingSystem: "Any",
  browserRequirements: "Requires JavaScript",
  isAccessibleForFree: true,
  offers: { "@type": "Offer", price: "0", priceCurrency: "EUR" },
  author: { "@type": "Person", name: "Floris de Haan" },
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <Game />
    </>
  );
}
