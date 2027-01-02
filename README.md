# STEP TAP — sitio web

Sitio de la escuela de baile STEP TAP. Next.js 16 (App Router), React 19, TypeScript, CSS plano. Publicado en <https://steptap.ru> (servidor propio).

> ¿Vas a continuar el proyecto con Claude en otro ordenador? Lee [docs/GUIA-CLAUDE.md](docs/GUIA-CLAUDE.md).

## Comandos

```bash
npm run dev        # servidor local en http://localhost:3000
npm run build      # compila para producción (lo que hace GitHub Actions)
npm run lint       # revisa el código
npm run typecheck  # revisa tipos de TypeScript
npm run format     # formatea el código con Prettier
```

## Dónde se cambia cada cosa

Los **textos y listas** viven en `data/`; los **estilos** en un `.css` por página. Para cambiar un texto no hace falta tocar componentes.

| Quiero cambiar…                                  | Archivo                          |
| ------------------------------------------------ | -------------------------------- |
| Teléfono, dirección, redes, nombre de la escuela | `data/site.ts`                   |
| Menú (todas las páginas) y menú de la home       | `data/nav.ts`                    |
| Home: FAQ, niveles, tarjetas, marquesina, aренда (alquiler) | `data/home.ts`                   |
| О школе: valores, "чем живёт школа"              | `data/about.ts`                  |
| Направления: tarjetas de estilos                 | `data/directions.ts`             |
| Расписание: clases, niveles, días, horas         | `data/schedule.ts`               |
| Разбор песни: puntos del timeline                | `data/songAnalysis.ts`           |
| Álbumes de la galería                            | `data/gallery.ts` + fotos en `public/gallery/` |
| Colores y fuentes de todo el sitio               | `app/styles/tokens.css`          |
| Estilos de una página                            | `app/<página>/<página>.css` (home: `app/home.css`) |
| Cabecera y pie compartidos                       | `components/layout/SiteHeader.tsx`, `SiteFooter.tsx`, `site-chrome.css` |
| Cabecera de la home (con desplegables)           | `components/layout/HomeHeader.tsx` |
| Animaciones y Liquid Glass                       | `app/motion.css`, `components/motion/MotionEffects.tsx` |
| Título y descripción de una página (SEO)         | `export const metadata` en `app/<página>/page.tsx` |

> Pendiente de decidir: los niveles se llaman distinto en la home ("С НУЛЯ / НАЧИНАЮЩИЕ…", `data/home.ts`) y en el horario ("1.0 СТАРТ … 5.0 ПРОФИ", `data/schedule.ts`). Conviene elegir una sola nomenclatura.

## Cómo añadir una página nueva

1. Copia `app/about/` a `app/<nueva>/` y renombra `about.css` → `<nueva>.css` (y su `import`).
2. En `page.tsx`: cambia `metadata` (título y descripción), el contenido dentro de `<main className="…">`, y deja `<SiteHeader />` arriba y `<SiteFooter />` abajo.
3. Usa un prefijo propio para las clases CSS (ej. `nv-`), para no chocar con otras páginas.
4. Añade una línea en `data/nav.ts` → `mainNav`. Con eso aparece en el menú, en el pie y en el sitemap.
5. `npm run build` y revisa en el navegador a 1280 / 768 / 375 px.

## Comprobar que nada cambió (red de seguridad visual)

Captura las 7 páginas a 1280 / 768 / 375 px y las compara píxel a píxel con una referencia. Úsalo antes y después de cualquier cambio:

```bash
npm run build && npm run shots:baseline   # 1. referencia, ANTES de tocar nada
# … haces los cambios …
npm run build && npm run shots            # 2. captura nueva
npm run shots:diff                        # 3. tabla por página/ancho; falla si algo cambió > 0,1 %
```

Las diferencias se pintan en rojo en `shots/diff/*.png` (el resto de la página queda en gris). La carpeta `shots/` no se sube a git. La primera vez hace falta `npx playwright install chromium`; si no está, el script usa Edge o Chrome del sistema.

## Publicar

Al fusionar en `main`, GitHub Actions publica solo en <https://steptap.ru> (`.github/workflows/deploy.yml`): pasa lint, typecheck y build, prueba la versión nueva junto a la actual y cambia solo si responde. Si algo falla, sigue o vuelve la versión anterior.

**Volver atrás** desde GitHub: Actions → «Публикация steptap.ru» → Run workflow (rama `main`):

- `rollback`: vuelve en segundos a la versión que había antes.
- `publish` con el número completo de un commit de `main`: publica esa versión (a partir de la que añadió `deploy/`).

Volver atrás no cambia `main`: la siguiente fusión publicará otra vez lo que haya allí. Para quitar un cambio del todo, usa «Revert» en su pull request.

En el servidor, la web corre como usuario `steptap` (sin root) en `/srv/steptap`; la clave de GitHub solo puede ejecutar `deploy/steptap-deploy`. Los archivos de `deploy/` no se actualizan solos en el servidor: si cambian, hay que copiarlos como root (`deploy/setup-server.sh` explica dónde va cada uno).
