# Guía de trabajo para Claude — STEP TAP

Lo que hay que saber para continuar este proyecto desde cualquier ordenador. El repositorio es **público**: aquí no se escriben contraseñas, claves, teléfonos ni direcciones de servidores.

## Con quién trabajas

- Los dueños de la web no son programadores. Explica en lenguaje sencillo qué va a cambiar y qué ha cambiado, sin jerga.
- Responde en el idioma en que te escriban (español o ruso). Los textos de la web van siempre en **ruso**.
- Enseña capturas de escritorio y móvil antes de publicar y **espera un «sí»**.
- No pidas contraseñas en el chat: cada persona inicia sesión en las páginas oficiales.

## Cómo se publica

**Fusionar en `main` es publicar**: GitHub Actions comprueba, compila y actualiza <https://steptap.ru> en unos 3 minutos. Si algo falla, sigue la versión anterior. No hace falta entrar al servidor ni tener claves SSH. Vercel ya no se usa.

1. `git fetch` y partir de `origin/main` actualizado: puede haber varias personas trabajando a la vez.
2. Crear una rama, hacer el cambio y pasar `npm run lint`, `npx next typegen`, `npm run typecheck` y `npm run build`.
3. Comprobar en el navegador a 1440, 768 y 375 px y comparar con `npm run shots` (ver README).
4. Subir la rama, abrir un pull request y enseñar las capturas.
5. Con el «sí», fusionar, esperar a que termine el workflow «Публикация steptap.ru» y comprobar la web real. La versión publicada está en <https://steptap.ru/version.txt>.

**Volver atrás:** Actions → «Публикация steptap.ru» → Run workflow (rama `main`) → `rollback`.

## Varias personas a la vez

Trabajan en este proyecto al menos dos personas, cada una con su ordenador y su Claude. Los Claude **no comparten conversación ni memoria**: lo que ambos deben saber se escribe en este archivo.

- Al empezar cada tarea: `git fetch`, `gh pr list` y los últimos commits de `main`, para ver qué ha hecho la otra persona.
- Cada cambio, en su propia rama y pull request. Nunca escribir directamente en `main` ni usar `--force`.
- Si el pull request tiene conflictos, unir `main` en la rama sin perder lo de la otra persona. Ante la duda, preguntar.
- Si cambia una decisión, el diseño de MobiFitness o algo pendiente, actualizar esta guía en el mismo pull request.
- El panel de MobiFitness no avisa de cambios simultáneos: recargar la página justo antes de editar.

## Qué se cambia dónde

La tabla completa está en el README. Lo más pedido:

| Cambio                                          | Lugar                                       |
| ----------------------------------------------- | ------------------------------------------- |
| Clases, horas, profesores, plazas               | Panel de MobiFitness (no está en el código) |
| Colores y aspecto del calendario                | Panel de MobiFitness (ver abajo)            |
| Intensivos de enero (mostrar, ocultar, cambiar) | `data/intensives.ts`                        |
| Explicación de niveles bajo el horario          | `data/classes.ts` → `scheduleGuide`         |
| Direcciones y profesora de dancehall            | `data/directions.ts`                        |
| Precios y alquiler                              | `data/prices.ts`                            |
| Teléfono, dirección, redes                      | `data/site.ts`                              |
| Tienda online en «Цены»                         | `data/mobifitness.ts` → `onlineShopEnabled` |

## MobiFitness

Es el sistema de la escuela. La web incrusta sus widgets: horario (`/schedule`) y cuenta (`/account`).

**Entrar al panel:** abrir <https://mobifitness.ru/cp/> en el navegador y pedir a la persona que inicie sesión ella misma. Después puedes trabajar tú en esa pestaña. Hay datos de clientes y pagos: toca solo lo que te pidan y confirma antes de guardar o borrar.

**Aspecto del calendario:** Виджеты → Виджет расписания (`/cp/settings/widget/schedule/new`).

- «Оформление виджета»: CSS propio. La copia está en `docs/mobifitness-horario.css`; si cambias uno, actualiza el otro.
- «Настройки виджета»: «Цвет элементов» es `#f05d93`; «Выводить описание» está desactivado, porque lo sustituye la explicación corta de la web.
- **Los cambios de diseño tardan hasta 4 horas en verse**: su red guarda una copia. No vuelvas a guardar por eso. Los cambios de clases y horas sí salen enseguida.
- El color de cada tarjeta depende del color del tipo de clase en MobiFitness. Si se cambia allí, la tarjeta sale beige hasta ajustar el CSS.
- Ocultas a propósito con CSS: las plazas libres («Свободно мест») y la clase de las 22:00 «5.0 Профи» (actividad `307141`). Siguen existiendo en MobiFitness y en la app.

**Noticias y avisos en la app de clientes:** «Aplicación móvil» en el panel.

- Noticias: `/cp/news`. Notificaciones push: `/cp/notification`.
- Una noticia tiene la casilla de enviar notificación a los clientes. Un push llega a todos los móviles y **no se puede retirar**: antes de publicar, enseña el texto final, la foto, la fecha y a quién llega, y espera el «sí».

**Clientes:** se pueden consultar y editar en el panel cuando lo pidan. Enseña qué vas a cambiar y confirma antes de guardar. No hagas cambios masivos ni borres sin confirmación. Los datos de clientes **nunca** se copian al repositorio, que es público, ni a servicios externos.

**Trampas:**

- Los widgets solo se ven por **https**. En `http://localhost` salen en blanco y aparece el aviso de demora; no es un error. Para probarlos en local hace falta un proxy https.
- MobiFitness a veces tarda 15 segundos o más. Por eso `MobifitnessWidget.tsx` muestra «Загружаем…» y un botón a los 10 segundos.
- Muchas pruebas seguidas activan su límite («слишком частых запросов»). Prueba con calma.
- `useBackGuard.ts` arregla el botón «Atrás», que el widget de la cuenta bloqueaba. No lo quites.

## ВКонтакте y otras redes

- Abre <https://vk.com> en el navegador y pide a la persona que inicie sesión ella misma.
- Prepara el texto y la imagen, enséñalos y publica solo con un «sí» para esa publicación concreta.
- No envíes mensajes a personas ni cambies la configuración del grupo sin que lo pidan.

## Decisiones tomadas

- La escuela es para **adultos y niños**.
- Primera clase: gratis con abono; sin abono, la mitad de la clase suelta.
- El pago online no está conectado: la tienda sigue oculta hasta que lo pidan.
- Del 4 al 10 de enero de 2027 **sí hay clases regulares**, además de los intensivos.
- `/feedback` no se toca: ni añadir ni quitar redirecciones por iniciativa propia.

## Pendiente

- Retirar los intensivos después del 10 de enero de 2027: `showIntensives = false`.
- Decidir si se quita «с 11-го регулярные группы» de los intensivos, porque sí hay clases esa semana.
- En MobiFitness, el nombre de las clases 4.0 y 5.0 lleva un carácter invisible que se ve como un cuadradito: «(▯От 3 лет опыта)».
- Política de privacidad: falta el texto del dueño.
- `/account` conserva los colores rojos de MobiFitness; se puede ajustar igual que el horario.
- Los niveles se llaman distinto en la home (`data/home.ts`) y en el horario.

## Trampas del código

- `redirects()` de `next.config.ts` se aplica antes que los archivos de `public/`. Una regla amplia como `/directions/:path+` rompe las fotos: usar siempre rutas concretas.
- La fuente es Montserrat, pesos 500 y 600. Cualquier otra debe tener cirílico.
- Tras cambiar una imagen sin cambiar su nombre, borra `.next/cache/images` para verla en local.
- Los archivos de `deploy/` no se actualizan solos en el servidor.
