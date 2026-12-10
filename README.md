# Syncitec Web

Sitio web oficial bilingüe de Syncitec, construido con Astro, TypeScript estricto y Tailwind CSS 4.

## Requisitos

- Node.js `26.15.0`.
- npm `11.21.3`.

La versión recomendada se mantiene también en `.nvmrc`; `package.json` declara ambos rangos mediante `engines`.

## Desarrollo local

```bash
npm install
npm run dev
```

El servidor local estará disponible en la URL que indique Astro, normalmente `http://localhost:4321`.

## Comandos

- `npm run dev`: inicia el servidor de desarrollo.
- `npm run build`: genera el sitio estático en `dist/`.
- `npm run preview`: sirve localmente la compilación.
- `npm run check`: ejecuta las comprobaciones de Astro y TypeScript.
- `npm run format`: aplica Prettier.
- `npm run format:check`: verifica el formato sin modificar archivos.

## Estructura inicial

- `src/pages/`: páginas Astro.
- `src/styles/`: estilos globales y entrada de Tailwind.
- `astro.config.mjs`: configuración estática, dominio de producción y Vite.
- `.vscode/`: extensiones y ajustes recomendados para VS Code.

## Contenido y despliegue

La salida es completamente estática y se genera en `dist/`. Para producción, ejecutar `npm run build` y subir únicamente el contenido de `dist/` al document root verificado de Apache/cPanel, después de realizar una copia de seguridad. No se despliega automáticamente desde este repositorio.

## Recursos de marca
Los recursos p�blicos est�n organizados en public/assets/brand/logos/ (logotipos), symbols/, patterns/ e im�genes por secci�n. El logo recibido se conserva localmente en public/assets/brand/logos/logo-syncitec.png y se referencia desde src/config/brand.ts. Las variantes no disponibles no se inventan.

