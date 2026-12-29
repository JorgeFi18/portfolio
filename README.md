# Jorge Figueroa — portfolio

Sitio personal para compartir en el CV.

## Dónde editar

- [`src/content/copy.ts`](src/content/copy.ts): todos los textos en español (`es`) e inglés (`en`). Ambos objetos deben tener la misma forma; TypeScript avisa si falta una clave en inglés. La ubicación, el título profesional, los repositorios públicos y los textos del diagrama también están ahí.

El sitio vive en `/es` y `/en`. Entrar a `/` redirige según el idioma del navegador, y la última elección queda en una cookie. Cada página declara la otra con `hreflang`.
- [`src/content/profile.ts`](src/content/profile.ts): nombre, contacto (`email`, `linkedin`, `github`), empresas y la tira de tecnologías. Los campos vacíos no se muestran.

## Casos de ingeniería

Cada caso es un archivo en [`src/content/case-studies/`](src/content/case-studies). El modelo está en [`types.ts`](src/content/case-studies/types.ts) y los textos de la plantilla en `caseStudies`, dentro de `copy.ts`.

**Agregar un caso**

1. Creá `src/content/case-studies/<slug>.ts` a partir de [`ai-copilot.ts`](src/content/case-studies/ai-copilot.ts), con `status: "draft"` y contenido en `es` y `en`.
2. Agregalo a `registry` en [`index.ts`](src/content/case-studies/index.ts). Ese orden define el listado y los links anterior/siguiente.
3. Completá solo lo confirmado: los campos opcionales y las secciones vacías no se muestran.

[`template-sample.ts`](src/content/case-studies/template-sample.ts) usa todos los bloques disponibles. No describe un proyecto real y no debe publicarse.

**Revisar borradores**: con `npm run dev`, en `/es/case-studies` y `/en/case-studies`. Los borradores no existen en `npm run build`, ni siquiera en las previews de Vercel. Si el repositorio es público, el archivo sí se puede leer en GitHub.

**Publicar**: cambiá `status` a `"published"` y, si querés, agregá `publishedAt`. Con `featured: true` también aparece en la página principal. El listado, el menú y el sitemap se actualizan solos. Si un proyecto de `copy.ts` tiene ese slug en `replacedBy`, deja de mostrarse.

## Desarrollo

```bash
npm install
npm run dev
```

Abrí [http://localhost:3000](http://localhost:3000).

## Publicar en Vercel

1. Subí el repositorio a GitHub.
2. Importalo en [Vercel](https://vercel.com/new).
3. Opcional: definí `NEXT_PUBLIC_SITE_URL` con la URL final (`https://tu-dominio`). Se usa en la vista previa del link, el sitemap y `robots.txt`.
4. Pegá esa URL en el CV.

El proyecto usa Next.js. No hace falta configurar build: el comando es `npm run build` y el de arranque es `npm start`.
