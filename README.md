# Veterinaria Mayoral

Next.js 15 (App Router) + TypeScript + Tailwind 3.

## Local (IntelliJ)
1. Abrir la carpeta como proyecto, `npm install`, `npm run dev` y abrir http://localhost:3000.
2. Verificar: `npm run lint`, `npm run typecheck`, `npm run build`.

## Vercel
Subir a GitHub e importar el repo en Vercel (preset Next.js). Opcional: variable `NEXT_PUBLIC_SITE_URL` con el dominio final (https://...).

## Dónde editar
- Textos, teléfono, WhatsApp, horarios, servicios, FAQ, equipo, reseñas: `src/data/site-content.ts`
- Imágenes: `public/images/`
- Pendientes marcados con `TODO` en ese archivo.
