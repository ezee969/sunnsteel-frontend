# Pasada de diseño `ui-pass-1` — registro

**Leer al empezar cada sesión.** Rama `ui-pass-1`, worktree
`sunnsteel-workspace/.claude/worktrees/ui-pass-1/sunnsteel-frontend`.
Nada de esto va a `main` ni se pushea sin el OK explícito del owner.

## Reglas del owner (2026-12-08)

- No tocar lógica, datos, llamadas a la API, rutas, eventos de analytics ni
  textos. Un cambio de texto o de token se **propone** en una lista.
- Reusar los componentes del proyecto; nada de variantes sueltas. Si falta un
  componente, se propone.
- Todo en la rama `ui-pass-<n>`; commits en la rama; sin push ni deploy sin OK.
- Proceso: 1 auditoría (sin código) → OK + lote elegido → 2 plan del lote →
  3 construir (opciones lado a lado con `?ui=b`) → 4 criticar sobre build de
  producción → 5 PDF de revisión → OK → 6 merge a main, medir, siguiente lote.
- Landing al final, foco en la primera pantalla: lo más característico, una
  idea fuerte, botón principal visible sin scroll a 375×667, Lighthouse ≥ 90,
  LCP < 2,5 s.
- Respuestas en español, cortas.

## Autoridad de diseño

`docs/ui-design-system.md` (v1.0 LOCKED + enmiendas §18–§38) y
`docs/ui-motion-spec.md`. Los skills (`frontend-design`, `dataviz`) critican;
el sistema decide (CLAUDE.md, skill `sunnsteel-design`). Un consejo que arregla
un defecto (contraste, foco, 44 px, nombre accesible, overflow) se aplica; uno
que contradice una regla documentada se propone como enmienda.

### Las 10 reglas que aplico

1. Color por rol, un trabajo por acento: tinta = acción (un solo relleno por
   región), verde `success` = hecho según plan, oro `honour` = superó lo
   planeado (≤ 2 por viewport, ≤ 1 por fila), naranja `warning` solo como
   marca, carmesí solo destrucción. Nunca color solo: glifo, palabra o regla.
2. Tipos: Archivo para título de página (24/32) y de sección (16/18); Oswald
   para títulos de ítem, botones y labels en mayúscula **solo a nivel región**;
   Source Sans 3 cuerpo 15; Space Mono para todo número suelto; Bebas solo
   para el número titular de un bloque; Cinzel solo el wordmark.
3. Listas con reglas por defecto, no tarjetas. Solo van en caja: overlays,
   las filas de series en el entrenamiento vivo y el único CTA de la pantalla;
   `panel` para formularios.
4. Radios 0 / 2 / 4 px (full solo avatares). Elevación por tono; una sola
   sombra (overlays, solo claro). Sin gradientes, brillo, blur ni translucidez.
5. Espaciado base 4; gutter 16/24/48; ritmo de región 32/48/64; más aire arriba
   de un título que abajo; una sola columna de página (`.page-column`,
   1200 px) y el masthead nombra la página.
6. Movimiento con tokens (120/200/300 ms); dos firmas (la regla que se dibuja,
   la serie completada); sin entradas de página, fade-ups ni escala en hover;
   press y foco a 0 ms; movimiento reducido desde el SO y desde la app.
7. Estados únicos: `InlineError` con Reintentar, `EmptyModule`, `LoadingRows`
   (`role=status`, `aria-busy`, etiquetado). Settings guarda al cambiar con
   `SaveStatus`.
8. Una elección es `ToggleRow` (subrayado, `aria-pressed`), nunca un botón
   relleno. Editable = campo con borde; solo lectura = sin borde, en mono.
9. Responsive sin breakpoints nuevos; el shell resta 256 px; inputs 16 px bajo
   `md`; campos numéricos ≤ 96 px, grupos de datos ≤ 480 px; ≥ 1280 es el
   "ledger abierto"; táctil 44 px; sin scroll horizontal de 320 a 1440.
10. La landing tiene su propia enmienda (§33): región Night sobre video, rangos
    tipográficos del sitio, oro solo ahí, movimiento cinematográfico permitido,
    poster como LCP, control de pausa, Lighthouse ≥ 95.

## Sesiones

### 2026-12-08 — sesión 1 (Paso 1: auditoría)

- Rama y worktree creados desde `main` @ `438b64eb`.
- Servidores: backend `:4000` y frontend `:3000` (dev, desde el checkout de
  `main`, mismo commit que la rama).
- Capturas: `docs/ui-pass/capturas/` (ignorado por git), generadas por
  `e2e/ui-pass/audit.spec.ts`.
- Corrida `audit`: 37 rutas × 390/768/1440 × 5 estados (lleno, largo en
  español, vacío, error 500, cargando) en oscuro, y claro en lleno: 639/639.
  Foco (`focus.spec.ts`, 14 rutas × 390/1440): 28/28.
- Corrida `audit-live`: entrenamiento real en curso (`UI_PASS_ALLOW_ACTIVE=1`,
  ruta `live`), más Inicio y Entrenar durante la sesión: 30 casos. La sesión
  (`362bfc14…`, Upper A, 2 series de press de banca) se descartó (ABORTED)
  al terminar; ninguna queda activa.
- Incidente: el backend dev entró en un bucle de reinicios sin cambios en su
  árbol (git limpio en `e42cb3d`); lo reinicié y `/api/health` 200 y
  `verify` 401. Causa no identificada.
- Sin analíticas de uso: Vercel Web Analytics no está activo en el proyecto,
  así que el orden de lotes sigue el ciclo central, no datos.
- Herramientas: `summarize.mjs` (resumen por ruta), `contact-sheet.mjs`
  (hojas de estados), `figures.mjs` (figuras compuestas), `build-pdf.mjs`
  (PDF tamaño celular). Fuente del informe: `fuentes/auditoria.html` y
  `fuentes/figuras-auditoria.json`; el PDF (`auditoria-ui-pass-1.pdf`, 20
  páginas, 557 KB) no se versiona.
- Enviada la auditoría al owner. **Esperando OK y elección de lote.**

## Auditoría

Completa en `fuentes/auditoria.html` (por pantalla, con severidad y
capturas). Lo transversal, de mayor a menor impacto:

1. **Objetivos táctiles < 44 px** (ALTA). Casilla de serie en vivo 20×20;
   interruptores de Ajustes 20×20; pasos del asistente 32×32; estrellas de
   Ejercicios 40×40 (×80); `Button` `sm` 36 px y `default` 40 px en el
   teléfono; enlaces en línea de 21 px.
2. **Errores en tres formatos** (ALTA): `InlineError` con glifo (Rutinas,
   Historial, Progreso, Calendario, Actividad, Notificaciones); relleno sin
   glifo (Inicio «RETRY», Ejercicios «Retry» en tarjeta, hilo de Mensajes);
   pantalla carmesí propia (Sesión). Inglés crudo «Internal server error»
   también en español.
3. **Estados que mienten** (ALTA): con 500, Entrenar dice «No Active Workout»
   y el detalle de rutina «Routine not found»; en vivo, con 500, se muestra la
   copia guardada sin aviso.
4. **Carga sin título** (MEDIA): sin masthead/h1 en exercise-detail,
   history-detail, members, messages-thread, profile, routine-detail,
   session, workouts; Entrenar y el detalle de sesión usan texto suelto en vez
   de `LoadingRows`.
5. **Teclado** (MEDIA): sin «Saltar al contenido» (5 paradas de cabecera);
   en Nueva rutina la barra fija Anterior/Siguiente tapa el campo enfocado
   (WCAG 2.4.11); filtros de fecha de Historial sin anillo.
6. **Mastheads angostos a 768** (MEDIA): sesión en vivo, detalle de rutina,
   detalle de sesión.

Sin hallazgos: contraste AA (0 fallos, ambos temas), texto < 12 px (0),
errores de consola en estado lleno (0). Único desborde: Progreso ›
Entrenamientos › Detalle por ejercicio con texto largo (221 px a 390, 144 a
768).

Por pantalla (lo principal):

- **Entrenamiento en vivo**: casilla 20×20; sin aviso si el servidor falla;
  «Finish Session» arriba en escritorio y al final (~1.400 px) en teléfono (a
  contrastar con §27); título en 4 líneas a 768.
- **Entrenar**: error tragado; masthead nombra un estado; carga sin título.
- **Inicio**: rango antes del entrenamiento de hoy; error/carga fuera de
  formato; masthead «Inicio» vs barra «Hoy».
- **Rutinas**: corazón en fila propia; inglés crudo en error; dos «Create
  routine» en vacío.
- **Detalle de rutina**: 500 → «not found»; 4 botones de contorno iguales y
  «Start» de 36 px como acción principal; título angosto a 768.
- **Nueva rutina/editar**: Anterior/Siguiente solo flechas en teléfono; barra
  fija tapa el foco; pasos 32×32.
- **Historial/detalle**: serie = bloque de 6 líneas a 390 (3.122 px); error
  y carga sin título; filtros sin anillo.
- **Progreso**: desborde con texto largo; errores apilados por sección;
  opciones 4W/8W/1Y/All de 37–41 px.
- **Ejercicios**: 80 filas sin «mostrar más» (8.129 px); error en tarjeta.
- **Actividad**: 109 objetivos chicos; 4 reacciones de solo ícono por entrada.
- **Mensajes**: borrar/reportar 34×36; error relleno sin glifo.
- **Perfil**: marco de rango ocupa la primera pantalla; 4 vacíos seguidos sin
  acción.
- **Ajustes**: secciones en caja (≠ listas con filete); 5.854/6.811 px;
  interruptores 20×20.
- **Login/bienvenida**: formulario en caja; «LOG IN ›» con chevron;
  marcador «••••••••»; bienvenida centrada a 1440.

## Lotes propuestos

0. **Transversal** (recomendado primero): 44 px en `Button`/casilla/
   interruptor, un solo `InlineError`, cargas con masthead. Toca
   `components/ui/*` → barrido completo.
1. **Entrenar**: entrenamiento en vivo, Entrenar, Inicio.
2. **Planificar**: Rutinas, detalle de rutina, asistente nuevo/editar.
3. **Revisar**: Historial + detalle de sesión, Progreso.
4. **Biblioteca**: Ejercicios, detalle de ejercicio, Calendario.
5. **Comunidad**: Actividad, Mensajes, Notificaciones.
6. **Perfil y cuenta**: Perfil, Ajustes, Planes.
7. **Entrada**: Login, registro/recuperar, Bienvenida.
8. **Landing** (§33), con su propio proceso.

## Decisiones

| Fecha | Decisión | Por qué |
| --- | --- | --- |

## Aprobado por el owner

| Fecha | Qué |
| --- | --- |

## Mediciones

| Fecha | Pantalla | Build | Métrica | Valor |
| --- | --- | --- | --- | --- |
| 2026-12-08 | todas (37 + vivo) | dev | contraste AA / texto < 12 px | 0 / 0 |
| 2026-12-08 | todas | dev | errores de consola (lleno) | 0 |
| 2026-12-08 | progress-workouts | dev | desborde horizontal (largo) | 221 px @390, 144 @768 |
| 2026-12-08 | vivo / Inicio / Entrenar | dev | objetivos < 44 px @390 | 7 / 8 / 1 |
| 2026-12-08 | Ejercicios / Actividad / Ajustes | dev | objetivos < 44 px @390 | 81 / 109 / 39 |
| 2026-12-08 | Ejercicios / Ajustes › Privacidad / Ajustes / Perfil | dev | alto de main @390 | 8.129 / 6.811 / 5.854 / 5.060 px |

Pendiente (Paso 4): CLS con fuente tardía, Lighthouse móvil y todo lo demás
sobre build de producción.

## Propuestas pendientes (textos, tokens, componentes)

Textos:

1. Sentence case en títulos (§5.2): «This week», «Your goals», «Recent
   activity», «Personal records», «Welcome back», «Workout note», «Routine
   days», «Personal information»…
2. Un solo nombre para Inicio: masthead «Dashboard/Inicio» vs barra
   «Today/Hoy».
3. Entrenar: masthead «Train/Entrenar»; «No active workout» como subtítulo.
4. Errores: nunca «Internal server error»; texto propio de cada sección.
5. Detalle de rutina: texto de error de servidor distinto de «not found».
6. Vivo: aviso cuando el servidor no responde (p. ej. «No pudimos actualizar
   el entrenamiento. Lo intentamos de nuevo cada 15 s»).
7. Perfil propio vacío: enlace «Completar en Ajustes».

Tokens y componentes:

1. «Saltar al contenido» en el shell (componente y texto nuevos).
2. Área táctil de 44 px en `Button` `sm`/`default`, casilla e interruptor
   bajo `md` (área de toque, no tamaño visual).
3. Masthead real durante la carga junto a `LoadingRows`.

Fuera de alcance (lógica; solo con OK):

1. Una sesión ABORTED se ve como en curso en `/workouts/sessions/<id>`.
2. Entrenar y detalle de rutina tratan un 500 como «sin datos».
3. Sesiones «PLAT-04 dry run (delete me)» en la cuenta local ensucian las
   capturas: limpiar antes de las finales.

## Para después

- **Assets con Nano Banana Pro** (el owner tiene acceso): anotar acá qué
  imágenes, vectores o assets mejorarían la app o la landing; se generan
  después, no en esta pasada. Candidatos: estados vacíos, primera pantalla de
  Login (hoy nada característico de Sunnsteel salvo el logo), landing.
- **Claim en el roadmap**: la tabla In-flight de `main` está vacía; esta pasada
  no es un ítem del roadmap. Si al construir toca módulos de otro claim, parar.
