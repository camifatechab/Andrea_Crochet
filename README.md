# Madeja — sitio e-commerce de crochet

Sitio estático en [Astro](https://astro.build) para **Madeja** (Andrea Fatecha):
catálogo de bolsos y carteras de crochet con conversión por WhatsApp
(sin carrito real ni pasarela de pagos).

## Comandos

```bash
npm install       # una sola vez
npm run dev       # desarrollo → http://localhost:4321
npm run build     # genera el sitio en dist/
npm run preview   # sirve dist/ para probar el build
```

## Actualizar el catálogo

Todo el catálogo vive en **`src/data/products.json`**. Para agregar o editar
una pieza no hace falta tocar ninguna otra parte del código:

```json
{
  "slug": "cartera-luna",          // va en la URL: /pieza/cartera-luna
  "nombre": "Cartera Luna",
  "familia": "cartera",            // "bolso" | "cartera" (filtros de la tienda)
  "precio_gs": 180000,             // null => se muestra "Gs •••.•••"
  "descripcion": "…",
  "medidas": "22 × 14 × 6 cm",
  "material": "Hilo trapillo 100% algodón — Arte con Propósito",
  "variantes": [
    { "color": "Verde salvia", "hex": "#6f8a6a", "fotos": [], "disponible": true }
  ],
  "a_pedido": true
}
```

Después de editar, correr `npm run build` y volver a publicar `dist/`
(en Netlify/Vercel el deploy es automático al pushear).

## Pendientes (bloqueantes del handoff)

- **Fotos reales**: los recuadros rayados son placeholders. Cuando lleguen las
  fotos (AVIF/WebP, que muestren textura), cargarlas en `public/fotos/` y
  completar el array `fotos` de cada variante.
- **Precios**: `precio_gs` está en `null` en todas las piezas — el sitio
  muestra `Gs •••.•••` hasta que Andrea los confirme.
- **Dominio**: `astro.config.mjs` y `public/robots.txt` apuntan a
  `https://madeja.com.py` como placeholder; actualizar al registrar el real.
- **Analytics**: el sitio ya dispara el evento de clic en WhatsApp si hay
  Plausible (`window.plausible`) o GA4 (`window.gtag`) cargado; falta agregar
  el script del proveedor elegido en `src/layouts/Layout.astro`.

## Estructura

- `src/lib/site.ts` — `WHATSAPP_NUMBER`, links `wa.me`, formato de precio.
- `src/styles/global.css` — design tokens (colores, tipografía, botones).
- `src/components/` — nav, footer, tarjeta de producto.
- `src/pages/` — `/`, `/coleccion`, `/pieza/<slug>`, `/bolsa`,
  `/personalizados`, `/historia`.
- La bolsa persiste en `localStorage` (`madeja.bolsa.v1`) y el pedido se
  finaliza por WhatsApp con el mensaje prearmado.

Referencia de diseño: `../design_handoff_madeja/` (los `.dc.html` son la
verdad visual; `DIRECTRICES.md` los tokens; `DESARROLLO.md` la guía técnica).
