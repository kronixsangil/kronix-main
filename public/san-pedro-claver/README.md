# Propuesta Web y PWA — Centro de Bienestar del Anciano San Pedro Claver de San Gil

Demostración funcional, profesional y responsive (escritorio + experiencia móvil instalable PWA) preparada para presentar a la administración del **Centro de Bienestar del Anciano San Pedro Claver de San Gil, Santander, Colombia**, y diseñada para integrarse posteriormente como una sección independiente en el proyecto **Next.js de KroniX** bajo la ruta `/san-pedro-claver`.

---

## 1. Estructura del proyecto

```text
san-pedro-claver-demo/
├── index.html                           # Punto de entrada único (escritorio + móvil PWA)
├── manifest.webmanifest                 # Manifiesto PWA (standalone, colores e iconos locales)
├── sw.js                                # Service Worker con caché offline de activos locales
├── README.md                            # Documentación en español e integración con KroniX
├── src/
│   ├── config/
│   │   └── centro.config.js             # ÚNICO archivo de configuración (contactos, horarios, endpoint PQR)
│   ├── data/
│   │   └── contenido.data.js            # Fuente única de contenido sincronizado (Web + PWA)
│   ├── styles/
│   │   └── main.css                     # Sistema de diseño editorial, accesible y responsive
│   └── scripts/
│       └── app.js                       # Interacciones, galería 3D/Lightbox, PWA y PQR demostrativo
├── assets/
│   ├── icons/
│   │   ├── logo-san-pedro-claver.png    # Escudo institucional extraído de la referencia
│   │   ├── icon-192.png                 # Icono PWA 192x192
│   │   ├── icon-512.png                 # Icono PWA 512x512
│   │   └── apple-touch-icon.png         # Icono iOS 180x180
│   └── images/
│       ├── hero-portada-desktop.jpg     # Portada escritorio (retrato original integrado al patio real)
│       ├── hero-portada-mobile.jpg      # Portada móvil (retrato original integrado al patio real)
│       ├── historia-arquitectura.jpg    # Arquitectura real en ladrillo del Centro
│       └── espacio-*.jpg                # Fotografías reales de jardines, patios, corredores y áreas comunes
└── docs/
    └── integracion-nextjs-kronix.tsx    # Ejemplo listo para adaptar en App Router de Next.js (/san-pedro-claver)
```

---

## 2. Cómo ejecutar localmente

Este proyecto no requiere dependencias externas de pago, bases de datos ni pasos de compilación para revisarlo localmente. Para que el **Service Worker** y el **Manifiesto PWA** funcionen correctamente, ábrelo mediante un servidor HTTP local (no con doble clic `file://`):

### Opción A — Python 3 (recomendada, sin instalar nada)
```bash
cd san-pedro-claver-demo
python3 -m http.server 8080
```
Luego abre en tu navegador: `http://localhost:8080`

### Opción B — Node.js (`npx serve`)
```bash
cd san-pedro-claver-demo
npx serve . -l 8080
```

### Opción C — VS Code Live Server
Abre la carpeta `san-pedro-claver-demo` en VS Code y haz clic en **Go Live** sobre `index.html`.

---

## 3. Ruta de integración sugerida en Next.js (KroniX)

Para incorporar esta propuesta al sitio oficial de KroniX **sin modificar ni sustituir otras páginas**:

1. Copia los archivos estáticos de `assets/` dentro de `public/san-pedro-claver/assets/`.
2. Copia `manifest.webmanifest` y `sw.js` dentro de `public/san-pedro-claver/` ajustando las rutas relativas al prefijo `/san-pedro-claver/`.
3. Crea la ruta independiente en Next.js App Router:
   - `app/san-pedro-claver/page.tsx` (puedes tomar como base `docs/integracion-nextjs-kronix.tsx`).
   - `app/san-pedro-claver/layout.tsx` con `metadata` propia (`manifest: '/san-pedro-claver/manifest.webmanifest'`).
4. Conecta el formulario PQR a un Route Handler interno de KroniX (por ejemplo `app/api/san-pedro-claver/pqr/route.ts`) y actualiza `pqrEndpointUrl` y `endpointActivo: true` en `src/config/centro.config.js`.

---

## 4. Archivo único de configuración (`src/config/centro.config.js`)

Todos los parámetros editables antes de publicar están centralizados en `src/config/centro.config.js`:

- `integracionKroniX.pqrEndpointUrl`: URL del endpoint oficial de KroniX para recibir PQR.
- `integracionKroniX.pqrConsultaEndpointUrl`: URL futura para consultar estado real por radicado.
- `integracionKroniX.avisosEditorialEndpointUrl`: URL futura para alimentar la cartelera desde un panel editorial.
- `contactoOficial.canalAutorizado`: mantener en `false` hasta recibir confirmación escrita; al pasar a `true`, los botones **“Consultar con Secretaría”** abrirán automáticamente WhatsApp o teléfono oficial.
- `contactoOficial.telefono`, `whatsapp`, `correoInstitucional`.
- `horarios.visitasTexto`, `atencionSecretariaTexto`, `donacionesTexto`.
- `politicaDatos.urlOficial`: enlace a la Política de Tratamiento de Datos Personales autorizada (Ley 1581 de 2012).

---

## 5. Interacciones demostrativas (qué NO está conectado todavía)

| Módulo | Comportamiento actual en la demo | Qué conectar antes de publicar |
| :--- | :--- | :--- |
| **Botones “Consultar con Secretaría”** | Abren un modal informativo indicando que el canal se configurará al aprobar la propuesta. | Teléfono y/o WhatsApp oficial en `centro.config.js`. |
| **Cartelera de Familias** | Muestra 3 avisos de ejemplo claramente marcados como *“Contenido de demostración”*. | Endpoint o panel editorial (CMS) en KroniX. |
| **Control “Avisos del hogar” (PWA)** | Visible pero desactivado y explicado como vista demostrativa. | Servidor de notificaciones push solo si la institución lo autoriza. |
| **Formulario PQR** | Valida campos y genera un radicado local de demostración sin enviar ni guardar datos. | Endpoint oficial de KroniX + Política de Tratamiento de Datos. |
| **Consulta por radicado** | Simula consulta local con el radicado `DEMO-SPC-2026-001` y radicados generados en la sesión. | Endpoint de consulta de radicados en KroniX. |

---

## 6. Lista de datos que debe confirmar el Centro antes de publicar

- [ ] Número telefónico oficial y/o línea de WhatsApp autorizada para Secretaría, visitas y donaciones.
- [ ] Correo electrónico institucional oficial.
- [ ] Horarios confirmados de visitas familiares y atención de Secretaría.
- [ ] Recomendaciones vigentes de ingreso para visitantes.
- [ ] Canales oficiales autorizados para donaciones económicas y recepción en especie (si la administración decide publicarlos).
- [ ] Política de Tratamiento de Datos Personales oficial (Ley 1581 de 2012) y responsable de atención de PQR.
- [ ] Revisión final de la redacción institucional, código REPS (68-04002), Personería Jurídica (No. 11492 del 22 de agosto de 1984) y aprobación expresa de las fotografías publicadas.
