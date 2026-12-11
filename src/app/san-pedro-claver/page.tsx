import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Centro de Bienestar San Pedro Claver | KroniX",
  description:
    "Propuesta web y PWA para el Centro de Bienestar del Anciano San Pedro Claver de San Gil.",
  manifest: "/san-pedro-claver/manifest.webmanifest",
};

export default function SanPedroClaverPage() {
  return (
    <main className="san-pedro-demo">
      <iframe
        src="/san-pedro-claver/index.html"
        title="CEIBA San Pedro Claver — propuesta web y PWA"
        allow="fullscreen"
      />
    </main>
  );
}
