# Examen UT05 · Plantilla

Proyecto de partida con Next.js, TypeScript y Tailwind ya configurados.

```bash
npm install
npm run dev        # http://localhost:3000
```

Qué contiene:

- `app/layout.tsx`, `app/page.tsx` y `app/globals.css`: mínimos, para que los completes.
- `lib/tipos.ts`: los tipos `Genero` y `Libro` y las etiquetas de género (ya hechos).
- `datos/libros.ts`: el array de libros del examen (no cambies su contenido).

El alias `@/` apunta a la raíz del proyecto: `import { libros } from "@/datos/libros"`.

Entrega: comprime la carpeta del proyecto **sin** `node_modules` ni `.next`.
