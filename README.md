# Satín

Sitio de una página para Satín, limpieza a domicilio con fantasía (Ciudad de México). Es una maqueta.

```bash
npm install
npm run dev     # http://localhost:3000
npm run build && npm start
```

- **Stack:** Next.js (App Router), Tailwind CSS y Motion.
- **Precios:** `lib/pricing.ts` es la única fuente. Los paquetes, los extras y el cotizador leen de ahí.
- **Secciones:** `app/page.tsx` arma la página con los componentes de `components/`.
- **Letra:** la escala de tamaños está en `app/globals.css`. No se usan tamaños sueltos.
- **Fotos:** están en `public/img/` y vienen de Unsplash (ver `public/img/CREDITS.md`).
- **Pendiente:** los formularios de reserva y de postulación solo confirman del lado del cliente y no envían nada a un servidor.
- La página lleva `robots: noindex` mientras sea maqueta.
