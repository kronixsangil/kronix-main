/**
 * Ejemplo de referencia para integrar la propuesta como ruta independiente
 * en el proyecto Next.js de KroniX: app/san-pedro-claver/page.tsx
 *
 * No modifica ninguna otra página ni layout global de KroniX.
 */

import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Centro de Bienestar del Anciano San Pedro Claver de San Gil',
  description:
    'Tradición vicentina desde 1890 en San Gil, Santander. Información institucional, espacios, guía para familias, ubicación, donaciones y PQR.',
  manifest: '/san-pedro-claver/manifest.webmanifest',
};

export default function SanPedroClaverPage() {
  return (
    <main style={{ width: '100%', minHeight: '100dvh', margin: 0, padding: 0 }}>
      {/* Opción rápida sin conflictos de CSS global: montar los activos en public/san-pedro-claver/
          o migrar las secciones de index.html y src/data/contenido.data.js como componentes React. */}
      <iframe
        src="/san-pedro-claver/index.html"
        title="Centro de Bienestar del Anciano San Pedro Claver de San Gil"
        style={{ width: '100%', height: '100dvh', border: 'none', display: 'block' }}
      />
    </main>
  );
}
