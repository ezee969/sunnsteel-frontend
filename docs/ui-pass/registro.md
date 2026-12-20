# Pasada de diseño `ui-pass-1` — registro

**Leer al empezar cada sesión.** Rama `ui-pass-1`, worktree
`sunnsteel-workspace/.claude/worktrees/ui-pass-1/sunnsteel-frontend`.
Nada de esto va a `main` ni se pushea sin el OK explícito del owner.

**La pasada cerró el 2026-12-19**, con el lote 18 en `main`: el resumen está
en la sección siguiente.

## Cierre de la pasada (2026-12-19)

La pasada terminó con el lote 18 en `main` (`7d12b60c`) el 2026-12-19: 19
lotes, del 0 al 18, entre el 8 y el 19 de diciembre. Cada uno siguió el
proceso de las reglas del owner: auditoría o base medida, plan aprobado,
construcción en la rama, crítica sobre una build de producción, PDF y el OK
antes de ir a `main`. Después de cada merge, CI y el despliegue de Vercel, y
en producción lo que se podía medir sin iniciar sesión. No queda ninguna
propuesta abierta.

### Qué cambió, lote por lote

| Lote | Qué cambió | La cifra de su PDF |
| --- | --- | --- |
| 0 · Transversal | Áreas de 44 px en `Button`, la casilla y el interruptor; un solo formato de error (`InlineError`); cargas con su masthead (`LoadingRows`) | Controles de menos de 44 px a 390, en 37 pantallas: 448 → 106 |
| 1 · Entrenar, Inicio y el vivo | El aviso del vivo cuando el servidor falla, en la cabecera fija; el error y el masthead de Entrenar; Inicio con un solo nombre y su carga con esqueleto | CLS de Inicio a 390: 0,062 → 0 (Entrenar, 0,034 → 0) |
| 2 · Rutinas, el detalle y el asistente | El detalle con `RouteError` cuando el servidor falla (un 4xx sigue diciendo «Routine not found»); sin el mensaje crudo del servidor; la barra fija del asistente ya no tapa el control enfocado | Controles tapados al avanzar con Tab por el asistente: 62 → 0 |
| 3 · Historial, el detalle de sesión y Progreso | Las series del detalle en tabla desde 375 px (unos dos renglones por serie, no seis); `RouteError` en el detalle; sin el mensaje crudo; el Resumen y Historial aparecen una vez; la página siguiente se pide 600 px antes | CLS de Progreso › Resumen a 390: 0,229 → 0,0001 (Historial, 0,068–0,080 → 0) |
| 4 · Ejercicios, el detalle de ejercicio y el Calendario | Ejercicios espera al historial y aparece una vez; el Calendario sin saltos al cargar; «Retry» → «Try again» en el aviso de historial | CLS a 390: Calendario 0,032 → 0, Ejercicios 0,045 → 0,004 |
| 5 · Actividad, Mensajes y Notificaciones | «Updates» aparece cuando respondió «Today»; los errores de Mensajes sin «Internal server error»; «Try again» en el menú de la campana | CLS de Notificaciones a 390: 0,066 → 0 |
| 6 · Perfil, Ajustes y Planes | Ajustes con `HeroSection`; seis textos de error nuevos; el pie del perfil público; la cabecera con rango llega al contraste AA | CLS del perfil público a 390: 0,12 → 0 |
| 7 · Entrada | Login, registro, recuperar y restablecer, Bienvenida: el pie legal con áreas de 44 (`LegalLinks`); la barra de fuerza con su marca de riesgo; el pie llega con la página; Bienvenida con `InlineError` si la lectura falla | Controles de menos de 44 px a 390 en las seis pantallas: 32 → 0 |
| 8 · Fuentes | Caras de reemplazo con las medidas de las reales (Space Mono sobre Consolas, Menlo o Courier New; Android sobre Roboto); `--font-mono` con `ui-monospace` | Textos que cambian de renglón cuando llega la fuente, en 114 vistas: 79 → 33 |
| 9 · La landing | La acción del hero compacta; el título con una oración por renglón (enmienda de §33.3); sin precarga hacia la app; la barra dice «Empezá gratis», como el hero | Lighthouse en el teléfono, mediana de 10: 79,5 → 90 (escritorio, 88 → 99) |
| 10 · Lo que toca una sola pantalla | Rangos con sus seis paneles desde el principio; las etiquetas de la banda de la landing a 12 px en el teléfono; cinco textos; el nombre de las reacciones a la vista en el teléfono; `InlineError` en «Your plan»; Entrada sin reintentos | Salto al volver a subir por la landing a 390: 0,0249 → 0 |
| 11 · Lo que toca toda la app | Sentence case en 65 títulos en inglés; «Try again» en cinco reintentos; `SkipLink` y `BackLink`; el aviso de un fallo en advertencia; `<main>` reserva el alto de la fila fija; una cara de reemplazo para los botones | Pasos de teclado con el foco debajo de la fila fija, unos 5.500 medidos: 481 → 5 |
| 12 · Las propuestas que quedan | El renglón de la serie pinta solo su borde de arriba; la serie que no se guardó en advertencia (enmienda de §11.7); la semana de Inicio de borde a borde; la calculadora con sus tres estados; Volumen espera a Distribución muscular | Salto de Progreso › Carga con una cuenta nueva a 390: 0,149 → 0 |
| 13 · Las propuestas que quedan | La tira de días en dos renglones; los errores de Entrada traducidos; la banda de la sesión activa desde el primer cuadro; una sesión terminada pasa a Historial; la barra pública sin «Sign in» para quien tiene sesión | Salto de la banda de la sesión activa a 390: 0,0626 → 0 |
| 14 · Las tres propuestas nuevas | Restablecer con la contraseña actual lo dice; el detalle de Historial aparece una vez; un 429 dice «Demasiados intentos» | Salto del detalle de Historial a 390: 0,43 → 0 |
| 15 · Toda la app, otra vez | Cada página aparece una vez (Búsqueda, Logros, el perfil de otro miembro, los enlaces compartidos); sin el texto crudo del servidor; 26 títulos más en sentence case; masthead en las páginas legales y de consumo | Salto de Búsqueda al cargar en el teléfono: 0,38 → 0 |
| 16 · Las nueve propuestas | La página de error del sitio; el adjunto de entrenamiento como el resumen de Historial; `font-display: optional`; un error sin código dice solo su título; los metadatos en el `<head>`; sin precarga hacia las páginas legales; cada raíz carga solo lo suyo (`AppLink`, con su prueba en CI) | Lo que baja Login después de cargar: 1.267 → 819 KB (en producción, 1.488 → 999) |
| 17 · La foto de perfil | Una foto que no se guardó dice solo su título, y sin sesión una frase en el idioma del miembro; un rechazo no se reintenta | Del clic en Guardar al aviso con un rechazo: 2,46 → 0,17 s |
| 18 · Los avisos y el foco | Los avisos nunca pasan del ancho de la pantalla menos sus márgenes; el foco vuelve a «Cambiar foto» al cerrarse el recorte | Veces que el foco vuelve a «Cambiar foto», en 36 casos: 0 → 36 |

### Lo que se midió

- En cada lote, builds de producción locales (`VERCEL_ENV=production`) de la
  base y de la rama, con el backend local y la cuenta de prueba: capturas a
  320, 375, 390, 768, 1280 y 1440 en los dos temas y en español; teclado;
  movimiento reducido; contraste AA; áreas de 44 px; consola; CLS al cargar,
  al desplazarse y con la fuente 3 s tarde; Lighthouse cuando cambiaba lo
  que una página pinta al cargar; el barrido en inglés y en español,
  completo (712 casos) o la parte que el cambio tocaba; `npm run verify`.
- Desde el lote 16, las builds locales se miden con la comprobación de
  fuentes de Next parcheada, sin commitear: una build de Windows no precarga
  ninguna fuente, y con `optional` medía otra cosa que producción.
- En producción, siempre sin iniciar sesión y solo con lecturas. Lo que pide
  una cuenta se midió solo en las builds locales, con la cuenta de prueba.

### En números

|  |  |
| --- | --- |
| Commits propios en `main` | 129, del `dc569c24` al `7d12b60c`; 62 de ellos, de documentación de la pasada (`docs(ui-pass)`) |
| Código | 220 archivos, +5.336 −2.826 (sumando cada commit) |
| Tests | 16 archivos, +827 −38; `npm run verify`: 1.410 tests en el lote 0, 1.458 al cerrar |
| Mensajes | 23 archivos de los dos idiomas, +173 −169 |
| Arnés (`e2e/`) | 16 archivos: la auditoría, las capturas, los PDF, las sondas de CLS, foco, fuentes y la landing, la prueba de las dos raíces que corre en CI, y el barrido y la prueba de CI del entrenamiento, ajustados a los cambios |
| Propuestas | 76: 27 de textos, 32 de tokens y componentes y 17 de lógica. 73 hechas; una reemplazada por otra (el texto 6, por el 10); dos cerradas sin cambio después de medir (los componentes 21 y 27) |
| Sistema de diseño | `docs/ui-design-system.md` cambió en los lotes 8, 9, 11 y 12, siempre dentro de un plan aprobado |
| Último barrido completo | Lote 18: 712/712 en inglés y 712/712 en español |

### Lo que queda

- «Para después», al final de este registro: ocho puntos que entran solo con
  el OK del owner. Los assets con Nano Banana Pro; las fuentes desde el
  repositorio (`next/font/local`); Next en Windows sin precarga de fuentes;
  los mensajes de cada grupo de la app (unos 86 KB en cada precarga hacia la
  app); el aviso de pasos nuevos de Inicio (CLS 0,023 a 390); el arranque de
  JavaScript de la landing (el teléfono queda en 92,5 de mediana en
  producción, el 95 de §33 no se alcanzó); las precargas de fuente que
  comparten la red con el póster de la landing; y la nota del roadmap: esta
  pasada no fue un ítem suyo.
- Sin verificar en producción: lo que pide una sesión (los avisos, el
  recorte de la foto, el entrenamiento en vivo, Ajustes). Se midió en builds
  de producción locales con la cuenta de prueba.
- Fuera de la pasada: el backend local con `--watch` se reinicia sin parar
  al arrancar (sesiones 37, 40 y 41). Para medir usé una entrada sin el
  vigilante en el `launch.json` del workspace, que ya saqué.

### Después del cierre (2026-12-19 y 20)

Con el permiso del owner de seguir con lo que faltaba y subirlo directo una
vez verificado («sigue con todos los arreglos que faltan…», sesión 46), los
ocho puntos de «Para después»:

- Hechos y en producción: las fuentes desde el repositorio, y con ellas la
  precarga en las builds de Windows (`9b001372`); la semana de Inicio que
  llega con la página (`b1fb6ff1`; el aviso de pasos nuevos ya no saltaba);
  los mensajes de cada grupo (`7594722d`: Login baja 80 → 18 KB de documento
  y 152 → 32 KB de prefetch); las precargas de fuente por grupo (`571072fe`:
  Login y las legales 7 → 4, la landing 7 → 6).
- Medido, sin arreglo de código seguro: el arranque de JavaScript de la
  landing. Partir la hidratación por secciones empeoró el bloqueo (mediana
  467 → 685 ms); lo que queda es diseño de la página y necesita al owner.
- Necesitan al owner: los assets con Nano Banana Pro. El claim del roadmap
  no era un arreglo: la tabla In-flight siguió vacía.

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

### 2026-12-08 — sesión 2 (Paso 2: plan del lote 0)

- El owner aprobó la auditoría y el orden: lote 0, después lote 1 («Si»).
  No aprobó todavía las listas de propuestas (textos, componentes nuevos,
  fuera de alcance): siguen pendientes.
- Servidores levantados desde este worktree (backend por el enlace
  `../sunnsteel-backend`). El backend se reinició solo una vez, 60 s después de
  arrancar, sin archivos cambiados en su árbol (segunda vez; causa sin
  identificar). Repetí la corrida que cortó.
- **Corrección de la auditoría (áreas táctiles).** La auditoría midió el
  dibujo de cada control, no lo que un dedo puede tocar. Ahora
  `audit.spec.ts` sondea con `elementFromPoint` desde el centro hacia afuera
  (cuenta pseudo-elementos y etiquetas que activan el control, descuenta lo
  que tapa un vecino). Resultado: la casilla de serie del vivo ya tiene un
  área de 44×44 (`after:-inset-3`) y los interruptores de Ajustes se tocan
  por su etiqueta; ninguno de los dos es un defecto. Corrida `targets`
  (lleno, 390 y 768, ambos temas): ver Mediciones.
- **Corrección de la auditoría (cargas sin título).** 6 de las 8 pantallas
  ya dibujan el esqueleto de su página con un masthead sin texto: su título
  es el nombre de lo que carga (rutina, ejercicio, miembro…), y §28.6 pide
  justamente un esqueleto de anatomía. Solo Historial › detalle (texto suelto)
  y Entrenar (spinner) se apartan. El esqueleto de Perfil y Miembro no se
  anuncia: no tiene `role=status` ni etiqueta, y darle una es un texto nuevo.

### 2026-12-08 — sesión 3 (Pasos 3 y 4: lote 0)

- Construido el lote 0 y commiteado en la rama (`1e010152`, sin push): área
  táctil (`touchTarget` en `Button` y `SelectTrigger`, ancho mínimo en
  `ToggleOption`), errores en `InlineError`/`RouteError` (21 + 9 usos en 27 archivos),
  cargas de Historial › detalle y comentarios en `LoadingRows`.
- Lint, typecheck y tests (1.410/1.410) verdes; build de producción limpio.
- Arnés: `UI_PASS_WIDTHS` acepta 375 y 1280; `UI_PASS_REDUCED_MOTION=1`;
  `cls.spec.ts` mide CLS con fuentes a tiempo, fuentes 3 s tarde y lecturas
  en error.
- Servidor de producción (`next start`) desde el worktree con la config
  temporal `frontend-ui-pass-1-prod` del `launch.json` del workspace (a
  revertir al cerrar). Corrida `lote0`: ver Mediciones.
- **Arnés: el splash tapaba la sonda.** En el teléfono el splash a veces se
  monta después de que el arnés comprobó que no estaba, y tapa la página
  mientras se mide: todos los controles salían «covered» (Ejercicios 0 en
  una corrida y 81 en otra). Ahora cada contexto marca el splash como ya
  reproducido (`ss-splash-played`, lo mismo que hace la app) y la sonda
  anota qué tapa a un control. Las cifras «antes» siguen valiendo: un control
  tapado cuenta como chico solo si su dibujo ya lo era. Los otros «covered»
  restantes son botones desactivados (`pointer-events: none`), correctos.
- **«Antes» en producción.** Para comparar igual con igual, reconstruí el
  código de `dc569c24` con `next build` y lo medí con el mismo arnés
  (`capturas/before-prod`): toques, CLS y las capturas de error y carga del
  PDF. Las capturas de desarrollo mostraban el distintivo de Next.
- **Regresión de CLS encontrada y corregida (`55f4e88e`).** En el perfil
  público, `RouteError` es más bajo que la pila centrada de antes
  (`min-h-[60vh]`), y el pie subía al llegar el error. Envolví el error en
  `min-h-[60vh]` en `members/[identifier]` y `shared/sessions/[token]`;
  vuelve a medir lo mismo que antes (0,031 @390, 0,009 @1440).
- Costo del área táctil: 8 reglas, 825 bytes sin comprimir y ~110 con gzip
  en cada hoja (la de la app y la de la landing, que escanea `components/`).
- Sweep completo sobre la build de producción de la rama: 712/712 en inglés
  y 712/712 en español (3 workers).
- Para no afirmar a ciegas que Progreso @1440 era ruido, volví a construir
  el código de antes y repetí: da las mismas dos cifras (ver Mediciones).
  Restauré la rama (`git checkout HEAD -- app features components lib
  hooks`) y reconstruí.
- PDF del lote: `fuentes/lote0.html` + `fuentes/figuras-lote0.json`
  (`figures.mjs` ahora recorta también a lo ancho: `left`, `cropWidth`).

### 2026-12-08 — sesión 3, cierre (Paso 6: lote 0 en main)

- El owner aprobó el merge («si»). `main` no había avanzado: fast-forward
  `438b64eb..a608f3f5` con los 5 commits de la rama (auditoría, lote 0,
  arreglo de CLS, informe, OK), todos de esta sesión. `npm run verify`
  verde antes del push (1.410/1.410, build OK).
- CI («Frontend CI») y «End-to-end» del commit en verde; Vercel desplegó
  `dpl_EbFe1sqrxVTDVDYCMmUi1Kjy3TfV` a producción, READY, y sirve la misma
  hoja `39135e9a…` que la build local.
- Medido en producción (sin iniciar sesión: las cuentas de producción son
  reales): ver Mediciones.
- Plan del lote 1 escrito; espera las respuestas del owner a sus cinco
  preguntas.

### 2026-12-08 — sesión 4 (Pasos 3 y 4: lote 1)

- Releí el registro. Construido en la rama (`68837e3f`): 1.1 opción A,
  1.2, Entrenar (masthead «Train/Entrenar», carga con `LoadingRows`, error
  con `InlineError`), Inicio (áreas táctiles, esqueletos del rango y de la
  semana, barra «Dashboard/Inicio»), aviso en el vivo y la opción B de la
  carga de Inicio detrás de `?ui=b` (`hooks/use-ui-option.ts`, se borra
  antes del merge con la opción que no elijas).
- Causa del CLS de Inicio a 390 (0,062): el esqueleto del rango medía
  96 px y el rango cargado 180 (0,05 del total); el de la semana 64 contra
  107 (0,012). Ambos pasan a esqueletos con su anatomía; sin cambiar qué se
  muestra.
- Lint, typecheck y tests verdes (1.410/1.410).
- Tropiezo: `preview_start frontend` desde el worktree levantó el servidor
  del checkout principal (el `launch.json` del workspace). Lo detuve y usé
  `frontend-ui-pass-1`; nada se midió contra el principal.
- Paso 4 en build de producción. Dos arreglos más en la rama: la doble
  regla de `.rule-heading` tapaba el área táctil de «Open schedule» y «Manage
  goals» (`pointer-events: none`, `50898a33`), y la línea de resumen de la
  semana colapsaba a 0 px mientras cargaba (`9a8485ba`): el último 0,0027
  del CLS de Inicio.
- Incidente (se repite el del lote 0): el backend dev se reinició solo justo
  después de `POST workouts/sessions/start`, dos veces; la primera quedó sin
  escuchar en :4000 y lo levanté de nuevo (`/api/health` 200). Árbol del
  backend limpio en `e42cb3d`; `api:as-test` guarda su token en la carpeta
  temporal, no en el árbol. Causa no identificada; es del backend, fuera de
  esta pasada.
- La rutina de prueba sigue el bloque «Autumn accumulation»: la sesión de
  prueba se empieza en su día «Upper A - Horizontal»
  (`65521bc0-ccac-40be-8fd6-563f65b6dc8b`), no en el día base.
- Vivo medido con un entrenamiento real de prueba (`53e6e39e…`), descartado
  (ABORTED) al terminar; ninguno queda activo.
- Encontrado: el aviso del vivo, en el lugar aprobado (arriba de la lista),
  aparece ~7 s después de abrir cuando la lectura falla y baja la lista
  (CLS 0,109 @390, 0,043 @1440). No lo cambié: va en el PDF con una
  alternativa (en la cabecera fija, en lugar de la línea de cifras) que pide
  un texto corto nuevo.
- Sweep completo: 700/712 en inglés y en español. Los 12 que fallaron
  (navigation, mobile drawer, drawer close, hover @320/390/430) eran el
  selector `sidebarNav` del sweep: buscaba el `nav` con el enlace
  «Dashboard» y ahora la barra inferior también lo tiene. Lo acoté al `nav`
  que no es la barra; esas suites, 24/24 en los dos idiomas. El sweep
  completo se repite en `main` después del merge.
- PDF del paso 5: `lote1-ui-pass-1.pdf` (259 KB, 12 páginas). Me paro a
  esperar el OK; pregunto A o B para la carga de Inicio y dónde va el aviso.

### 2026-12-08 — sesión 5 (lote 1: elecciones del owner y cierre)

- El owner eligió («1.B / 2.la cabecera / Doy el OK»): la carga de Inicio
  con esqueleto, el aviso del vivo en la cabecera fija y el OK para cerrar
  el lote (merge, push y despliegue).
- Aviso en la cabecera (`25371e98`): se dibuja encima de las cifras, que
  quedan invisibles en su lugar, así la caja guarda su tamaño a cualquier
  ancho y en los dos idiomas. Debajo de `lg`, una línea (glifo, «Sin
  actualizar», «Reintentar»); en `lg`, apilado como las columnas que tapa,
  porque en una línea «Not updated» se partía en dos renglones a 1024 y
  1440. Un `role="status"` permanente anuncia el texto cuando llega.
  «Reintentar» reutiliza `core.common.tryAgain`; la clave nueva es
  `sessionHeader.refreshFailed`; se borran `refreshFailedTitle` y
  `refreshFailedBody`.
- Inicio carga con su esqueleto en la página y en la ruta (`loading.tsx`,
  con el masthead); se borran `DashboardLoading`, `hooks/use-ui-option.ts`,
  `?ui=b` y la clave `loadingLabel`.
- Arnés: alturas para 320 y 1024 (faltaban, y esos casos fallaban al abrir
  el contexto), `UI_LOCALE=es` en todos los estados (las capturas `-es`
  salían en inglés) y sin la ruta `dashboard-b`.
- Visto de nuevo al medir (es el punto 1 de «Fuera de alcance»): descarté la
  sesión de prueba por la API y el navegador que la tenía abierta siguió
  mostrándola en curso: Inicio decía «Workout in progress» y el vivo,
  «Finish Session», aunque el servidor ya respondía `ABORTED`. No es de esta
  rama: en esa página el diff solo agrega el reintento.
- Sesión de prueba `baec90e0…` descartada (ABORTED); ninguna queda activa.
- Cierre (Paso 6): `main` no había avanzado; fast-forward `51844c41..fddb0989`
  con los 7 commits de la rama, todos de esta pasada. «Frontend CI» y
  «End-to-end» del commit en verde; Vercel desplegó
  `dpl_Fm8BP7SwjETynDoLDsNhNHkyFUWP` a producción, READY, y sirve la misma
  hoja `faebcbb1…` que la build local; `/login` carga sin errores de consola
  (sin iniciar sesión: las cuentas de producción son reales). El «Portfolio
  capture» programado de `51844c41` falló por «Rate exceeded» del registro de
  Docker al crear la cuenta de prueba: no es de esta pasada.
- Plan del lote 2 escrito, con capturas nuevas de `main` (`lote2-antes`).

### 2026-12-08 — sesión 6 (lote 2: construir y medir)

- El owner aprobó el plan y delegó las tres preguntas («Si, elige tu que es
  mejor»). Elegí: el detalle muestra `RouteError` salvo cuando la API
  rechaza la rutina (un 4xx), la cabecera A (B no se construyó: con la
  elección delegada no hacía falta compararlas) y sin la línea del mensaje
  crudo en Rutinas y en los borradores.
- Construido sin commits intermedios. Al mirar las hojas a 390, el corazón y
  el ⋮ achicaban toda la columna del título (la descripción y «Términos» se
  partían de más, sobre todo en español): la cabecera pasó a una grilla donde
  solo la fila del título comparte el ancho con ellos.
- Foco: al cerrar «Send in a message» (abierto desde el menú ⋮) el foco caía
  al `body`; vuelve al ⋮. Probado con teclado en la build.
- Tab con las barras fijas del asistente (WCAG 2.4.11), sonda propia
  (`obscure.mjs`, en el scratchpad: Tab ×120 y Shift+Tab ×120, cuenta las
  paradas con el centro tapado). Antes (la build de la rama sin los
  márgenes ni el gancho, igual a `main` en esto): hasta 62 de 238 en el paso
  3 de Editar a 390. Con `scroll-margin` (los márgenes de la barra y del paso
  fijo): 2 en ese caso y 4 en Nueva rutina a 1280. Quedaban los campos que ya
  estaban dentro del área de scroll: Chrome no desplaza un control visible
  aunque una barra lo tape. Un gancho en `WizardNavigation` corre el área lo
  que tapa la barra (o el paso fijo de Editar) más 16 px, solo después de
  teclado: un clic con el mouse en un `select` medio tapado lo movía (Chrome
  lo cuenta como `:focus-visible`) y podía cerrar su lista. Resultado: 0 en
  los 9 casos.
- Sonda táctil: contaba botones desactivados (Start fuera de su día, Anterior
  en el paso 1, Siguiente sin nombre); no reciben toques. Ahora los salta.
  Los «4 / 2 / 1» del plan eran eso: no hubo nada que arreglar en la app. Los
  pasos 1–4 ya tenían el área de 44.
- Casillas de serie del vivo: `after:-inset-3.25` (el área se cuenta desde
  adentro del borde de 1 px). Medido con un entrenamiento de prueba
  (`bcefd145…`, descartado: ABORTED); ninguno queda activo.
- La precarga al pasar el mouse por «Create Routine» del vacío se fue con el
  botón: `EmptyModule` no la acepta. El enlace sigue siendo `next/link`,
  que en producción precarga la ruta al verse.
- Incidente (tercera vez): el backend dev se reinició solo a las 23:24:55 con
  su árbol limpio (`e42cb3d`); una carga dio `ERR_CONNECTION_REFUSED` y al
  minuto respondía (`/api/health` 200). Nada se midió durante el corte.
- CLS nuevo medido: Nueva rutina 0,086 a 390 (0,117 con la API en error). Es
  de `main`: la caja de borradores espera la respuesta del plan
  (`useEntitlement`, `null` hasta que llega) y aparece encima del formulario.
  No lo toqué: reservar su lugar haría saltar la página a las cuentas Free.
  Va a propuestas con opciones.
- `main` local de este worktree quedó en `438b64eb`; `origin/main` es
  `47541ad9`, la base de la rama. Los diffs se leen contra `origin/main`.

### 2026-12-09 — sesión 7 (lote 2 en main; plan del lote 3)

- El owner dio el OK del lote 2 y eligió la opción 1 para el salto de Nueva
  rutina: la caja de borradores debajo del formulario, en el lote 3 («Doy el
  OK, opción 1»).
- Cierre (Paso 6): `origin/main` seguía en `47541ad9`; fast-forward
  `47541ad9..baa03b7d` con los 3 commits de la rama, todos de esta pasada.
  «Frontend CI» y «End-to-end» del commit en verde; Vercel desplegó
  `dpl_AAyRHNDsdzUYUtFx5Xh1GgvfiTJv` a producción, READY, y sirve las mismas
  hojas que la build local (`75d32981…` y `bdb99c88…`, con las clases del
  lote); `/login` carga sin errores de consola (sin iniciar sesión).
- Capturas de `main` para el lote 3 (`lote3-antes`, build de producción):
  144 capturas (8 rutas × 390/768/1440 × 5 estados), CLS (64 casos) y
  teclado (16). `cls.spec` y `focus.spec` suman las cuatro pestañas de
  Progreso que faltaban y el detalle de sesión.
- La ruta `session` (`/workouts/sessions/:id`) es el vivo (lote 1): quedó
  en las capturas pero no entra en el plan.
- Confirmado en el navegador: con los filtros de Historial cerrados (alto 0),
  `#status` recibe el foco y todos los campos siguen en el árbol de
  accesibilidad.

### 2026-12-09 — sesión 8 (lote 3: construir, medir y cierre)

- Plan aprobado con «Si soy el ok. 1A». Construido en la rama sobre
  `baa03b7d`; build de producción, backend local (estaba caído al empezar:
  la app se había reiniciado; lo levanté y comprobé health y verify).
- La primera medición con scroll no bajó (0,106 / 0,071): el observador de
  Historial medía contra la ventana y solo se desplaza `<main>`, así que
  ningún `rootMargin` se aplicaba. Con `root: <main>`, 0 / 0,048.
- Sin otros agentes en la base: sweep completo con 3 workers, 712/712 en
  inglés (13,4 min) y 712/712 en español (13,5 min), por el cambio en
  `Input`. `verify` verde (1.410 tests).
- Commits `52b378ae` (código y registro) y `4420d55c` (fuentes del informe);
  PDF `lote3-ui-pass-1.pdf`, 12 páginas, 269 KB. El owner dio el OK
  («Doy el OK»).
- Cierre (Paso 6): `origin/main` seguía en `baa03b7d`; fast-forward
  `baa03b7d..a9f09f7f` con los 4 commits de la rama, todos de esta pasada.
  «Frontend CI» y «End-to-end» del commit en verde; Vercel desplegó
  `dpl_9CTn9iipXs47tiibvwb99N6Umvsr` a producción, READY, y sirve las mismas
  hojas que la build local (`e2da34d6…`, con las clases del lote, y
  `bdb99c88…`); `/login` carga sin errores de consola (sin iniciar sesión).
  Al empujar subí también la rama `ui-pass-1` a origin, por error; la borré
  enseguida (era el mismo commit que `main`).
- Las mediciones del lote 3 son las de `main`: la build medida tenía el
  mismo código de la app que `a9f09f7f` (los commits siguientes son docs).
- Base del lote 4 (`lote4-antes`) con esa misma build: 90 capturas (3 rutas ×
  375/390/768/1280/1440 × 5 estados), CLS (24 casos) y teclado (6).
  `cls.spec` suma el detalle de ejercicio y el Calendario; `focus.spec`, el
  detalle. En el navegador: el área de «This week», los controles de la
  semana entre semanas y el enlace tapado a 320 en español.

### 2026-12-09 — sesión 9 (lote 4: construir y medir)

- Plan aprobado con «Si», con el texto del aviso de historial de Ejercicios
  («Retry» → «Try again»). Construido en la rama sobre `7e301ea3`; build de
  producción y backend local.
- **Diagnóstico corregido (4.3)**: el plan decía que la línea de totales de
  la Semana guardaba un espacio común que medía 0. La Semana ya tenía
  espacio duro: el salto (0,032) venía de los controles, que cabían junto a
  «This week» mientras cargaba y se iban abajo al llegar los totales. Lo
  arregla el cambio de controles aprobado. El espacio común estaba en los
  totales del Mes: le puse el duro (un carácter, fuera del plan; lo dice el
  PDF).
- Ejercicios: la primera versión esperaba también los reintentos del
  historial (~7 s con el historial caído). La lista espera solo su primera
  respuesta, datos o primer fallo, y un «Try again» del miembro no la oculta.
- Queda 0,004 en Ejercicios a 390: «80 exercises» aparece junto a «New
  exercise» y corre la fila (ya estaba en la base). Va como propuesta.
- El plan decía que «Try again» era el texto de «todos los demás» desde el
  lote 0: en inglés siguen cuatro «Retry». Va como propuesta de texto.
- Sweep acotado (157 casos, 2 workers): 157/157 en inglés y 157/157 en
  español. `verify` verde (1.410 tests).
- Commit `b2983e00` (código); informe `lote4-ui-pass-1.pdf`, 12 páginas,
  190 KB. Espera el OK del owner.

### 2026-12-09 — sesión 10 (lote 4 en main; base del lote 5)

- El owner dio el OK del lote 4 («Doy el OK»).
- Cierre (Paso 6): `origin/main` seguía en `a9f09f7f`; fast-forward
  `a9f09f7f..5596ca29` con los 4 commits de la rama, todos de esta pasada
  (empujé solo `ui-pass-1:main`; la rama no se subió). «Frontend CI» y
  «End-to-end» del commit en verde; Vercel desplegó
  `dpl_5pZanGGeBRbR8aFdvkG194Ps8Zny` a producción, READY, y sirve las mismas
  hojas que la build local (`7097d4f8…`, con las clases del lote, y
  `bdb99c88…`); `/login` carga sin errores de consola (sin iniciar sesión).
- Las mediciones del lote 4 son las de `main`: la build medida tenía el
  mismo código de la app que `5596ca29` (después de `b2983e00` solo hay
  docs).
- Base del lote 5 (`lote5-antes`, build de producción con el código de
  `5596ca29`): 150/150 capturas, CLS y teclado de las cinco pantallas (ver
  Mediciones). `audit`, `cls` y `focus` suman `activity-yours`,
  `notifications` y `messages-thread` donde faltaban.
- Plan del lote 5 escrito; espera el OK.

### 2026-12-09 — sesión 11 (lote 5 en la rama)

- El owner aprobó el plan del lote 5 y los cuatro puntos («OK, los cuatro»).
- Notificaciones: «Updates» espera a `useTodaysWorkouts().isPending`, las
  mismas lecturas que hace «Today» (ninguna llamada nueva). CLS 0,066 → 0 a
  390 y 0,009 → 0 a 1440. El costo, medido: con solo las lecturas de
  «Today» en 500, «Updates» aparece a los 7,7 s.
- Mensajes: la conversación carga con volver real, la cabecera como bloques
  y las filas; volver queda a 72 px cargando y cargada. Al medir, la rama
  del error bajaba volver 16 px (CLS 0 → 0,0032 a 390): le di el envoltorio
  de la carga (una clase, fuera del plan; ver Decisiones). Medido otra vez:
  0.
- El 0,007 que queda en la conversación a 390 es el cambio de fuente, no el
  lote (una fila pasa de 88 a 76 px). Va como propuesta 9 de componentes;
  Nuevo mensaje, que carga sin su forma, como la 8.
- Actividad: la copia local de `LoadingRows` en Yours se borró.
- Sweep acotado (143 casos, 2 workers): 143/143 en inglés y 143/143 en
  español. `verify` verde (1.410 tests).
- Commit `d1c96d0a` (código); informe `lote5-ui-pass-1.pdf`, 13 páginas,
  193 KB. Espera el OK del owner.

### 2026-12-09 — sesión 12 (lote 5 en main; base del lote 6)

- El owner dio el OK del lote 5 («Doy el OK»).
- Cierre (Paso 6): `origin/main` seguía en `5596ca29`; fast-forward
  `5596ca29..eaa0be1b` con los 4 commits de la rama, todos de esta pasada
  (empujé solo `ui-pass-1:main`; la rama no se subió). «Frontend CI» y
  «End-to-end» del commit en verde; Vercel desplegó
  `dpl_AyuzKu1DYavRU9wBpP3D13KC2VVv` a producción, READY, y sirve las
  mismas hojas que la build local (`9209ad65…` y `bdb99c88…`); `/login`
  carga sin errores de consola (sin iniciar sesión).
- Las mediciones del lote 5 son las de `main`: la build medida tenía el
  mismo código de la app que `eaa0be1b` (después de `d1c96d0a` solo hay
  docs).
- Base del lote 6 (`lote6-antes`, build de producción con el código de
  `eaa0be1b`): 240/240 capturas, CLS (64 casos) y teclado (16) de las ocho
  pantallas, y Lighthouse del perfil público (ver Mediciones). `cls` y
  `focus` suman las pestañas de Ajustes, Planes y el perfil público donde
  faltaban.
- Arnés: en las páginas sin sesión la sonda táctil desplaza el documento, no
  `<main>`, y solo se devolvía `<main>`: la primera pantalla del perfil
  público salía en el pie. `measure()` devuelve ahora los dos; recapturé el
  perfil público (30/30). Pudo afectar las capturas de primera pantalla de
  login, registro y recuperar (lote 1) donde la página es más alta que la
  pantalla; las mediciones no cambian.
- Arnés: el contraste lee el fondo de los ancestros, y el marco del rango es
  una capa hermana, así que no lo vio. Lighthouse sí (3,79:1).
- Plan del lote 6 escrito; espera el OK.

### 2026-12-09 — sesión 13 (lote 6 en la rama)

- El owner aprobó el plan del lote 6 con las opciones recomendadas («ok,
  elijo los recomendados»): 1, 2 y 5 como estaban; 3 (a), solo `/members`;
  4 (a), la propuesta 9 en un lote propio; el opcional (propuesta 7), no.
- Perfil: `text-ink-2` dentro del marco del rango. Medido por píxel en 72
  casos (6 rangos × 3 estilos × 2 temas × 390/1440): 6,15:1 el peor renglón
  (antes 3,79:1); axe no lo decide porque el marco tapa el texto. Lighthouse
  a11y del perfil público 95 → 100. Toques chicos a 390, 25 → 0. Carga con
  `LoadingRows` («Profile»); `ProfileLoading` borrado. La revisión del diff
  encontró que una relectura fallida habría tapado datos ya cargados: los
  errores de Destacados y Logros salen solo si la lectura nunca respondió.
- Perfil público: la carga y el error guardan la primera pantalla
  (`100svh` menos la cabecera): CLS 0,1208 → 0,0004 a 390.
- Ajustes: `HeroSection`; siete tarjetas con `LoadingRows` e
  `InlineError`; Controles de notificación con la misma cabecera en todos
  los estados; `Input` con anillo en `type=time` (teclado 3 → 0). Al
  medir: Lugares con 2 filas dejaba 0,0091 a 390; con 3, 0,0014 (y 0,0203
  con la API en error; ver Decisiones). «Your plan» soltaba su renglón con
  el plan en 500 (0,0146, sonda): ahora lo guarda también si falla, 0.
- Planes: Preguntas y la comparación esperan al plan: 0,0184 → 0 a 390.
  Aparecen a 0,95 s; con el plan en 500, a los 8 s.
- Barrido completo (cambió `Input`): 712/712 en 17,5 min, 2 workers.
  Español acotado (las ocho rutas y las suites de interacción): 171/171 en
  5,3 min. `verify` verde (1.410 tests).
- Commit `459f12ab` (código); informe `lote6-ui-pass-1.pdf`, 13 páginas,
  245 KB. Espera el OK del owner.

### 2026-12-09 — sesión 14 (lote 6 en main; base del lote 7)

- El owner dio el OK del lote 6 («Doy el OK»).
- Cierre (Paso 6): `origin/main` seguía en `eaa0be1b`; fast-forward
  `eaa0be1b..12cd9a63` con los 4 commits de la rama, todos de esta pasada
  (empujé solo `ui-pass-1:main`). «Frontend CI» y «End-to-end» del commit
  en verde; Vercel desplegó `dpl_HWHfZquycpbdJPn5pEtAT7uADfRZ` a producción,
  READY, y sirve las mismas hojas que la build local (`fb939cde…` y
  `bdb99c88…`); `/login` carga sin errores de consola (sin iniciar sesión).
- Las mediciones del lote 6 son las de `main`: la build medida tenía el
  mismo código de la app que `12cd9a63` (después de `459f12ab` solo hay
  docs).
- La app cerró los dos servidores locales; los levanté otra vez sin
  rebuild (ningún archivo de la app es posterior a la build).
- Base del lote 7 (`lote7-antes`): 105/105 capturas, CLS (48 casos) y
  teclado (12) de Login, registro, recuperar, restablecer (sin sesión y con
  el formulario) y Bienvenida; Lighthouse de Login y registro; una sonda de
  qué se mueve al cargar. `audit`, `cls` y `focus` suman las páginas de
  Entrada que faltaban.
- Plan del lote 7 escrito; espera el OK.

### 2026-12-09 — sesión 15 (lote 7 en la rama)

- El owner aprobó el plan del lote 7 («Sí, 1a 2a 3a 4a»).
- Construido en `ui-pass-1` (commit `c70c7e4a`, sin push): 8 archivos de
  la app; sin textos, datos, API, rutas ni analítica.
- Medido sobre la build de producción de la rama (`lote7-despues`):
  capturas de las seis pantallas y del perfil público (por el pie) en
  inglés, en español (`lote7-despues-es`) y con movimiento reducido
  (`lote7-despues-rm`); CLS, teclado, Lighthouse y sondas
  (`lote7-despues/_probe`). El «antes» de las sondas sale de una build
  aparte con el código de `main` `12cd9a63`, en el scratchpad.
- Al medir corregí una cosa propia: la primera build dibujaba el pie de
  Entrada al montar, y Login con «Account created» lo empujaba (0,0158).
  Ahora espera también la comprobación de sesión (0). Rebuild y medido
  otra vez.
- Barrido acotado 143/143 en inglés y 143/143 en español (2 workers; sin
  otros agentes en Postgres); `lock:check`, lint, typecheck y 1.410 tests
  en verde; `next build` OK.
- `figures.mjs` acepta `columns` (una grilla); sin él, la fila de siempre.
- PDF `lote7-ui-pass-1.pdf` (260 KB). Espera el OK.

### 2026-12-09 — sesión 16 (lote 7 en main; base del lote 8)

- El owner dio el OK del lote 7 («Doy el OK»).
- Cierre (Paso 6): `origin/main` seguía en `12cd9a63`; fast-forward
  `12cd9a63..748a2e6c` con los 4 commits de la rama, todos de esta pasada
  (empujé solo `ui-pass-1:main`). «Frontend CI» en verde. «End-to-end»
  falló la primera vez antes de probar nada: `next build` no pudo leer una
  fuente que devolvió Google Fonts (`next/font`, TypeError en
  `loader.js:122`: la URL del archivo sin extensión). No era el código: el
  mismo commit compiló en «Frontend CI» y en Vercel. Relancé el job y pasó
  (5 min 22 s). Vercel desplegó `dpl_8bwYciy8sNu3rbiQZapeBvxeSojx` a
  producción, READY, y sirve las mismas hojas que la build local
  (`b0aa1653…` y `bdb99c88…`); `/login` carga sin errores de consola (sin
  iniciar sesión), con las áreas de 44 del pie y los botones sin chevron.
- Las mediciones del lote 7 son las de `main`: la build medida tenía el
  mismo código de la app que `748a2e6c` (después de `c70c7e4a` solo hay
  docs).
- Limpieza: borré la copia de `main` del scratchpad (`before7`; primero su
  enlace a `node_modules`, que apunta al de la rama) y su entrada en el
  `.claude/launch.json` del workspace.
- Numeración: el lote de la fuente (propuesta 9) es el 8 y la landing pasa
  al 9. Lo que este registro anotó «para el lote 8» antes de esta sesión
  (la landing y el logo del layout público) es del 9.
- Base del lote 8 (`lote8-antes`; números en Mediciones): una sonda de
  fuentes nueva (cambia la fuente real por la de reemplazo de Next o por
  caras candidatas en 114 vistas, la portada y con la API caída), CLS de las
  36 rutas del arnés en 4 modos (288 casos, 23,8 min, 2 workers; el vivo,
  sin entrenamiento en curso, salteado) y Lighthouse de Login y del perfil
  público, sobre una build limpia de `748a2e6c`. La caché de webpack no era
  lo que dejaba la build local sin precargas: es Next en Windows (ver «Para
  después»).
- El CLS de todas las rutas mostró, fuera de la fuente, lo ya anotado
  (Fuerza, Carga y Entrenamientos con la API caída; el detalle de Historial
  a 390; Historial con scroll a 1440) y algo nuevo: **Inicio a 390, 0,023**.
  El aviso «7 new setup choices are waiting» llega con el perfil (0,76 s),
  arriba de «This Week», y lo baja; el lote 1 se midió sin ese aviso. No es
  de este lote → «Para después».
- Plan del lote 8 escrito. El owner lo aprobó con 1a, 2a y 3 («Ok»).

### 2026-12-10 — sesión 17 (lote 8 en la rama)

- Construido en `ui-pass-1`, sin push. El plan, en `12e751b8`: las 28
  caras (`app/styles/font-fallbacks.css`, que escribe
  `scripts/generate-font-fallbacks.mjs` desde `scripts/font-fallbacks.mjs`),
  `RootDocument` con `adjustFontFallback: false` y nuestras caras en
  `fallback`, `--font-mono` con `ui-monospace, monospace`, el test que ata la
  hoja al script y cada peso a su cara, la sonda (`e2e/ui-pass/fonts.mjs`) y
  una línea en §5.1. Sin textos, datos, API, rutas ni analítica.
- La primera build (solo el plan; resultados en `lote8-a`) mostró dos cosas
  fuera del plan. Van en commits propios, para sacarlas con un revert:
  - `95174526`, `PageTabs`: el subrayado se medía al montar y otra vez solo
    si cambiaba el tamaño de la lista. Una pestaña cambia de ancho sin que
    cambie la lista (llega su fuente, o un número), y el subrayado quedaba
    donde lo dejó la de reemplazo: en `main`, hasta 16 px corrido a 1440;
    con las caras del lote, hasta 23. Ahora el observador mira también cada
    pestaña.
  - `6dad9b41`, la cara de Oswald 500: solo dibuja `type-label`, que va en
    mayúsculas, y el promedio de Capsize es de minúsculas. Con la cara del
    plan (87,03 %) las etiquetas salían una mediana de 12 % más anchas que
    en Oswald (con la de `main`, 6 %), y el miércoles 9, en Inicio a 390, la
    etiqueta junto al nombre de la rutina bajaba de renglón: CLS con la
    fuente 3 s tarde 0,023 → 0,055 (tres corridas). Medida sobre el
    alfabeto en mayúsculas (75,83 %), la mediana queda en −1 % y el CLS en
    0,0228.
- Corregí dos errores míos antes de presentar. El patrón del escenario
  Android de la sonda había perdido una barra invertida y no sacaba ninguna
  cara (lo vi porque daba igual que otra medición; medido de nuevo). El
  último commit decía «9 a 13 % más ancha» sin una medición detrás; medí
  (mediana 12 %) y lo reescribí con `--amend`, antes de empujar nada.
- `verify` sobre la rama final: lock:check, lint, typecheck, 1.414 tests y
  `next build` en verde.
- Medido sobre la build final (`lote8-despues`): CLS de las 36 rutas en 4
  modos (288/288, 23,9 min), Lighthouse (3 corridas por página), la sonda
  con escenarios armados el mismo día (`main`, la variante del plan y
  Android), capturas, teclado, el subrayado y el ancho de las etiquetas.
  Números en Mediciones.
- El 10 Inicio no se compara con el 9: el entrenamiento del día cambió y su
  etiqueta va en su propio renglón con cualquier cara.
- Progreso a 1440 con la API caída dio 0,0014 en la corrida completa (en
  `main`, 0,0002). Medí 10 cargas en la rama y 7 en `main` (6 con una build
  de `748a2e6c` en una carpeta aparte): el salto extra, 0,0012 en
  «Training signals» cuando las secciones muestran su error, salió 2 veces
  de 10 en la rama y ninguna en `main`. Es una carrera de la página, que el
  lote no toca: si la lectura de Plateau watch falla después que la de
  objetivos, la sección muestra un momento su estado de carga, 22 px más
  alto que el de error, y la de abajo sube. Haciendo fallar esa lectura más
  tarde sale siempre, en la rama y en `main`. Propuesta 14.
- A la 01:00 la app detuvo los servidores: el barrido en inglés y la sonda
  con la API caída ya habían terminado; las capturas y el barrido en
  español quedaron a medias. A las 10:00 levanté los dos (health 200; la
  verificación responde 401 a un token malo) sobre la misma build y retomé
  desde ahí.

### 2026-12-10 — sesión 18 (lote 8 en `main`; base del lote 9)

- OK del owner al lote 8, con los dos arreglos fuera del plan («Doy el
  OK»): en Aprobado.
- Merge: fast-forward de `main`, `748a2e6c..6d7fd7b5`, con los 6 commits de
  esta pasada (`e5407a47`, `12e751b8`, `95174526`, `6dad9b41`, `6fea7b18`,
  `6d7fd7b5`); empujé solo `ui-pass-1:main`. CI en verde (Frontend CI
  2m38s, End-to-end 5m11s) y Vercel `dpl_AmSJdJtVazQEXSgCvDDc3r9YaSst`
  READY en producción.
- Medido en `main`: Login en producción con las mismas dos hojas que la
  build medida, 7 precargas de fuente, las 28 caras de reemplazo y 0
  errores de consola. Las mediciones del lote 8 son las de `main`: después
  de `6dad9b41` solo hay docs.
- Limpieza: borré la copia de `main` del scratchpad (`main748`; primero su
  enlace a `node_modules`) y su entrada en el `.claude/launch.json` del
  workspace.
- Base del lote 9 (números en Mediciones): `lote9-antes` es la build local
  de producción de la rama (el código de `main`); `prod`, producción. La
  primera pantalla a seis tamaños en inglés y en español, y con movimiento
  reducido a 375 y 1440; la página entera a 375/390/768/1280/1440 en los
  dos temas (en español, a 390 y 1440); scroll, teclado, sin JavaScript,
  fuente 3 s tarde y candidatos a LCP; Lighthouse (3 corridas, local y
  producción, teléfono y escritorio); trazas del hilo principal a CPU ×4,
  con y sin los arreglos del plan inyectados en la página; la red y la
  consola recorriendo la página en producción; las opciones de la primera
  pantalla y el texto de la barra, inyectados en producción; barrido
  `layout site` en inglés y en español.
- Lo que no esperaba: al hacer scroll, la landing baja 1,1 MB de código de
  la app, por el prefetch de los enlaces a páginas de la otra raíz. Va en el
  plan (9.5), con OK.
- Fuera de producción la banda muestra cifras ficticias con su etiqueta, y
  con la fuente tardía una de esas etiquetas cambia de renglón al llegar
  Oswald (CLS 0,039 a 390 en español). Producción muestra otras cifras y no
  salta: no es del lote. Para medir como producción, las builds del lote 9
  se hacen con `VERCEL_ENV=production` (solo la banda lo lee).
- Lighthouse corrió en español: sin la cookie de idioma, la página toma el
  idioma del navegador.
- Tres errores de mis scripts (un nodo de texto sin `tagName`, el elemento
  LCP que Lighthouse 13 da en otro lugar y una expresión de la fuente
  tardía) los corregí antes de usar los números.

### 2026-12-10 — sesión 19 (lote 9 en la rama)

- Construido en `ui-pass-1`, sin push. El plan, en `4437217e`: 9.1
  (`content-visibility` por sección con una reserva por layout, y los
  renglones de cada título numerados cuando llega), 9.2 (el póster es el
  LCP: el del hero 1 px más bajo que el hero y el video 2, y decodificado con su
  frame), 9.3 (la barra y
  las cifras quietas), 9.4 (`touchTarget` en los 11 controles chicos del
  teléfono; EN y ES separados), 9.5 y 3 (prefetch solo hacia páginas del
  sitio), 1a (la acción compacta en los dos idiomas), 2b (el título: la
  función de renglones con su test, y §33.3 enmendada), 4 (la barra dice
  «Start free» / «Empezá gratis»; sale la clave `start`, que quedó sin uso)
  y la sonda (`e2e/ui-pass/landing.mjs`). Sin textos nuevos, datos, API,
  rutas ni analítica.
- Dos arreglos fuera del plan, en commits propios para sacarlos con un
  revert:
  - `74500dfc`, que la página no salte al volver a subir. Con 9.1, una
    visita que empieza abajo pasa cada sección de su reserva a su alto real
    mientras sube (0,28–0,31 a 390 desde Preguntas; 0,20–0,33 después de un
    salto). Ahora calcula todo antes de dibujar si empieza en un lugar (una
    dirección con un lugar, una recarga, el historial, un enlace a una
    sección), y en su primer movimiento más largo que la pantalla si no;
    el script en línea cuenta desde 0, sin leer el scroll al parsear.
    Queda 0,0249 a 390 y 0,0122 a 1440, lo de `main` (Rangos). El salto
    cuesta 326–492 ms de bloqueo a CPU ×4, solo en las visitas que saltan
    (Decisiones).
  - `f04101b2`, el logo del menú abierto con `touchTarget` (153×31): el menú
    abierto se midió por primera vez en este lote.
- Cinco builds de la rama contra la misma de `main`: la segunda mostró el
  costo de `:has(:target)` y la tercera lo cambió por el script en línea;
  la tercera mostró el salto después de saltar (0,33 a 390), que arregla la
  cuarta; la cuarta midió 85 en Lighthouse del teléfono (la tercera, 92),
  porque el póster a veces llegaba un frame después del título y porque el
  script leía el scroll al parsear, que arregla la quinta (Decisiones). Los
  números son de la quinta, salvo lo que los dos últimos cambios no tocan
  (capturas, desbordes, áreas, contraste, teclado, sin JavaScript, red y el
  layout público), que es de la tercera.
- Corregí dos sondas antes de usar sus números (Encontrado al medir).
- `verify` sobre la rama final: lock:check, lint, typecheck, 1.417 tests y
  `next build` en verde. La primera corrida falló en lint por los scripts de
  medición que había copiado a `capturas/` (git la ignora, ESLint no):
  quedan en `capturas/lote9-scripts.tgz`.
- Barridos `layout site @` y `layout members @`: 28/28 en inglés y 28/28
  en español, sobre la quinta build.
- PDF `docs/ui-pass/lote9-ui-pass-1.pdf` (229 KB, 3 figuras), enviado. **Esperando
  OK.**

### 2026-12-10 — sesión 20 (lote 9 en `main`)

- OK del owner al lote 9, con los dos arreglos fuera del plan («Si»): en
  Aprobado.
- Merge: fast-forward de `main`, `6d7fd7b5..67aa1361`, con los 6 commits de
  esta pasada (`705e51c6`, `4437217e`, `74500dfc`, `f04101b2`, `10093bd4`,
  `67aa1361`); empujé solo `ui-pass-1:main`. CI en verde (Frontend CI
  4m23s, End-to-end 4m53s) y Vercel `dpl_Fvcrc3qit2VNyMD4jmEavy6PSm4R`
  READY en producción.
- Medido en producción (Mediciones, «Lote 9 en `main`»): Lighthouse del
  teléfono 75 → 92,5 (mediana de 10; antes, 3 corridas) y de escritorio
  92 → 100; el póster es el LCP en las 32 cargas de la primera pantalla
  (dos tandas) y la acción se ve sin scroll en todas; CLS 0 al cargar y al
  hacer scroll; recorrer la página baja 320 KB en vez de 1.458, sin páginas
  de la app; las anclas, como en la build local (al subir queda Rangos).
  §33 pide 95: escritorio llega y el teléfono no (3 de 10 corridas); lo que
  falta es el arranque de JavaScript (Para después).
- La primera carga después del despliegue dio un LCP de 3,7 s (inglés,
  375×667). En la segunda tanda ese caso dio 520 ms, y todos, 428–552.
- Limpieza: borré la base del scratchpad (`base9`; primero su enlace a
  `node_modules`) y su entrada en el `.claude/launch.json` del workspace,
  y paré el backend que había levantado para los barridos.
- Visto de paso, no es de esta pasada: el workflow Portfolio capture de
  `main` falló en sus últimas seis corridas (del 3 al 9); el paso de
  captura sale con código 2 después de levantar los dos servidores.
- Con el lote 9 termina la lista de Lotes propuestos. Este registro queda
  en la rama, sin push, hasta el próximo OK.

### 2026-12-10 — sesión 21 (plan del lote 10)

- OK del owner a un lote 10 con las propuestas que tocan una sola pantalla,
  empezando por las dos de la landing («si», a «¿Armo el plan del lote 10
  así, o cerramos la pasada acá y subo solo el registro a `main`?»). Lo que
  toca toda la app queda para un lote aparte.
- Base: la landing en producción (`main` `67aa1361`) y la app en una build
  de producción local de la rama (`lote10-antes`, con `VERCEL_ENV=production`),
  con el backend local y la cuenta de prueba. Auditoría (76 casos), CLS
  (`cls.spec.ts`, 88 casos) y sondas del scratchpad (`land10.mjs`,
  `land10b.mjs`, `app10.mjs`). Los estados de error, el login rechazado y
  la carga se hicieron respondiendo en el navegador: nada salió a Supabase.
- Lo nuevo de la base, en «Encontrado al medir la base del lote 10»: los
  cuatro enlaces a «How to install» la dejan cerrada (no solo dos), y
  Exercises a 390 deja 0,0022, no 0,004. El salto de Strength con error
  (0,158 a 390) sigue igual y fuera, como decidió el lote 3.
- Paré el backend y el servidor de la build al terminar.
- Plan escrito abajo («Plan del lote 10»). Espera el OK.

### 2026-12-10 — sesión 22 (lote 10 en la rama)

- OK del owner al plan del lote 10, las ocho en (a) («OK, todas en (a)»):
  en Aprobado, y marcadas en Propuestas pendientes. Con todo elegido no
  queda nada para mostrar lado a lado con `?ui=b`.
- Construido en la rama: las dieciséis propuestas del plan, en 23 archivos
  (sin componentes nuevos), en tres commits: `b124b998` (la landing),
  `e03f3ec7` (Entrada) y `6a90fa5e` (la app).
- Medido contra una build de producción de `main` (`base10`, en el
  scratchpad; la landing en el puerto 3001 y la app en el 3000, porque el
  backend solo contesta a ese origen) y contra `lote10-antes`: Lighthouse
  intercalado (10 + 5), la pila de Rangos, las anclas y los saltos, la
  banda, «How to install», la primera pantalla, teclado, sin JavaScript; la
  auditoría de lo tocado a seis anchos, en los dos temas y en español
  (182 capturas), `cls.spec.ts` (88) y `focus.spec.ts` (22), y una
  sonda por cambio (`land10b.mjs`, `newmsg10.mjs`, `tl10.mjs`,
  `plan10b.mjs`, `train10.mjs`, `keys10.mjs`). Números en Mediciones,
  «Lote 10 en la rama».
- La regla de 1a (volver atrás si bajaba la mediana de Lighthouse del
  teléfono) no se aplicó: 92,5 → 93.
- Dos decisiones al medir (Decisiones): Lugares carga con dos renglones
  (con tres, la tarjeta de Objetivos subía 37–57 px al llegar el vacío) y
  la línea de cifrado va real en la carga de Nuevo mensaje (como bloque,
  el compositor quedaba 27 px arriba a 390). Cada una con su build y sus
  mediciones repetidas.
- Lo nuevo, en «Encontrado al medir el lote 10» y en las propuestas 17 y 18
  de componentes.
- Barridos de lo tocado más las interacciones (297 casos): 297/297 en
  inglés y 297/297 en español (8,2 y 8,1 min, 2 workers), sobre la build
  con Lugares en dos renglones; `layout messages-new` con la build final,
  14/14 y 14/14.
- `npm run verify`: lock (812 entradas), lint, typecheck, 1417/1417 tests
  en 170 archivos y build, sin errores.
- Dos archivos de la rama habían quedado con LF en la copia de trabajo
  (el resto, CRLF); los volví a CRLF. Lo que va al commit no cambia.
- Paré el backend y el servidor de la build al terminar. La base
  (`base10`) y sus dos entradas en el `.claude/launch.json` del
  workspace quedan hasta el merge, por si hay que volver a medir.
- PDF `lote10-ui-pass-1.pdf` (278 KB), fuente en
  `fuentes/lote10.html` y `fuentes/figuras-lote10.json`. Sin push: espera
  el OK.

### 2026-12-10 — sesión 23 (lote 10 en `main`)

- OK del owner al lote 10 («Doy el OK», a «¿Das el OK para mergear el lote
  10 a `main` y hacer push?»): en Aprobado.
- Merge: fast-forward de `main`, `67aa1361..3766c293`, con los 8 commits de
  esta pasada (`36356825`, `3178a3fa`, `12af7ae6`, `f839dbd9`, `b124b998`,
  `e03f3ec7`, `6a90fa5e`, `3766c293`); empujé solo `ui-pass-1:main`. CI en
  verde (Frontend CI 4m43s, End-to-end 4m12s) y Vercel
  `dpl_43Fa3eXPjasKj3cYmWduSZmEWvki` READY en producción.
- Medido en producción sin iniciar sesión (Mediciones, «Lote 10 en
  `main`»): Login y la landing sirven las hojas de la build local de la
  rama, con 7 precargas de fuente y 0 errores de consola; Rangos no crece
  al acercarse (0 en los 14 casos) y subir hasta arriba después de la tecla
  Fin, de un `scrollTo` o de un ancla deja CLS 0 (en el lote 9, 0,0249 a
  390); la banda, «How to install» y la primera pantalla, como en la rama.
- Lighthouse del teléfono en producción: 90,5 en una primera tanda de 10
  (75–96; la de 75, con el hilo principal en 4,2 s, y las otras, en
  2,8–3,4) y 92,5 en una segunda (83–95), la mediana del lote 9 (89–97).
  Escritorio, 99 (79–100). Sin intercalar no separo la página de la
  máquina; la comparación intercalada de la rama dio 92,5 → 93.
- La app (Entrada, Perfil, Ajustes, Progreso, Ejercicios, Actividad,
  Mensajes) no se mide en producción: pide iniciar sesión y las cuentas de
  producción son reales. Sus números son los de la build local de la rama,
  que sirve las mismas hojas.
- Limpieza: borré la base del scratchpad (`base10`; primero su enlace a
  `node_modules`) y sus dos entradas en el `.claude/launch.json` del
  workspace.
- Este registro queda en la rama, sin push, hasta el próximo OK.

### 2026-12-11 — sesión 24 (plan del lote 11)

- Elección del owner: el lote de lo que toca toda la app («Lote de toda la
  app», a «¿Sigo con el lote de lo que toca toda la app, con la carga de
  JavaScript de la landing, o cierro la pasada y subo solo el registro?»).
  La carga de JavaScript de la landing queda en Para después.
- La tabla In-flight del roadmap en `origin/main` sigue vacía: ningún claim
  se cruza con el lote.
- Base: una build de producción local de la rama (`lote11-antes`, con
  `VERCEL_ENV=production`; build sin errores), que es `main` `3766c293` más
  este registro, con el backend local y la cuenta de prueba. Auditoría de
  todas las pantallas (lleno, vacío y carga a 390 y 1440, 220 casos; lleno
  en español, 80), `cls.spec.ts` (288 casos y 8 que no aplican) y sondas
  del scratchpad (`base11.mjs`: paradas antes de `<main>`, la fila fija con
  y sin la reserva inyectada, las anclas, volver, el ancho de las fuentes,
  los avisos, las cargas sin `h1`, qué se mueve con la fuente tarde y qué
  cambia de alto al cargar; `case11*.cjs`, `retry11.cjs` y `toasts11b.cjs`
  para los textos y los avisos). Las cargas, los errores y el aviso de un
  guardado fallido se hicieron respondiendo en el navegador: nada se
  escribió en la cuenta.
- La auditoría ahora anota los títulos visibles con su rango y su caja, y
  los bloques de carga, vacío y error con su alto (`audit.spec.ts`,
  `headings` y `blocks`); `UI_PASS_DARK_ONLY=1` saltea la captura en claro
  del estado lleno.
- Lo nuevo de la base, en «Encontrado al medir la base del lote 11»: tres
  propuestas de componentes (19 a 21), una de textos (19) y una de lógica
  (7).
- Plan escrito abajo («Plan del lote 11»): ocho decisiones, con la
  recomendada en (a) en todas. Espera el OK.

### 2026-12-11 — sesión 25 (lote 11 en la rama)

- OK del owner al plan del lote 11, las ocho en (a) («OK, todas en (a)»):
  en Aprobado, y marcadas en Propuestas pendientes (textos 1 y 12;
  componentes 1, 3, 6, 12, 13, 17 y 18).
- Construido en la rama, en siete commits: `13577371` (1a y 2a: 65
  títulos en sentence case y cinco reintentos), `92da8d36` (5a: los 68
  avisos y la banda), `2a517b9f` (3a: `SkipLink`), `a69853fe` (4a:
  `BackLink`), `c6229cef` (6a: `usePinClearance` y las anclas), `8000ce8f`
  (7a: la cara de `type-button`) y `202bf4f1` (11.3 y 8a: los `h1` de las
  cargas, `aria-busy` y Lugares). Dos componentes nuevos (`SkipLink` y
  `BackLink`, en `components/layout/`) y un hook (`usePinClearance`); el
  sistema de diseño (§11.10, §20.2 y §28.8) y los archivos de agentes, en
  los mismos commits.
- Cinco arreglos al medir, cada uno en su commit (Decisiones): la reserva
  dentro de la regla de `.shell-main` (`f4c717e4`), la marca del aviso
  (`74e1e837`), 8 px para el anillo (`39ca7189`), `BackLink` en su fila
  (`baf26bf9`) y la grilla de Lugares (`451ed0b5`). En total, 91 archivos
  fuera de `docs/ui-pass`, +700 −367.
- Medido contra la base (`base11w` en el scratchpad, `fc225932`): la
  auditoría de todas las pantallas (220 casos y 80 en español),
  `cls.spec.ts` (288), Lighthouse intercalado de la landing (10 + 5) y una
  sonda por cambio (`base11.mjs`, `shots11.mjs`, `marks.mjs`,
  `lugares*.mjs`, `backrow.mjs`, `lugerr.mjs`). Solo en la rama: lleno a
  375, 768 y 1280 en oscuro, a 320, 390 y 1440 en los dos temas y con
  movimiento reducido (440 casos), y `focus.spec.ts`; de la base, Inicio,
  la sesión y Progreso › Carga a 320, 375 y 768, para ver si lo que dieron
  ahí ya estaba (estaba). Números en Mediciones, «Lote 11 en la rama».
- Corrí cuatro veces, en las dos builds, los casos de CLS que cambiaron
  (`lote11-rerun-*`): Ajustes › Entrenamiento da siempre lo mismo, y
  Progreso › Workouts con error a 1440 sale 0,031 o 0,060 en las dos.
- Lo nuevo, en «Encontrado al medir el lote 11», en las propuestas 20 y 21
  de textos y en las 22 a 24 de componentes.
- Barridos completos (712 casos), en inglés y en español: 712/712 y
  712/712, sin reintentos (17,8 y 18,5 min, 2 workers), con la build final.
- `npm run verify` con la build final: lock (812 entradas), lint,
  typecheck, 1418/1418 tests en 170 archivos (uno nuevo: la cara de
  `type-button`) y build, sin errores.
- Paré el backend y los servidores de las builds al terminar. La base
  (`base11w`) y sus dos entradas en el `.claude/launch.json` del
  workspace quedan hasta el merge, por si hay que volver a medir.
- PDF `lote11-ui-pass-1.pdf` (214 KB, 12 páginas), fuente en `fuentes/lote11.html` y
  `fuentes/figuras-lote11.json`. Sin push: espera el OK.

### 2026-12-11 — sesión 26 (lote 11 en `main`)

- OK del owner al lote 11 («Doy el OK», a «¿Doy el merge de la rama
  ui-pass-1 a main y hago push, que despliega en Vercel?»): en Aprobado.
- Merge: fast-forward de `main`, `3766c293..d1a2181e`, con los 15 commits
  de esta pasada desde el lote 10 (el registro del lote 10 en `main`, el
  plan, los siete de lo aprobado, los cinco arreglos y la crítica);
  empujé solo `ui-pass-1:main`. CI en verde (Frontend CI 2m49s,
  End-to-end 4m40s) y Vercel `dpl_GuPvmwLnFKcLFKRHCE5wHtxZtfnv` READY en
  producción (7m38s de build).
- Medido en producción sin iniciar sesión (Mediciones, «Lote 11 en
  `main`»): la landing sirve las hojas de la build local de la rama, y
  Login la de la app con una regla más que nada usa (propuesta 25). La
  cara de mayúsculas está en las dos y el botón de Login la tiene detrás
  de Oswald; el perfil de un miembro que no existe (el layout público)
  empieza en «Skip to content» / «Saltar al contenido», y Enter lleva el
  foco a `<main>` sin cambiar la dirección. Consola: 0 en Login y la
  landing; en el miembro que no existe, el 404 esperado.
- Lighthouse del teléfono en producción: 86 en una primera tanda de 10
  (74–95) y 84 en una segunda (72–95); escritorio, 99 (70–99). En el
  lote 10, 90,5 y 92,5, a la madrugada, con los mismos scripts (21,
  669.840 bytes, iguales uno por uno): ahora todo el hilo principal sale
  25–35 % más lento, también el estilo y el dibujo. Es la máquina; la
  comparación intercalada de la rama dio 87 → 86.
- La app no se mide en producción: pide iniciar sesión y las cuentas de
  producción son reales. Sus números son los de la build local de la
  rama.
- La captura programada del portfolio de la madrugada (02:05 UTC, sobre
  `3766c293`) falló por un límite del registro de imágenes («Rate
  exceeded»), antes del lote: no tiene que ver con él.
- Limpieza: borré la base del scratchpad (`base11w`; primero su enlace a
  `node_modules`) y sus dos entradas en el `.claude/launch.json` del
  workspace.
- Este registro queda en la rama, sin push, hasta el próximo OK.

### 2026-12-11 — sesión 27 (plan del lote 12)

- Releí el registro. El owner eligió las propuestas que quedan
  («Propuestas pendientes», a «¿Planeo el lote 12 con las propuestas que
  quedan, con la carga de JavaScript de la landing, o cierro la pasada y
  subo solo el registro?»).
- Base: la build de producción local de la rama (`6e4e7aae`: `main`
  `d1a2181e` más este registro), con el backend local y la cuenta de
  prueba (`lote12-antes`); números en Mediciones, «Base del lote 12», y lo
  nuevo en «Encontrado al medir la base del lote 12».
- Las sondas a 320 emulan el teléfono desde ahora: Chromium de escritorio
  dibuja una barra de desplazamiento de 15 px que un teléfono no tiene, y
  de ahí salían los 41–42 px de los campos de la serie (componente 24).
- Una sesión de prueba (Bench Press, una serie guardada y otra con el
  guardado en 500) quedó descartada como ABORTED. Una primera corrida de la
  sonda de errores guardó de verdad el perfil de la cuenta local, sin
  cambios (el simulacro esperaba PUT y el guardado es PATCH; corregido).
- El plan, abajo («Plan del lote 12»): diez decisiones. Espera el OK.

### 2026-12-11 — sesión 28 (lote 12 en la rama)

- OK del owner al plan del lote 12, las diez en (a) («Si», a «¿Das el OK
  al plan del lote 12, con las diez decisiones en (a), para construirlo en
  la rama ui-pass-1?»): en Aprobado, y marcadas en Propuestas pendientes
  (textos 19 a 21; componentes 19 a 25; lo encontrado en la base del
  lote 12).
- Base para comparar: `base12w` en el scratchpad (`6e4e7aae`, la build
  medida en la sesión 27), con `VERCEL_ENV=production`.
- Construido en seis commits: el renglón de la serie y su guardado fallido
  (1a y 2a, `03b5530b`, con §11.7 y §28.8), la semana (3a, `657e9978`),
  los estados y los avisos (4a, 5a y 6a, `5d3b38cf`), Volumen y la línea
  del mes (7a y 8a, `22e46b24`), la hoja (10a, `85c1be42`, con los
  archivos de agentes) y el comentario de la línea del mes (`c3904ca4`).
  9a, sin cambio.
- Medido contra la base: Mediciones, «Lote 12 en la rama»; lo nuevo, en
  «Encontrado al medir el lote 12» (Propuestas pendientes) y una
  decisión al medir (la línea del mes con error).
- Sin uso desde este lote, como las 23 «Retry» (no se ven):
  `workout.plateCalculator.tryAgain`, `settings.profilePage.errorTitle`,
  `settings.profilePage.saveError` y `planning.dashboardActions.todayError`.
- Dos sesiones de prueba (`aa83d9a8…` y `2abe2459…`, una serie hecha cada
  una), descartadas como ABORTED; ninguna activa al terminar.
- El primer barrido completo en inglés no corrió: el backend local
  (`node --watch`) se reinició solo, con siete «Restarting» entre las
  23:21 y las 23:29, y los dos primeros casos no lo encontraron; los
  otros 710 no corrieron. Fuera de `node_modules` y `.git` ningún
  archivo del backend cambió (ni `.env`, ni el cliente de Prisma, ni
  contracts), y leerlo no lo reinicia: no encontré qué lo disparó.
  Repetido después del español, sin tocar el backend: 712/712.
- La auditoría en vivo en español, con dos workers, falló una vez al leer
  `.auth/state.json` mientras el otro worker lo escribía; con uno, 8 de 8.
- Gates: `npm run verify` OK (1.418/1.418 tests, build OK, el 12);
  barridos completos 712/712 en español y en inglés.
- PDF `lote12-ui-pass-1.pdf` (fuente `fuentes/lote12.html`, figuras
  `fuentes/figuras-lote12.json`), 306 KB. Espera el OK del merge.

### 2026-12-12 — sesión 29 (lote 12 en `main`)

- OK del owner al lote 12 («OK, todas en (a)», a «¿Hago el merge de la
  rama ui-pass-1 a main y el push, que despliega en Vercel?»): en
  Aprobado. «Todas en (a)» lo tomé como el paso siguiente que el PDF
  dejaba elegir: el lote 13 con todas las propuestas que quedan, cada
  una en su (a). Su plan, abajo, espera el OK.
- Merge: fast-forward de `main`, `d1a2181e..7058a8d3`, con los 10
  commits desde el lote 11 (su registro en `main`, el plan y su OK, los
  seis de lo aprobado y la crítica); empujé solo `ui-pass-1:main`. CI en
  verde (Frontend CI 3m28s, End-to-end 6m40s) y Vercel
  `dpl_FPDn1maCvrtkm46SmTSwNwYKH4yK` READY en producción (3m16s de
  build).
- Medido en producción sin iniciar sesión (Mediciones, «Lote 12 en
  `main`»): Login sirve la hoja de la app con el mismo nombre que la
  build local (`3894053b…`), así que sin `docs/` el registro ya no la
  cambia (propuesta 25); la landing, sus dos hojas de siempre. Consola
  0 en las dos; en el miembro que no existe, los 404 esperados.
- Lighthouse de Login en producción: teléfono 59,5 (50–69) y
  escritorio 87 (75–95), CLS 0. No hay una medida anterior de Login en
  producción para comparar (el lote 11 midió la landing); el LCP, 5,4 s
  en el teléfono, es el de siempre (lote 7), y el SEO 92, el canonical
  (lote 7).
- La app no se mide en producción: pide iniciar sesión y las cuentas de
  producción son reales. Sus números son los de la build local.
- Limpieza: borré la base del scratchpad (`base12w`; primero su enlace a
  `node_modules`) y sus dos entradas en el `.claude/launch.json` del
  workspace.
- Este registro queda en la rama, sin push, hasta el próximo OK.

### 2026-12-12 — sesión 30 (base y plan del lote 13)

- Base del lote 13: la build de producción local de la rama
  (`lote13-antes`), que es `main` (`7058a8d3`) más este registro, con el
  backend local y la cuenta de prueba. Las sondas a 320 y 390 emulan el
  teléfono salvo donde se dice.
- Para medir la banda de la sesión activa empecé dos entrenamientos de
  prueba y los descarté: quedan como ABORTED, con las otras sesiones de
  prueba (lógica 3). La primera simulación de la banda reescribía el HTML de
  la página y la rompía; la medida es la segunda, con una hoja de estilos
  adoptada antes del primer cuadro.
- Encontrado en la base, del tipo de lo que queda: Login pierde el código
  del proveedor y dice «Revisa tus credenciales.» con el correo sin
  confirmar o con el servidor caído (lógica 9, nueva); cinco enlaces de la
  app abren sesiones terminadas en la pantalla del vivo, también las
  completas (va con la lógica 1); recuperar con un 5xx dice «{}.» (va con el
  texto 17); Constancia cuenta las sesiones de prueba (va con la lógica 3).
- Plan del lote 13 escrito, abajo, con las nueve decisiones. Espera el OK.

### 2026-12-12 — sesión 31 (lote 13 en la rama)

- OK del owner al plan del lote 13 («Doy el OK», a «¿Das el OK al plan
  del lote 13 con las nueve en (a), las cuatro de lógica incluidas, para
  construirlo en la rama `ui-pass-1`?»): en Aprobado.
- Construido en la rama, en siete commits sobre `850cc41a`: `14c33608`
  (1a, la tira de días), `e0c6906d` (2a y 6a, Entrada y Login),
  `45d63c67` (3a, la banda), `d76d1971` (5a, una sesión terminada abre
  Historial, con el arnés del barrido y `feature-rules`), `db111b37` (8a
  y 9a, la barra pública y Editar rutina), y dos ajustes de 5a
  encontrados al medir: `34c4d22f` («terminada aquí» es la mutación de
  terminar de esta pestaña, así cuenta también el «Discard» del diálogo
  de 48 h) y `a8704351` (la banda se aparta solo en la pantalla de su
  propio entrenamiento). 4a, sin cambio. 20 archivos, +500 −107 (142 de
  tests). Ningún texto nuevo; ningún componente visual nuevo.
- 7a: 20 sesiones de la cuenta de prueba borradas de la base local (las
  11 ABORTED de antes, las 4 «PLAT-04 dry run» y 5 de las sondas de este
  lote): un `UPDATE` las marcó `LOGGED_LATER` y `DELETE …/logged`, con
  `api:as-test`, las quitó con sus eventos y récords. Quedan 39, todas
  completas. Desde ahí, el detalle de Historial de la auditoría y del CLS
  es una sesión completa (749c), con su resumen.
- Medido en builds de producción locales (Mediciones, «Lote 13 en la
  rama»), la base servida otra vez para comparar la auditoría, el CLS, el
  teclado y Lighthouse de Login. Lo encontrado va en Decisiones y en
  Propuestas pendientes («Encontrado al medir el lote 13» y las nuevas:
  texto 22, componente 28, lógica 10).
- Gates: los dos barridos completos, 712/712 en inglés (18,3 min) y
  712/712 en español (20,5 min), y `npm run verify` OK (1.425/1.425 tests
  en 172 archivos, build OK). PDF `lote13-ui-pass-1.pdf` (253 KB) y su
  fuente, commit `51fb39f6`.

### 2026-12-12 — sesión 32 (lote 13 en `main`)

- OK del owner al lote 13 («Sí, mergeá», a «¿Das el OK para mergear
  `ui-pass-1` a `main` y hacer push, que despliega en Vercel?»): en
  Aprobado.
- Merge: fast-forward de `main`, `7058a8d3..51fb39f6`, con los 11
  commits desde el lote 12 (su registro en `main`, la base y el plan, su
  OK, los siete de código y la crítica); empujé solo `ui-pass-1:main`.
  CI en verde (Frontend CI 4m18s, End-to-end 5m38s) y Vercel
  `dpl_5JeGaKUdEaYLmXMiartJ8jHaKasr` READY en producción (3m48s de
  build).
- Medido en producción sin iniciar sesión (Mediciones, «Lote 13 en
  `main`»): Login sirve la hoja de la app con el mismo nombre que la
  build local (`edd80efa…`, nueva por `max-lg:hidden`); la landing, sus
  dos hojas de siempre; `h1` 1 y consola 0 en las dos. Con la sesión
  cerrada, la barra de un miembro que no existe y la de `/baja` siguen
  con «Sign in» y «Join», como debe ser (8a); en el miembro, los 404
  esperados.
- Lighthouse de Login en producción: teléfono 66,5 (61–72) y
  escritorio 97 (97–97), CLS 0. En el lote 12 fueron 59,5 y 87, a otra
  hora y sin intercalar: la diferencia no se le atribuye al lote. El
  LCP en el teléfono, 5,8 s, es el de siempre (lote 7).
- La app no se mide en producción: pide iniciar sesión y las cuentas de
  producción son reales. Sus números son los de la build local (sesión
  31).
- Limpieza: borré la base del scratchpad (`base13w`; primero su enlace a
  `node_modules`) y sus dos entradas en el `.claude/launch.json` del
  workspace.
- Siguen esperando OK las tres propuestas nuevas (texto 22, componente
  28, lógica 10). Este registro queda en la rama, sin push, hasta el
  próximo OK.

### 2026-12-12 — sesión 33 (base y plan del lote 14)

- Releí el registro. El owner eligió las tres propuestas nuevas («Las tres
  propuestas», a «¿Qué sigue: un lote con las tres propuestas nuevas
  (texto 22, componente 28, lógica 10) o algo de «Para después»?»).
- Base del lote 14: la build de producción local de la rama
  (`lote14-antes`), que es `main` (`51fb39f6`) más este registro, con el
  backend local y la cuenta de prueba. Las sondas a 320, 375 y 390 emulan
  el teléfono.
- Los avisos de Entrada, con el proveedor respondido en el navegador: nada
  llegó a Supabase y ninguna contraseña cambió.
- Encontrado en la base, del tipo de lo que queda: registro y recuperar
  con el otro aviso de límite del proveedor («For security purposes, you
  can only request this after 46 seconds.», 429) dicen el error
  inesperado (va con la lógica 10). Y la propuesta 28 se quedaba corta: el
  resumen de esa sesión mide 1.187 px a 1440 y 1.602 a 390, no 400–460, y
  llega 0,2–0,3 s después de la sesión, no 0,7 (anotado en el lote 13;
  corregido en la propuesta).
- El plan, abajo («Plan del lote 14»): tres decisiones. Espera el OK.

### 2026-12-12 — sesión 34 (lote 14 en la rama)

- OK del owner al plan del lote 14 («OK, todas en (a)», a
  «¿Das el OK al plan del lote 14, con las tres decisiones en (a), para
  construirlo en la rama `ui-pass-1`?»): en Aprobado.
- Construido en la rama en tres commits:
  `1ec0c572` (1a y 3a: restablecer con la contraseña actual y cada 429 de
  Entrada), `9f2d135c` (2a: el detalle de Historial aparece una vez) y
  `dbc3f1a5` (la regla de cuándo aparece, con nombre y su test, como decía
  el plan; el mismo comportamiento).
- Decisiones al construir, dentro de lo aprobado:
  - 1a: el mensaje nuevo va sin la frase de guía que llevan los demás de
    la tabla, porque ya dice qué hacer; la tabla acepta un mensaje sin
    guía.
  - 3a: lo decide el código 429, como decía el plan. En Login la regla no
    distingue de dónde viene el error, como ya no lo hacía con los 5xx:
    un 429 de la API al verificar también dice «Demasiados intentos»
    (antes, «Revisa tus credenciales.»). En registro, recuperar,
    restablecer y Google, el 429 del proveedor.
  - 2a: la regla de Ejercicios (lote 4), ahora con nombre
    (`awaitsFirstAnswer`): espera la primera respuesta de cada lectura,
    sus datos o su primer fallo. Una lectura que ya respondió una vez, o
    que no se hace (una sesión terminada antes), no se espera.
- Medido contra la base (`lote14-antes`) en la build de la rama
  (`lote14-despues`, `9f2d135c`; el CLS del detalle, el movimiento
  reducido, Lighthouse y los barridos, en `dbc3f1a5`): en Mediciones.
- Encontrado al medir: con el resumen retenido 2,5 s, la página espera
  con sus filas de carga y aparece a los 3,0 s con todo. Es el costo de
  2a con una lectura lenta; en local las dos lecturas tardan 20–60 ms.
- No verificado: el proveedor real (sus 429 y `same_password` van
  simulados en el navegador: nada llegó a Supabase); un 429 real de la
  API al verificar (solo el test); cuánto espera el detalle con la API de
  producción, que pide una cuenta, y en producción no inicio sesión.
- Gates: el barrido de las seis pantallas con las suites de interacción,
  143/143 en inglés y 143/143 en español a 2 workers, y `npm run verify`
  OK (1.433 tests, 8 nuevos). PDF `lote14-ui-pass-1.pdf` (182 KB, 8
  páginas) y su fuente.

### 2026-12-12 — sesión 35 (lote 14 en `main`)

- OK del owner al lote 14 («Sí, mergeá», a «¿Das el OK para mergear
  `ui-pass-1` a `main` y hacer push, que despliega en Vercel?»): en
  Aprobado.
- Merge: fast-forward de `main`, `51fb39f6..dee7f806`, con los 7 commits
  desde el lote 13 (su registro en `main`, la base y el plan, su OK, los
  tres de código y la crítica); empujé solo `ui-pass-1:main`. CI en verde
  (Frontend CI 2m54s, End-to-end 5m45s) y Vercel
  `dpl_D9gnhqPMHfHakZVD9SgJxKw9PCxB` READY en producción (3m18s de
  build).
- Medido en producción sin iniciar sesión (Mediciones, «Lote 14 en
  `main`»): Login, registro y recuperar responden 200 con un `h1` y
  consola 0, en inglés y en español; Login y la landing sirven las mismas
  hojas que la build local. Login lleva lo del lote 14: el texto nuevo en
  la página, en su idioma, y en sus scripts el mensaje del proveedor que
  reconoce y el caso del 429.
- Lighthouse de Login en producción: teléfono 64 (55–70) y escritorio
  97 (96–99), CLS 0. En el lote 13 fueron 66,5 y 97, a otra hora y sin
  intercalar: la diferencia no se le atribuye al lote; la comparación
  que vale es la intercalada en local (sesión 34, 70 contra 72). El LCP
  en el teléfono, 6,1 s (5,3–6,3; 5,8 en el lote 13).
- No se miden en producción el detalle de Historial (pide iniciar sesión,
  y las cuentas de producción son reales) ni los avisos de Entrada
  (verlos pide mandar un formulario, y en producción no mando ninguno):
  sus números son los de la build local (sesión 34).
- Limpieza: borré la base del scratchpad (`base14w`; primero su enlace a
  `node_modules`) y su entrada en el `.claude/launch.json` del workspace.
- No queda ninguna propuesta esperando OK. Este registro queda en la
  rama, sin push, hasta el próximo OK.

### 2026-12-12 — sesión 36 (base y plan del lote 15)

- Releí el registro. El owner eligió un lote de toda la app («Lote de toda
  la app», a «¿Qué sigue: un lote de toda la app, el aviso de Inicio o la
  lista de imágenes?»): auditar de nuevo `main` para ver qué queda.
- La tabla In-flight del roadmap en `main` sigue vacía. Desde la base del
  lote 11, los 43 commits de `main` son de los lotes 12 a 14.
- Base del lote 15: la build de producción local de la rama
  (`lote15-antes`, `VERCEL_ENV=production`), que es `main` (`dee7f806`)
  más este registro, con el backend local y la cuenta de prueba.
- Datos de prueba para las páginas nuevas, en la cuenta de prueba (local):
  un enlace compartido de un entrenamiento y otro de la rutina, y dos
  mensajes a Ken con una rutina y un entrenamiento adjuntos. Para el vivo,
  un entrenamiento de prueba, descartado y borrado después como en el lote
  13: la cuenta queda con 39 sesiones, ninguna en curso.
- Los specs: `UI_PASS_EXTRA_IDS` (JSON) para los ids que la búsqueda de ids
  no encuentra; 17 rutas nuevas en `audit.spec.ts` y 21 en `cls.spec.ts` y
  `focus.spec.ts`.
- Encontrado al medir: el inicio de sesión guardado al auditar el vivo se
  quedó con la cookie y la copia de LIVE-30 del entrenamiento de prueba, y
  la primera corrida de CLS lo reusó: cada página del shell saltaba 0,0626
  a 390 y 0,0281 a 1440 al irse la banda. Es el costo conocido de 3a del
  lote 13 (una vez por dispositivo), repetido porque cada caso arrancaba
  con la cookie. La paré, renové el inicio de sesión y la repetí; la
  contaminada quedó en `_cls-cookie-vieja`. En Decisiones.
- Lo nuevo: el CLS de páginas que nunca se habían medido (Búsqueda 0,38,
  los dos enlaces compartidos 0,17, Logros 0,16, `/baja` 0,09, el perfil
  de otro miembro 0,06), el enlace de una rutina que llega del servidor
  con su error, el perfil de otro miembro con los botones encima del
  texto de 768 a 1280, el campo del mes sin anillo, siete enlaces en una
  frase sin subrayado y lo que queda del
  texto 4 y de Title Case. Todo en Mediciones y en el plan.
- El plan, abajo («Plan del lote 15»): nueve decisiones. Espera el OK.

### 2026-12-12 — sesión 37 (lote 15 en la rama)

- OK del owner al plan del lote 15 («OK, todas en (a)», a «¿Das el OK al
  plan del lote 15 con las nueve decisiones en (a)?»): en Aprobado.
- Construido en la rama en tres commits: `ad435783` (5a, 6a y 7a: los
  textos), `498862c8` (1a, 2a, 3a, 4a y 8a: las páginas que aparecen una
  vez, la rutina compartida, los nombres largos, el perfil de otro miembro
  y los mastheads) y `8bc5683b` (9a: el anillo del mes y los enlaces
  dentro de una frase). Los archivos que mezclaban decisiones van partidos
  entre los commits, para que cada decisión se pueda revertir sola.
- Decisiones al construir, dentro de lo aprobado (en Decisiones):
  - 7a: «Finish Session» también en el diálogo de terminar (una clave
    más, la 27), el mismo texto que el botón de la tarjeta.
  - 4a: los 860 px solos no alcanzaban (a 1280 el encabezado mide 976 y
    los botones de otro miembro, unos 730): la fila parte con `flex-wrap`
    y deja al texto 16rem como mínimo. Otro miembro tiene sus botones en
    su renglón en todos los anchos; el perfil propio, al lado donde
    entran. «Profile not found» va sin botón, como el 404 del perfil
    público.
  - 1a: Logros espera con `isPending` de su única lectura; Búsqueda
    dibuja la carga de siempre, entera, hasta que responden sus tres
    lecturas; el perfil de otro miembro espera la lectura de compañeros
    que ya hacía su botón (la misma clave, ninguna lectura nueva).
  - 8a: el `h1` solo para el lector va fuera de la región que carga, para
    que la carga se anuncie una vez.
  - 5a: el límite de error del sitio público (`(site)/error.tsx`) queda
    como está: no estaba entre los cinco del plan (texto 26, nuevo).
- Medido contra la base (`lote15-antes`) en la build de producción local
  de la rama, con el código de los tres commits (`lote15-despues`, y 320,
  movimiento reducido, español, CLS, teclado y los barridos en sus
  carpetas): en Mediciones.
- El backend local dejó de responder a las 20:03, durante la primera
  corrida a 320: `node --watch` lo reiniciaba sin parar y no volvía a
  escuchar. Postgres siguió arriba (su registro: los clientes
  desconectados a las 20:03:30–32) y el árbol del backend no tenía
  cambios. Un `fs.watch` sobre `node_modules/@anthropic-ai/sdk` veía
  «change» en archivos del 26 de noviembre a los que solo les cambiaba la
  fecha de último acceso; no lo seguí más: es del backend, fuera de esta
  pasada. Lo levanté sin `--watch` (una entrada local del
  `.claude/launch.json` del workspace), comprobé `/api/health` y la
  verificación (401 con un token malo, 400 sin cuerpo) y repetí desde cero
  las dos corridas que había tocado (320 y movimiento reducido).
- Lighthouse de la rutina compartida: una base en :3001 no lee la API (el
  backend acepta solo `http://localhost:3000`), así que la base y la rama
  corrieron por turnos en :3000, en bloques de cinco intercalados. El
  primer bloque de la rama corrió con la pestaña del navegador de la app en
  una página de la app (TBT 4,65 s, rendimiento 44) y quedó afuera; los
  otros cuatro, con la pestaña en `/api/health`.
- Encontrado al medir: Lighthouse no ve el `noindex` de los enlaces
  compartidos, porque Next 15.5 manda los metadatos en el cuerpo y no en
  el `<head>` a los navegadores y a Googlebot. En la base, el #418 hacía
  que React volviera a dibujar el documento y el `noindex` quedaba en el
  `<head>`: por eso el SEO de la rutina compartida pasa de 54 a 90, como
  el entrenamiento compartido ya en la base. No lo cambia el lote: lógica
  13. Y los «Try again» nuevos del perfil de otro miembro y de Búsqueda
  miden 36–40 px en escritorio, el tamaño del componente (44 debajo de
  `md`).
- El CLS de toda la app (390 y 1440) y de las páginas que saltaban (320,
  375, 768 y 1280): lo que saltaba por primera vez medido queda en 0 (en
  Mediciones). Lo que queda lo revisé caso por caso, con los rectángulos de
  cada corrimiento: la barra con sesión de `/baja` (decidida en el lote 13,
  como `/members`); dos textos del sitio público que cambian de renglón
  cuando llega Source Sans 3 con el margen nuevo de 16 px (`/reembolsos`
  0,0024 y la rutina compartida con la fuente tarde 0,0141, a 390), y un
  título de Búsqueda a 375 que ya cambiaba (0,0013): componente 30, nuevo.
  El entrenamiento compartido con error a 390 dio 0,0025 (la barra) en la
  tanda y 0 en tres repeticiones.
- El barrido en inglés: 710 y dos casos que fallaron por la red de la
  máquina (`net::ERR_NETWORK_CHANGED`: `offline` a 320 y Logros a 390);
  repetidos, pasan. El español, 712/712.
- Corregido en Mediciones: las filas de CLS y teclado de la base decían
  «114 pantallas × 390 · 1440»; son 57 pantallas a dos anchos.
- No verificado: el vivo no se auditó otra vez (los 21 casos de la base):
  lo suyo es texto (7a) y el barrido lo abre a sus siete anchos. Los
  tiempos de las páginas que esperan, con lecturas lentas de verdad: los
  medí reteniendo una lectura 2 s en local. El CLS de los textos del sitio
  con las fuentes precargadas: la build local no precarga. Producción,
  hasta el merge.
- Gates: `npm run verify` (lint, typecheck, 1.433 tests en 173 archivos y la
  build); los dos barridos completos, 712/712 en inglés (dos casos cayeron
  por la red de la máquina y pasaron al repetirlos) y 712/712 en español.
  PDF `lote15-ui-pass-1.pdf` (239 KB, 13 páginas) y su fuente.

### 2026-12-12 — sesión 38 (lote 15 en `main`)

- OK del owner al lote 15 («Si», a «¿Das el OK para mergear `ui-pass-1` a
  `main` y hacer push, que despliega en Vercel?»): en Aprobado.
- Merge: fast-forward de `main`, `dee7f806..55284696`, con los 7 commits
  desde el lote 14 (su registro en `main`, las rutas nuevas de la auditoría,
  la base y el plan, los tres de código y la crítica); empujé solo
  `ui-pass-1:main`. CI en verde (Frontend CI 2m58s, End-to-end 5m18s) y
  Vercel `dpl_BkGg5RbwFV8YXqyN6hbJSd1LQtwc` READY en producción (3m21s de
  build).
- Medido en producción sin iniciar sesión (Mediciones, «Lote 15 en `main`»):
  Términos, Privacidad, Reembolsos, Arrepentimiento, Baja y registro
  responden 200 con un `h1`, consola 0, sin desborde y CLS 0, a 390 en
  inglés y a 1440 en español, y llevan lo del lote 15: a 390, el `h1` a
  16 px del borde y, en las cinco legales y de consumo, el masthead de la
  app (8a); en registro, «Full name» y «Confirm password» (7a). Sirven las
  mismas hojas que la build local.
- Lo que la sesión 37 dejó sin verificar, el CLS del sitio con las fuentes
  precargadas: `/reembolsos` a 390, cinco cargas, 0 en las cinco (las
  fuentes llegan en 0,3 a 0,6 s). El 0,0024 de la build local era la fuente
  llegando después de pintar, porque esa build no las precarga; producción
  sí. La rutina compartida con la fuente 3 s tarde (0,0141) no se puede
  medir en producción sin un enlace real: el componente 30 sigue en pie para
  una fuente que llega tarde.
- Lighthouse de Términos en producción: teléfono 90,5 (66–96; el 66, con la
  máquina ocupada: índice de CPU de Lighthouse 996, contra 2.086–2.419 en
  las otras nueve) y escritorio 100 (100–100), CLS 0; accesibilidad, buenas
  prácticas y SEO 100, 100 y 91 (el SEO, por el canonical, como en Login).
  Con la cookie de vista previa de la landing dio lo mismo: 90 (86–93) y
  100. Es la primera medición de esa página en producción: no hay un antes.
- No se miden en producción los dos enlaces compartidos (piden el enlace
  real de un miembro, y las cuentas de producción son reales), nada con
  sesión (el perfil de otro miembro, `/baja` con sesión, Búsqueda, Logros,
  Moderación) ni los errores con un 500: sus números son los de la build
  local (sesión 37).
- Visto de paso, no es de esta pasada: el workflow Portfolio capture no pasó
  nunca: sus 10 corridas, del 2 al 12, fallaron (ya lo anoté en la sesión
  20). La causa está en el paso «Create the test account and sign it in»:
  `create-member.mjs` deja la contraseña en `$GITHUB_ENV`, que GitHub carga
  recién en el paso siguiente, y el mismo paso la lee de `$E2E_PASSWORD`,
  vacía; `sign-in.mjs` no encuentra credenciales y sale con código 2. Se
  arregla separando el paso en dos.
- Corregido: «Encontrado al medir el lote 15» decía que el margen de 16 px
  era la decisión 3a; es la 8a (3a es la de los nombres largos). Llegó a
  `main` con la crítica; el PDF lo decía bien.
- Encontrado al medir (Lighthouse de Términos): después de cargar, la página
  precarga lo que enlaza a la vista, 377 KB de los 1.190 KB que baja.
  Producción sirve la landing en `/` sin sesión, y la marca del layout
  público la enlaza sin `prefetch={false}`: cada página pública baja la raíz
  del sitio, que no usa (lógica 14). Login, registro y Privacidad, unos
  86 KB cada una, porque cada una lleva los mensajes de toda la app (lógica
  15); en las corridas de los lotes 13 y 14, Login precarga siete, unos
  600 KB de los 1,5 MB que baja. Todo, anterior al lote 15. Primero corrí
  Lighthouse con la cookie de vista previa de la landing
  (`lighthouse-preview-cookie`); las cifras de Mediciones son sin ella, como
  las ve cualquiera.
- Encontrado también: al cargar, Términos baja el JavaScript de la landing
  (`(site)/page`, 15,3 KB) y otros cinco trozos que en la página solo pide
  la fila de `next/link` del HTML, que lista los trozos de la landing:
  41 KB. En el HTML de producción lo piden todas las páginas sin sesión que
  miré, salvo `/offline`. Va y viene entre builds: estaba en el Login de
  producción de los lotes 12 y 14, no en el del 13 ni en la build local. No
  busqué la causa (lógica 16).
- Limpieza: borré `backend-nowatch` del `.claude/launch.json` del workspace.
- Quedan nueve propuestas sin OK: el texto 26, los componentes 29 y 30 y las
  lógicas 11 a 16. Este registro queda en la rama, sin push, hasta el
  próximo OK.

### 2026-12-13 — sesión 39 (base y plan del lote 16)

- El owner pidió el lote de las nueve propuestas sin OK (el texto 26, los
  componentes 29 y 30 y las lógicas 11 a 16), y el arreglo del workflow
  Portfolio capture en otra sesión, que lo lleva aparte (solo toca
  `.github/workflows/portfolio-capture.yml`).
- La tabla de trabajo en curso del roadmap (en `origin/main`) está vacía:
  nada se superpone.
- Base: build de producción local de la rama (`lote16-antes`, `43ee4c74`:
  `main` `55284696` más este registro, `VERCEL_ENV=production`), con el
  backend local y la cuenta de prueba; y producción sin iniciar sesión, solo
  lecturas. Números en Mediciones, «Base del lote 16».
- Lo que más pesa salió de la lógica 16: el mapa de módulos de cliente de
  Next junta los de todas las entradas del nivel de `[locale]` y gana la
  última, que cambia de una build a otra. En producción las páginas de la
  app bajan el JavaScript de la landing; en esta build local, al revés: la
  landing baja 76,3 KB con el cliente de Supabase, lo que SITE-01 sacó el
  24/11. Va primero en el plan.
- La primera medición de la lógica 15 (rechazar los pedidos de precarga) no
  medía `prefetch={false}`: Next carga la página entera cuando una precarga
  falla, y rechazar pedidos apaga la caché, así que el clic bajaba 887 KB y
  tardaba de 0,5 a 5 s. La descarté y medí con el observador de enlaces de
  Next inerte y el clic sin pasar por encima, que es lo que hace
  `prefetch={false}`: la navegación sigue siendo suave y cuesta de 0,2 s
  (sin limitar la red) a 0,8 s (la red lenta) por clic.
- Encontrado al medir la lógica 14: Precios precarga tres páginas de la app
  al llegar al pie y baja 457 KB de la app, con el cliente de Supabase. Lo
  sumé a la 14 (la misma regla).
- Para la lógica 12 conté los lugares que dicen el texto de un pedido
  fallido (86) y cómo lo muestra cada uno; seis lo dicen como único texto, y
  los errores que escribe la propia app (metas, lugares de entrenamiento)
  llegan por el mismo camino y tienen que conservar sus palabras.
- Las primeras capturas en inglés salieron con el backend reiniciándose
  (volvió a arrancar a las 00:47 por una causa que no encontré: su árbol
  está limpio y el log no dice por qué): el adjunto quedó sin capturar y
  cinco del enlace compartido con «Could not load this workout». Las repetí
  con el backend respondiendo.
- La sesión del workflow Portfolio capture dejó su arreglo en `main`
  (`55284696..506b1a8c`, solo el workflow y `docs/portfolio/README.md`): lo
  verifiqué (Frontend CI y End-to-end en verde sobre `506b1a8c`, Vercel en
  `success`, la corrida 49061440593 en verde sin publicar). `ui-pass-1`
  tiene que traer esos dos commits antes del próximo push a `main`.
- El owner aprobó que esa sesión dispare la corrida en `main` y la siga
  hasta el merge («Sí, que la dispare», a «¿Le digo a la sesión del
  portfolio que dispare ya la corrida en `main` y la siga hasta el merge?»);
  se lo pasé.
- Escribí el plan del lote 16 («Plan del lote 16»), con nueve preguntas.
  Nada se construye antes del OK.

### 2026-12-13 — sesión 40 (lote 16 en la rama)

- El owner aprobó el plan con lo recomendado («OK, lo recomendado», a «¿Das
  el OK al lote 16 con lo recomendado: todas en (a), salvo la 8 en (b)?»).
- Construí las nueve en la rama, un commit cada una y en el orden del plan,
  de `a0317846` (1a) a `753d2d5f` (9a): 41 archivos, +495 −188. Sin textos
  nuevos ni cambiados; un componente nuevo, sin nada visible (`AppLink`). Lo
  que decidí al construir está en Decisiones.
- `npm run lint`, `npm run typecheck` y `npm test` pasan (1.446 tests en 174
  archivos). La prueba de las dos raíces falla con el árbol de la base, como
  esperaba el plan, y pasa con la rama.
- La primera tanda de la crítica salió con las caras de reemplazo: la build
  de Windows no precarga ninguna fuente (Next 15.5 busca su cargador de
  fuentes con `/`, y en Windows la ruta lleva `\`), y con `optional` una
  fuente sin precarga no llega a tiempo a una primera visita. Producción
  precarga las siete (base del lote 16). Para medir lo que ve producción
  parcheé esa comprobación en `node_modules`, nunca en el repositorio, y
  rehice las dos builds: las mismas siete precargas que producción. Descarté
  esa tanda. La trampa queda en el `CLAUDE.md` (Gotchas) y en Decisiones.
- La segunda tanda falló de entrada: el backend local se reiniciaba sin
  parar con `--watch`, como en la sesión 37. Lo levanté sin el vigilante
  (`backend-nowatch`, de nuevo en el `launch.json` del workspace), comprobé
  `/api/health` (200) y la verificación (401 a un token malo) y la repetí
  entera.
- Dos capturas de esa tanda, el formulario de Arrepentimiento con un 500 en
  inglés y en español (01:58), salieron con la cara de reemplazo de Oswald:
  la fuente llegó tarde a esa primera visita, y con `optional` la visita
  sigue con la cara de reemplazo, que es el costo aprobado en 3a. No
  encontré por qué llegó tarde. Repetidas dos veces más tarde (la misma
  sonda, y con la intercepción de pedidos después de cargar), las cuatro
  usan Oswald; una sonda aparte, cinco cargas con intercepción y cinco sin
  ella, también (las siete fuentes terminan a los 30 ms, el primer pintado a
  los 124–140). Las figuras usan las repetidas.
- La base de la comparación es una build nueva de `43ee4c74`, la del plan,
  con el mismo parche (`lote16-antes`, en :3001), contra la rama en :3000.
  Las dos builds, servidas a la vez; Lighthouse y el primer byte,
  intercalados y alternando el orden. La sonda de los trozos tenía fijo el
  id de `next/link` de la rama, y la base, construida en otra carpeta, tiene
  otro (72451): en la base no encontraba la fila y daba 0; la repetí con el
  suyo, y da lo del plan (76,2 KB en la landing).
- A las 02:44 la sesión se cortó y bajaron los tres servidores; quedaban
  cuatro corridas de Lighthouse y las sondas de fuentes, clics y saltos. A
  las 10, con el «continua» del owner, los levanté igual (el backend sin el
  vigilante), comprobé la salud y la verificación, calenté las dos builds y
  corrí lo que faltaba.
- Al leer la tanda de saltos miré un campo que los resultados no tienen y
  los di por 0 (se lo dije así al owner); releídos, ninguno llega a 0,001
  (Mediciones), y se lo corregí.
- La sesión del workflow Portfolio capture dejó en `main` el arreglo de los
  targets que fallaban (`506b1a8c..9b5498d8`) y después el paso de
  publicación sin PR (`6339c04e`; Frontend CI y End-to-end en verde). Le
  pregunta al owner si cierra el PR 31 (los frames de la corrida anterior) y
  dispara otra corrida. `ui-pass-1` tiene que traer `origin/main` antes del
  próximo push; `git merge-tree` dice que no choca.
- Movimiento reducido (las dos pantallas que cambian, 390 y 1440, dos
  temas): 8/8, sin desbordes, contraste bajo, áreas chicas ni errores de
  consola. Barrido completo con las suites de interacción, 2 workers: inglés
  712/712 (18,0 min); español 712/712 (19,0 min); sin inestables. `npm run
  verify` pasa con el parche de las fuentes ya deshecho: 1.446 tests en 174
  archivos y la build.
- Limpieza: deshice el parche de `next-font-manifest-plugin.js` (con la
  copia del original) antes de `npm run verify`, borré el worktree de la
  base (`base16w`, primero su enlace a `node_modules`) y las dos entradas
  que agregué al `launch.json` del workspace (`frontend-base16w-3001` y
  `backend-nowatch`), y paré los tres servidores.
- Propuesta nueva: el texto 27 (los errores de la foto de perfil, en inglés
  en los dos idiomas).

### 2026-12-13 — sesión 41 (lote 16 en `main`; base y plan del lote 17)

- El owner dio el OK al lote 16 («OK, a main», a «¿Das el OK para traer
  `main` a la rama, mergear `ui-pass-1` a `main` y hacer push (Vercel
  despliega)?»).
- Traje `origin/main` a la rama (`1a53274d`, sin conflictos): los ocho
  commits del workflow Portfolio capture, con los 43 frames del PR 32. Con
  el árbol mezclado pasan `npm run lint`, `npm run typecheck` y `npm test`
  (1.446 tests). Empujé `ui-pass-1:main` (`38d75c2f..1a53274d`). Frontend CI
  (4 min 8 s) y End-to-end (4 min 41 s), en verde; en End-to-end corrió por
  primera vez `root-chunks.spec.ts`: 3/3. Vercel desplegó
  `dpl_BSKvLu6SxR4NpBzYZdk9t9QdUDYr` en producción (READY, 3 min 57 s de
  build).
- Medí en producción sin iniciar sesión, solo con GET (Mediciones, «Lote 16
  en `main`»). `root-chunks.spec.ts` pasa también contra producción. Después
  de cargar, Login y registro bajan 490 KB menos, Términos 190 y Privacidad
  110; sin ninguna precarga, de 40 a 53 KB menos, lo que quitó la lógica 16
  (al medir el lote 15, Términos bajaba 41 KB del sitio). Precios ya no
  precarga nada de la app: 707 → 250 KB. Los metadatos de las tres páginas
  por pedido van en el `<head>` también con un navegador. La landing da CLS
  0, también con las fuentes 3 s tarde.
- Las fuentes contra el primer pintado, lo que dejó pendiente la sesión 40:
  en 29 de las 30 cargas las siete terminan antes de 0,1 s después del
  primer pintado; en una, Login en la red lenta, la última termina 155 ms
  después, y con `optional` esa visita puede quedar con la cara de
  reemplazo: el costo aprobado en 3a. La base, 30 de 30.
- Login → Términos, que ya no se precarga, tarda lo que tardaba sin ninguna
  precarga: 205 / 249 / 938 ms (sin limitar / 4G / lenta). La primera tanda,
  a minutos del despliegue, fue más lenta donde el clic le pide la página al
  servidor (Login → Términos sin limitar, 1.016 ms; de 310 a 2.188); los
  números de Mediciones son de la repetición.
- Los dos enlaces compartidos y el perfil público, con un token y un nombre
  inventados (`ui-pass-probe`): sus metadatos leen solo los mensajes y la
  página pide los datos en el navegador, así que no se lee ninguna cuenta
  real. No medí en producción lo que pide sesión o un error forzado (el
  adjunto, los avisos con un 500): valen los números de la rama (sesión 40).
- El owner preguntó cuántos lotes son en total. Le respondí: el plan eran
  diez (del 0 al 9, con la landing al final); desde el 10, cada lote cierra
  lo que se propuso al medir los anteriores. Queda abierta una sola
  propuesta, el texto 27; «Para después» entra solo si lo pide.
- La sesión del workflow Portfolio capture terminó: cerró el PR 31, mergeó
  el 32 (`0494a712`, 43 frames) y dejó el workflow abriendo y mergeando su
  PR con un token del owner (`38d75c2f`). Según su informe, ese camino no
  corrió todavía de punta a punta. Marca «tab overflow» en el frame del
  editor de rutinas: es la fila de días que se desplaza, con su flecha
  (UX-24). No lo propongo.
- La base del lote 17 (`lote17-antes`): una build de producción local de
  `4322ea87` con la comprobación de fuentes parcheada (las siete precargas),
  el backend local y la cuenta de prueba. El backend con `--watch` se
  reinició cinco veces en su primer minuto, como en las sesiones 37 y 40: lo
  cambié por el que corre sin el vigilante (`backend-nowatch`, de nuevo en
  el `launch.json` del workspace; lo saco al cerrar el lote) y comprobé la
  salud (200) y la verificación (401 a un token malo).
- La sonda de la foto sube una imagen generada desde Ajustes › Perfil y
  contesta o corta cada pedido al almacenamiento: no se guardó ningún
  archivo ni cambió el perfil. Los 24 casos dicen lo mismo: debajo del
  título, en inglés en los dos idiomas. El aviso llega 2,4–2,5 s después de
  Guardar porque la subida se intenta tres veces: propuesta nueva, la lógica
  17.
- Revisé los demás errores que escribe la app (cada `throw new Error` del
  código): salen en el idioma del miembro o no llegan a la pantalla. El
  texto 27 es el único de su tipo.
- El plan del lote 17, en su sección. Paré los dos servidores y deshice el
  parche de las fuentes hasta el OK.

### 2026-12-18 — sesión 42 (lote 17 en la rama)

- El owner aprobó el plan con lo recomendado («OK, 1a y 2a», a «¿Das el OK
  al lote 17 con lo recomendado, 1a y 2a?»).
- `main` no se movió desde el push del lote 16 (`1a53274d`), y la tabla
  In-flight sigue vacía.
- Construí las dos en la rama, un commit cada una: `1169de20` (1a) y
  `2810c834` (2a), 9 archivos, +204 −11. `avatarService` tira un
  `AvatarUploadError` (nuevo, sin nada visible) en vez de una frase, y
  Ajustes elige el texto con `avatarUploadErrorText`. El error lleva el
  código del almacenamiento, o 401 sin sesión, y la regla de reintentos, sin
  tocar, lo lee. Un texto nuevo: `settings.profilePage.photoSessionEnded`
  (el español; el inglés es el de siempre). La regla quedó en
  `feature-rules.md` (PROF-01). Lo que decidí al construir está en
  Decisiones.
- `npm run lint`, `npm run typecheck` y `npm test` pasan: 1.453 tests en 175
  archivos (la base, 1.446 en 174).
- La crítica, sobre una build de producción local de `2810c834` con la
  comprobación de fuentes parcheada y el backend sin el vigilante: la sonda
  de la base más la subida que funciona (el almacenamiento y la escritura
  del perfil, contestados por la sonda: no se escribió nada), seis anchos,
  dos temas, dos idiomas, movimiento reducido y teclado. Mediciones, «Lote
  17, rama».
- Encontré dos cosas de antes del lote: los avisos a 320 salen 16 px fuera
  de la pantalla, y el foco cae en el cuerpo después de guardar la foto con
  el teclado. Propuestas nuevas: componentes 31 y 32.
- Barrido de Ajustes (sus cinco pestañas) con las suites de interacción, 2
  workers: inglés 129/129 (4,5 min); español 129/129 (4,4 min); sin
  inestables. `npm run verify` pasa con el parche de las fuentes ya
  deshecho: 1.453 tests en 175 archivos (la base, 1.446 en 174) y la build.
- Limpieza: deshice el parche de `next-font-manifest-plugin.js` antes de
  `npm run verify`, saqué `backend-nowatch` del `launch.json` del workspace
  y paré los dos servidores. PDF: `lote17-ui-pass-1.pdf`.

### 2026-12-18 — sesión 43 (lote 17 en `main`; plan del lote 18)

- El owner dio el OK al lote 17 («OK, a main», a «¿Das el OK para mergear
  `ui-pass-1` a `main` y hacer push (Vercel despliega)?»).
- `main` no se había movido (`1a53274d`): empujé `ui-pass-1:main`,
  `1a53274d..8cb41247`, cinco commits (los dos de código del lote 17 y tres
  del registro). Frontend CI (2 min 38 s) y End-to-end (5 min 32 s), en
  verde. Vercel desplegó `dpl_FSYw2ykpaDQb6G96znvbCMEgbPau` en producción
  (READY, 3 min 8 s de build).
- En producción no medí el flujo de la foto: pide una sesión, y las cuentas
  de producción son reales. Comprobé que la build nueva sirve la frase: el
  HTML de `/settings`, pedido con la marca de sesión que lee el middleware
  (`ss_session=1`, sin cuenta ni token, así que no se lee ningún dato), trae
  «Tu sesión terminó. Inicia sesión de nuevo para cambiar tu foto.» en
  español y «Your session has ended. Sign in again to change your photo.» en
  inglés; antes del despliegue, la frase en español no estaba.
- El plan del lote 18, en su sección: los componentes 31 y 32, con la base
  del lote 17, que es el código de `main`.

### 2026-12-19 — sesión 44 (lote 18 en la rama)

- El owner aprobó el plan con lo recomendado el 18 («OK, 1a y 2a», a «¿Das
  el OK al lote 18 con lo recomendado, 1a y 2a, o cerramos la pasada acá?»).
- `main` no se movió (`8cb41247`), y la tabla In-flight sigue vacía.
- Construí las dos en la rama: `af9938b4` (1a: el contenedor de los avisos
  con `max-w-[calc(100vw-2rem)]`) y `66183a12` (2a: el foco vuelve a
  «Cambiar foto» cuando termina la subida, con `returnLostFocus`, nueva, en
  `lib/utils/focus-return.ts`).
- Al criticar, guardar sin sesión seguía dejando el foco en el cuerpo. La
  causa: el recorte se abre sin un disparador propio y al cerrarse no le
  devuelve el foco a nadie; el foco ya se perdía antes, cuando su botón
  Guardar se deshabilita mientras recorta. Sin sesión, la subida falla antes
  de que «Cambiar foto» llegue a deshabilitarse, así que el efecto que
  esperaba el fin de la subida no corría; Cancelar y Escape también lo
  perdían. `d0884943` lo devuelve cuando el recorte se cierra, de cualquier
  forma: enseguida o, después de guardar, cuando termina la subida; el foco
  que queda dentro del recorte mientras se cierra también cuenta como
  perdido (Decisiones).
- La app se cerró a mitad de la build de la crítica, el 18. El 19 retomé: la
  build, los servidores y las sondas, desde el principio.
- `npm run lint`, `npm run typecheck` y `npm test` pasan: 1.458 tests en 176
  archivos (la base, 1.453 en 175).
- La crítica, sobre builds de producción locales con la comprobación de
  fuentes parcheada. La base del foco es una build de `main` en un worktree
  temporal (`base18`, con un enlace a los `node_modules` de la rama); la de
  las posiciones de los avisos, la build de `npm run verify` del lote 17, el
  mismo código. Los avisos de la foto a 320, 336, 352, 375, 390 y 1440, dos
  temas y dos idiomas, y con movimiento reducido; el foco en las cinco
  formas de cerrar el recorte, con teclado y ratón, dos idiomas, 390 y 1440.
  Mediciones, «Lote 18, rama».
- Barrido completo con las suites de interacción, 2 workers: inglés 712/712
  (19,8 min); español 712/712 (18,8 min); sin inestables. `npm run verify`
  pasa con el parche de las fuentes ya deshecho: 1.458 tests en 176 archivos
  (la base, 1.453 en 175) y la build.
- Limpieza: borré el worktree `base18` (primero su enlace a `node_modules`)
  y su entrada en el `launch.json`; deshice el parche de las fuentes antes
  de `npm run verify`; saqué `backend-nowatch` del `launch.json` y paré los
  servidores. PDF: `lote18-ui-pass-1.pdf`.

### 2026-12-19 — sesión 45 (lote 18 en `main`; cierre de la pasada)

- El owner dio el OK al lote 18 («OK, a main», a «¿Das el OK para mergear
  `ui-pass-1` a `main` y hacer push (Vercel despliega)?»).
- `main` no se había movido (`8cb41247`): empujé `ui-pass-1:main`,
  `8cb41247..7d12b60c`, cinco commits (los tres de código del lote 18 y dos
  del registro). Frontend CI (2 min 54 s) y End-to-end (5 min 36 s), en
  verde. Vercel desplegó `dpl_9aDrBHiGzYx9k8vfvNQvJ3YaNU2q` en producción
  (READY, 3 min 12 s de build).
- En producción no medí los avisos ni el recorte: aparecen después de
  iniciar sesión o de enviar algo, y las cuentas de producción son reales.
  Comprobé que la build nueva trae los dos cambios: el HTML de `/settings`,
  pedido con la marca de sesión que lee el middleware (`ss_session=1`, sin
  cuenta ni token), lista 46 scripts en cada idioma; la clase del contenedor
  de los avisos (`w-80 max-w-[calc(100vw-2rem)]`) está en el trozo del
  layout de la app y en uno compartido, y el selector que lee
  `returnLostFocus` (`[role="dialog"][data-state="closed"]`), en el de la
  página de Ajustes. Antes del despliegue no estaba ninguno de los dos.
- Cerré la pasada: el resumen está en «Cierre de la pasada», arriba de todo.
  Lo armé con la cifra de la primera página de cada PDF, la tabla de lo
  aprobado, el estado de cada propuesta y la historia de la rama (`git log
  --first-parent` desde `dc569c24`, el primer commit de la pasada).
- Queda como estaba: la rama y su worktree, con las capturas y los PDF
  (ignorados por git); la comprobación de fuentes de `node_modules`,
  original (`cmp`); ningún servidor corriendo. El `launch.json` del
  workspace vuelve a sus dos entradas, `backend` y `frontend`: saqué
  `frontend-ui-pass-1` y `frontend-ui-pass-1-prod`, que agregué para la
  pasada (la segunda, «a revertir al cerrar», sesión 3).

### 2026-12-19 — sesión 46 (Para después, con el permiso del owner)

- El owner pidió seguir con todo lo que falta, sin frenar salvo que haga
  falta algo suyo, y subirlo directo a producción una vez verificado («sigue
  con todos los arreglos que faltan terminalos verifica que funcionan y
  subelos directamente a produccion no frenes salvo que necesites algo mas
  de mi, te doy perimso»). Lo que faltaba son los ocho puntos de «Para
  después». Sigo en `ui-pass-1`, cada cambio con su base y su verificación,
  sin PDF ni OK por lote; el registro sigue.
- La tabla In-flight de `main` sigue vacía. Las otras dos ramas abiertas
  (`fix/training-review-billing-copy`, `fix/month-nav-stable`, del 27 de
  noviembre) tocan billing y el calendario, nada de lo que sigue.
- **Las fuentes desde el repositorio** (y con ellas **Next en Windows**):
  los 25 archivos que `next/font/google` bajaba en cada build, byte por byte
  (los mismos nombres de contenido que sirve producción), pasan a
  `public/fonts/`, nombrados por su contenido; `app/styles/fonts.css` tiene
  las mismas 43 reglas `@font-face` (las subsets y los rangos de Google,
  `optional`) y las variables `--font-*`; RootDocument precarga los siete
  archivos latinos (`font-preloads.ts`); `next.config.ts` los sirve
  `immutable` y el service worker los sigue precargando. Sin `next/font`, la
  build no le pide nada a Google, y una build de Windows precarga lo mismo
  que la de Vercel sin el parche de `node_modules` (deshecho y comprobado
  con `cmp`). El test de las fuentes ata los archivos (el nombre es su
  hash), las reglas, las precargas, las caras de reemplazo y el encabezado
  de caché.
- **Inicio, el aviso de pasos nuevos**: ya no salta. Con la cuenta de prueba
  (siete pasos nuevos), el aviso aparece en el mismo cuadro que «This week»,
  CLS 0 a 390 y 1440, en inglés y en español: lo arregló la puerta de
  Inicio, que espera al perfil. Al medirlo en un teléfono lento (4G y CPU
  ×4) apareció otro salto chico: la línea de «This week» crecía de uno a dos
  renglones medio segundo después (0,0063 a 390), porque las lecturas de la
  semana empezaban recién al montarse la sección, después de la puerta.
  Ahora empiezan con las de Inicio y la puerta las espera (salvo si el
  miembro ocultó la sección): la semana llega con la página.
- La crítica, sobre builds de producción locales sin el parche de Next; la
  base, una build de `main` con el parche, como mide producción. Mediciones,
  «Para después, rama».
- Barrido completo con las suites de interacción, 2 workers: inglés 712/712
  (18,7 min), español 712/712 (18,9 min), sin inestables. `npm run verify`
  pasa: 1.463 tests en 176 archivos (antes, 1.458) y la build.
- La app se cerró dos veces en el medio (después del barrido y durante la
  sonda de caras por página). Retomé desde lo que quedaba en disco: la rama
  sin commitear, la sonda de caras con todo menos parte de las páginas con
  sesión.

### 2026-12-20 — sesión 47 (Para después: en `main`; los mensajes por grupo y las precargas)

- Las fuentes desde el repositorio e Inicio, en `main`: `ca75ae39..907dd323`
  (tres commits: `9b001372`, `b1fb6ff1` y el registro). Frontend CI (3 min
  18 s) y End-to-end (4 min 51 s), en verde; Vercel
  `dpl_HH9ynXw9FgsLiZCwAzGvviEMVTAg` READY en producción. En producción, sin
  iniciar sesión: la landing, Login, Términos y Ajustes (con la marca de
  sesión) precargan los 7 archivos de `/fonts/` con `crossorigin`; sus hojas
  tienen las 43 reglas de `/fonts/` y ninguna de `/_next/static/media`; un
  archivo responde 200, `font/woff2`, `immutable` por un año, y su contenido
  da el hash de su nombre; el service worker precarga los 25. La nota de
  `ARCHITECTURE.md` (el precache) va en el repositorio del workspace
  (`0b08ad3`).
- **Los mensajes de cada grupo de la app** (lote 16, 8c): cada grupo le da
  al navegador solo las áreas que leen sus páginas (`AUTH_AREAS`,
  `PUBLIC_AREAS`, `APP_AREAS` en `messages/index.ts`, por `AppMessages`).
  Login, registro y las páginas de la contraseña leen `core` y `shell`, y
  llevaban todas las áreas de la app; las públicas leen todas menos planning
  y onboarding; ninguna página de la app lee las del sitio (`site`, que
  llevaban las tres). `messages/group-areas.test.ts` recorre los imports de
  cada grupo y falla si una página lee un área que su grupo no da; lo
  comprobé quitando `shell` de Login: falla y nombra el área. En producción
  un mensaje que falta no se registra: se ve su clave.
- **Las precargas de fuente**: cada página precarga las caras que dibuja,
  una lista por raíz o grupo: RootDocument las cuatro que dibuja toda página
  (Archivo, Cinzel, Oswald, Source Sans 3), el shell con sesión, el perfil
  de un miembro y las páginas compartidas suman Space Mono (los dos pesos) y
  Bebas, y el sitio Space Mono y Bebas. Probé primero una lista por página
  en el sitio: el prefetch de un enlace trae las precargas de la página a la
  que apunta, así que las páginas del sitio se bajaban las caras de las
  otras después de cargar (42 avisos de «precargada y no usada» en la
  consola); con una lista por raíz, ninguno. Space Mono bold, que en el
  sitio dibuja solo la página de progresión, ya no se precarga ahí: esa
  página, en una primera visita lenta, puede dibujar sus números en negrita
  con la cara de reemplazo (medida para no correr nada).
- Barrido completo con las suites de interacción sobre la build de los dos
  cambios, 2 workers: inglés 712/712 (17,7 min), español 712/712 (18,0 min).
  `npm run verify` pasa: 1.468 tests en 177 archivos y la build. Commits:
  `7594722d` (los mensajes) y `571072fe` (las precargas).

### 2026-12-20 — sesión 48 (Para después: lo que queda)

- Los mensajes por grupo y las precargas, en `main`: `907dd323..35717732`
  (tres commits). Frontend CI (4 min 31 s) y End-to-end (5 min 46 s), en
  verde; Vercel `dpl_5H1y7i8NkU5EnCjrgDzcTT6cJpom` READY en producción. En
  producción, sin iniciar sesión: el documento de Login pesa 18 KB en inglés
  y 19 en español, y sus dos prefetch 31 y 33 KB; registro y recuperar,
  18–19 y 16–17 (uno); Términos, 76 y 81, y 31 y 33. Login, registro,
  recuperar y Términos precargan 4 fuentes, la landing 6 y Ajustes (con la
  marca de sesión) 7; ninguna clave de mensaje en el HTML.
- **El arranque de JavaScript de la landing**: medido sin arreglo.
  Lighthouse en el teléfono sobre la build local de `main`: el trabajo del
  hilo principal se va en evaluar scripts (sobre todo los del marco, React y
  Next), estilo y diseño, y la hidratación en tareas largas; el script
  propio de la landing son unos 14 KB comprimidos de componentes de cliente,
  sin datos de más. Probé partir la hidratación con un `Suspense` por
  sección debajo de la región nocturna: con 6 corridas intercaladas el
  bloqueo empeoró (mediana 467 → 685 ms, rendimiento 88 → 82,5) y las
  secciones pasaron a llegar como marcadores que un script reemplaza. Lo
  deshice. Lo que queda para bajarlo es de diseño de la página (menos islas
  de cliente, menos SVG en línea, unos 2.000 elementos hoy): necesita una
  decisión del owner.
- **Los assets con Nano Banana Pro**: necesitan al owner, que tiene el
  acceso; no los genero yo (generarlos por otra vía es gasto y dirección de
  arte). Candidatos, sin cambio: los estados vacíos, la primera pantalla de
  Login y la landing.
- **El claim del roadmap**: no era un arreglo; la tabla In-flight siguió
  vacía en todo el trabajo y nada de lo hecho tocó módulos de otra rama
  abierta.
- Limpieza: borré el worktree `base19` (primero su enlace a `node_modules`)
  y su entrada en el `launch.json`; paré los servidores; saqué del
  `launch.json` del workspace las entradas de la pasada
  (`frontend-ui-pass-1-prod`, `backend-nowatch`). La sesión de la cuenta de
  prueba tiene un enlace de sesión compartida nuevo
  (`mq5lQgUn5-QEHym8b2qT76oA`), creado para medir: datos de prueba.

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
8. **Fuentes** (sesión 16): la propuesta 9 de componentes, aprobada en el
   plan del lote 6 para un lote propio. Global → barrido completo.
9. **Landing** (§33), con su propio proceso (era el 8).
10. **Una pantalla cada una** (sesión 21): las propuestas abiertas que tocan
    una sola pantalla, empezando por las dos de la landing. Lo que toca toda
    la app, en un lote aparte.

## Plan del lote 0 (transversal)

Tres arreglos en componentes que usa toda la app. Ninguno cambia un token,
un texto propio ni un comportamiento; donde un texto visible cambia es porque
la pantalla pasa al componente estándar, que ya trae el suyo (anotado abajo).
Sin duda real de layout: no hay opción B.

### 0.1 Área táctil de 44 px en el teléfono

- **Problema.** Debajo de `md`, los botones `sm` (36 px), `default` (40 px)
  e ícono (40×40) se tocan en su dibujo, por debajo de los 44 px de §22.3; y
  las opciones cortas de `ToggleRow` («All», «1Y») miden 37–41 px de ancho.
- **Idea.** El dibujo no cambia: 36/40 siguen siendo los tamaños de §11.4 y
  §22.3. Debajo de `md` cada botón suma un área invisible, centrada, de al
  menos 44×44, como ya hace la casilla de serie del vivo. Una regla en el
  primitivo, ninguna en las pantallas. `ToggleOption` toma 44 px de ancho
  mínimo debajo de `md` (ya tiene 44 de alto).
- **Usa.** `Button` (`components/ui/button.tsx`), `ToggleOption`
  (`components/ui/toggle-row.tsx`); el límite `md` de §22.3.
- **Layout.**

      teléfono (< 768)                   escritorio (≥ 768)
      ┌ ─ ─ ─ ─ ─ ─ ─ ┐  ← +4 invisible   ┌───────────┐
        ┌───────────┐                     │ Customize │  36 px, sin cambio
        │ Customize │  36 px dibujado     └───────────┘
        └───────────┘
      └ ─ ─ ─ ─ ─ ─ ─ ┘  ← +4 invisible

- **Estados.** Reposo, hover y foco sin cambio (el anillo sigue el dibujo);
  deshabilitado sin área (`pointer-events: none`); con Controles grandes los
  botones ya miden 44–48 y el área no agrega nada.
- **Movimiento.** Ninguno.
- **Fuera de este lote** (son de una pantalla, van con su lote): enlaces
  sueltos de 21 px (Inicio «Open schedule», «Manage goals»; detalle de
  ejercicio), enlaces legales al pie de Login (lote 7), filas de ejercicio de
  43 px en Historial › detalle (lote 3).

### 0.2 Un solo formato de error

- **Problema.** Unas 22 lecturas fallidas dibujan su propio error: botón
  relleno «RETRY» que compite con la acción principal (Inicio, estadísticas),
  recuadro (Ejercicios), texto carmesí (comentarios, búsqueda, mensajes) y
  una página carmesí centrada (sesión).
- **Idea.** Cada sección que falla usa `InlineError` (§27.6, §28.6): marca
  de advertencia a la izquierda, triángulo, título en tinta, el motivo y
  «Try again» en contorno. Una página entera que falla usa `RouteError`
  (sesión: error, no encontrada, día no encontrado), como ya hacen los
  `error.tsx`. El menú de notificaciones conserva su ítem de menú (teclado
  del menú).
- **Usa.** `InlineError`, `RouteError`, `useApiErrorMessage`.
- **Textos.** El título de cada error es la clave que ya muestra hoy. El
  botón pasa de «Retry»/«RETRY» a «Try again»/«Reintentar», el texto del
  componente estándar. El «Internal server error» en inglés no se toca acá:
  es la propuesta de texto 4.
- **Layout.**

      teléfono                              escritorio (máx. 68ch)
      ┃ ⚠ Couldn't load your stats          ┃ ⚠ Couldn't load your stats
      ┃   Internal server error             ┃   Internal server error
      ┃   ┌──────────────┐                  ┃   ┌──────────────┐
      ┃   │ ↻ Try again  │                  ┃   │ ↻ Try again  │
      ┃   └──────────────┘                  ┃   └──────────────┘

- **Estados.** Falló; reintentando (el botón se deshabilita y su ícono
  gira); recuperado (vuelve el contenido).
- **Movimiento.** Solo el ícono mientras reintenta, como respuesta al toque;
  quieto con movimiento reducido.

### 0.3 Cargas con la forma de su página

- **Problema.** Historial › detalle carga con una línea suelta («Loading
  workout details…») y los comentarios de Actividad con un spinner y texto;
  la página cambia de forma al llegar los datos.
- **Idea.** `LoadingRows` con la misma etiqueta que ya existe: las filas
  regladas que va a ser, anunciadas una vez. Entrenar (spinner) se resuelve
  en el lote 1, con su masthead.
- **Usa.** `LoadingRows`.
- **Estados.** Cargando → lleno sin cambio de forma; con movimiento reducido
  el esqueleto no pulsa.
- **Movimiento.** Ninguno nuevo.

### Contra los defaults genéricos del skill

- El error en recuadro de Ejercicios es el "kit de tarjetas SaaS": se va, en
  su lugar la fila reglada con marca.
- Consideré agrandar los botones a 44 px visibles en el teléfono: es el
  default de cualquier app móvil y cambia tokens documentados (§11.4, §22.3).
  Lo descarté: el área crece, el dibujo no.
- El «RETRY» relleno y en mayúsculas era un segundo primario por región: pasa
  a contorno en minúscula de oración (§23.2).
- No agrega etiquetas en mayúscula, flechas, puntos medios, monoespaciada ni
  decoración. La audacia de la app sigue en un solo lugar, la inscripción
  del masthead y la decoración de rango (§26.0); este lote no la toca.

### Cómo se verifica (Paso 4)

Build de producción; la sonda táctil a 375/390 en cada pantalla; los estados
de error y carga de todas las rutas con el arnés de la auditoría a
375/390/768/1280/1440; movimiento reducido; teclado (el foco no cambia);
consola; CLS; sweep completo (toca `components/ui/*`), en inglés y en español;
lint, typecheck y tests.

## Plan del lote 1 (Entrenar: vivo, Entrenar, Inicio)

Antes de planear releí §25, §26.4, §27.5, §28.4–§28.6 y §38. Tres hallazgos
de la auditoría son decisiones documentadas, no defectos, y salen del lote:

- «Finish» al final de la lista en el teléfono: §27.5, decisión del owner del
  2026-10-08.
- El rango antes de Hoy en Inicio: §26.4 y `DASH-11` (el rango es parte del
  masthead y no se mueve).
- La carga de Inicio con una marca centrada: el código registra que un
  esqueleto con la forma de la página se probó y se rechazó. Choca con §28.6
  («anatomy skeleton»); no lo decido yo: va como pregunta de enmienda.

### 1.1 Masthead del vivo entre 768 y 1023

- **Problema.** A 768 el título ocupa 4 líneas en ~160 px: la columna de 512
  pierde 24 + 32 px por lado (gutter del shell + `.ledger-page`) y al lado van
  «Finish Session» y la lupa. §27.5 pide que a `md` el título tenga lugar
  junto a Finish; §26.4, dos líneas como máximo debajo de `lg`.
- **Opción A (recomendada).** Entre `md` y `lg`, Finish y la lupa bajan a la
  fila de cifras (Elapsed · Sets · Started), alineados a la derecha. Siguen en
  el masthead fijado; el título toma todo el ancho (~400 px, 2 líneas). Desde
  `lg`, sin cambio.
- **Opción B.** `.ledger-page` deja de sumar sus 32 px dentro del shell
  también entre `md` y `lg`, como ya hace debajo de `md`. Arregla además
  detalle de rutina y de sesión, pero cambia un gutter (§10, §26.3, §38.3):
  sería una enmienda. Se ve con `?ui=b`.

      768, opción A                       768, hoy
      ← Upper / Lower - Autumn Block      ← Upper /     [Finish] (+)
        · Autumn accumulation               Lower -
        Upper A - Horizontal                Autumn
      4m 1s · 2 of 17   [Finish] (+)        Block ·…

### 1.2 Términos del glosario (RPE, RIR)

Son botones de 28–31 px de ancho en el teléfono. `GlossaryLine` les da 44 px
de ancho mínimo debajo de `sm`, con el texto centrado; desde `sm`, sin cambio.

### 1.3 Entrenar cargando

El spinner con texto centrado en `calc(100vh-300px)` pasa al esqueleto de la
página: la regla del masthead sin texto y `LoadingRows` con la etiqueta que
ya existe (`loadingWorkouts`). Hoy, al llegar los datos, el masthead aparece
y desplaza la página (CLS 0,034); con el esqueleto ocupa su lugar desde el
principio.

### 1.4 Inicio: toques y saltos

- «Open schedule» y «Manage goals» son enlaces sueltos (no dentro de una
  frase) de 21 px: llevan `touchTarget`, la misma área de 44 px del lote 0.
- Las filas de «Following» (nombres de 41 px) toman `min-h-11`.
- CLS 0,062 a 390: Hoy y Esta semana bajan cuando llega lo de Hoy y aparece
  el aviso de configuración. Busco la causa; si se arregla reservando lugar,
  entra; si pide cambiar qué se muestra, va como propuesta.

### Necesitan tu OK (sin él no entran)

1. **Aviso en el vivo cuando el servidor no responde** (propuesta de texto
   6): un `InlineError` arriba de la lista con texto nuevo.
2. **Entrenar con la API caída** (fuera de alcance 2): hoy dice «No Active
   Workout». Con OK, muestra `InlineError` con Reintentar usando el `isError`
   y el `refetch` que ya tiene la consulta; no cambia la API.
3. **Masthead de Entrenar** (propuesta de texto 3): «Train/Entrenar» como
   título y «No active workout» como subtítulo.
4. **Un nombre para Inicio** (propuesta de texto 2): masthead «Dashboard» y
   barra «Today».
5. **Carga de Inicio**: mantener la marca centrada (decisión registrada en el
   código) o enmendar a un esqueleto (§28.6).

### Cómo se verifica

Igual que el lote 0: build de producción contra la de antes; sonda táctil,
estados, CLS (normal, fuente tardía, error, scroll) y foco en Inicio,
Entrenar y el vivo (entrenamiento real de prueba, descartado al terminar) a
375/390/768/1280/1440; sweep completo en inglés y en español, porque 1.2 toca
un componente compartido.

## Plan del lote 2 (Planificar: Rutinas, detalle, asistente)

Medido de nuevo en la build de `main` con el lote 1 (`lote2-antes`, 72
capturas, 390/768/1440, 5 estados): desborde 0; controles < 44 px a 390: Rutinas
0, detalle 4, nueva 2, editar 1. Releí §20, §23.6, §28.3, §28.6 y §36. Salen
del lote, con su motivo:

- El título del detalle en dos líneas a 768: §26.4 permite dos líneas debajo
  de `lg` y el rango no se achica con utilidades.
- La carga del detalle sin título: decisión del lote 0 (sin h1 cuando el
  título es lo que carga).
- Los días en una tira mono («Sun · Thu · Fri · Sat Rest Mon, Tue, Wed»): es
  una sola cadena de `describeRoutineFrequency`; partirla cambia texto y
  lógica. Va a propuestas.

### 2.1 Rutinas

- **Vacío** (§28.6: nunca una caja punteada centrada): `EmptyModule` sobre la
  regla, con los mismos textos; su «Create routine» pasa a contorno, porque el
  principal es el de la barra (§4.3 regla 1). Las plantillas siguen debajo.
  El vacío de un filtro, igual, sin acción.
- **Favorito**: cuando la tarjeta no tiene Start (casi todos los días), el
  corazón ocupa una fila sola (~44 px sin otra cosa). Sube a la fila del
  título, junto al menú ⋮, siempre en el mismo lugar.

### 2.2 Detalle de rutina

- **Start de 36 px**: la sonda lo da sin el área de 44 del lote 0 y tapado
  por un `div` de la fila del acordeón. Busco la causa al construir; el
  arreglo no cambia el tamaño dibujado. Lo mismo para Anterior y Siguiente
  del asistente (50×40, tapados por su propia barra).
- **Acciones de la cabecera** (pide tu elección, abajo): cuatro botones de
  contorno iguales en dos filas a 390.

### 2.3 Nueva rutina / editar

- **Anterior y Siguiente con texto también en el teléfono** (hoy solo
  flechas; el texto existe y está oculto debajo de `sm`), con área de 44.
- **La barra fija no tapa el campo enfocado** (WCAG 2.4.11): margen de
  desplazamiento igual a su alto, así Tab deja el campo a la vista.
- **Pasos 1–4 de 32×32**: área de 44 con `touchTarget`.
- **Volver**: en Nueva rutina, debajo de `sm`, es una flecha sola en una fila;
  en Editar dice «Back to routines». Las dos igual que Editar.

### 2.4 Arrastrado del lote 1

- Casillas de serie del vivo: área 42–43 → 44 px (una clase).

### Necesitan tu OK (sin él no entran)

1. **Detalle con la API caída** (fuera de alcance 2): un 500 dice «Routine
   not found». Con OK, un 404 lo sigue diciendo y cualquier otra falla
   muestra `RouteError` con textos que ya existen («Could not load this
   routine», «Check your connection and try again.», «Try again»).
2. **Acciones de la cabecera del detalle**, lado a lado con `?ui=b`:
   - **A (recomendada)**: el favorito pasa a ser el corazón junto al título
     (como en la tarjeta), «Edit» queda de contorno y Archive y «Send in a
     message» van al menú ⋮ («Routine actions», la etiqueta de la tarjeta).
     Una fila.
   - **B**: los cuatro botones quedan, más bajos (fantasma) y en una fila que
     se parte solo si no entra.
3. **«Internal server error» en Rutinas y en los borradores del asistente**
   (propuesta de texto 4): quitar la línea del mensaje crudo; el título ya
   dice qué falló y §28.6 prohíbe el inglés del error.

### Cómo se verifica

Como el lote 1: build de producción contra `lote2-antes`; sonda táctil,
estados, CLS (normal, fuente tardía, error, scroll), teclado (incluido Tab
por el asistente con la barra fija) y movimiento reducido a
375/390/768/1280/1440; el vivo para 2.4 con un entrenamiento de prueba
descartado al terminar. Sweep acotado a las rutas de rutinas y las suites de
interacción, en inglés y en español; completo si toco algo compartido.

## Plan del lote 3 (Revisar: Historial, detalle de sesión, Progreso)

Medido en la build de `main` con el lote 2 (`lote3-antes`): contraste 0,
texto chico 0, consola limpia fuera del error forzado. Releí §11.5, §11.11,
§20, §28.6 y §29. Salen del lote, con su motivo:

- Los errores de Progreso apilados (3–4 seguidos con la API caída): cada
  sección falla y reintenta lo suyo (§28.6); juntarlos cambia qué lectura se
  reintenta.
- La carga del detalle sin título: decisión del lote 0.
- El título del detalle en 3 líneas a 768 con un nombre largo: el lote 1
  eligió no tocar el gutter de `.ledger-page` (opción A); un nombre largo se
  parte igual.
- El vacío de Cuerpo es una línea suelta: `EmptyModule` pide un título que
  no existe. Va a propuestas de texto.
- El salto de Fuerza y Carga con la API caída (0,158 y 0,105 a 390, a los
  ~7 s, cuando el error reemplaza a la carga): solo con el servidor caído, y
  reservar el alto de cada sección es otra elección. Queda anotado.

### 3.1 Historial

- **Filtros cerrados** (debajo de `md`): siguen en el orden de Tab y para el
  lector de pantalla, 13 paradas invisibles antes de la lista (el panel mide
  0). Cerrados quedan `visibility: hidden` cuando termina la animación;
  abrir, igual que hoy.
- **Fechas**: el ícono del calendario de «From» y «To» recibe foco sin anillo
  (la única parada sin anillo del lote 0). Le doy el anillo del campo; si el
  arreglo va en `Input`, sweep completo.
- **Al cargar, la lista baja** a 768–1440 (CLS 0,06–0,08): el panel, abierto
  desde `md`, se anima desde 0 en cada carga. Abierto de entrada, sin
  animación; la animación queda para abrir y cerrar.

### 3.2 Detalle de sesión

- **Series en el teléfono**: cada una es un bloque de 6 líneas (3.122 px para
  17 series a 390). Pide tu elección, abajo.
- **Filas de ejercicio** de 43 px → 44 debajo de `md`.
- **Estado en la cabecera**: su marca (éxito o advertencia) nunca se dibuja,
  porque compara el texto traducido con el valor del servidor. Le paso el
  estado; «Ended early» lleva su marca como en la lista.

### 3.3 Progreso

- **Desborde (ALTA)**: Entrenamientos › Detalle por ejercicio, un nombre
  largo empuja la fila 221 px fuera a 390 (144 a 768). El nombre se parte en
  líneas, como en el resto de las listas.
- **Resumen salta al cargar** (CLS 0,229 a 390, 0,118 a 1440): Plateau watch
  baja cuando llegan los objetivos sugeridos, que no muestran nada mientras
  cargan. Busco la causa; si se arregla con la carga estándar
  (`LoadingRows`) en su lugar, entra; si pide mover secciones, te lo
  pregunto.
- **Fuerza**: «Exercise page» (79×21) y «Review N set changes» (343×21) llevan
  `touchTarget`, el área de 44 del lote 0.

### 3.4 Del lote 2 (aprobado)

- Nueva rutina: la caja «Describe your routine» va debajo del formulario,
  donde ya está su bloqueo en Free (después de las plantillas), con las
  mismas condiciones para mostrarse.

### Necesitan tu OK (sin él no entran)

1. **Series del detalle en el teléfono**, lado a lado con `?ui=b`:
   - **A (recomendada)**: la tabla de 768 desde 375 (Set · Planned · Reps ·
     Weight · RPE · ✓), con columnas más angostas: ~2 líneas por serie
     (3.122 → ~1.700 px a 390).
   - **B**: la fila actual en dos renglones: arriba la serie, lo planeado y
     ✓; abajo reps, peso y RPE, cada uno con su título al lado.
2. **Detalle con la API caída**: hoy un recuadro con «Failed to load workout
   details» y el inglés crudo, sin cabecera ni volver. Con OK, como el
   detalle de rutina: un 4xx muestra «Session Not Found», su texto y «Go
   back» (ya existen, del vivo); cualquier otra falla, `RouteError` con
   «Failed to load workout details», «Check your connection and try again.»,
   «Try again» y «Go back».
3. **«Internal server error» en Historial y en el detalle** (propuesta de
   texto 4): sin la línea del mensaje crudo, como en Rutinas.
4. **Historial con scroll**: «Load more» y «No more sessions» saltan al llegar
   filas (CLS 0,106 a 390). Con OK, la página siguiente se pide 600 px antes
   del final: la misma llamada, antes.

### Cómo se verifica

Como el lote 2: build de producción contra `lote3-antes`; sonda táctil,
estados, CLS (normal, fuente tardía, error, scroll), teclado y movimiento
reducido a 375/390/768/1280/1440; Nueva rutina también. Sweep acotado a
history, progress, routines-new y las suites de interacción, en inglés y en
español; completo si el arreglo de las fechas va en `Input`.

## Plan del lote 4 (Biblioteca: Ejercicios, detalle de ejercicio, Calendario)

Medido en la build con el código de `main` `a9f09f7f` (`lote4-antes`):
desborde, contraste y texto chico en 0, consola limpia fuera del error
forzado, teclado sin paradas sin anillo. Releí §20, §22.3, §26.8, §28.1,
§28.2 y §28.6. Salen del lote, con su motivo:

- El largo de Ejercicios (8.129 px a 390 con 80 ejercicios): §20 nombra el
  catálogo como lista que se desplaza entera con la búsqueda fija, y la
  búsqueda ya está fija. No le pongo «Show more».
- En el detalle, «Recent performances» y «Progression history» (los de
  Progreso) empiezan 16 px más adentro que el resto (una columna de ícono) y
  usan tarjetas; el resto de la página va en filas regladas. Cambiarlos toca
  Progreso, y una variante solo para esta página sería una variante suelta.
  Queda anotado.
- «This week» (lote 0): su área de 44 px ya no tiene vecino encima.
- El enlace a la rutina dentro de la frase de rotación del Calendario: un
  enlace en una oración no lleva área (§22.3 habla de controles).

### 4.1 Ejercicios

- **Salta al cargar** (CLS 0,045 a 390): cada fila crece una línea cuando
  llega el historial («Last trained …» se agrega a la línea de detalles).
  La lista espera al historial y aparece una vez, como el Resumen del lote 3;
  si el historial falla, aparece sin él, con el aviso de siempre. Costo: las
  filas se ven cuando llega la más lenta de las dos lecturas.
- **Carga**: seis bloques de 56 px → `LoadingRows`, con las mismas
  etiquetas (§28.6: una lista carga como las filas que va a ser).
- **«Retry» en la fila de filtros** («Training history is unavailable.»):
  21 px → área de 44.

### 4.2 Detalle de ejercicio

- **Toque equivocado (ALTA)**: en «Progression history», cuando «Open
  session recap» y «Send in a message» no entran en un renglón (320 en
  español; 375 con textos largos), el área de 44 del botón tapa el enlace:
  tocar el resumen abre el envío. Debajo de `md`, 32 px entre los renglones
  cuando se parten; en un renglón no cambia nada. Va en el componente de
  Progreso, que se ve igual en las dos páginas.
- **Toques**: «Exercises» (volver, 73×21) y el nombre de la rutina en «In
  your routines» (189×20) → área de 44.
- **Carga**: tres bloques, sin volver, sin la forma de la página y sin
  `aria-busy`. Esqueleto con la anatomía: «Exercises» (volver, real), el
  título y el resumen como filas; las cargas de cada sección con
  `aria-busy`, y la de «In your routines» con `LoadingRows`. Sin h1, por la
  decisión del lote 0.

### 4.3 Calendario

- **Salta al cargar** (CLS 0,032 a 390): la línea de totales guarda un
  espacio común mientras carga, que mide 0; al llegar la semana todo baja
  20 px. Espacio duro, el arreglo del lote 1 en la semana de Inicio.
  **Corregido al construir (sesión 9)**: la Semana ya tenía espacio duro; el
  salto venía de los controles (el punto siguiente). El espacio común estaba
  en los totales del Mes.
- **Los controles se mueven entre semanas** (390): en «This week» van debajo
  del título y en «Next week» al lado (sus totales son más cortos), así que
  saltan 56 px y un segundo toque cae en otra cosa. El Mes ya lo resolvió:
  controles en el renglón del título, con renglón propio debajo de `sm`, y
  los totales abajo. La Semana usa lo mismo; desde `sm`, los controles quedan
  arriba a la derecha, como en Mes (hoy, alineados abajo).
- **Toques**: el título de cada entrada (21 px, 10 a 390) → área de 44.
- **Carga**: tres bloques → `LoadingRows` con siete filas, una por día.

### Necesitan tu OK (sin él no entran)

1. **Texto**: el «Retry» del aviso de historial en Ejercicios dice «Try
   again», como todos los demás desde el lote 0 (en español ya dice
   «Reintentar»).

### Cómo se verifica

Como el lote 3: build de producción contra `lote4-antes`; sonda táctil (y a
320 en español), estados, CLS (normal, fuente tardía, error, scroll),
teclado y movimiento reducido a 375/390/768/1280/1440. Sweep acotado a
`layout exercise` (las cinco rutas de Ejercicios), `layout schedule`,
`layout progress-strength` (la línea de tiempo) y las suites de interacción,
en inglés y en español.

## Plan del lote 5 (Comunidad: Actividad, Mensajes, Notificaciones)

Medido en la build con el código de `main` `5596ca29` (`lote5-antes`):
desborde, contraste y texto chico en 0, consola limpia fuera del error
forzado, teclado sin paradas sin anillo ni tapadas. Releí §20, §21, §22.3 y
§28.6. Salen del lote, con su motivo:

- Las cuatro reacciones de solo ícono de cada entrada de Actividad
  (auditoría): ya tienen el área de 44 (lote 0), nombre accesible y tooltip.
  Mostrar el nombre en el teléfono, donde no hay hover, cambia el diseño de
  SOC-05: va a propuestas (componente 7).
- «Settings» dentro de la frase de «Yours» (48×20): un enlace en una oración
  no lleva área, como en el lote 4.
- «Today» de Notificaciones sin plan o con error es una frase suelta, no
  `EmptyModule` ni `InlineError`: un reintento pide que su hook (el de
  Inicio) sepa volver a leer, y eso es lógica.
- El menú de la campana (en la barra de todas las páginas) carga con dos
  bloques sueltos y arma a mano su error y su vacío: es del shell y es un
  menú, donde los módulos de página no entran. Queda anotado; su «Retry» va
  abajo.
- CLS de «Yours» ≤ 0,002 (unos px de texto al llegar el resto): en el rango
  que los lotes anteriores dieron por 0.

### 5.1 Notificaciones

- **Salta al cargar** (CLS 0,066 a 390, 0,009 a 1440, 0,012 con la API en
  500): «Today» carga con un bloque de 48 px y la fila de hoy mide 114 px a
  390 (el texto en dos renglones y «Start» debajo) y 60 a 1440, así que
  «Updates» baja 66 y 12 px cuando llega. Un día de descanso, o con error, la
  frase mide un renglón y «Updates» sube 28. Un esqueleto con la forma de la
  fila arreglaría el día con entrenamiento y empeoraría el de descanso (sube
  94). Propongo que «Updates» aparezca cuando «Today» respondió: nada pintado
  se mueve, porque la página crece hacia abajo. En tres cargas en frío las
  lecturas de «Today» terminaron antes o junto con la de «Updates» (0,40–0,42 s;
  0,40–0,47 s), y llegando desde otra página las dos ya están en memoria (las
  leen la barra lateral, la inferior y la campana). Costo: si fallan solo las
  lecturas de «Today», «Updates» espera sus reintentos (unos 7 s). Necesita
  tu OK (abajo).
- **Carga**: «Updates», tres bloques de 64 px → `LoadingRows` con su
  etiqueta (`loading`). «Today», el bloque de 48 px → `LoadingRows` de una
  fila (`todayLoading`), solo con el OK de arriba: sin él, una fila de 61 px
  movería más la página en un día de descanso.

### 5.2 Actividad

- **Carga de «Following»**: tres bloques de 80 px → `LoadingRows` con su
  etiqueta (`loading`).
- **Carga de «Yours»**: una copia local de `LoadingRows`, con el mismo
  nombre (tres bloques de 80 px, sin `role="status"` ni `aria-busy`), en la
  lista y en la vista previa → el `LoadingRows` del proyecto, con sus
  etiquetas (`loadingYours`, `loadingPreview`). La variante suelta se borra.
- **Antes de hidratar**: un bloque de 160 px donde van las pestañas y la
  lista → `LoadingRows` (`social.activityUi.loading`).

### 5.3 Mensajes

- **«All messages»** (volver, 95×21 a 390) → área de 44, como «Exercises» en
  el lote 4. También el enlace igual de «New message», para que no queden dos
  variantes.
- **Carga de la conversación**: tres bloques, sin volver ni cabecera.
  Esqueleto con la anatomía: «All messages» (real), la cabecera (avatar,
  nombre y opciones como bloques; sin h1, por la decisión del lote 0) y los
  mensajes con `LoadingRows` (`loading`). Volver no se mueve al llegar.
- **Carga de la lista**: tres filas propias (avatar y dos líneas) →
  `LoadingRows` (`loading`): §28.6 reemplaza el esqueleto propio de cada
  lista.
- **Vacío** (bandeja y solicitudes): dos párrafos → `EmptyModule` con los
  mismos textos.
- **Antes de hidratar**: el bloque de 160 px → `LoadingRows` (`loading`).
- **CLS de la conversación a 390**: 0,007 en la medición (las filas y el
  redactor bajan a los 0,5 s); dos sondas con la misma build y el mismo
  tamaño dieron 0. Lo vuelvo a medir en la build del lote; si aparece, busco
  la causa.

### Necesitan tu OK (sin él no entran)

1. **Notificaciones**: «Updates» aparece cuando «Today» respondió (5.1), con
   su costo.
2. **Texto** (propuesta 4): bajo el título del error, la lista y la
   conversación muestran «Internal server error» (inglés crudo, también en
   español). Quitar esa línea, como en Rutinas e Historial: el título ya dice
   qué falló.
3. **Texto** (propuesta 12): el «Retry» del menú de la campana dice «Try
   again», como los demás (en español ya dice «Reintentar»).
4. **Texto**: los títulos del vacío de Mensajes terminan en punto («No
   conversations yet.», «No message requests.»; en español igual); los demás
   títulos de `EmptyModule` no. Quitar el punto.

### Cómo se verifica

Como el lote 4: build de producción contra `lote5-antes`; sonda táctil,
estados, CLS (normal, fuente tardía, error, scroll), teclado y movimiento
reducido a 375/390/768/1280/1440, y una sonda de Notificaciones con solo las
lecturas de «Today» en 500 (el costo de 5.1). Sweep acotado a `layout
activity`, `layout messages` (bandeja, conversación y nuevo mensaje),
`layout notifications` y las suites de interacción, en inglés y en español.

## Plan del lote 6 (Perfil y cuenta: Perfil, Ajustes, Planes)

Medido en la build con el código de `main` `eaa0be1b` (`lote6-antes`):
desborde, contraste del arnés y texto chico en 0, consola limpia fuera del
error forzado. Releí §11.5, §21, §22.3, §23.4, §24 y §28.6–28.7. Salen del
lote, con su motivo:

- Ajustes en tarjetas («secciones en caja», auditoría): §11.5 pide el panel
  para los formularios de ajustes. Ya cumple.
- El logo y el pie legal del layout público (los 6 toques chicos del perfil
  público): los comparten las páginas compartidas y las legales. Van con el
  lote de la landing (8).
- LCP del perfil público en el teléfono (9,4–9,7 s, Lighthouse): la página
  pide el perfil después de hidratar; bajarlo es arquitectura, no UI.
- «Sin meta description» (Lighthouse): el HTML la tiene; Next la transmite en
  el body salvo a los bots.
- El «9+» de la barra inferior que se mueve en Notificaciones: es del shell.
- Guardar con botón en Entrenamiento (lugares y objetivos): editar una lista
  y guardarla es comportamiento; §28.7 habla de las elecciones.

### 6.1 Perfil (propio y público)

- **Contraste de la cabecera con rango**: @usuario, la fecha y seguidores en
  `text-ink-3` sobre el marco dan 3,79:1 (AA pide 4,5). Dentro del marco
  pasan a `text-ink-2`; lo mido en cada nivel de rango antes de dejarlo.
- **Toques chicos** (25 a 390): el rango, seguidores y seguidos, los 21
  «View session» de Logros y «Log on Progress» → área de 44 con
  `touchTarget`, como en los lotes 4 y 5.
- **Carga**: el esqueleto propio, sin `role="status"` ni nombre (el sweep no
  lo espera) → `LoadingRows` con la etiqueta «Profile» que ya existe
  (`shell.titles.profile`). Es la propuesta 8, sin texto nuevo.
- **Perfil propio con error**: si falla la lectura pública, Destacados
  muestra su invitación de vacío y Logros dice que no hay logros, como si no
  hubiera nada. Pasan a `InlineError` con Reintentar: Logros con el título
  que ya existe («Achievements are unavailable»), Destacados con uno nuevo
  (OK 2).
- **El pie del perfil público salta** (0,12 a 390): OK 3.
- **@usuario y la fecha saltan 24 px** cuando la fuente llega tarde (0,14 a
  390 con la API caída): OK 4.

### 6.2 Ajustes

- **Cabecera**: el layout copia a mano la de `HeroSection` → `HeroSection`
  (OK 1, por el subtítulo).
- **Carga**: la pestaña espera con un ícono que gira, sin estado ni nombre →
  `LoadingRows` con «Settings». Cinco tarjetas con ícono y texto
  (Bloqueados, Destacados, Objetivos, Lugares, Compañeros) y dos con bloques
  (Compartir actividad, Controles de notificación) → `LoadingRows` con sus
  textos `loading`, que ya existen (Controles, con su título).
- **Error**: cinco tarjetas con la caja roja y el texto del servidor
  («Internal server error», también en español) → `InlineError` con
  Reintentar. Controles de notificación desaparece cuando falla →
  `InlineError`. Títulos: OK 2.
- **Campos de hora sin anillo** (Notificaciones, 3 a 390): Chrome pone el
  foco dentro del campo, como en las fechas, que `Input` ya resuelve con
  `:focus-within` → lo mismo para `type=time` (también el de registrar un
  entrenamiento pasado). Es un primitivo: barrido completo.
- **CLS de Cuenta** (0,013): «Your plan» dibuja su descripción cuando llega
  el plan y empuja las tarjetas → reservo su renglón. Entrenamiento (0,015)
  y Notificaciones (0,005): los mido otra vez con las cargas nuevas; si queda
  algo, busco la causa.

### 6.3 Planes

- **Salta al cargar** (0,018 a 390): la línea del plan reemplaza una fila de
  carga más alta y Preguntas y la comparación suben. Propongo que aparezcan
  cuando el plan respondió, como «Updates» en el lote 5 (OK 5).
- **Error**: `InlineError` con título «Plans» y el texto del servidor →
  título propio, sin el texto crudo (OK 2).

### Necesitan tu OK (sin él no entran)

1. **Ajustes con `HeroSection`**: en el teléfono el subtítulo se oculta, como
   en las demás páginas (§23.4), y la pestaña sube unos 40 px. La otra opción
   es `subtitleOnPhone`, que lo deja como hoy.
2. **Textos nuevos** (títulos de error, sin la línea del servidor, como la
   propuesta 4; el patrón de «Activity sharing could not be loaded.», sin
   punto final):
   - «Blocked members could not be loaded» / «No se pudieron cargar los
     miembros bloqueados»
   - «Featured accomplishments could not be loaded» / «No se pudieron cargar
     los logros destacados» (Ajustes y Perfil)
   - «Training locations could not be loaded» / «No se pudieron cargar los
     lugares de entrenamiento»
   - «Training partners could not be loaded» / «No se pudieron cargar los
     compañeros de entrenamiento»
   - «Notification controls could not be loaded» / «No se pudieron cargar
     los controles de notificación»
   - «Your plan could not be loaded» / «No se pudo cargar tu plan»
   Objetivos usa el que ya existe («Goals are unavailable»).
3. **El pie del perfil público**: (a) solo `/members`: la carga y el error
   ocupan la pantalla, así el pie empieza debajo y no salta (0,12 → 0);
   (b) el layout público: `main` ocupa la pantalla en todas las páginas
   públicas, y en las cortas el pie con los botones legales sale de la
   primera pantalla. Recomiendo (a).
4. **@usuario y la fecha**: (a) la propuesta 9 de componentes (la fuente de
   reemplazo con las medidas de la real; global, barrido completo; arregla
   también Mensajes e Historial) en un lote propio; (b) en el teléfono, en
   renglones separados (local; 24 px más). Recomiendo (a).
5. **Planes**: Preguntas y la comparación esperan al plan (6.3). Costo: si el
   plan no responde, esperan sus reintentos.
6. (Opcional) **Propuesta 7**: el perfil propio vacío (cuatro secciones
   seguidas sin acción) con un enlace «Complete in Settings» / «Completar en
   Ajustes».

### Cómo se verifica

Como el lote 5: build de producción contra `lote6-antes`; sonda táctil,
estados, CLS (normal, fuente tardía, error, scroll), teclado y movimiento
reducido a 375/390/768/1280/1440; Lighthouse del perfil público; contraste de
la cabecera en cada nivel de rango; una sonda de Planes con `billing/me` en
500 (el arnés lo deja pasar). Barrido completo (por `Input`) y el acotado a
perfil, perfil público, Ajustes y Planes también en español.

## Plan del lote 7 (Entrada: Login, registro, recuperar y restablecer, Bienvenida)

Medido en la build con el código de `main` `12cd9a63` (`lote7-antes`):
desborde, contraste del arnés y texto chico en 0, consola limpia fuera del
error forzado, teclado sin fallos en las seis pantallas. Releí §4.3,
§11.4–11.6, §11.11, §22.3 y §28.5–28.6. Salen del lote, con su motivo:

- El formulario en una caja y «nada característico de Sunnsteel a 1440»
  (auditoría): §11.5 pide el panel para los formularios, y TD-31 sacó a
  propósito la pantalla partida con la cita. Ya cumple. La imagen sigue en
  «Para después» (Nano Banana Pro).
- Bienvenida centrada a 1440 (auditoría): Mensajes, el asistente de rutinas
  y las páginas legales centran igual su columna. No es una excepción.
- Rendimiento de Login y registro en el teléfono (67–78; LCP 4,3–9,1 s):
  `AuthShell` dibuja la página recién montado, después de hidratar. Es
  arquitectura, como el perfil público en el lote 6.
- SEO 92: el canonical apunta a la portada. Es metadata, no UI.
- Bienvenida avisa en rojo cuando falla guardar; lo mismo hacen 68 avisos
  de la app. Es transversal: propuesta 12 de componentes.

### 7.1 Login, registro, recuperar y restablecer

- **«LOG IN ›»**: el chevron dice «ir a otra página» (así lo usan «Details»
  en Inicio y las filas de Entrenar), pero en «Log in», «Create account» y
  «Send reset link» el botón envía un formulario. Se los saco, como ya está
  «Update password». Lo conservan los dos enlaces que sí llevan a otra
  página («Request a new link», «Go to dashboard»).
- **Toques chicos a 390**: el logo (174×33), «Forgot password?» (119×37) y
  los cinco enlaces legales del pie (21 px) → área de 44 con `touchTarget`.
  El pie es `LegalLinks`, el mismo del layout público: OK 1.
- **Registro que falla**: caja con borde y glifo carmesí → `AuthNotice` en
  aviso, como Login (§28.5; §4.3 regla 5: un registro fallido no destruye
  nada). El texto no cambia (propuesta de textos 17). El aviso de cuenta
  creada, hecho a mano, → `AuthNotice` de éxito, que dibuja lo mismo.
- **Barra de fuerza de la contraseña**: «débil» en carmesí y «fuerte» en el
  verde de completado (§4.3 reglas 5 y 2): OK 2.
- **El pie salta en registro** (0,0241 a 390; 0,0086 a 1440): `AuthShell`
  dibuja el pie desde el primer cuadro y la página recién montado; el
  formulario es más alto que la pantalla y lo empuja afuera: OK 3. Login,
  recuperar y restablecer ya dan 0.
- **La espera al volver de Google** (`/auth/callback`): `min-h-screen`
  dentro del shell hace la página más alta que la pantalla y deja el pie
  abajo; el texto usa tamaños sueltos → el espacio del shell y los rangos de
  tipo, como la espera de Login.

### 7.2 Bienvenida

- **Salta a 1440** (0,0424): la carga dibuja su esqueleto a la izquierda y
  el contenido sale centrado; React reusa el contenedor y lo corre → la
  carga va en la misma columna, con el título y la introducción de la
  página, que no esperan a nada (el lugar de «Skip for now» queda reservado,
  sin enlace).
- **«Skip for now»** (73×21) → `touchTarget`.
- **Lugares y meta semanal** (pasos 5 y 6): esperan con un bloque gris sin
  `role="status"` ni `aria-busy` (§28.6; el barrido no los espera) → se los
  agrego. Si la lectura falla: OK 4.

### Necesitan tu OK (sin él no entran)

1. **El pie legal** (`LegalLinks`): (a) le doy las áreas de 44 en el
   componente; arregla también 5 de los 6 toques chicos del layout público
   (perfil público, compartidos, páginas legales), que el lote 6 dejó para el
   8 (el logo de ese layout sigue para el 8); en el teléfono el pie crece
   unos 50 px; (b) todo el pie para el lote 8. Recomiendo (a).
2. **Barra de fuerza**: (a) «débil» y «regular» con la marca de riesgo
   (`warning-strong`, una marca y no texto, regla 4), «buena» y «fuerte» en
   tinta; (b) una sola tinta: el largo y la palabra dicen la fuerza.
   Recomiendo (a).
3. **El pie de registro**: (a) llega con la página (0,0241 → 0); hasta que
   la página monta no hay pie, y los enlaces legales dejan de estar en el
   HTML del servidor (aparecen con el formulario); (b) se queda (0,024 está
   bajo el umbral de 0,1). Recomiendo (a).
4. **Bienvenida con la lectura caída** (lugares u objetivos): hoy el paso
   ofrece crear un lugar o una meta como si no hubiera, y «Continue»
   reemplaza los lugares que existan o suma una segunda meta. (a)
   `InlineError` con Reintentar en lugar del formulario, con los títulos que
   ya existen («Training locations could not be loaded», «Goals are
   unavailable»), y «Continue» desactivado hasta que la lectura responda
   («Skip this step» sigue); (b) solo `InlineError` (Continue escribe como
   hoy); (c) nada. Recomiendo (a). Toca qué hace un botón: por eso pido OK.

Textos nuevos: ninguno.

### Cómo se verifica

Como el lote 6: build de producción contra `lote7-antes`; sonda táctil,
estados, CLS (normal, fuente tardía, error, scroll), teclado y movimiento
reducido a 375/390/768/1280/1440; Lighthouse de Login y registro. Sondas
(el arnés no llega solo): registro que falla, la barra con cada fuerza, la
espera de Google con la verificación retenida, y Bienvenida en los pasos 5
y 6 con la lectura en 500, sin guardar nada (la sonda corta las escrituras
del onboarding). Barrido acotado a login, signup, forgot-password,
reset-password, members y welcome más las suites de interacción, también
en español.

## Plan del lote 8 (Fuentes: la de reemplazo con las medidas de la real)

La propuesta 9 de componentes, aprobada en el plan del lote 6 para un lote
propio. Base medida en una build de producción limpia del código de `main`
`748a2e6c` (`lote8-antes`). Releí §5.1–5.3 y §15.

Hasta que llega cada fuente, el navegador dibuja la de reemplazo que arma
Next: Arial (Times New Roman para Cinzel), con un solo tamaño por familia,
medido en el peso normal. Una sonda cambia en cada página la fuente real por
la de reemplazo y cuenta los textos que cambian de renglón y lo que se corre
en la primera pantalla: 38 rutas de la app a 390 (inglés y español) y a
1440 (inglés), 114 vistas, y la portada aparte.

- Hoy, en la app: 79 textos cambian de renglón en 30 de las 114 vistas (16
  en la primera pantalla; Source Sans 3 37, Oswald 29, Space Mono 11,
  Archivo 2) y se corren 1.834 elementos de la primera pantalla. Con las
  lecturas caídas (390), 5 textos en 4 páginas, todos en la primera
  pantalla.
- CLS que pone la fuente (fuente tardía menos normal, 36 rutas a 390 y
  1440): Historial 0,062 y la conversación de Mensajes 0,007, a 390;
  Fuerza 0,002; Ejercicios, Actividad › Yours y Ajustes › Entrenamiento,
  ≤ 0,0013; el resto, < 0,001. Con las lecturas caídas, el Perfil a 390:
  0,144.

Por qué:

1. **Un tamaño por familia, medido en el peso normal.** Las negritas son
   Arial engrosada por el navegador, que no ensancha: con la fuente real,
   Archivo 800 es 15 % más ancha que su reemplazo y Oswald 600, 8 %. Los
   títulos de Historial (Oswald) cambian de renglón: 26 textos.
2. **Space Mono cae en Arial**, que no es monoespaciada: según el texto, el
   reemplazo es hasta 11 % más ancho o más angosto. En el Perfil, el
   @usuario y la fecha pasan a dos renglones y todo sube 24 px (el 0,14 de
   CLS con las lecturas caídas).
3. **Cinzel**: Next mide una minúscula promedio y Cinzel solo tiene
   mayúsculas; «SUNNSTEEL» sale 30 % más ancha que la real.
4. **Android no tiene Arial**: la cara de reemplazo no carga y el texto cae
   en la fuente del sistema, sin ajustar. Simulado con Segoe UI (no hay
   Roboto en esta máquina): cambian 1.545 textos en 77 de 78 vistas.
5. **`font-mono` no termina en una familia genérica**: sin Arial cae en la
   fuente estándar del navegador, que en Windows es Times New Roman (medido).

Salen del lote:

- La precarga: en producción no falta. Las páginas estáticas precargan las
  7 fuentes en el HTML y las dinámicas (perfil público, compartidos) en la
  cabecera `Link` de la respuesta (verificado sin sesión). La build local no
  precarga ninguna, con caché o sin ella: Next busca su cargador de fuentes
  con la ruta `/next-font-loader/index.js?`, y en Windows la ruta lleva `\`
  (Vercel compila en Linux). Las mediciones locales lo tienen igual antes y
  después → «Para después».
- `font-display: optional` (no cambiar nunca de fuente): es lo único que
  llevaría el resto a cero, pero en una primera visita lenta deja el
  reemplazo hasta la próxima carga, y la app casi no recarga. Es una
  decisión de diseño, no de medidas.
- Servir las fuentes desde el repositorio (`next/font/local`): el e2e de la
  sesión 16 falló porque Google no respondió durante el build. Es
  infraestructura → «Para después».

### 8.1 Una cara de reemplazo por peso

Para cada peso que se carga (§5.1): Source Sans 3 400/500/600/700, Oswald
400/500/600/700 y Archivo 700/800, una cara sobre la fuente local de ese
peso (Arial hasta 500, Arial Negrita desde 600), del tamaño del ancho
promedio publicado de ese peso: las medidas de Capsize que Next usa para el
peso normal, aplicadas a cada uno. Probé medir sobre los textos de la app:
queda peor (60 textos contra 45), y separar las mayúsculas no cambia nada.
En Linux, las mismas caras nombran Liberation Sans y Arimo, que miden igual
que Arial.

Con estas caras (y 8.2 y 8.3), en la app: 45 textos en 24 vistas (10 en la
primera pantalla), y 1.090 elementos que se corren. Historial pasa de 26
textos a 0, Progreso › Carga de 9 a 0 y Logros de 3 a 0. Con las lecturas
caídas, 2 textos en 2 páginas; el Perfil, de 2 a 0 (ya no sube 24 px).

Lo que no alcanza:

- Source Sans 3 y Arial difieren según el texto (±3 %): un párrafo largo
  puede seguir cambiando de renglón (24 textos). **Mensajes no queda
  resuelto**: en el plan del lote 6 dije que este lote lo arreglaba, y un
  mensaje largo a 390 sigue cambiando de renglón (2, igual que hoy).
- Historial › detalle (9 textos, ninguno en la primera pantalla) y la tabla
  de la portada (18, lote 9) reparten sus columnas por el ancho de los
  encabezados, en Oswald: aunque Space Mono mida exacto, la columna cambia y
  el texto con ella.

### 8.2 Space Mono con una monoespaciada

En una monoespaciada todas las letras miden lo mismo: escalada al ancho de
Space Mono (0,612 em), cada texto termina donde termina el real (medido:
±0,2 px). Cuál: OK 1.

### 8.3 Cinzel y Bebas Neue

- Cinzel, al ancho de «SUNNSTEEL» sobre Times New Roman Negrita (101,52 %;
  hoy Times New Roman al 136,86 %).
- Bebas Neue, al ancho de sus dígitos (lo único que dibuja, §5.1: 71,93 %),
  con el interlineado que trae su archivo y que Capsize no registra (sin él,
  con `line-height: normal`, el reemplazo es 10 % más bajo).

### 8.4 Android

Las caras de 8.1 sobre Roboto, con las medidas publicadas de Roboto: OK 2.

### 8.5 `font-mono` con una familia genérica

`--font-mono` pasa de `var(--font-space-mono)` a `var(--font-space-mono),
ui-monospace, monospace`: OK 3.

### 8.6 Cómo queda armado

`RootDocument` deja de pedirle a Next su reemplazo (`adjustFontFallback:
false`) y nombra los nuestros en `fallback`: la app y la portada los toman
sin tocar sus 38 pilas. Las caras van en `app/styles/font-fallbacks.css`,
que importa `shared.css`. Las escribe un script con las medidas de Capsize
que trae Next, como los íconos, y un test falla si un peso que carga
`RootDocument` no tiene su cara o si el archivo no es el que sale del
script. La sonda queda en `e2e/ui-pass/`. Una línea en §5.1: cada peso
cargado lleva su cara de reemplazo.

Con la fuente real no cambia nada: mismo archivo, mismo tamaño.

### Necesitan tu OK (sin él no entran)

1. **Space Mono hasta que llega** (imagen
   `capturas/lote8-antes/mono-reemplazo.jpg`): (a) Consolas en Windows
   (111,31 %), Menlo en Mac (101,64 %) y Courier New en el resto (101,98 %);
   (b) Courier New en todos. Las dos miden exacto; (a) se parece más a Space
   Mono; (b) es una sola cara, de máquina de escribir. Recomiendo (a).
2. **Android**: (a) caras sobre Roboto con sus medidas publicadas; (b) como
   hoy. No lo puedo ver: acá no hay Android ni Roboto. La misma cuenta,
   hecha sobre Segoe UI, bajó de 1.545 textos a 24. Si el teléfono no
   encuentra una cara, queda como hoy. Recomiendo (a).
3. **Token `--font-mono`**: sumar `ui-monospace, monospace` al final.
   Recomiendo que sí.

Textos nuevos: ninguno.

### Cómo se verifica

Builds limpias antes y después. La sonda en las 114 vistas, la portada y con
las lecturas caídas: textos que cambian de renglón y lo que se corre, antes
y después; con la fuente real, la posición y el alto de cada elemento,
iguales a la base. CLS (normal, fuente tardía, error, scroll) en las 36
rutas del arnés a 390 y 1440 (el vivo pide un entrenamiento en curso).
Capturas a 375/390/768/1280/1440 de las páginas que más
cambian (Historial y su detalle, Perfil, Mensajes, Logros, Progreso ›
Carga), con la fuente real y con la de reemplazo, en las dos builds; en ese
pase, desborde, contraste, toques de 44, consola, teclado y movimiento
reducido. Lighthouse de Login y del perfil público. Barrido completo (712)
en inglés y en español. Tests, typecheck, lint y build.

## Plan del lote 9 (Landing: la primera pantalla y su peso)

El último lote: la landing (§33), con foco en la primera pantalla. Base
medida en producción (`main` `6d7fd7b5`) y en una build local del mismo
código (`lote9-antes`); números en Mediciones.

### Hoy

- **La primera pantalla cumple lo principal.** La acción se ve sin scroll
  en los seis tamaños medidos (375×667, 390×844, 768×1024, 1024×768,
  1280×800 y 1440×900), en los dos idiomas: a 375×667 ocupa de 323 a
  371 px en inglés y de 352 a 400 en español. La pausa mide 44×44. Sin
  desborde de 375 a 1440. Sin JavaScript (390 y 1440) todo queda en su
  estado final; el paginador de Verbs, que lo necesita, no se muestra
  (§33). Teclado: 73 paradas a 390 y 86 a 1440, todas con anillo y a la
  vista. Consola limpia. Accesibilidad y buenas prácticas, 100.
- **Rendimiento del teléfono: 71, 75 y 86** en producción (§33.12 pide 95;
  este registro, 90). LCP 1,72–2,56 s; TBT 0,5–1,2 s. Pesa el hilo
  principal: el estilo y el layout de la página entera (1.719 elementos,
  unos 14.600 px de alto en el teléfono) mientras llega el HTML, y otra vez
  al hidratar, cuando el script de movimiento enciende la animación en
  `<html>` y enseguida lee el alto de la ventana: el navegador recalcula
  ahí el estilo de toda la página (395 ms a CPU ×4). Después lee la
  posición de cada palabra de todos los títulos. Escritorio: 73, 92 y 96.
- **Desde 768 el póster no es el LCP** (§33.7 dice que lo sea): ocupa
  justo el viewport, y Chrome descarta una imagen de ese tamaño como si
  fuera un fondo. El LCP pasa al video cuando arranca (752–972 ms en
  producción; con una red lenta, lo que tarde el clip) y, con movimiento
  reducido, al título.
- **Saltos.** Lighthouse: 0. En la build local, al cargar, 0,0004–0,0011
  en el teléfono: las cifras de la banda cuentan centradas y el número se
  corre mientras crece (en el teléfono están en la primera pantalla). Al
  hacer scroll: la barra a 390 en inglés (0,0017), porque «Get started»
  reemplaza a «Sign in» y el grupo se ensancha hacia la izquierda; y otra
  vez las cifras (0,0003 a 1440). Con la fuente 3 s tarde, el título se
  corre al llegar Archivo y Cinzel: 0,0004 en el teléfono, 0,0008–0,0011 a
  768 y 1440.
- **Áreas de menos de 44 en el teléfono** (sin contar el salto al
  contenido ni los enlaces dentro de una frase): el logo de la barra
  (153×31), «Sign in» (39×44), las cuatro semanas del mapa (63–64×36),
  «How to install» del cierre (80×20), el logo del pie (343–358×31), EN y
  ES del pie (13×16, con los centros a 29 px) y «Terms» del pie (38×44,
  solo en inglés). Y el logo del layout público (28×35), que el lote 8
  dejó para este.
- **La acción del hero mide distinto según el idioma en el teléfono**:
  118 px en inglés y todo el ancho en español (343–358; 288 a 320). Es una
  regla de cuando el hero tenía dos acciones, que en español se apilaban;
  hoy solo el cierre tiene dos.
- **El título en inglés, a 375 y 390, parte la segunda oración**: «Train
  with a plan. Leave / the math to SUNNSTEEL.». A 320, desde 768 y en
  español cada oración empieza su renglón («Train with a plan. / Leave the
  math / to SUNNSTEEL.»), salvo el español a 320, que las mezcla
  («Entrená con / un plan. Dejá / las cuentas / a SUNNSTEEL.»).
- **Al hacer scroll, la landing baja 1,1 MB de la app** (390×844,
  producción; al cargar pesa 597 KB): el enlace a Reembolsos de Planes y
  los enlaces legales del pie hacen prefetch de cinco páginas de la app
  (`/reembolsos`, `/baja`, `/arrepentimiento`, `/terminos`, `/privacidad`),
  con su raíz, su hoja de estilos (129 KB) y el contenido de cada una
  (78 KB). Son de la otra raíz: tocarlos es una carga completa igual, y el
  CLAUDE.md pide `prefetch={false}` en esos enlaces. Al cargar no pasa
  (Lighthouse no lo ve). Lo demás llega cuando debe: lo que se pide al
  acercarse a una sección, 112–226 px antes; el póster del interludio, al
  cargar, porque está a 1.119 px de la primera pantalla y la carga diferida
  del navegador llega hasta ahí; el video del hero, después de `load`.
- **SEO del teléfono, 92**: Lighthouse marca «Empezar», la acción de la
  barra en español, como texto de enlace genérico. Es un texto: propuesta
  18. (Local da 58–66 porque la build local marca la página `noindex`.)

### 9.1 Menos trabajo en el hilo principal

- Cada sección después de la región Night, y el pie, con
  `content-visibility: auto` y un alto de reserva
  (`contain-intrinsic-size: auto`, con el alto medido de cada sección en el
  teléfono y en la computadora): el navegador no calcula estilo, layout ni
  pintura de lo que está lejos de la pantalla, y lo hace al acercarse. A la
  vista no cambia nada; el contenido sigue en la página para buscar, para
  el lector de pantalla y para los anclas.
- El script de movimiento numera los renglones de cada título cuando ese
  título va a entrar (en el observador que ya lo revela), y lee todas las
  posiciones antes de escribir. Hoy los numera todos al hidratar, y con
  `content-visibility` eso obligaría a calcular cada sección aunque esté
  lejos.
- Medido inyectando las dos cosas en la página de hoy (trazas a CPU ×4,
  412×823): bloqueo 2,0–2,2 s → 1,2–1,3 s; pintura ~0,6 → ~0,2 s. Solo
  `content-visibility`: 1,4–1,6 s; solo la numeración: igual que hoy. Lo
  que queda es el arranque de JavaScript y la hidratación (unos 0,6 s a
  ×4) y la primera pantalla: arquitectura de la página, fuera de esta
  pasada (Para después). Si con 9.1 el teléfono no llega a 90 en
  producción, lo digo con los números.
- Riesgo: `content-visibility` recorta lo que se sale de su sección
  (contiene la pintura). Reviso cada borde a 375/390/768/1280/1440 en los
  dos temas, y dejo afuera la sección que lo necesite.

### 9.2 El póster, LCP en todos los tamaños

- El póster un píxel más bajo que el hero, y el video dos (hoy, uno): el
  póster deja de ocupar justo el viewport y cuenta, y el video, más bajo,
  no lo reemplaza. Al pie del hero queda una línea de un píxel del fondo
  Night; la reviso en las capturas.
- Probado inyectando el CSS en la build local: el póster es el LCP
  (285–292 ms) a 768×1024, 1440×900 y 1440×1100, y el video ya no lo
  reemplaza. En el teléfono ya lo es.

### 9.3 CLS 0 al hacer scroll

- La barra: «Sign in» y «Get started» comparten un lugar del ancho del más
  ancho, uno encima del otro (el que no toca, oculto, sigue ocupando su
  lugar), y el grupo no se mueve cuando cambian. Cuándo cambian sigue como
  pide §33.
- Las cifras que cuentan reservan el ancho del número final (una copia
  invisible, `aria-hidden`) y cuentan alineadas a la izquierda de ese
  ancho; al terminar quedan centradas como hoy. Mientras cuentan (1,4 s),
  el número crece hacia la derecha en vez de hacia los dos lados.
- El salto del título con la fuente tardía (0,0004–0,0011) no lo toco: es
  la cara de reemplazo del lote 8 (cada renglón mide igual; cada palabra,
  no), y en producción las fuentes se precargan.

### 9.4 Áreas de 44 en el teléfono

- `touchTarget` (`components/ui/touch-target.ts`) en los dos logos, «Sign
  in», las cuatro semanas, «How to install», «Terms» y el logo del layout
  público: un área invisible de 44, centrada; el dibujo no cambia. Reviso
  que ninguna pise a otra (las semanas están a 4 px; «How to install»,
  bajo las dos acciones del cierre).
- EN y ES: con 44 cada uno, las áreas se pisarían. En el teléfono el
  selector se separa (más aire entre EN, el punto y ES), en el pie y en el
  menú: es lo único de este punto que cambia a la vista.

### 9.5 La landing sin el código de la app (punto 3 de abajo)

- `prefetch={false}` en el enlace a Reembolsos de Planes y en los enlaces
  legales cuando los pone el pie del sitio (`LegalLinks` recibe la opción;
  en la app quedan como hoy). Destino y texto no cambian; tocarlos sigue
  siendo una carga completa, como hoy.

### Necesitan tu OK (sin él no entran)

1. **La acción del hero en el teléfono**: (a) compacta en los dos idiomas,
   como en inglés y en la computadora: 118 px en inglés y 142 en español
   (hoy, 343–358). La regla que apila a todo el ancho queda para el cierre,
   que tiene dos acciones. (b) Todo el ancho en los dos idiomas. Recomiendo
   (a).
2. **El título**: (a) como hoy. (b) Cada oración empieza su renglón y la
   preposición va con la marca: «Train with a plan. / Leave the math / to
   SUNNSTEEL.» de 320 a 1440, como ya se ve en la computadora. En español
   no cambia de 375 para arriba; a 320 queda «Entrená / con un plan. / Dejá
   las cuentas / a SUNNSTEEL.». Medido inyectándolo en producción: en
   inglés a 375 y 390 el título suma un renglón y la acción baja 15 px (a
   375×667, 338–386); la banda de cifras no se mueve (sus etiquetas siguen
   terminando en 648, de 667). El texto no cambia; sí una línea de §33.3
   («wrap naturally»), para el título de la portada. Recomiendo (b).
3. **Sin prefetch hacia la app** (9.5): 1,1 MB menos para quien recorre la
   página en el teléfono. Recomiendo que sí.
4. **El texto de la barra** (propuesta de textos 18): que diga lo mismo que
   el hero, «Empezá gratis» / «Start free». Entra en la barra del teléfono
   (a 375 en español queda a 16 px del logo; sin desborde de 320 a 768) y
   es lo único que le falta al SEO del teléfono. Recomiendo que sí; sin
   esto, el SEO queda en 92 y §33.12 pide 95.

Textos nuevos: ninguno (el 4 usa uno que ya existe). Componentes nuevos:
ninguno.

### Fuera de este lote

- El arranque de JavaScript y la hidratación de la landing (9.1).
- Las 7 precargas de fuente se piden junto con el póster en el teléfono y
  comparten la red con él. Las pone `RootDocument`, común a la app.
- Las etiquetas de la banda a 11 px en el teléfono: propuesta de tokens y
  componentes 15.
- El panel de Product se abre con el foco y suma sus enlaces a las paradas
  antes de Pricing: decisión del owner (2026-11-23).

### Cómo se verifica

Builds de producción limpias antes y después, con `VERCEL_ENV=production`
(la banda como en producción), y los scripts de medición del scratchpad
pasados a `e2e/ui-pass/landing.mjs`. Lighthouse del teléfono y de escritorio
(5 corridas cada uno; en producción, después del merge). Trazas del hilo
principal a CPU ×4. LCP (elemento y tiempo) a los seis tamaños, en los dos
idiomas, con y sin movimiento reducido. CLS al cargar, con la fuente 3 s
tarde y al hacer scroll, a 390 y 1440 en los dos idiomas. La acción sin
scroll a 375×667. La red al hacer scroll, sin páginas de la app. Capturas
de la página entera a 375/390/768/1280/1440 en los dos temas contra la base
(lo que `content-visibility` pudiera recortar en cada borde); desborde,
contraste, áreas de 44 sin pisarse, texto < 12 px, consola, teclado,
movimiento reducido y sin JavaScript; los anclas y buscar en la página. El
layout público a 390 (su logo). Barrido `layout site` y los de las páginas
del layout público, en inglés y en español. Tests, typecheck, lint y build.

## Plan del lote 10 (lo propuesto que toca una sola pantalla)

Las propuestas abiertas que tocan una sola pantalla: las dos de la landing
(tokens y componentes 16 y 15), los textos 7, 9, 11, 15 y 16, los
componentes 4, 5, 7, 8, 10, 11 y 14, y dos de lógica, solo con OK (5 y 6).
Lo que toca toda la app va en un lote aparte (Fuera de este lote). Base: la
landing en producción (`main` `67aa1361`, con la cookie de vista previa) y la
app en una build de producción local de la rama, que es `main` más este
registro (`lote10-antes`); números en Mediciones.

### Hoy

- **Rangos crece cuando se acerca** (16). Hasta que el teléfono está a una
  pantalla, dibuja solo el panel que se ve; ahí llegan los otros cinco y la
  pila crece: en inglés 21 px a 375 y 390, 18 a 768 y 1440, 16 a 1024 y
  1280 y nada a 320; en español 95 a 320, 42 a 375 y 390, 35 a 768 y 1440
  y 31 a 1024 y 1280. Ningún panel solo da el alto final: cada renglón de
  la pila toma el de su panel más alto (el encabezado, el de Gym Legend; lo
  de abajo, el de otros), así que reservar el alto de uno no alcanza. La
  decoración de cada rango va en posición absoluta y no suma alto. Los
  cinco paneles sin su decoración son unos 280 elementos (la página tiene
  1.701 al cargar, a 390).
- **Las etiquetas de la banda, a 11 px en el teléfono** (15). A 375×667
  terminan en 648 (inglés) y 663 (español) de 667. Inyectado: a 12 px, en
  648 y 667 (en el borde; dos etiquetas en español pasan a dos renglones);
  a 12 px con 4 px arriba en vez de 8, en 648 y 659. A 360×640 el inglés
  termina en 622, y a 12 px en 640, el borde (632 con 4 px arriba). A
  390×844 y 412×915 terminan en el mismo lugar de 11 a 14 px. El español a
  360×640 y los dos idiomas a 320×568 ya quedan debajo de la primera
  pantalla hoy.
- **«How to install» no abre la pregunta desde la landing** (lógica 6). Los
  cuatro enlaces (el menú a 390, el panel de Product a 1440, el cierre y el
  pie a 390 y 1440) llevan a la pregunta, a 24 px del borde, y la dejan
  cerrada: el enlace de Next cambia la dirección sin `hashchange`. El lote 9
  anotó solo el menú y el panel. Un ancla común al mismo lugar sí la abre
  (medido reemplazando la del cierre después de hidratar), y desde otra
  página del sitio (`/features` → Product) también, porque la lista lee la
  dirección al montarse.
- **Perfil propio vacío** (texto 7): About, Training Identity y Body Metrics
  dicen «Todavía no…» sin salida; las tres cosas se editan en Ajustes ›
  Perfil. Featured ya enlaza a Ajustes.
- **Entrenar** (9): bajo «Sin entrenamiento en curso», la descripción empieza
  con «No tienes un entrenamiento en curso en este momento.».
- **Progreso › Body vacío** (11): una línea suelta («Log your weight or a
  measurement to start your history.»), no `EmptyModule`.
- **Entrada** (15 y 16): «••••••••» en los cuatro campos de contraseña
  (Login, los dos del registro y restablecer) y «John Doe» en el nombre del
  registro, también en español: escritos en el código, no en los mensajes.
- **Ejercicios** (componentes 4): al aparecer «80 exercises», el grupo de la
  derecha (el número y «New exercise») crece hacia la izquierda y
  «Catalog», alineado por la base, se mueve con él: 0,0022 a 390 (0,0031
  con la fuente tarde) y 0,0003 a 1440. Centrar la fila (inyectado, a 1440)
  deja quieto «Catalog» pero no el grupo: 0,00027.
- **Línea de tiempo** (5, Progreso › Strength): en español a 320 las dos
  acciones se parten y la de enviar empieza 16 px más adentro que la del
  resumen (el relleno que hereda el botón con ícono). En un renglón (inglés
  a 320 y 375, español a 390) quedan a 32 px: 16 de espacio y 16 de
  relleno.
- **Reacciones de Activity** (7): cuatro íconos de 40×36; el nombre, solo
  con el puntero (con el toque el tooltip no se abre: se reacciona). Con el
  nombre a la vista (inyectado) no entran en un renglón de 320 a 390 en
  ningún idioma: quedan tres y una.
- **Nuevo mensaje** (8): mientras carga el miembro, el masthead y dos bloques
  sueltos (224×40 y 358×96 a 390); «All messages» aparece cuando llega.
- **«Your plan»** (10, Settings › Account): con la lectura del plan en 500,
  el título, un renglón vacío y «Compare plans», sin aviso.
- **Lugares y Objetivos vacíos** (11, Settings › Training): cajas punteadas
  centradas con su título y su texto, no `EmptyModule`.
- **Plateau watch** (14): la carga mide 140 px (dos bloques); el error, 118
  a 1440 y 138 a 390. Mientras carga, el bloque empieza en 1.074 de 844 a
  390 y en 942 de 900 a 1440 (debajo de la primera pantalla), y en 983 de
  1.024 a 768 (se ven sus primeros 41 px).
- **Login rechazado** (lógica 5), con la respuesta dada en el navegador: el
  pedido sale tres veces (a 0, 1 y 2 s) y el aviso llega a los 2,45 s. CLS
  0,0675 a 390 en inglés (0,0642 en español) y 0,0146 a 1440; en el lote 7
  eran 0,11.
- Sin desborde ni áreas de menos de 44 en el teléfono en lo que midió la
  auditoría (76 casos, en inglés y en español); el CLS de estas pantallas,
  como en los lotes anteriores (Mediciones).

### 10.1 Landing

- Rangos (OK 1) y la banda (OK 2). De la banda cambia solo la regla del
  teléfono de `.site-proof-label`.
- «How to install»: solo con el OK 7.

### 10.2 Entrada

- Sin los marcadores de contraseña y de nombre (OK 3).
- Sin reintentos en las mutaciones de Entrada: solo con el OK 8.

### 10.3 Perfil y Ajustes

- Perfil: el enlace del OK 3 al final de cada sección vacía del perfil propio
  (en el público, no).
- «Your plan»: OK 6.
- Lugares y Objetivos vacíos: `EmptyModule`, con el título y el texto que ya
  tienen.

### 10.4 Entrenar, Progreso y Ejercicios

- Entrenar y Body vacío: los textos del OK 3 (Body, con `EmptyModule`).
- Plateau watch: la carga con `LoadingRows` (§28.6), dos renglones, unos
  123 px. Cuando llega el error, la sección se acorta 5 px a 1440 (hoy 22)
  y se alarga 15 a 390 (hoy se acorta 2), en los dos casos debajo de la
  primera pantalla; 768, en la build.
- Línea de tiempo: el botón de enviar sin el relleno de 16 px que hereda; en
  un renglón las dos acciones siguen a 32 px (el espacio pasa a la fila).
- Ejercicios: OK 4.

### 10.5 Comunidad

- Reacciones: OK 5.
- Nuevo mensaje: la carga con la forma de lo que llega, como la
  conversación: volver (el enlace de la página, «All messages»), la
  cabecera con avatar y dos renglones como bloques, y el bloque del
  compositor. Sigue anunciándose como carga, con su etiqueta.

### Necesitan tu OK (sin él no entran)

1. **Rangos** (16): (a) los seis paneles desde el principio; la decoración
   sigue llegando a una pantalla, como hoy. La pila tendría su alto final
   desde la carga en todos los tamaños e idiomas, y al subir desde abajo no
   quedaría el salto (hoy 0,0249 a 390 y 0,0122 a 1440). Cuesta unos 280
   elementos más en el HTML y en la hidratación (1.701 → unos 1.980 a 390).
   Mido el Lighthouse del teléfono (10 corridas, la base y la rama en la
   misma máquina): si la mediana baja, lo vuelvo atrás y te lo digo. (b)
   Como hoy. Recomiendo (a).
2. **La banda** (15): (a) 12 px, con 4 px arriba en vez de 8: a 375×667 el
   español termina en 659 de 667 (hoy 663) y el inglés en 648, como hoy; a
   360×640 el inglés, en 632 (hoy 622). (b) 12 px con los 8 px: el español
   a 375×667 y el inglés a 360×640 terminan justo en el borde. (c) 11 px,
   como hoy. Recomiendo (a).
3. **Textos**:
   - 7: un enlace «Complete in Settings» / «Completar en Ajustes» (nuevo)
     al final de cada sección vacía del perfil propio (About, Training
     Identity, Body Metrics), a Ajustes › Perfil. En el lote 6 fue sin
     recomendación; ahora la recomiendo: esas secciones no tienen otra
     salida.
   - 9: la descripción de Entrenar queda en «Pick a routine to start
     training, or review your history.» / «Elige una rutina para empezar a
     entrenar, o revisa tu historial.».
   - 11: Body vacío con el título «No measurements yet» / «Todavía no hay
     medidas» (nuevo) y debajo la línea de hoy.
   - 15: sin «••••••••» en los cuatro campos de contraseña.
   - 16: sin «John Doe»; mejor que traducirlo, porque la etiqueta ya dice
     «Full Name» / «Nombre completo».

   (a) Los cinco. (b) Los que elijas. Recomiendo (a).
4. **Ejercicios** (4): (a) el número en su renglón bajo «Catalog», reservado
   mientras carga, como los totales del Calendario: al llegar no mueve nada
   (se espera 0; hoy 0,0022 a 390 y 0,0003 a 1440). Cuesta un renglón,
   unos 20 px. (b) Como hoy. Recomiendo (a).
5. **Reacciones** (7): (a) el nombre a la vista debajo de `md`, en dos
   columnas (Strength y Discipline, Respect e Inspiring); cada entrada crece
   unos 44 px en el teléfono (dos renglones, con las áreas de 44 sin
   pisarse); desde 768, como hoy. (b) Como hoy. Recomiendo (a): hoy, tocar
   un ícono que no se reconoce publica una reacción que el otro ve.
6. **«Your plan»** (10): (a) si la lectura falla, `InlineError` con el título
   que ya usa Planes («Your plan could not be loaded» / «No se pudo cargar
   tu plan») y «Try again», en lugar del renglón reservado; «Compare plans»
   sigue abajo. Tiene un costo: el aviso llega después de los reintentos
   (unos 7 s) y empuja las tarjetas de abajo unos 70 px: 0,02 a 1440
   (simulado con el aviso de Planes) y, estimado, 0,04–0,06 a 390 (un
   bloque de 90 px dio 0,053–0,068). Pasa solo cuando la lectura falla; el
   lote 6 dejó 0,020 en Lugares en el mismo caso. Reservar ese alto
   mientras carga movería la tarjeta en la carga buena, la de todos. (b)
   Como hoy, sin aviso. Recomiendo (a).
7. **«How to install»** (lógica 6): (a) la lista abre también su pregunta
   cuando un enlace de la misma página la nombra (la navegación de Next);
   los enlaces no cambian. (b) Los cuatro enlaces como anclas comunes:
   desde la landing la abren; desde otra página del sitio pasan a ser una
   carga completa en vez de la navegación de Next. (c) Como hoy. Recomiendo
   (a).
8. **Entrada sin reintentos** (lógica 5): (a) `retry: false` en las
   mutaciones de login, registro, recuperar y restablecer. Un rechazo se
   dice al momento (hoy a los 2,45 s) y, si llega antes de medio segundo
   del clic, el aviso no cuenta como salto. (b) Como hoy. Recomiendo (a).

Textos nuevos: dos (el enlace del 7 y el título del 11); uno cambiado (9) y
dos marcadores quitados (15 y 16). Componentes nuevos: ninguno.

### Fuera de este lote

- Lo que toca toda la app, para un lote aparte: los textos 1 (sentence case,
  con los títulos de Entrada) y 12 (los tres «Retry» que quedan); tokens y
  componentes 1 («Saltar al contenido»), 3 (masthead en la carga), 6 (un
  `BackLink` compartido), 12 (avisos en carmesí) y 13 (la cara de reemplazo
  de `type-button`).
- Los textos 14 (los días de Rutinas: lógica) y 17 (los mensajes del
  proveedor en el idioma de la persona: pide un texto genérico y decidir
  cuándo se usa).
- Lógica 1 (una sesión ABORTED que se ve en curso) y 3 (las sesiones de
  prueba de la cuenta local).
- El salto de Strength con la API caída (0,158 a 390 y 0,046 a 1440, igual
  que en los lotes 3 y 8): el lote 3 lo dejó anotado, fuera.
- El arranque de JavaScript de la landing (Para después).

### Cómo se verifica

Builds de producción limpias antes y después (`VERCEL_ENV=production`); las
opciones con más de una salida, lado a lado con `?ui=b`. Landing: el alto de
la pila de Rangos antes y después de acercarse, de 320 a 1440 en los dos
idiomas; CLS al subir desde abajo (anclas, tecla Fin, un `scrollTo`) a 390 y
1440; Lighthouse del teléfono (10 corridas) y de escritorio (5) contra la
base; los elementos al cargar; la banda a 320×568, 360×640, 375×667,
390×844 y 412×915 en los dos idiomas (a 375×667, dentro de la primera
pantalla); «How to install» desde los cuatro enlaces y desde `/features`, si
entra. App: la auditoría (lleno, vacío, error y carga) de las pantallas
tocadas a 320/390/768/1440, en los dos temas y en español; CLS normal, con
la fuente tarde, con error y con scroll a 390 y 1440 (`cls.spec.ts`);
teclado; áreas de 44 sin pisarse (las reacciones en dos columnas);
contraste; consola; movimiento reducido. El login rechazado, con la
respuesta dada en el navegador, si entra el 8. Barridos de las pantallas
tocadas y `layout site`, en inglés y en español. Tests, typecheck, lint y
build.

## Plan del lote 11 (lo que toca toda la app)

Las propuestas abiertas que tocan toda la app, las que el lote 10 dejó para
un lote aparte: los textos 1 (sentence case) y 12 (los «Retry» que quedan) y
los tokens y componentes 1 (saltar al contenido), 3 (masthead en la carga),
6 (un `BackLink`), 12 (avisos en carmesí), 13 (la cara de reemplazo de
`type-button`), 17 (el teclado bajo la fila fija) y 18 (el alto de
`LoadingRows`). Base: una build de producción local de la rama
(`lote11-antes`), que es `main` (`3766c293`) más este registro, con el
backend local y la cuenta de prueba; números en Mediciones.

### Hoy

- **Títulos en Title Case** (texto 1). En inglés, 58 títulos: los que la
  auditoría ve dibujados (lleno, vacío y carga a 390 y 1440: «Welcome
  Back», «This Week», «Personal Records», «Build Your Training Days»,
  «Workout History»…) y los que el código pone en un título que la
  auditoría no abre (diálogos como «Plate Calculator» o «Swap Exercise»).
  Además, cinco títulos que salen solo cuando algo falla o se guarda («Edit
  Routine Error», «Workout Session Error», «Session Not Found», «Day Not
  Found», «Avatar Updated»), el del aviso de una sección que todavía no
  existe («{label} - Coming Soon») y una opción del filtro de Historial («In
  Progress», junto a «All», «Completed» y «Aborted»). El español ya va en
  sentence case en todo: 0 en la auditoría en español (80 casos). Los
  nombres conservan sus mayúsculas (plantillas, ejercicios, logros,
  miembros, rutinas), y los botones y las pestañas se dibujan en mayúsculas
  por su rango (`type-button`): su texto no se ve en Title Case.
- **«Retry»** (texto 12). Lo dicen tres botones: los errores de ruta de
  Rutinas y de Entrenar (`routines.listing.retry`, `workout.errors.retry`)
  y las secciones compartidas de un compañero (`social.partnerShared.retry`);
  en español ya dicen «Reintentar». Los errores de ruta de editar una rutina
  y de la sesión dicen «Retry edit» / «Reintentar la edición» y «Retry
  session» / «Reintentar sesión». El resto de la app dice «Try again» /
  «Reintentar» (`InlineError`, §28.6). Hay 23 claves «Retry» que ningún
  componente lee.
- **Saltar al contenido** (componente 1). Antes de `<main>` hay 5 paradas de
  Tab en el teléfono en todas las páginas del shell (menú, búsqueda,
  notificaciones, tema y cuenta) y 19 a 1440 (los 14 enlaces de la barra
  lateral, plegarla, búsqueda, notificaciones, tema y cuenta); en el layout
  público (el perfil de un miembro), 4. La conversación pone el foco en el
  compositor. El sitio ya tiene el suyo («Skip to content» / «Saltar al
  contenido», `.site-skip`); la app, no.
- **Sin `h1` mientras cargan** (componente 3): siete páginas cuyo título es
  un dato (detalle de ejercicio, de rutina y de una sesión del historial, la
  sesión en curso, la conversación, el perfil propio y el de un miembro).
  Muestran un bloque donde irá el nombre y se anuncian con su etiqueta
  («Loading exercise», «Profile»…); el detalle de rutina y la sesión tienen
  la etiqueta pero no `aria-busy` (§28.6 pide los dos). Al llegar no saltan
  (menos de 0,0005); la conversación a 390 salta 0,0070 cuando llega
  Source Sans, no los datos (componente 21).
- **Volver** (componente 6). El mismo enlace de texto (flecha y 14 px)
  copiado en cinco archivos: el detalle de ejercicio («Exercises», en
  `ink-3`), la conversación y Nuevo mensaje («All messages», `ink-2`) y las
  vistas de una rutina y de un entrenamiento enviados en un mensaje (`ink-2`
  y sin el área de 44 del teléfono). La conversación ya tiene su propia
  función `BackLink`. Aparte hay botones con texto (la lista de seguidores,
  la rutina de un miembro, el asistente) e íconos (detalle de rutina,
  detalle del historial, sesión). El diseño no tiene una regla para volver.
- **Avisos de «no se pudo»** (componente 12). 68 llamadas en 46 archivos
  usan la variante `destructive` del aviso, todas para decir que algo no se
  pudo hacer (guardar, cargar, enviar; también Bienvenida) y ninguna para
  una destrucción: regla y cruz en carmesí. §4.3 regla 5 reserva el carmesí
  para destruir datos, y por eso la línea de error de las secciones
  (`InlineError`, §27.6) lleva la marca de advertencia y el triángulo. La
  variante `warning` del aviso existe y nadie la usa; lleva un círculo, no
  el triángulo de §4.3 regla 8. La línea de conexión del shell (§28.8) dice
  en carmesí cuántos cambios no se guardaron: el diseño la pide así.
  Contraste de la marca (no es texto: pide 3:1): carmesí 5,41:1 en oscuro y
  6,24:1 en claro; advertencia 8,06:1 y 4,54:1.
- **Botones más anchos hasta que llega Oswald** (componente 13). Con la cara
  de reemplazo, el texto de `type-button` sale un 10 % más ancho que con
  Oswald (mediana 1,10 a 390 y 1440; de 1,05 a 1,12), porque la cara de
  Oswald 600 se midió con minúsculas y la comparten `type-action` (0,95 a
  0,98) y `type-panel` (1,01). Una cara medida sobre mayúsculas
  (`size-adjust` 76 %, inyectada) deja la mediana en 1,01 (p90 1,02).
  Al llegar Oswald, las pestañas se corren: de 0,0001 a 0,0004 en todas
  las de Progreso y de Ajustes a 1440, también en una carga normal, y
  «Next» del asistente a 390 (0,0001). Con esa cara inyectada, 0 en las
  cuatro páginas probadas con la fuente tarde. Ningún botón cambia de
  renglón.
- **El teclado bajo la fila fija** (componente 17). Volviendo hacia arriba
  con Shift+Tab, el control enfocado queda debajo de la fila fija en 481 de
  2.685 pasos, en 47 de los 75 recorridos (15 páginas × 5 anchos): Actividad
  (26 a 35 por recorrido en el teléfono), Ejercicios (41 a 54), Ajustes (9 a
  14), Privacidad, Historial, Progreso y otras. Con Tab hacia abajo, ninguno
  (4 con el centro tapado). La fila mide 60 a 78 px en el teléfono y 40 a 74
  desde 768. La sesión y el asistente ya despejan las suyas con márgenes de
  scroll propios (`scroll-mt-*`, WCAG 2.4.11), y las anclas de Ajustes y
  Progreso, con `scroll-mt-24`. Reservando ese alto en `<main>`
  (`scroll-padding`, inyectado en la base), quedan 4 de 2.685, y en
  parte: la bio de Ajustes y un campo de Notificaciones, a 320.
- **El alto de las cargas** (componente 18). Con una carga normal, cuatro
  páginas todavía saltan: Ajustes › Entrenamiento, porque la carga de
  Lugares mide 122 px y su vacío 145 a 390 y 126 a 1440 (0,0043 a 390 y
  0,0006 a 1440); Progreso › Carga, porque la carga de Distribución
  muscular mide 476 px y el mapa de 1.450 a 1.820 según el ancho, y la
  sección de abajo, que asoma al pie de la pantalla, se va (0,0497 a 768 y
  0,0090 a 1440); Progreso › Workouts a 390, porque la línea del mes de
  Constancia pasa de uno a dos renglones (0,0035); y el asistente de
  editar a 1440, porque la descripción del paso 4 cambia de renglón cuando
  llega Source Sans (0,0031: es la fuente, no la carga). El resto, menos de
  0,0005 (Actividad › Tuyas a 390, 0,0006).

### 11.1 Textos

- Los títulos (OK 1) y «Retry» (OK 2), solo en los mensajes. Las pruebas
  que leen esos textos (dos tests de Inicio y un selector de las capturas
  del portfolio) cambian con ellos.

### 11.2 Teclado

- Saltar al contenido: OK 3. La fila fija: OK 6.

### 11.3 Cargas

- Sin `h1` mientras cargan: un `h1` solo para el lector de pantalla con el
  nombre de la sección, de los que ya existen en `shell.titles`
  («Exercises», «Routines», «Workout history», «Active session»,
  «Messages», «Profile»), y `aria-busy` en las dos cargas que no lo tienen
  (§28.6). A la vista no cambia nada: el nombre del ejercicio, la rutina o
  el miembro llega con los datos, y mostrar otro antes sería cambiar el
  título al llegar, con salto.
- El alto de las cargas: OK 8.

### 11.4 Componentes

- `BackLink`: OK 4. Los avisos: OK 5. La cara de los botones: OK 7.

### Necesitan tu OK (sin él no entran)

1. **Sentence case** (texto 1): (a) los 65 textos de abajo, solo en inglés;
   (b) como hoy. Recomiendo (a).
2. **«Retry»** (texto 12): (a) los cinco dicen «Try again» / «Reintentar»
   (los dos de error de ruta, también en español: el título ya dice qué
   falló). (b) Solo «Retry» → «Try again» en los tres botones; «Retry
   edit» y «Retry session» quedan. (c) Como hoy. Recomiendo (a): una
   acción, un nombre.
3. **Saltar al contenido** (componente 1): (a) un `SkipLink` en
   `components/layout/`, como el del sitio (oculto hasta tener el foco, la
   primera parada de la página, lleva el foco a `<main>`), en el shell y en
   el layout público: una parada y Enter en lugar de 5 en el teléfono, de
   19 a 1440 y de 4 en el perfil de un miembro (quien no lo usa suma una
   parada). Texto nuevo en el área de la app, con las palabras del sitio:
   «Skip to content» / «Saltar al contenido». (b) Solo en el shell. (c)
   Como hoy. Recomiendo (a).
4. **Volver** (componente 6): (a) un `BackLink` en `components/layout/`
   (flecha, 14 px, `ink-2`, área de 44 en el teléfono) para los cinco
   enlaces de texto: el del detalle de ejercicio pasa de `ink-3` a `ink-2`,
   las dos vistas de mensajes ganan el área de 44 y la función de la
   conversación se va. Los botones y los íconos quedan. Una línea en §11.10
   del diseño. (b) Además, los botones con texto pasan a `BackLink` (de
   Oswald en mayúsculas a Source Sans, de 36 px de alto a 21). (c) Como
   hoy. Recomiendo (a).
5. **Avisos** (componente 12): (a) los 68 pasan a `warning`, la marca de
   advertencia con el triángulo (como `InlineError`; el aviso cambia el
   círculo por el triángulo, §4.3 regla 8), la variante `destructive` sale
   del aviso para que no vuelva, y la línea de conexión, cuando un cambio
   no se guardó, también: una enmienda de §28.8 para que cumpla §4.3 regla
   5. (b) Lo mismo sin la línea de conexión, que sigue en carmesí como
   pide §28.8. (c) Como hoy, con una enmienda de §4.3 regla 5: el carmesí
   también para «no se pudo». Recomiendo (a).
6. **La fila fija** (componente 17): (a) `<main>` reserva el alto de la
   fila fija cada vez que algo se desplaza hasta un control
   (`scroll-padding`, medido de la fila misma, así sigue su alto en cada
   ancho y en español), en las páginas cuya fila no lo hace hoy: las de
   pestañas (Actividad, Mensajes, Progreso, Ajustes, Búsqueda y
   seguidores), Rutinas, Historial y Ejercicios. Sus anclas
   (`scroll-mt-24`, 13 lugares) bajan a `scroll-mt-6` para no sumar las
   dos: caen 24 px bajo la fila en todos los anchos (hoy, 35 en el
   teléfono y 56 a 1440; con la reserva y sin bajarlas, 96). La sesión y
   el asistente ya despejan las suyas y no cambian. Es la técnica C43 de
   WCAG. (b) La misma reserva solo mientras se usa el teclado
   (`:has(:focus-visible)`): las anclas no cambian. (c) Como hoy.
   Recomiendo (a): también cubre el foco que mueve el código (un campo con
   error) y no depende de cuándo el navegador evalúa `:has()`. Inyectadas
   en la base: (a) 481 → 4, (b) 481 → 5.
7. **La cara de los botones** (componente 13): (a) `type-button` con su
   propia cara de reemplazo, medida sobre mayúsculas (una más en el
   generador de `font-fallbacks.css`, de Arial local: nada que descargar),
   con Oswald primero. Hasta que llega Oswald, botones y pestañas salen un
   1 % más anchos en vez de un 10 %, y las pestañas dejan de correrse.
   `type-action` y `type-panel` siguen con la de hoy, que les va. (b) Como
   hoy. Recomiendo (a).
8. **El alto de las cargas** (componente 18): (a) la carga de Lugares toma
   el alto de su vacío, lo que ve quien no cargó lugares (un alto mínimo en
   esa llamada, por el `className` de `LoadingRows`: sin variante nueva).
   (b) Como hoy. Recomiendo (a). Distribución muscular, la línea del mes y
   la fuente de cuerpo quedan como propuestas aparte (componentes 19 a
   21): una carga del alto del mapa haría saltar al revés a quien todavía
   no tiene series, cuyo vacío es mucho más bajo, y eso pide decidir qué
   ve una cuenta nueva.

Textos nuevos: uno (saltar al contenido). Cambiados: 65 títulos en inglés
(1) y hasta cinco botones (2). Componentes nuevos: `SkipLink` y `BackLink`,
en `components/layout/`.

Los 65 textos del OK 1, como quedarían (inglés; el español no cambia):

- `core` (5): login.welcomeTitle «Welcome back», signup.createAccountTitle
  «Create account», forgotPassword.title «Reset password», resetPassword.title
  «Choose a new password», imageCropper.title «Crop profile picture».
- `planning` (8): dashboardLayout.sections.this-week «This week»,
  dashboardLayout.sections.recent-activity «Recent activity»,
  dashboardLayout.sections.personal-records «Personal records»,
  dashboardLayout.sections.training-insights «Training insights»,
  dashboardLayout.sections.upcoming-milestones «Upcoming milestones»,
  dashboardLayout.sections.following «From members you follow»,
  dashboardLayout.sections.goals «Your goals», dashboardPrimary.startTitle
  «Today’s workouts».
- `routines` (12): discovery.title «Discover routines», quality.heading
  «Quality summary», dayCard.selectedDaysTitle «Selected training days
  ({count})», detail.routineDays «Routine days», builder.buildYourDays «Build
  your training days», builder.stepBasicInfoTitle «Basic info»,
  builder.stepTrainingDaysTitle «Training days», builder.stepBuildDaysTitle
  «Build days», builder.stepReviewCreateTitle «Review & create»,
  builder.stepReviewUpdateTitle «Review & update», builder.editRoutine «Edit
  routine», listing.editErrorTitle «Edit routine error».
- `settings` (16): accountExport.title «Download your data»,
  privacyOverview.title «Privacy overview», profileDiscovery.title «Account
  discovery», profilePrivacy.title «Profile privacy», activitySharing.title
  «Activity sharing», blockedMembers.title «Blocked members»,
  trainingPartners.title «Training partners», trainingPartners.activePartners
  «Active partners», trainingLocations.title «Training locations»,
  deleteAccount.title «Delete account», measurableGoals.title «Measurable
  goals», trainingIdentity.title «Training identity», featuredItems.title
  «Featured accomplishments», profilePage.pictureTitle «Profile picture»,
  profilePage.personalTitle «Personal information»,
  profilePage.avatarUpdatedTitle «Avatar updated».
- `shell` (5): titles.activeSession «Active session», titles.workoutHistory
  «Workout history», titles.newRoutine «New routine», titles.editRoutine «Edit
  routine», nav.comingSoonTitle «{label} - coming soon».
- `social` (7): partnerShared.schedule «Shared schedule»,
  partnerShared.routines «Shared routines», profile.trainingIdentity «Training
  identity», profile.bodyMetrics «Body metrics», profile.personalRecords
  «Personal records», profile.bodyProgress «Body progress», profile.featured
  «Featured accomplishments».
- `workout` (12): sessionResolution.finish.title «Finish session»,
  sessionResolution.discard.title «Discard session», plateCalculator.title
  «Plate calculator», exerciseSwap.dialogTitle «Swap exercise»,
  historySessionHeader.defaultTitle «Workout session», historyPage.heading
  «Workout history», sessionPage.errorTitle «Error loading session»,
  sessionPage.workoutNoteHeading «Workout note», errors.sessionErrorTitle
  «Workout session error», sessionPage.sessionNotFoundTitle «Session not
  found», sessionPage.dayNotFoundTitle «Day not found»,
  historyFilters.statusInProgress «In progress».

### Fuera de este lote

- Las 23 claves «Retry» que ningún componente lee: no se ven.
- Los tres avisos de Ajustes › Perfil titulados «Error»: piden títulos
  propios (textos nuevos). Propuesta 19 de textos.
- Los textos 14 (los días de Rutinas: lógica) y 17 (los mensajes del
  proveedor en el idioma de la persona).
- Lógica 1 (una sesión ABORTED que se ve en curso), 3 (las sesiones de
  prueba de la cuenta local, que siguen en las capturas) y 7 (nueva: el
  perfil de un miembro muestra «Sign in» y «Join» con la sesión iniciada).
- Los saltos de Strength, Load y Workouts con la API caída (los tres de
  Progreso; el lote 3 dejó el de Strength fuera).
- Los componentes 19 a 21 (nuevos): la carga de Distribución muscular, la
  línea del mes de Constancia y la cara de reemplazo de Source Sans.
- La carga de JavaScript de la landing (Para después).

### Cómo se verifica

Builds de producción limpias antes y después (`VERCEL_ENV=production`); las
opciones con más de una salida, lado a lado con `?ui=b`. La auditoría
(lleno, vacío, error y carga) de todas las pantallas a 320/390/768/1440, en
los dos temas y en español; CLS normal, con la fuente tarde, con error y con
scroll a 390 y 1440 (`cls.spec.ts`, 296 casos); las sondas de esta base
contra la build nueva: paradas antes de `<main>`, la fila fija con Shift+Tab
y Tab, dónde caen las anclas, el ancho de las fuentes de reemplazo, los
avisos en los dos temas (contraste), las cargas sin `h1` y las áreas de
volver; teclado; áreas de 44 sin pisarse; consola; movimiento reducido.
Lighthouse de la landing (10 corridas del teléfono) contra la base, porque
`RootDocument` y las hojas comunes cambian. Barrido completo (712 casos), en
inglés y en español: toca `components/ui`, `shared.css` y el shell. Tests,
typecheck, lint y build.

## Plan del lote 12 (las propuestas que quedan)

Las propuestas abiertas que el lote 11 dejó fuera: los textos 19 a 21 y los
tokens y componentes 19 a 25, con lo que la base encontró del mismo tipo (una
serie que no se guardó y cuatro errores de lectura en carmesí). Base: una
build de producción local de la rama (`lote12-antes`), que es `main`
(`d1a2181e`) más este registro, con el backend local y la cuenta de prueba;
números en Mediciones. Las medidas a 320 emulan el teléfono: Chromium de
escritorio dibuja una barra de desplazamiento de 15 px que un teléfono no
tiene.

### Hoy

- **La marca de la serie en el vivo** (componente 23). En las tres filas
  (hecha, actual y por venir), en los dos temas y a 320, 360, 375, 390, 768
  y 1440, el borde izquierdo es `rule-faint` de 3 px: la serie actual no
  muestra la regla de `--primary` ni la hecha la verde (§27.3, LIVE-22).
- **Los campos de la serie** (componente 24). Con el teléfono emulado, a 320
  reps y RPE miden 45–46 de ancho y el peso 63–65 (alto 44): pasan los 44.
  Los 41–42 del lote 11 eran la barra de desplazamiento de escritorio, que
  deja 305 px. No hay nada que cambiar.
- **La semana de Inicio** (componente 24). Los siete días miden 40–41 × 64
  a 320 (la columna tiene 288 de 320) y 46 a 360; de borde a borde
  (inyectado), 44,7–45,7 a 320.
- **Una serie que no se guardó** (nuevo). «This set didn't save.» y su
  viñeta van en carmesí, y el anillo de la casilla también, como pide §11.7
  («`--destructive` error»). §28.8, desde el lote 11, dice que un cambio que
  no se guardó es una advertencia y que el carmesí queda para destruir
  datos; la serie que espera la conexión ya lleva el anillo en
  `warning-strong` y un `WifiOff` debajo.
- **La calculadora de discos** (componente 22). El error es un recuadro con
  la regla y «Internal server error» en carmesí, y «Try again»; la carga, un
  ícono que gira con «Loading equipment…»; el vacío, una caja punteada con
  el texto centrado y «Open settings» con su ícono. Ninguno es el estado del
  diseño (`InlineError`, `LoadingRows`, `EmptyModule`; §28.6).
- **Cuatro errores de lectura en carmesí** (nuevo, del tipo del 22).
  Descubrir rutinas: un recuadro con borde carmesí, el texto del servidor
  sin título («Internal server error») y «Try again». El historial de
  revisiones de un bloque: «Revision history could not be loaded…» en
  carmesí, sin reintento. Editar una rutina: un ícono en un recuadro
  carmesí, «Error loading routine», el texto del servidor, «Back to
  routines» (el masthead ya tiene uno) y «Try again», que no vuelve a leer
  la rutina (lógica 8, nueva). Los entrenamientos de hoy de Inicio: «Error:
  {message}» en carmesí, cuando una lectura falla después de la primera (la
  primera ya tiene su `InlineError`).
- **Ajustes › Perfil** (texto 19). Tres avisos se titulan «Error»: la foto
  que no sirve («Error — Please upload a valid image file.»), la estatura
  inválida y el perfil que no se guardó («Error — Error saving profile:
  Internal server error»). El de la foto muestra el texto del error tal
  como llega, que puede no ser nuestro (I18N-06).
- **Title Case que queda** (textos 20 y 21), solo en inglés: «Download Your
  Data», «Profile Privacy» (dos), «Personal Records», «Active Session
  Detected», «Delete Account…» y «Delete Account». Los dos botones se
  dibujan en mayúsculas (`type-button`): su cambio se oye, no se ve.
- **Progreso › Carga** (componente 19). La carga de Distribución muscular
  mide 476 px en todos los anchos; el mapa, 1.817 (390), 1.601 (768) y
  1.453 (1440); el vacío, 70–90. Con los datos 1,5 s tarde, una cuenta con
  series salta 0, 0,0498 y 0,0088 (390, 768, 1440) y una cuenta nueva
  0,149, 0,112 y 0,103: su vacío sube Volumen unos 400 px. Una carga del
  alto del mapa (inyectada) deja la primera en 0 y lleva la nueva a
  0,28–0,35; que Volumen espere mientras carga Distribución muscular
  (inyectado, solo CSS) da 0 en los seis.
- **La línea del mes de Constancia** (componente 20). Mientras carga es un
  renglón vacío; el mes actual llega en dos en el teléfono (tres en español
  a 320), y la leyenda y la grilla bajan 21 px (0,0035 a 390). Los meses
  anteriores, a los que se llega con un clic, ocupan uno en inglés desde
  375 y dos en español hasta 375 (tabla en Mediciones).
- **La cara de reemplazo de Source Sans 3** (componente 21). En 16 páginas,
  a 390 en inglés y en español y a 1440, con la cara de hoy y con cuatro
  más (el `size-adjust` de hoy, 93,76 %, por 0,97, 0,985, 1,015 y 1,03): los
  textos que cambian de renglón al llegar la fuente son 15 (6 en la primera
  pantalla) hoy, y 17 (7), 12 (4), 34 (11) y 43 (15). Ninguna saca el de la
  conversación a 390, el salto más grande (0,0070).
- **La hoja de la app lee `docs/`** (componente 25). 113 clases salen solo
  de palabras de `docs/` y nada las usa: sin ellas, la hoja pasa de 136.173
  a 118.094 bytes (brotli, de 18.532 a 16.595).
- **La banda de la sesión activa** (nuevo). Con un entrenamiento en curso,
  la banda «Active workout session in progress» llega después de la página
  y la empuja entera: 0,0626 a 390, 0,0323 a 768 y 0,0281 a 1440, en
  Progreso › Carga; sin sesión, 0. Propuesta 26 (fuera de este lote).

### 12.1 Marcas y colores

- La marca de la serie: OK 1. Una serie que no se guardó: OK 2.

### 12.2 Estados

- La calculadora: OK 4. Los errores de lectura: OK 5.

### 12.3 Textos

- Los textos 19 a 21: OK 6. La prueba que lee «Download Your Data»
  (`account-deletion.test.ts`) cambia con él.

### 12.4 Saltos y áreas de toque

- Distribución muscular: OK 7. La línea del mes: OK 8. La fuente de cuerpo:
  OK 9. La semana: OK 3. Los campos de la serie, nada: ya pasan.

### 12.5 La hoja

- `docs/` fuera de la hoja: OK 10.

### Necesitan tu OK (sin él no entran)

1. **La marca de la serie** (componente 23): (a) el renglón pinta solo su
   borde de arriba (`border-t-rule-faint` en lugar de `border-rule-faint`):
   la serie actual muestra la regla de `--primary` y la hecha la verde, como
   pide §27.3 desde LIVE-22; las por venir pierden la línea tenue de la
   izquierda (la marca sin color es transparente). (b) Como hoy, con una
   enmienda de §27.3 que saque las marcas de la serie. Recomiendo (a).
2. **Una serie que no se guardó** (nuevo): (a) la línea pasa a advertencia,
   `TriangleAlert` en `warning-strong` y el texto en `ink-2`, con su «Try
   again» de enlace como hoy (§28.8), y el anillo de la casilla pasa a
   `warning-strong`, el de cuando guarda o espera la conexión: la línea de
   abajo dice cuál, y el lector de pantalla lo anuncia como hoy. Una
   enmienda de §11.7. (b) Solo la línea; el anillo sigue en carmesí, como
   pide §11.7. (c) Como hoy. Recomiendo (a): §28.8 ya dice que un cambio
   que no se guardó es una advertencia.
3. **La semana de Inicio** (componente 24): (a) debajo de `sm` la tira llega
   a los bordes de la pantalla (cancela el margen del shell,
   `--shell-gutter`): los días pasan de 40–41 a 44,7–45,7 de ancho a 320 y
   de 46 a 50 a 360, y las reglas de arriba y de abajo cruzan la pantalla.
   (b) Como hoy: pasan el mínimo de WCAG 2.5.8 (24 px), no los 44 de la
   crítica, solo debajo de 360. Recomiendo (a).
4. **La calculadora de discos** (componente 22, con la carga y el vacío):
   (a) el error es `InlineError`, titulado «Training locations could not be
   loaded» / «No se pudieron cargar los lugares de entrenamiento» (el de
   Ajustes › Entrenamiento), con el texto del servidor debajo y «Try
   again», que vuelve a leer como hoy; la carga, `LoadingRows` («Loading
   equipment…» pasa a ser su etiqueta); el vacío, `EmptyModule` con el mismo
   título, la misma descripción y «Open settings» (sin el ícono). Sin textos
   nuevos. (b) Solo el error. (c) Como hoy. Recomiendo (a).
5. **Los errores de lectura** (nuevos): (a) los cuatro pasan a
   `InlineError` (§28.6), con un título que dice qué falló y el texto del
   servidor debajo, y cada uno conserva lo que hace hoy. Descubrir rutinas,
   con su «Try again»; título nuevo, «Shared routines could not be loaded»
   / «No se pudieron cargar las rutinas compartidas». El historial de un
   bloque, sin reintento; título, su texto de hoy. Editar una rutina, con
   su «Try again» de hoy y sin el segundo «Back to routines»; título,
   «Error loading routine», el de hoy. Los entrenamientos de hoy, sin
   reintento; título nuevo, «Today’s workouts could not be loaded» / «No se
   pudieron cargar los entrenamientos de hoy» («Error: {message}» deja de
   usarse). (b) Lo mismo, pero editar una rutina conserva su «Back to
   routines». (c) Como hoy. Recomiendo (a).
6. **Los textos** (19 a 21): (a) en Ajustes › Perfil, el aviso de la foto
   se titula «Your photo was not changed» / «Tu foto no se cambió» (el que
   ya sale cuando no se pudo subir) y dice el motivo con nuestras palabras
   («Image size must be less than 2MB.», «Please upload a valid image
   file.» o, con otro error, «Error selecting image.»), nunca el texto del
   error tal como llega; la estatura inválida y el perfil que no se guardó
   se titulan «Your profile was not saved» / «Tu perfil no se guardó»
   (nuevo), con el motivo debajo: la estatura, como hoy; el servidor, sin
   «Error saving profile:» delante. Y las siete frases en Title Case pasan a
   sentence case, solo en inglés (abajo). (b) Solo las siete frases. (c)
   Como hoy. Recomiendo (a).
7. **Distribución muscular** (componente 19): (a) Volumen espera oculto
   mientras carga Distribución muscular y aparece con ella (solo CSS: las
   dos lecturas siguen en paralelo): 0 en los seis casos medidos, para una
   cuenta con series y para una nueva. Si Distribución muscular tarda más,
   Volumen aparece con ella; si falla, con su error. El ancla
   `#volume-trends` cae donde hoy (93 a 390 y 242 a 1440, con los datos
   1,5 s tarde; a 4 s se pierde hoy y con (a)). (b) La carga toma el alto
   del mapa (0 para una cuenta con series) y una cuenta nueva ve el mapa sin
   marcas en lugar del vacío: cambia lo que ve una cuenta nueva. (c) Como
   hoy. Recomiendo (a).
8. **La línea del mes** (componente 20): (a) mientras carga, la línea ocupa
   dos renglones debajo de `sm` (hoy, uno): el mes actual llega sin salto en
   inglés de 320 a 414 y en español de 360 a 414; en español a 320, que usa
   tres, baja uno en lugar de dos. A 768 en español sigue bajando uno, como
   hoy. Los meses anteriores se abren con un clic: ahí no hay salto que
   cuente. La misma vista está en Agenda. (b) Dos renglones siempre debajo
   de `sm`: uno vacío en los meses que caben en uno. (c) Como hoy (0,0035 a
   390). Recomiendo (a).
9. **La fuente de cuerpo** (componente 21): (a) como hoy: ninguna de las
   cuatro caras medidas saca el salto de la conversación, y la mejor (por
   0,985) cambia 12 textos de renglón en lugar de 15, con un cambio que
   alcanza todas las páginas; la propuesta se cierra con esta medición. (b)
   La cara por 0,985 (en el generador de `font-fallbacks.css`), con el
   barrido completo. Recomiendo (a).
10. **`docs/` fuera de la hoja** (componente 25): (a) `app/globals.css` deja
    de leer `docs/` (`@source not '../docs'`, como ya hace con
    `features/site`): 113 reglas menos, ninguna en uso; la hoja de la app
    baja de 136.173 a 118.094 bytes (brotli, de 18.532 a 16.595), y lo que
    se escribe en el registro deja de cambiar la hoja. (b) Como hoy.
    Recomiendo (a).

Textos nuevos: tres (el perfil que no se guardó, las rutinas compartidas y
los entrenamientos de hoy), en los dos idiomas. Cambiados: siete frases en
inglés (6). Sin uso desde este lote, como las 23 «Retry»: «Error» y «Error
saving profile: {message}» de Ajustes, y «Error: {message}» de Inicio.
Componentes nuevos: ninguno. Enmiendas del diseño: §11.7 (2a).

Los textos de los OK 5 y 6, como quedarían:

- Nuevos: `settings.profilePage.profileNotSaved` «Your profile was not
  saved» / «Tu perfil no se guardó»; `routines.discovery.loadError`
  «Shared routines could not be loaded» / «No se pudieron cargar las
  rutinas compartidas»; `planning.dashboardActions.todayLoadError`
  «Today’s workouts could not be loaded» / «No se pudieron cargar los
  entrenamientos de hoy».
- En inglés (el español ya coincide): `core.accountDeletion.exportFirst`
  «…use Download your data, just above…»;
  `settings.privacyCapNote.changeUnderProfilePrivacy` «Change it under
  Profile privacy»; `settings.profilePage.locationHint` «…under
  <link>Profile privacy</link>.»; `settings.featuredItems.description`
  «…your Personal records privacy setting…»;
  `routines.detail.activeSessionTitle` «Active session detected»;
  `settings.deleteAccount.open` «Delete account…»;
  `settings.deleteAccount.confirm` «Delete account».

### Fuera de este lote

- Los textos 14 (los días de Rutinas: lógica) y 17 (los mensajes del
  proveedor en el idioma de la persona).
- Lógica 1 (una sesión ABORTED que se ve en curso), 3 (las sesiones de
  prueba de la cuenta local), 7 (el perfil de un miembro con «Sign in» y
  «Join») y 8 (nueva: el «Try again» del error de editar una rutina no la
  vuelve a leer).
- La banda de la sesión activa (propuesta 26, nueva): pide decidir qué
  muestra el shell mientras no sabe si hay un entrenamiento en curso.
- Los saltos de Strength, Load y Workouts con la API caída.
- Las claves sin uso («Retry» y las de este lote): no se ven.
- La carga de JavaScript de la landing (Para después).

### Cómo se verifica

Builds de producción limpias antes y después (`VERCEL_ENV=production`); las
opciones con más de una salida, lado a lado con `?ui=b`. Las sondas de esta
base contra la build nueva: las marcas y el anillo del vivo en los dos temas
(color y contraste), la serie que no se guardó, la calculadora en sus tres
estados, los cuatro errores y los avisos de Ajustes con la API en 500, la
semana y los campos con el teléfono emulado de 320 a 414, Distribución
muscular con una cuenta con series y una nueva (y su ancla), la línea del
mes en inglés y en español, y la hoja (reglas y bytes). Capturas a
320/375/390/768/1280/1440 en los dos temas y en español; CLS normal, con la
fuente tarde, con error y con scroll a 390 y 1440 (`cls.spec.ts`); teclado;
áreas de 44 sin pisarse; consola; movimiento reducido. Lighthouse de Login
(10 corridas del teléfono) contra la base, porque cambia la hoja de la app.
Barrido completo (712 casos), en inglés y en español: cambia la hoja de la
app. Tests, typecheck, lint y build.

## Plan del lote 13 (las propuestas que quedan)

Lo que queda de las propuestas: los textos 14 y 17, los componentes 26 y 27
y la lógica 1, 3, 7 y 8, con lo que la base encontró del mismo tipo (Login,
que pierde el código del proveedor, y las sesiones terminadas que se abren
en la pantalla del vivo desde cinco enlaces). Base: una build de producción
local de la rama (`lote13-antes`), que es `main` (`7058a8d3`) más este
registro, con el backend local y la cuenta de prueba; números en Mediciones.
Lo de lógica entra solo con su OK.

### Hoy

- **La tira de días de Rutinas** (texto 14). Es una sola cadena
  (`describeRoutineSchedule`; el registro decía `describeRoutineFrequency`):
  los días de entrenamiento y «Rest …», unidos por « · ». En el teléfono se
  parte donde cae: a 390 en inglés, «Sun · Thu · Fri · Sat · Rest» y debajo
  «Mon, Tue, Wed», el descanso lejos de sus días; a 320 en español, «Dom ·
  Jue · Vie · Sáb», «· Descanso Lun, Mar,» y «Mié». Un renglón desde 1280;
  dos en el teléfono y a 768; tres en español a 320.
- **Errores de Entrada que la app no conoce** (texto 17). Con el proveedor
  simulado, sin tocar Supabase: el registro que el proveedor rechaza con un
  mensaje propio dice «No se pudo crear la cuenta» y debajo «Signups not
  allowed for this instance. Inténtalo de nuevo…», inglés dentro del
  español; recuperar con un 500 dice «No se pudo enviar el enlace» y «{}.
  Inténtalo de nuevo…» (el cliente de Supabase escribe un 5xx como «{}»).
  Restablecer pasa por la misma traducción.
- **Login** (nuevo, del tipo del 17). Con «Email not confirmed» y con un 500
  dice «No se pudo iniciar sesión — Revisa tus credenciales.». El formulario
  tiene «Primero confirma tu correo con el enlace que te enviamos.» para el
  primero, pero el servicio tira el código del proveedor y esa rama nunca
  corre.
- **La banda de la sesión activa** (componente 26). Con un entrenamiento en
  curso, en Progreso › Carga, llega a los 0,45–0,5 s y empuja la página:
  0,0626 a 390 (escritorio a 390, como en el lote 12), 0,0323 a 768 y 0,0281
  a 1440; con el teléfono emulado a 390, 0 (la página y la banda llegan
  juntas). Con su alto guardado desde el primer cuadro cuando el dispositivo
  sabe que hay un entrenamiento (la cookie de LIVE-30; simulado), 0 en los
  cuatro. El costo: si el entrenamiento terminó en otro dispositivo, la
  primera página después salta al revés lo mismo, una vez.
- **La línea del mes con error** (componente 27). Como quedó en el lote 12,
  guarda dos renglones también si la lectura falla: 21 px en blanco sobre el
  aviso debajo de `sm`. Con un renglón (simulado), el aviso y la leyenda
  suben al llegar el error: a 390, 0,0621 en lugar de 0,0244, en los dos
  idiomas; a 320 en español, 0,0093 en lugar de 0; a 768, igual (0,03). Lo
  que queda, 0,0244 y 0,03, son las secciones de abajo: la carga del mes
  (288 px) es más alta que el aviso.
- **Una sesión terminada en la pantalla del vivo** (lógica 1, más de lo
  anotado). Una ABORTED de 13 min 36 s dice «Elapsed 2h 31m» y sigue
  contando, ofrece «Finish Session» y «Discard» y deja editar 12 campos; una
  COMPLETED dice «Elapsed 342h 50m», con los mismos botones. Las dos tienen
  su página en Historial («Ended early» o «Completed», con la duración
  real). El servidor rechaza cambiarlas (`SESSION_ALREADY_FINISHED`), así
  que no se pierde nada; pero cinco enlaces llevan ahí desde sesiones
  pasadas: la actividad reciente de Inicio, la línea de tiempo de Progreso
  (dos), la comparación de sesiones y la semana de Agenda.
- **Las sesiones de prueba** (lógica 3). 54 en la cuenta local: 43
  completas, 4 de ellas «PLAT-04 dry run (delete me)» (de 14 a 18 s), y 11
  ABORTED de barridos y sondas (dos de esta base). Se ven en Historial como
  «Ended early» y en Constancia («9 ended early» en diciembre, antes de esta
  base). La API borra solo un entrenamiento cargado después
  (`LOGGED_LATER`), no los del vivo.
- **El perfil de un miembro con sesión** (lógica 7). La barra del layout
  público muestra «Sign in» y «Join» («Iniciar sesión», «Unirme») también
  con la sesión iniciada. Los dos llevan a Inicio (el middleware), como la
  marca.
- **Editar una rutina, «Try again»** (lógica 8). Con la lectura en 500: 4
  lecturas antes del clic y 4 después; `router.refresh()` no vuelve a leer.

### 13.1 Textos

- La tira de días: OK 1. Los errores de Entrada: OK 2.

### 13.2 Saltos

- La banda: OK 3. La línea del mes: OK 4.

### 13.3 Lógica (solo con OK)

- La sesión terminada: OK 5. Login: OK 6. Las sesiones de prueba: OK 7. El
  perfil con sesión: OK 8. Editar una rutina: OK 9.

### Necesitan tu OK (sin él no entran)

1. **La tira de días** (texto 14): (a) debajo de `lg`, dos renglones: los
   días de entrenamiento y debajo «Rest Mon, Tue, Wed» (en una rotación, sus
   días y debajo los de la semana); desde `lg`, un renglón como hoy. Las
   mismas palabras: una función pura nueva da las dos partes (con sus tests)
   y `describeRoutineSchedule`, que usa también el historial de versiones,
   no cambia. A 320 en español la primera tarjeta pasa de 3 renglones a 2 y
   la segunda (cuatro días de descanso) sigue en 3, partida en una coma; a
   320 y a 768 en inglés, la segunda suma un renglón (20 px). (b) Dos
   renglones en todos los anchos: a 1440 cada tarjeta con descanso suma 19
   px. (c) Como hoy. Recomiendo (a).
2. **Los errores de Entrada** (texto 17 y el «{}»): (a) en registro,
   recuperar y restablecer, un mensaje del proveedor que la app no conoce
   dice «Ocurrió un error inesperado. Inténtalo de nuevo. Si el problema
   continúa, contacta a soporte.» / «An unexpected error occurred. Please
   try again. If the problem persists, contact support.» (ya existen), nunca
   el texto del proveedor; el «{}» de un 5xx sale igual. Los mensajes
   conocidos siguen como hoy. (b) Solo en español; en inglés sigue el texto
   del proveedor. (c) Como hoy. Recomiendo (a).
3. **La banda** (componente 26): (a) cuando el dispositivo sabe que hay un
   entrenamiento en curso (la cookie de LIVE-30, que la app ya mantiene al
   día con el servidor), un script corto lo marca antes del primer cuadro,
   como los de movimiento y pantalla, y la banda sale desde ahí con sus
   palabras de hoy; «Resume» lleva al entrenamiento de la cookie hasta que
   responde el servidor. La respuesta sigue decidiendo: si dice que no hay
   ninguno, la banda se va y la cookie se borra (el salto al revés, una
   vez). 0 en los cuatro casos medidos. Toca el shell: barrido completo en
   los dos idiomas. (b) Como hoy. Recomiendo (a).
4. **La línea del mes** (componente 27): (a) como está: dos renglones hasta
   que llega el mes, también con error (21 px en blanco sobre el aviso
   debajo de `sm`); la propuesta se cierra con esta medición. (b) Un renglón
   con error, como decía el plan del lote 12: a 390, 0,0621 en lugar de
   0,0244. Recomiendo (a).
5. **Una sesión terminada** (lógica 1): (a) la pantalla del vivo abierta con
   una sesión que ya no está en curso pasa a su página de Historial
   (`router.replace`, sin dejar el paso en el historial del navegador) y no
   muestra el vivo mientras tanto; nunca en la visita en que se termina, así
   que el resumen sigue donde está. Si otro dispositivo la termina con la
   pantalla abierta, también pasa a Historial. Los cinco enlaces no cambian
   y llegan a Historial. (b) Los cinco enlaces apuntan a Historial; la
   pantalla del vivo queda como hoy para lo demás (notificaciones,
   direcciones guardadas). (c) Como hoy. Recomiendo (a).
6. **Login** (nuevo): (a) el servicio conserva el código del proveedor en el
   error: «Email not confirmed» dice «Primero confirma tu correo con el
   enlace que te enviamos.» (ya existe), y un fallo que no es un rechazo (un
   5xx, o sin conexión) dice lo que dicen registro y recuperar en ese caso
   (ya existen) en lugar de «Revisa tus credenciales.». Un rechazo de las
   credenciales sigue igual. (b) Solo el correo sin confirmar. (c) Como hoy.
   Recomiendo (a).
7. **Las sesiones de prueba** (lógica 3): (a) borrarlas de la base local
   antes de las capturas finales, las 11 ABORTED y las 4 «PLAT-04 dry run
   (delete me)»: un `UPDATE` en la base local las marca `LOGGED_LATER` y el
   borrado del producto (`DELETE …/logged`) las quita con sus eventos, su
   actividad y sus récords, y rehace el historial. Solo datos locales de
   prueba, nada del código; los barridos y las sondas van a crear alguna
   otra. Las capturas del detalle de Historial pasan de una sesión ABORTED a
   una completa. (b) Dejarlas. Recomiendo (a).
8. **El perfil de un miembro con sesión** (lógica 7): (a) con la sesión
   iniciada, la barra pública no muestra «Sign in» ni «Join» (la marca ya
   lleva a la app); sin sesión, como hoy desde el primer cuadro. Quien tiene
   sesión los ve hasta que la app lo sabe, como ya lee la sesión `/baja`, y
   el botón del tema se corre a la derecha cuando se van: mido ese salto.
   Sin textos nuevos. (b) El menú de la app (el avatar) en su lugar: pide el
   perfil, una lectura que esas páginas no hacen hoy. (c) Como hoy.
   Recomiendo (a).
9. **Editar una rutina** (lógica 8): (a) «Try again» vuelve a leer la rutina
   (el `refetch` de su lectura) y muestra que reintenta mientras lee
   (`retrying` de `InlineError`). (b) Como hoy. Recomiendo (a).

Textos nuevos: ninguno; cambiados: ninguno (con 2a y 6a, dos textos que ya
existen salen en más casos). Componentes nuevos: ninguno (la barra pública
usa los mismos `Button`). Enmiendas del diseño: ninguna.

### Fuera de este lote

- Los saltos con la API caída: Fuerza, Carga y Entrenamientos, y la carga
  del mes (288 px) que el error reemplaza (0,0244 a 390, también con 4a).
  Solo con el servidor caído; reservar el alto de cada sección es otra
  elección.
- Inicio, el aviso de pasos nuevos, y la carga de JavaScript de la landing
  (Para después).
- Las claves sin uso: no se ven.

### Cómo se verifica

Builds de producción limpias antes y después (`VERCEL_ENV=production`). Las
sondas de esta base contra la build nueva: la tira a 320, 375, 390, 768,
1024, 1280 y 1440 en inglés y en español, semanal y rotación; los fallos de
Entrada simulados (registro, recuperar, y Login con el correo sin confirmar,
con un 500 y con credenciales malas) en los dos idiomas; la banda con un
entrenamiento de prueba a 390, 768 y 1440, y después de terminarlo; la línea
del mes con error; las sesiones terminadas desde los cinco enlaces, y el
resumen al terminar una (que siga en su lugar); el perfil público y `/baja`
con y sin sesión, y el salto de la barra; el «Try again» de editar una
rutina (lecturas). Capturas a 320/375/390/768/1280/1440 en los dos temas y
en español; CLS normal, con la fuente tarde y con scroll (`cls.spec.ts`);
teclado; áreas de 44; consola; movimiento reducido. Barrido completo (712
casos) en inglés y en español: cambia el shell. Lighthouse de Login (10
corridas del teléfono) contra la base: cambia su formulario. Tests (las dos
partes de la tira, los errores de Entrada, el código de Login), typecheck,
lint y build.

## Plan del lote 14 (las tres propuestas nuevas)

Las tres que dejó el lote 13: el texto 22, el componente 28 y la lógica
10, con lo que la base encontró del mismo tipo (registro y recuperar con
el otro aviso de límite del proveedor). Base: una build de producción
local de la rama (`lote14-antes`), que es `main` (`51fb39f6`) más este
registro, con el backend local y la cuenta de prueba; números en
Mediciones. Lo de lógica entra solo con su OK.

### Hoy

- **Restablecer con la contraseña actual** (texto 22). Con el proveedor
  simulado (`same_password`, 422): «No se pudo actualizar tu contraseña»
  y debajo «Ocurrió un error inesperado. Inténtalo de nuevo. Si el
  problema continúa, contacta a soporte.»; en inglés, lo mismo. Volver a
  intentar con esa contraseña falla igual, y nada dice por qué.
- **Login con un 429** (lógica 10). «No se pudo iniciar sesión — Revisa
  tus credenciales.», lo mismo que con credenciales malas. Registro y
  recuperar, con el aviso de límite que la app conoce («Email rate limit
  exceeded»), dicen «Demasiados intentos. Hiciste demasiadas solicitudes.
  Espera unos minutos e inténtalo de nuevo.».
- **El otro aviso de límite** (nuevo, del tipo del 10). El proveedor
  también corta con «For security purposes, you can only request this
  after 46 seconds.» (429). Registro y recuperar no lo conocen y dicen el
  error inesperado, que invita a reintentar enseguida.
- **El detalle de Historial** (componente 28). La página sale con la
  sesión, sus cifras en la cabecera y «Loading session recap...» (un
  renglón). Las lecturas del resumen y de las correcciones empiezan recién
  entonces (en local, 20–60 ms cada una) y se ven 0,2–0,3 s después. Al
  llegar, la cabecera pierde sus cifras y entra el resumen, que en esta
  sesión mide 1.602 px a 390 y 1.187 a 1440: los ejercicios bajan de 400
  a 1.963 px a 390 y de 347 a 1.553 a 1440. CLS a 320 · 375 · 390 · 768 ·
  1280 · 1440: 0,1854 · 0,2969 · 0,4275 · 0,3138 · 0,3416 · 0,3703 (en
  español, 0,1871 y 0,4274 a 320 y 390). Desde la dirección del vivo
  (5a), 0,44 a 390 y 0,37 a 1440. Desde la lista de Historial la métrica
  da 0 porque el salto cae dentro del medio segundo después del clic,
  pero se ve igual. A 1280 llegan por separado: primero las correcciones
  (0,03) y después el resumen. El resumen mide de 865 a 1.761 px a 390 y
  de 685 a 1.348 a 1440 según la sesión, y las 12 sesiones de la cuenta
  que medí saltan: 0,32–0,43 a 390 y 0,16–0,39 a 1440.
- **Si el resumen falla.** Una lectura que falla con un 5xx se intenta
  cuatro veces: «Loading session recap...» se queda 8 s y después sale
  «The session recap is temporarily unavailable.» (en español, «Cargando
  resumen de la sesión...» y «El resumen de la sesión no está disponible
  por el momento.»). Una sesión terminada antes (sin resumen) no lee ni
  resumen ni correcciones: CLS 0.

### 14.1 Textos

- Restablecer con la contraseña actual: OK 1.

### 14.2 Saltos

- El detalle de Historial: OK 2.

### 14.3 Lógica (solo con OK)

- Login con un 429, y el otro aviso de límite: OK 3.

### Necesitan tu OK (sin él no entran)

1. **Restablecer con la contraseña actual** (texto 22): (a) un mensaje
   conocido más: bajo el mismo título, «Elige una contraseña distinta de
   la actual.» / «Choose a password different from your current one.».
   Un texto nuevo, en los dos idiomas, y su entrada en la tabla de
   mensajes conocidos (el mensaje del proveedor). (b) Como hoy.
   Recomiendo (a).
2. **El detalle de Historial** (componente 28): (a) la página espera la
   primera respuesta del resumen y de las correcciones y aparece una vez,
   con sus filas de carga hasta entonces, como el Resumen de Progreso
   (lote 3) y Ejercicios (lote 4). Costo: las dos lecturas empiezan al
   llegar la sesión, así que la página aparece 0,2–0,3 s más tarde en
   local; con la API de producción, lo que tarde una lectura más. Si el
   resumen falla, no espera sus reintentos: aparece sin él, con «Loading
   session recap...» mientras reintenta y el aviso de hoy si no llega; si
   llega en un reintento, salta como hoy (solo con la API fallando). Una
   sesión terminada antes, como hoy. (b) El resumen carga en su lugar con
   filas de carga (§28.6) de un alto fijo, y la cabecera esconde sus
   cifras mientras tanto: como el resumen mide de 685 a 1.761 px, queda un
   salto de la diferencia, hacia abajo o hacia arriba. (c) Como hoy.
   Recomiendo (a).
3. **Login con un 429** (lógica 10, y el otro aviso de límite): (a) un
   429 del proveedor dice «Demasiados intentos. Hiciste demasiadas
   solicitudes. Espera unos minutos e inténtalo de nuevo.» en Login, y
   también en registro y recuperar cuando llega con su otro mensaje: lo
   decide el código 429, no las palabras del proveedor. Sin textos
   nuevos. (b) Solo Login. (c) Como hoy. Recomiendo (a).

Textos nuevos: uno (1a). Cambiados: ninguno (con 3a, un texto que ya
existe sale en más casos; con 2a, «Loading session recap...» sale solo
mientras el resumen reintenta). Componentes nuevos: ninguno. Enmiendas
del diseño: ninguna.

### Fuera de este lote

- Leer el resumen junto con la sesión, sin esperarla, ahorraría la espera
  de 2a; cambia cuándo se llama a la API (y una sesión sin resumen
  pediría uno igual). No lo propongo.
- El aviso de límite dice «Espera unos minutos» aunque el proveedor diga
  46 segundos: decir los segundos sería un texto nuevo con un número que
  la app no tiene. No lo propongo.

### Cómo se verifica

Builds de producción limpias antes y después (`VERCEL_ENV=production`).
Las sondas de esta base contra la build nueva: los avisos de restablecer,
Login, registro y recuperar con el proveedor simulado, en los dos
idiomas; el detalle de Historial a 320, 375, 390, 768, 1280 y 1440 (cuándo
aparece, CLS), desde la dirección del vivo y desde la lista, con el
resumen en 500 y con una sesión terminada antes. Capturas a
320/375/390/768/1280/1440 en los dos temas y en español; CLS normal, con
la fuente tarde y con scroll (`cls.spec.ts`); teclado; áreas de 44;
consola; movimiento reducido. Barrido de las pantallas que cambian
(detalle de Historial, Historial, Login, registro, recuperar y
restablecer) con las suites de interacción, en inglés y en español: no
cambia el shell. Lighthouse de Login (10 corridas del teléfono) contra la
base: cambia su formulario. Tests (el 429 de Login y de registro, la
contraseña igual, en los dos idiomas; la regla de cuándo aparece el
detalle), typecheck, lint y build.

## Plan del lote 15 (toda la app, otra vez)

El owner eligió un lote de toda la app: auditar de nuevo `main` para ver
qué queda. Base: una build de producción local de la rama
(`lote15-antes`), que es `main` (`dee7f806`) más este registro, con el
backend local y la cuenta de prueba; números en Mediciones. El lote 11
auditó lleno, vacío y carga; este, toda la app en todos sus estados (lleno,
largo en español, vacío, con error y cargando; el vivo también
desactualizado) a 390, 768 y 1440, el modo claro y 320; CLS y teclado en
114 pantallas; y las páginas que ninguna auditoría abría: las cinco
legales y de consumo, `/offline`, el 404, `/baja` con sesión, el perfil de
otro miembro con sesión, Nuevo mensaje, las vistas de Moderación, los dos
enlaces compartidos y las dos vistas de un adjunto de mensaje; el CLS y el
teclado, también Descubrir rutinas, Logros, Búsqueda y Moderación; y
Lighthouse de cinco páginas públicas. Sin hallazgos: el contraste AA del
texto contra su fondo, el texto chico y la consola fuera de lo de abajo.

### Hoy

- **Páginas que saltan al cargar** (CLS, medidas por primera vez). El layout
  público pone su pie (Terms, Privacy, Refunds y los dos botones de la
  ley) debajo de la página, y mientras la página carga el pie está en la
  pantalla: cuando llega el contenido, baja. Los dos enlaces compartidos
  saltan 0,17 a 390 (0,06 y 0,04 a 1440), `/baja` 0,09 (0,03), `/baja`
  con sesión 0,03, el error del entrenamiento compartido 0,13. El perfil
  público no salta: desde el lote 6 su carga y su error guardan la
  primera pantalla (`HOLDS_FIRST_SCREEN`), y el error del entrenamiento
  compartido guarda 60vh, que no alcanza. Búsqueda salta 0,38 a 390 y
  0,24 a 1440: la vista All arma sus secciones a medida que llega cada
  lectura (aparece Exercises en el medio y después se va Members, vacía).
  Logros salta 0,16 a 390 (0,009 a 1440): las cuatro secciones salen de
  una lectura, pero cada una tiene su esqueleto, y el del rango mide
  menos que el rango. El perfil de otro miembro salta 0,064 a 390 y
  0,061 a 1440: el botón de compañero de entrenamiento lee aparte y, al
  llegar, pasa a dos botones («Send encouragement» y «Training
  partner»), que bajan de renglón y empujan todo.
- **El enlace compartido de una rutina abre con un error.** El HTML que
  manda el servidor dice «Routine unavailable — The routine could not be
  loaded. Try again in a moment.» con «Try again» (en español, «Rutina no
  disponible»), y es lo que se ve hasta que la página arranca en el
  navegador; después, la carga y la rutina. React avisa el desajuste
  (#418) en los 18 casos de la auditoría, también a 320. En el teléfono
  (Lighthouse, 3 corridas): rendimiento 53 (45–56) y LCP 7,4 s; buenas
  prácticas 96, por el error en la consola. La causa: el proveedor de
  consultas toma el estado de la conexión de `navigator.onLine` también
  en el servidor, donde Node 22 tiene `navigator` sin `onLine`; la
  lectura queda en pausa en vez de «cargando» y la página dibuja su rama
  de error. El entrenamiento compartido no lo sufre: su lectura espera a
  saber si hay sesión (`useSharedSession`).
- **Nombres largos que salen de la columna.** En Inicio, la etiqueta del
  día del entrenamiento de hoy («SÁB · LOWER B - HINGE FOCUS…») no se
  corta ni baja de renglón: con el nombre alargado sale de `<main>` 264 px
  a 390 y 150 a 768; con el nombre más largo que admite un día (40
  caracteres), 35 px a 320 (a 375 y 390 entra). En el entrenamiento
  compartido, «Ver el perfil de {nombre}» es un botón de una línea: con
  nombres reales largos («María de los Ángeles Fernández», «Juan Pablo
  Ezequiel Rodríguez Peña») la página se corre 17 y 42 px a 320; con el
  nombre alargado, 210 a 390. Ahí mismo, el enlace del dueño (foto, nombre
  y usuario) mide 41 px de alto: su área, 43.
- **El perfil de otro miembro, con sesión** (ninguna auditoría lo abría).
  Los botones (Share profile, Follow, Message, Send encouragement,
  Training partner, …) tapan el usuario, la fecha y los seguidores a 768,
  1024 y 1280 (la columna del texto queda en 0 px a 768 y 1024); a 1440
  ya no. Foto, nombre y botones van lado a lado desde `sm` (640 de
  ventana, 384 de columna en el shell), y los botones piden unos 730 px;
  el encabezado con decoración de rango ya decide por su propio ancho
  (860 px). Con un 500 dice «User not found — Check the username and try
  again.» en una pila centrada (§27.6 pide `RouteError`); el perfil
  público del mismo miembro distingue «Profile not found» (404) de «Could
  not load this profile» con «Try again».
- **El texto crudo del servidor** (texto 4, aprobado y aplicado en los
  lotes 2, 3, 5 y 6). Con un 500, «Internal server error» sale debajo del
  título en Logros, Moderación (reportes y solicitudes), Descubrir rutinas,
  Progreso › Entrenamientos (la revisión) y Editar rutina; Búsqueda lo usa
  de título, sin «Try again». En el código pasa lo mismo en lecturas que
  la auditoría no hace fallar: Inicio (hoy), Entrenar, la sesión, las
  versiones de un bloque, los comentarios de Actividad (de título, sin
  texto propio), el historial de un miembro en Moderación y el equipo de
  la calculadora de discos. Los cinco límites de error de ruta muestran el
  texto del error de JavaScript.
- **Inglés fijo en el código.** Inicio, con una rutina por rotación: «Next
  · {día}», también en español. El diálogo de comparar bloques: «Compare
  {bloque}».
- **Title Case que quedó.** El lote 11 pasó los títulos a sentence case;
  quedan 26 textos en inglés (27 claves) que se ven así: registro («Full
  Name», «Confirm Password»), Ajustes › Perfil («First Name», «Last
  Name», «Weight Unit», «Length Unit»), Ajustes › Entrenamiento («Location
  Name», «Available Equipment», «Available Plate Pairs»), el asistente de
  rutinas («Routine Name», «Reps Range», «Exercise Note», «Routine
  Summary», «Basic Information», «Training Schedule», «Workout Details»,
  «Double Progression», «Dynamic Double Progression», «Unknown
  Exercise»), el detalle de rutina («Cannot Start Workout»), el vivo
  («Finish Session», de contorno hasta completar las series; «No
  Exercises Found»), las correcciones del Historial («Correct Workout»),
  Inicio › Personalizar («Training Stats»), el perfil de un miembro
  («Partner Status Unavailable») y una fecha que falta («Unknown Date»).
  En español ya van en sentence case, y el glosario dice «Double
  progression». Los que se dibujan en mayúsculas (botones rellenos,
  etiquetas) no se ven así y no los cuento.
- **Mastheads, márgenes, volver y cargas.** Las cinco páginas legales y de
  consumo (`/terminos`, `/privacidad`, `/reembolsos`, `/arrepentimiento`,
  `/baja`) ponen su `h1` sin corchetes y sin la doble regla; el adjunto de
  un entrenamiento, sin corchetes. El resto de la app usa el masthead
  (`HeroSection` o su misma clase). El layout público pone el contenido a
  12 px del borde en el teléfono y su barra a 16 (§26.3 igualó el shell a
  16 por esto). El entrenamiento compartido suma su propio margen: su
  título queda 16 px más adentro y 36 más abajo que el de la rutina
  compartida a 390 (24 y 52 a 1440). Nuevo mensaje pone «← All messages»
  debajo del masthead; la conversación, los dos adjuntos y el detalle de
  ejercicio, arriba. Los dos enlaces compartidos y los dos adjuntos no
  tienen `h1` mientras cargan (el lote 11 se lo dio a siete páginas).
- **Dos defectos de accesibilidad.** El campo del mes (Moderación ›
  Cobros, 390 y 1440): con el teclado el foco entra y no se ve, porque
  Chrome lo pone dentro del control, como en las fechas y las horas, que
  `Input` ya resuelve con `:focus-within` desde el lote 6. Y siete
  enlaces dentro de una frase se distinguen solo por el color, con poco
  contraste contra el texto (2,81:1 en oscuro; Lighthouse: accesibilidad
  96 en la rutina compartida): «Inicia sesión» al pie de la rutina
  compartida, el de Ajustes en los destacados vacíos del perfil, los de
  Búsqueda en los vacíos de Miembros bloqueados y Compañeros de
  entrenamiento (Ajustes › Privacidad), «Try again» del historial en
  Ejercicios, «Open schedule» en la constancia de Progreso y el nombre de
  la rutina en la rotación del Calendario. Los demás enlaces dentro de una
  frase van subrayados (las páginas legales, `ConsentLine`,
  `PrivacyCapNote`, `LockedModule`, Planes), con cuatro clases
  distintas.
- **El mismo entrenamiento, dos dibujos.** El enlace compartido usa el
  resumen de Historial (`SessionRecapContent`: tarjetas con íconos,
  «Personal records», cambios de progresión); el adjunto de un mensaje
  dibuja el suyo (tres cifras en columnas, «Records set», las series de
  cada ejercicio), con otras palabras («Sets» y «Completed sets»).
  Componente 29, fuera de este lote.

### 15.1 Textos

- Inglés fijo: OK 6. Title Case: OK 7. Títulos de error propios: OK 5.

### 15.2 Componentes y estados

- Saltos al cargar: OK 1. El enlace compartido de una rutina: OK 2.
  Nombres largos: OK 3. El perfil de otro miembro: OK 4 (con su salto, en
  1). El texto crudo: OK 5. Mastheads, márgenes, volver y cargas: OK 8.
  El campo del mes y los enlaces dentro de una frase: OK 9.

### Necesitan tu OK (sin él no entran)

1. **Páginas que saltan al cargar**: (a) cada una aparece una vez: el
   layout público guarda la primera pantalla en todas sus páginas (la
   regla del perfil público, del lote 6, pasa al layout; el pie empieza
   debajo de la primera pantalla); Búsqueda (All) espera la primera
   respuesta de sus tres lecturas, Logros la de su lectura con una sola
   carga, y el perfil de otro miembro la de su lectura de compañeros (la
   regla del detalle de Historial, lote 14: `awaitsFirstAnswer`). Sin
   textos ni lecturas nuevas; aparecen cuando llega lo último, unas
   décimas más tarde. (b) Solo el layout público. (c) Como hoy.
   Recomiendo (a).
2. **El enlace compartido de una rutina**: (a) la página muestra su carga
   mientras se sabe si hay sesión, como el entrenamiento compartido: el
   servidor manda la carga, no el error, y no hay desajuste. Sin textos
   nuevos. (b) Arreglarlo en la causa (lógica 11: tomar la conexión solo
   en el navegador), que cambia el HTML del servidor de toda página con
   lecturas. (c) Como hoy. Recomiendo (a).
3. **Nombres largos**: (a) la etiqueta del día se corta con «…» en el
   ancho de la columna, como el nombre de la rutina a su lado; el botón
   del perfil baja de renglón (el precedente de un control con texto
   largo: la revisión de Progreso); el enlace del dueño llega a 44 de
   área. (b) Como hoy. Recomiendo (a).
4. **El perfil de otro miembro**: (a) foto, nombre y botones lado a lado
   solo cuando el encabezado los contiene, con la regla del encabezado con
   decoración (860 px de encabezado) también sin ella; debajo, los botones
   en su renglón. Los estados como el perfil público, con `RouteError` y
   sus textos: «Could not load this profile» con «Try again» si la lectura
   falla, «Profile not found» con «Check the username and try again.» si no
   existe (hoy «User not found»). (b) Solo el encabezado. (c) Como hoy.
   Recomiendo (a).
5. **El texto crudo del servidor** (texto 4; texto 25 nuevo): (a) en las
   lecturas de arriba, el título de cada sección solo, como en los lotes
   2, 3, 5 y 6; en los límites de ruta, su descripción. Búsqueda y los
   comentarios de Actividad, con título propio y «Try again» (texto 25:
   «Results could not be loaded» / «No se pudieron cargar los resultados»
   y «Comments could not be loaded» / «No se pudieron cargar los
   comentarios»). (b) Solo las siete que dibuja la auditoría. (c) Como
   hoy. Recomiendo (a).
6. **Inglés fijo** (texto 23): (a) Inicio dice «Next» / «Siguiente», el
   texto que el detalle de rutina ya usa para el mismo día
   (`routines.card.next`), con « · » y el día; el diálogo, «Compare
   {name}» / «Comparar {name}», nuevo. (b) Como hoy. Recomiendo (a).
7. **Title Case** (texto 24): (a) los 26 en sentence case, como los
   textos 1, 20 y 21; el español no cambia. (b) Como hoy. Recomiendo (a).
8. **Mastheads, márgenes, volver y cargas**: (a) las cinco páginas legales
   y de consumo con el masthead de la app (`HeroSection`: corchetes y
   doble regla; la fecha, la nota de traducción y la introducción siguen
   visibles en el teléfono) y el `h1` del adjunto con sus corchetes; el
   layout público a 16 px en el teléfono, como su barra y el shell; el
   entrenamiento compartido, sin su margen propio; en Nuevo mensaje, «←
   All messages» arriba del masthead; un `h1` solo para el lector
   mientras cargan, con el nombre que ya existe («Messages» en los
   adjuntos, como la conversación; «Shared workout» en el entrenamiento
   compartido; la rutina compartida no tiene uno y su carga ya se anuncia
   «Loading shared routine»). (b) Como hoy. Recomiendo (a).
9. **Dos defectos de accesibilidad**: (a) `Input` le da al mes el
   anillo de las fechas y las horas (`:focus-within`), y los siete
   enlaces van subrayados con la clase que ya usan Planes y
   `LockedModule`, que pasa a `components/ui` como `touchTarget` y
   esos dos también usan. Toca un primitivo: barrido completo. (b) Como
   hoy. Recomiendo (a).

Textos nuevos: tres (5a y 6a). Cambiados: 26 en inglés (7a); con 4a, el
título del perfil que no existe pasa a «Profile not found», el del perfil
público. Componentes nuevos: ninguno (con 9a, la clase del enlace dentro de una
frase pasa a `components/ui`). Enmiendas del diseño: ninguna.

### Fuera de este lote

- **Componente 29**: el adjunto de un entrenamiento con el resumen de
  Historial, como el enlace compartido, y las mismas palabras. Cambia qué
  muestra el adjunto (las series de cada ejercicio no están en el
  resumen): propuesta aparte.
- **Lógica 11**: la conexión tomada en el servidor (la causa de 2). Con 2a
  la rutina compartida queda bien; la causa sigue para la próxima página
  pública que lea sin esperar la sesión.
- **Lógica 12**: al guardar, un 5xx sin código dice «Internal server
  error» debajo del título (Planes, los pedidos de consumo, Cobros, la
  revisión de Progreso, los borradores, el asistente, cancelar la
  suscripción). Un rechazo con código dice por qué y se queda.
- El LCP en el teléfono de las páginas que leen datos (Lighthouse): la
  rutina compartida 7,4 s, el perfil público 8,8 s y el entrenamiento
  compartido 4,6 s; las legales, 1,4 s. Es la lectura de datos en el
  navegador (la app es una SPA), no algo de este lote.
- Los saltos ya registrados, otra vez iguales: Strength con la API caída
  (0,158 a 390, lotes 3, 8 y 11), Historial al bajar (0,048 a 1440, lote
  3), Inicio a 390 (0,006, la semana) y la conversación con la fuente
  tarde (0,009).
- La banda del entrenamiento en curso cuando terminó en otro dispositivo:
  el costo conocido de 3a del lote 13, medido otra vez (0,0626 a 390 y
  0,0281 a 1440, una vez por dispositivo). No lo propongo.
- El 404 y `/offline` no tienen la barra pública; los dos tienen su botón
  de salida. No lo propongo.
- Moderación › Cobros: el mes del control nativo sale en el idioma del
  navegador, no en el de la app. Es del navegador; no lo propongo.
- A 320 en español, el área de «Revisar N cambios de series» (Progreso ›
  Strength y el detalle de ejercicio) y la del enlace de abajo se pisan:
  35 px quedan del lado del resumen. Las dos tienen su área; no lo
  propongo.

### Cómo se verifica

Builds de producción limpias antes y después (`VERCEL_ENV=production`).
CLS (`cls.spec.ts`: normal, con la fuente tarde, con error y con scroll)
de toda la app contra esta base; las páginas que saltan, también a 320,
375, 768 y 1280. El enlace compartido de una rutina: el HTML del servidor
(la carga, no el error) y la consola sin #418, a 320, 390 y 1440, con y
sin sesión. Auditoría de las pantallas que cambian a 320, 375, 390, 768,
1024, 1280 y 1440 en los dos temas y en español, en sus estados (lleno,
largo, vacío, error y carga); teclado (`focus.spec.ts`) de toda la app;
áreas de 44; consola; movimiento reducido. `Input` cambia: barrido
completo con las suites de interacción, en inglés, y el de las pantallas
que cambian en español. Lighthouse de la rutina compartida (teléfono, 10
corridas intercaladas) contra la base. Tests (las claves nuevas en los dos
idiomas), typecheck, lint y build.

## Plan del lote 16 (las nueve propuestas)

Las nueve que quedaban sin OK: el texto 26, los componentes 29 y 30 y las
lógicas 11 a 16. Base: una build de producción local de la rama
(`lote16-antes`), que es `main` (`55284696`) más este registro, con el
backend local y la cuenta de prueba, y producción sin iniciar sesión;
números en Mediciones. Lo de lógica entra solo con su OK.

### Hoy

- **El JavaScript cruzado** (lógica 16, la que más pesa). Next arma el mapa
  de módulos de cliente de cada página juntando el de cada entrada de su
  nivel, una vez quitados los grupos de rutas; si dos entradas tienen el
  mismo módulo, gana la última (`Object.assign`), y el orden de las entradas
  cambia de una build a otra. `next/link` es un módulo de cliente de
  entradas del sitio (su layout, la landing, su 404) y de la app (el layout
  público, por su marca y `LegalLinks`, y su 404), todas al nivel de
  `[locale]`. En producción (lote 15) ganó la landing: las páginas de la app
  sin sesión bajan su JavaScript, 6 trozos y 41 KB en Términos. En esta
  build local ganó el layout público: la landing baja 6 trozos que solo pide
  esa fila, 76,3 KB transferidos (264 KB sin comprimir), con el cliente de
  Supabase (sesión, datos y tiempo real): lo que el sitio dejó de bajar el
  24/11 (SITE-01). `next/link` en sí está en un trozo que la landing ya
  pide. La prueba que separa las dos raíces (`site-roots.test.ts`) no lo ve:
  no cuenta los paquetes (`next/link`) ni la página de la landing, que
  también es de ese nivel.
- **Las precargas a la app** (lógica 15). Producción, teléfono, sin sesión:
  después de cargar (3 cargas por caso, iguales), Términos baja 1.133 KB con
  sus precargas (cuatro: Login, registro, Privacidad y la landing) y 784 sin
  ellas; Login, 1.488 y 887 (siete: registro, recuperar la contraseña y las
  cinco legales de `LegalLinks`: Términos, Privacidad, Reembolsos,
  Arrepentimiento y Baja); registro, 1.329 y 806 (seis: Login y las cinco
  legales). Las cinco legales son 437 KB de Login y de registro. Del clic al
  título de la página nueva (5 por caso), con la precarga y sin ella (sin
  precarga por vista ni al pasar por encima, como haría `prefetch={false}`):
  Términos → Login, 40 ms con la precarga y 223 sin ella sin limitar la red,
  40 y 335 en 4G, 413 y 1.239 en la red lenta; Login → registro, 28 y 184,
  27 y 211, 588 y 1.308; Login → Términos, 59 y 217, 39 y 229, 1.101 y 1.719
  (medianas de 5). Sin la precarga la navegación sigue siendo suave: no
  recarga la página.
- **Los enlaces que cruzan de raíz** (lógica 14). Ir de la app al sitio, o
  del sitio a la app, es una carga completa (son raíces distintas): lo
  precargado solo le dice a Next que tiene que cargar la página entera, y la
  regla de los enlaces entre las dos raíces pide `prefetch={false}`. Dos
  lugares no lo llevan. La marca del layout público enlaza `/`: cada página
  pública precarga la landing, 69 KB (su RSC, su hoja y su JavaScript; la
  marca del layout de entrada ya lo lleva). Y Precios, el único lugar del
  sitio: siete enlaces a la app (tres en la línea del pie y cuatro en sus
  preguntas); quien llega al final de la página baja 457 KB de la app, con
  el cliente de Supabase (707 KB después de cargar, contra 250 sin esas
  precargas). Las otras once páginas del sitio no precargan nada de la app.
- **Un 5xx sin código** (lógica 12). Con un 500 sin código, el formulario de
  Arrepentimiento dice «The request could not be sent» / «No se pudo enviar
  el pedido» y debajo «Internal server error», también en español; un aviso
  de Ajustes, «Could not update discovery» / «No se pudo actualizar el
  descubrimiento» y el mismo «Internal server error». El texto de la
  respuesta llega igual a 86 lugares: 64 avisos y 10 `InlineError` bajo su
  título, 6 donde es el único texto, 2 dentro de una frase (Moderación:
  «Internal server error Opening reported content is recorded, so it was not
  opened.») y 4 con su texto de reemplazo. Un pedido que no llega al
  servidor dice el texto del navegador, en inglés («Failed to fetch» en
  Chrome). Por el mismo camino llegan los errores que escribe la app misma,
  traducidos: las metas, los lugares de entrenamiento, las notificaciones y
  el inicio de sesión.
- **Los metadatos** (lógica 13). En las tres páginas que el servidor dibuja
  por pedido (las dos compartidas y el perfil público), para un navegador,
  el título, el `noindex` de las compartidas y el canonical llegan en el
  cuerpo; para un bot que Next conoce (probé WhatsApp), en el `<head>`.
  Primer byte en local, mediana de 7: 60–84 ms con el navegador, 58–77 con
  el bot. Armar los metadatos no cuesta: solo leen los mensajes.
- **La conexión en el servidor** (lógica 11). El proveedor de consultas toma
  `navigator.onLine` también al dibujar en el servidor, donde Node 22 tiene
  `navigator` sin `onLine`: TanStack queda «sin conexión» para todo el
  proceso y una lectura dibujada ahí queda en pausa, no «cargando». Hoy no
  se ve: las tres páginas por pedido salen del servidor con su estado de
  carga (el layout público y la 2a del lote 15 lo sostienen; medido en el
  HTML). La próxima página cuya lectura no espere la sesión dibujaría su
  error en el HTML, y React avisaría del desajuste (#418), como la rutina
  compartida antes del lote 15.
- **Las fuentes** (componente 30). Producción precarga las 7 y terminan
  antes del primer pintado: en 30 cargas (Login y Términos; sin limitar la
  red, en 4G y en la red del teléfono de Lighthouse; 5 cada una) la última
  termina entre 38 y 255 ms antes (medianas), sin ninguna después. En las 60
  corridas de Lighthouse de los lotes 13 a 15, 8 terminan después del primer
  pintado y 2 más de 0,1 s después (escritorio, 0,16 s); y la primera carga
  en frío de esta sesión, 0,145 s después. Con la fuente 3 s tarde (la build
  local, que no precarga), saltan la rutina compartida (0,0141 a 390), la
  conversación de Mensajes (0,0087), Moderación (0,0028 a 1440), Búsqueda
  (0,0013 a 375), Actividad › Yours (0,0010) y Reembolsos (0,0024).
- **El adjunto de entrenamiento** (componente 29). El adjunto (Mensajes ›
  una conversación › el entrenamiento que alguien mandó) arma su propio
  resumen: tres cifras en columnas, sin iconos y con rótulos en mayúsculas
  (Duration, Sets, Volume, el volumen sin decimales), «Records set» con un
  trofeo gris, y debajo los ejercicios con sus series. El mismo
  entrenamiento compartido por enlace se ve con el resumen de Historial
  (`SessionRecapContent`): las cifras en filas con su icono, «Completed
  sets», «Personal records» con el trofeo de honor y los récords en un
  panel. Lo que recibe (`SharedWorkout`) son los campos de un enlace
  compartido con duración, volumen, series y récords, más los ejercicios.
- **La página de error del sitio** (texto 26). Cuando una página del sitio
  falla (lo probé con un error en los efectos de la landing), dice
  «Something went wrong» / «Ocurrió un error» y, debajo, el texto del error
  tal cual, en un recuadro de letra de código y en inglés también en español
  («IntersectionObserver is not available», el de la prueba), con Reintentar
  e Ir al inicio. Los errores de la app, desde el lote 15 (5a), dicen su
  descripción y nunca el texto del error.

### 16.1 Textos

- La página de error del sitio: OK 1.

### 16.2 Componentes

- El adjunto de entrenamiento: OK 2.
- Las fuentes: OK 3.

### 16.3 Lógica (solo con OK)

- La conexión en el servidor: OK 4.
- Un 5xx sin código: OK 5.
- Los metadatos: OK 6.
- Los enlaces que cruzan de raíz: OK 7.
- Las precargas a la app: OK 8.
- El JavaScript cruzado: OK 9.

### Necesitan tu OK (sin él no entran)

1. **La página de error del sitio** (texto 26): (a) dice su descripción, «An
   unexpected error occurred.» / «Ocurrió un error inesperado.»
   (`core.appError.fallbackMessage`), como los cinco de la app desde el lote
   15 (5a), nunca el texto del error. Sin textos nuevos. (b) Como hoy.
   Recomiendo (a).
2. **El adjunto de entrenamiento** (componente 29): (a) sus cifras y sus
   récords son el resumen de Historial (`SessionRecapContent`), con sus
   datos llevados a la forma del enlace compartido
   (`sharedRecapToRecapView`, con duración, volumen, series y récords), y
   debajo siguen los ejercicios con sus series, como hoy. Dice «Completed
   sets» y «Personal records», y «No new personal records in this session.»
   cuando no hubo, textos que ya existen; el volumen con un decimal, como el
   resumen; los pesos en la unidad de quien lee, como hoy; y un `h2` oculto
   sobre el resumen, como el enlace compartido. Sin cambios en la API. (b)
   Lo mismo sin los ejercicios: queda igual al enlace compartido, pero el
   adjunto deja de mostrar las series de cada ejercicio, que MSG-10 promete.
   (c) Como hoy. Recomiendo (a).
3. **Las fuentes** (componente 30): (a) `font-display: optional` en las
   fuentes de las dos raíces: una fuente que llega más de 0,1 s después del
   primer pintado no se usa en esa visita, y nada salta. En producción pasó
   en 3 de las 91 cargas medidas (dos corridas de escritorio y una primera
   carga en frío): esas visitas siguen con la cara de reemplazo del lote 8,
   la de las medidas de la real, hasta la próxima carga. A cambio, Chrome
   puede demorar el primer pintado hasta 0,1 s esperando una fuente
   precargada con `optional`, justo en esas cargas: lo mido en la crítica.
   (b) Como hoy (`swap`): en esas visitas la página salta cuando llega la
   fuente, hasta 0,0141 en lo medido. Es una decisión de diseño. Recomiendo
   (a): tu regla es CLS 0 también con la fuente tarde, y en producción casi
   nunca llega tarde.
4. **La conexión en el servidor** (lógica 11): (a) solo el navegador toma
   `navigator.onLine`; en el servidor TanStack queda «con conexión», y una
   lectura dibujada ahí está «cargando». Hoy no cambia ninguna pantalla (las
   tres ya dibujan su carga); evita que la próxima dibuje su error. Una
   línea del proveedor. (b) Como hoy. Recomiendo (a).
5. **Un 5xx sin código** (lógica 12): (a) un pedido que falla sin un código
   que la app conozca (un 5xx, un 4xx sin código, o un pedido que no llegó
   al servidor) dice solo su título; un rechazo con código sigue diciendo
   por qué, y un error que escribe la app, sus palabras. Se decide en un
   lugar (`apiErrorMessage`). Los seis lugares donde el mensaje era el único
   texto (borrar la cuenta, el próximo bloque, registrar un entrenamiento
   pasado, las metas, los lugares de entrenamiento y quitar un entrenamiento
   registrado) dicen «An unexpected error occurred.» / «Ocurrió un error
   inesperado.»; los cinco que ya tenían su frase para lo que no es un error
   («Check your connection», «Try again»...) la dicen también para estos;
   Moderación dice su frase sin «Internal server error» delante. Sin textos
   nuevos. (b) Solo los 5xx y el pedido que no llegó: un 4xx sin código
   sigue diciendo el texto del servidor, en inglés. (c) Como hoy. Recomiendo
   (a).
6. **Los metadatos** (lógica 13): (a) `htmlLimitedBots` para todos en
   `next.config`: título, descripción, `noindex` y canonical en el `<head>`
   de las tres páginas por pedido, para cualquiera que las pida. Medido: el
   primer byte no cambia (si un día los metadatos leyeran datos, demorarían
   la respuesta). (b) Como hoy: en el `<head>` para los bots que Next conoce
   y en el cuerpo para el resto (según Next, Google los lee igual).
   Recomiendo (a).
7. **Los enlaces que cruzan de raíz** (lógica 14): (a) llevan
   `prefetch={false}`, como pide la regla: la marca del layout público
   (69 KB menos en cada página pública) y los siete de Precios a la app,
   como ya los tienen el pie y las preguntas de la landing (llegar al final
   de Precios deja de bajar 457 KB). El clic ya era una carga completa. (b)
   Solo la marca. (c) Como hoy. Recomiendo (a).
8. **Las precargas a la app** (lógica 15): (a) ningún enlace de una página
   sin sesión a la app precarga: Login baja 601 KB menos, registro 523 y
   Términos 280, y abrir cualquiera de esas páginas tarda 0,2 s más sin
   limitar la red, de 0,2 a 0,3 s más en 4G y de 0,6 a 0,8 s más en la red
   lenta. (b) Solo los enlaces a las cinco páginas legales dejan de
   precargar, estén donde estén (`LegalLinks` al pie de las páginas públicas
   y de entrada, la línea de consentimiento del registro y de Planes, los
   enlaces de los textos legales y las preguntas de Planes): Login y
   registro bajan 437 KB menos cada uno y Términos 79 (Privacidad, que
   enlaza en su texto); iniciar sesión, crear la cuenta y recuperar la
   contraseña siguen abriendo al instante, y una página legal tarda lo de
   (a). (c) Cada grupo de la app lleva solo sus mensajes: cada precarga
   bajaría de sus 86 KB sin perder la velocidad, pero es arquitectura (qué
   mensajes lee cada página), no de este lote. (d) Como hoy. Recomiendo (b).
9. **El JavaScript cruzado** (lógica 16): (a) los tres archivos del servidor
   de la app que dibujan un enlace a ese nivel (el layout público,
   `LegalLinks` y la página de «no encontrado») lo dibujan con un componente
   de cliente propio, `AppLink` (el `Link` de Next, sin cambios):
   `next/link` queda como módulo de cliente solo de las entradas del sitio
   (que lo dibujan desde diez archivos), y ninguna raíz puede recibir los
   trozos de la otra, gane la entrada que gane. La prueba de las dos raíces
   pasa a contar los paquetes, la página de la landing y el `[...rest]` de
   la app (con la base falla, por `next/link`), y el e2e de CI, que corre
   una build de producción, revisa que la landing no pida trozos de la app
   ni las páginas de la app los del sitio. Un componente nuevo, sin nada
   visible. (b) Solo la prueba y el control, sin el arreglo: fallarían con
   builds como esta base y la de producción. (c) Como hoy. Recomiendo (a).

Textos nuevos: ninguno. Cambiados: ninguno (con 1a, 2a y 5a salen textos que
ya existen en lugares nuevos, y dejan de salir el texto del error del sitio
y «Internal server error»). Componentes nuevos: uno (9a, `AppLink`).
Enmiendas del diseño: ninguna (3a es una decisión de diseño; queda en
Decisiones).

### Fuera de este lote

- 8c, los mensajes por grupo: a «Para después» si elegís (b).
- Dentro de la app, `next/link` toma los trozos de la entrada de la app que
  gane: hoy, en Login, los del layout público, sin bajar nada de más (son
  trozos que Login ya pide). 9a no lo cambia.
- El canonical de las páginas de la app apunta a la portada (lote 7, en
  «Para después»): con 6a sigue igual, en el `<head>`.

### Cómo se verifica

Builds de producción limpias antes y después (`VERCEL_ENV=production`). Las
sondas de esta base contra la build nueva: qué trozos pide cada página (la
landing, ninguno de la app; Login, Términos, un perfil y `/offline`, ninguno
del sitio); la página de error del sitio a 320, 390 y 1440, en los dos
idiomas y temas; el adjunto y el enlace compartido a
320/375/390/768/1280/1440, en los dos temas y en español, con teclado y
orden de títulos; el formulario de Arrepentimiento y Ajustes › Privacidad
con un 500, en los dos idiomas; el HTML de las tres páginas por pedido con
un navegador y con un bot (estado, metadatos, primer byte); las precargas de
Términos, Privacidad, Login y registro, y Precios recorrida hasta el final
(nada de la app); con 8, los clics sin precarga en las tres redes. CLS
normal, con la fuente tarde y con scroll (`cls.spec.ts`), en las pantallas
del 30. Lighthouse de la landing, Términos y Login (10 corridas del
teléfono) contra la base. Barrido completo con las suites de interacción, en
inglés y en español: 3a toca todas las páginas. Tests (la regla de los
errores en los dos idiomas, la prueba de las dos raíces), typecheck, lint y
build. Ya en `main`: los trozos de cada raíz, las precargas y las fuentes
contra el primer pintado, en producción.

## Plan del lote 17 (la foto de perfil)

La única propuesta abierta, el texto 27, con lo que la base encontró en el
mismo error: la lógica 17. Base: una build de producción local de la rama
(`lote17-antes`), que es `main` (`1a53274d`) más este registro, con la
comprobación de fuentes parcheada para medir, el backend local y la cuenta
de prueba. La sonda sube una imagen desde Ajustes › Perfil y contesta o
corta cada pedido al almacenamiento: no se guarda ningún archivo y el perfil
no cambia. Números en Mediciones. Lo de lógica entra solo con su OK.

### Hoy

- **El almacenamiento rechaza la foto** (un 413, con su error): «Your photo
  was not changed» y debajo «Your photo could not be uploaded: The object
  exceeded the maximum allowed size»; en español, «Tu foto no se cambió» y
  debajo lo mismo, en inglés. El aviso llega 2,4–2,5 s después de Guardar:
  la subida se intentó tres veces.
- **Sin red**: lo mismo, con «Failed to fetch» después de los dos puntos, en
  los dos idiomas, y también tres intentos.
- **Sin sesión en el dispositivo**: debajo del título, «Your session has
  ended. Sign in again to change your photo.», en los dos idiomas, también a
  los 2,4–2,5 s, aunque no llega a pedirle nada al almacenamiento.
- Los 24 casos (los tres, en dos idiomas, a 390 y 1440, en dos temas) dicen
  lo mismo. Los demás errores que escribe la app salen en el idioma del
  miembro o no llegan a la pantalla: el texto 27 es el único de su tipo.
- Los tres intentos: el error de `avatarService` no lleva el código del
  proveedor, y la regla de reintentos de las escrituras (un 4xx no se
  reintenta; lo demás, dos veces más, 1 s entre cada una) lo reintenta. Su
  comentario dice «Only retry mutations once», y son dos.

### 17.1 Textos

- La foto de perfil: OK 1.

### 17.2 Lógica (solo con OK)

- Los reintentos de la foto: OK 2.

### Necesitan tu OK (sin él no entran)

1. **La foto de perfil** (texto 27): (a) una subida que falla dice solo su
   título, «Your photo was not changed» / «Tu foto no se cambió», como un
   error sin código desde el lote 16 (5a), sea un rechazo del almacenamiento
   o la red; sin sesión dice debajo «Your session has ended. Sign in again
   to change your photo.» / «Tu sesión terminó. Inicia sesión de nuevo para
   cambiar tu foto.», desde los mensajes. `avatarService` deja de escribir
   frases: dice qué falló, y Ajustes elige el texto. (b) Como (a), y la
   subida fallida dice además «Try again.» / «Inténtalo de nuevo.»: otro
   texto nuevo, y distinto de los demás avisos sin código. (c) Como hoy.
   Recomiendo (a).
2. **Los reintentos de la foto** (lógica 17): (a) el error de la foto lleva
   el código del proveedor, así que un rechazo (4xx) y la sesión terminada
   no se reintentan y el aviso llega enseguida; sin red o con un 5xx, dos
   reintentos, como hoy. Ajustes lee el mismo error que en 1. (b) Como hoy.
   Recomiendo (a).

Textos nuevos: uno, el español de la sesión terminada (su inglés es el de
hoy, que pasa del código a los mensajes sin cambiar); con 1b, dos más.
Cambiados: con 1a, la subida fallida deja de decir «Your photo could not be
uploaded: …». Componentes nuevos: ninguno. Enmiendas del diseño: ninguna.

### Fuera de este lote

- Decir por qué falló la subida: el almacenamiento lo dice en inglés y sin
  un código que la app conozca, y Ajustes ya revisa el formato y el tamaño
  antes de recortar. No lo propongo.
- Un enlace a Login en el aviso de la sesión terminada: cambia lo que hace
  el aviso. No lo propongo.
- Con el 17 en `main` no queda ninguna propuesta abierta; «Para después»
  tiene ocho, que entran solo con tu OK. Propongo cerrar la pasada con un
  resumen en este registro: qué cambió, lo que se midió antes y después, y
  lo que queda.

### Cómo se verifica

Builds de producción limpias antes y después (`VERCEL_ENV=production`), con
la comprobación de fuentes parcheada para medir. La sonda de esta base
contra la build nueva: los tres casos, en los dos idiomas, a 390 y 1440 y en
los dos temas (qué dice, cuántos pedidos, cuándo llega el aviso), y una
subida que funciona, con el almacenamiento y el perfil contestados por la
sonda (nada se escribe). Capturas del aviso a 320/375/390/768/1280/1440 en
los dos temas y en español; teclado; consola; movimiento reducido. Barrido
de Ajustes (sus cinco pestañas) con las suites de interacción, en inglés y
en español: no cambia el shell. Tests (qué dice Ajustes en cada falla, en
los dos idiomas; que un rechazo y la sesión terminada no se reintenten y la
red sí), typecheck, lint y build. Sin Lighthouse: ninguna página cambia lo
que pinta al cargar.

## Plan del lote 18 (los avisos a 320 y el foco de la foto)

Las dos propuestas que dejó el lote 17: los componentes 31 y 32. Base: las
mediciones de la rama del lote 17 (`lote17-despues`, sesión 42), que es el
código de `main` (`8cb41247`), así que no hizo falta otra build. Números en
Mediciones, «Lote 17, rama».

### Hoy

- **Los avisos a 320** (componente 31). Su contenedor mide 320 px (`w-80`) y
  está a 16 px del borde derecho: por debajo de 336 px de ancho empieza
  fuera de la pantalla (a 320, en −16), y de 336 a 351 su margen izquierdo
  es menor que el derecho (de 0 a 15 px). Se pierde la marca de color de la
  izquierda y el ícono queda pegado al borde; el texto se lee entero. Lo vi
  con los avisos de la foto (advertencia y éxito), en los dos temas y los
  dos idiomas; el contenedor es uno solo para todos. De 352 en adelante,
  entero.
- **El foco después de guardar la foto** (componente 32). Con el teclado:
  «Cambiar foto» con Enter, el selector, recortar y guardar con Enter. Al
  cerrarse el recorte, el foco vuelve a «Cambiar foto», que en ese momento
  está deshabilitado porque la foto sube, y cae en el cuerpo de la página:
  el siguiente Tab empieza en «Saltar al contenido». Pasó en los 12 casos
  (los tres de la sonda, a 390 y 1440, en dos idiomas), también al guardar
  bien.

### 18.1 Componentes

- Los avisos a 320: OK 1.
- El foco de la foto: OK 2.

### Necesitan tu OK (sin él no entran)

1. **Los avisos a 320** (componente 31): (a) el contenedor nunca pasa del
   ancho de la pantalla menos sus márgenes: a 320 mide 288 px, con 16 a cada
   lado; de 352 en adelante, como hoy. (b) Debajo de `sm`, los avisos ocupan
   el ancho de la pantalla menos sus márgenes: a 390, 358 px en vez de 320.
   (c) Como hoy. Recomiendo (a): cambia solo lo que hoy se corta. Toca a
   todos los avisos: barrido completo.
2. **El foco de la foto** (componente 32): (a) cuando termina la subida,
   salga bien o mal, el foco vuelve a «Cambiar foto» si se había perdido (si
   quedó en el cuerpo de la página); si la persona ya se movió a otro lado,
   no lo toca. Mientras sube, el botón sigue deshabilitado, como hoy. (b) El
   botón no se deshabilita mientras sube, como los campos del entrenamiento,
   que nunca se deshabilitan al guardar (§27): queda enfocable, con su ícono
   girando, y no hace nada hasta que termina. Cambia cómo se ve mientras
   sube, y para verse apagado haría falta un estado nuevo en `Button`. (c)
   Como hoy. Recomiendo (a).

Textos nuevos: ninguno. Cambiados: ninguno. Componentes nuevos: ninguno.
Enmiendas del diseño: ninguna (con 2b, una regla de §27 pasaría a un botón:
habría que anotarla).

### Fuera de este lote

- El salto de 1 px del botón Guardar del formulario al cerrarse el recorte:
  cae dentro del medio segundo del clic y no cuenta. No lo propongo.
- Con el 18 en `main` no queda ninguna propuesta abierta; «Para después»
  tiene ocho, que entran solo con tu OK. Cierro la pasada con un resumen en
  este registro.

### Cómo se verifica

Builds de producción limpias antes y después (`VERCEL_ENV=production`), con
la comprobación de fuentes parcheada para medir. Los avisos de la foto, de
advertencia y de éxito, a 320, 336, 352, 375, 390 y 1440, en los dos temas y
en español: dónde quedan, la marca de color, desbordes. La sonda de teclado
del lote 17 contra la build nueva: dónde queda el foco y adónde va el
siguiente Tab, en los tres casos; y con el ratón, que el foco no muestre su
anillo donde nadie lo pidió. Movimiento reducido; consola. Barrido completo
con las suites de interacción, en inglés y en español: el contenedor de los
avisos es del shell. Tests (el foco vuelve solo si se perdió), typecheck,
lint y build. Sin Lighthouse: ninguna página cambia lo que pinta al cargar.

## Decisiones

| Fecha | Decisión | Por qué |
| --- | --- | --- |
| 2026-12-08 | Área táctil invisible de 44×44 debajo de `md` en `Button`, no botones más grandes | §11.4 y §22.3 fijan 36/40 como tamaño dibujado; el defecto es el área, no el dibujo |
| 2026-12-08 | Errores de sección con `InlineError`, de página con `RouteError`; el botón dice «Try again» | §27.6 y §28.6; es el texto del componente estándar |
| 2026-12-08 | Sin h1 durante la carga en pantallas cuyo título es lo que carga | §28.6 pide un esqueleto de anatomía; un título genérico sería un texto nuevo |
| 2026-12-08 | `SelectTrigger` también lleva el área táctil | Es el otro control de 36–40 px repetido en todas las pantallas (filtros, Ajustes) |
| 2026-12-08 | `RouteError` muestra su descripción en el teléfono (`subtitleOnPhone`) | §23.4: dice qué pasó, no qué es la página; sin ella el teléfono veía solo el título |
| 2026-12-08 | Las vistas de mensajes conservan `role="alert"` alrededor de `RouteError` | Ya se anunciaban; `RouteError` no lleva el rol y perderlo sería un cambio para el lector de pantalla |
| 2026-12-08 | El reintento de `InlineError` se desactiva mientras reintenta, también donde antes no | Es el comportamiento del componente estándar; evita dobles toques. Se informa en el PDF |
| 2026-12-08 | En inglés «Retry» pasa a «Try again» donde la sección usaba su propia clave | Es el texto del componente; en español ya decía «Reintentar». Se informa en el PDF |
| 2026-12-08 | Las páginas públicas que fallan (perfil, sesión compartida) guardan `min-h-[60vh]` alrededor de `RouteError` | Sin eso el pie sube al llegar el error: CLS nuevo que el lote no debe agregar |
| 2026-12-08 | Entrenar usa `HeroSection` en sus tres estados; el masthead no depende de la lectura | §28.4: nombra la página; así no se mueve cuando la lectura responde |
| 2026-12-08 | La descripción larga de Entrenar queda bajo el masthead, no se borra | Solo se aprobó título y subtítulo; repite «sin entrenamiento»: va como propuesta de texto |
| 2026-12-08 | Con el error en Entrenar se ocultan «Entrenar otro día» y se dejan los enlaces | Si no se sabe si hay uno en curso, empezar otro puede chocar; los enlaces no dependen del dato |
| 2026-12-08 | Nombres de «Following» con `touchTarget`, no `min-h-11` | El área llega a 44 sin mover la fila; vale también en Actividad, que usa la misma cabecera |
| 2026-12-08 | El aviso del vivo sale solo con conexión; sin ella ya habla el shell (TRUST-03) | Evita dos avisos del mismo problema |
| 2026-12-08 | El aviso del vivo dice el intervalo con la constante (`LIVE_SESSION_REREAD_MS`) | Si el intervalo cambia, el texto no miente |
| 2026-12-08 | `workout.loading.workoutsAria` se borra | Quedó sin uso: la carga de la ruta usa la etiqueta de `LoadingRows` |
| 2026-12-08 | `.rule-heading::after` lleva `pointer-events: none` | Es solo dibujo; pintado encima, se comía 4 px del área táctil de los enlaces de la cabecera. Toca `shared.css`: sweep completo |
| 2026-12-08 | La línea de resumen de la semana guarda su alto con un espacio duro mientras carga | Con un espacio normal el párrafo medía 0 y la sección crecía al llegar la semana |
| 2026-12-08 | El selector `sidebarNav` del sweep excluye la barra inferior por su `aria-label` | La barra dice «Dashboard» desde este lote; el selector encontraba dos enlaces. Es del arnés, no de la app |
| 2026-12-08 | Las casillas de serie (área 42–43 px) no se tocan en este lote | No estaban en el plan aprobado; van como hallazgo con su arreglo de una clase |
| 2026-12-08 | El aviso del vivo se dibuja encima de las cifras, que quedan invisibles | La caja conserva su tamaño a cualquier ancho e idioma: nada debajo se mueve (CLS 0,109 → 0,0003) |
| 2026-12-08 | En `lg` el aviso se apila: el texto arriba, «Reintentar» abajo | En una línea, «Not updated» se partía en dos dentro de la caja de las columnas |
| 2026-12-08 | Un `role="status"` permanente, sin `aria-label`, anuncia el aviso | Una región viva que se inserta ya con texto no siempre se anuncia; con `aria-label` el sweep esperaría 30 s |
| 2026-12-08 | El inglés del aviso es «Not updated» | El owner aprobó «Sin actualizar»; el inglés es la traducción directa, y se informa |
| 2026-12-08 | La carga de la ruta de Inicio (`loading.tsx`) también usa el esqueleto, con el masthead | Navegar a Inicio muestra una sola carga, la misma que la página |
| 2026-12-08 | Detalle: un 4xx sigue siendo «Routine not found»; cualquier otra falla, `RouteError` con «Try again» y «Back to routines» | Delegado por el owner. El 4xx es la API diciendo que no existe o no es tuya; un 5xx o sin conexión no dice eso |
| 2026-12-08 | Cabecera del detalle, opción A: corazón y ⋮ junto al título, «Edit» de contorno, Archive y «Send in a message» en el menú | Delegado por el owner. Una fila de cuatro se partía en dos a 390 (TD-35); el corazón queda donde está en la tarjeta |
| 2026-12-08 | La cabecera del detalle es una grilla: solo el título comparte fila con el corazón y el ⋮ | En flex, los dos botones achicaban también el subtítulo, «Términos» y la descripción |
| 2026-12-08 | El foco vuelve al ⋮ al cerrar el diálogo abierto desde su menú | Radix lo devolvía al `body`: con teclado había que empezar de nuevo |
| 2026-12-08 | Sin la línea del mensaje crudo en Rutinas y en el uso de los borradores; el borrador que falla la conserva | Delegado por el owner. El título ya dice qué falló; el motivo de un borrador rechazado puede decir por qué |
| 2026-12-08 | El asistente lleva `scroll-margin` y un gancho que corre el área si una barra tapa el control enfocado, solo después de teclado | WCAG 2.4.11. El margen solo ayuda cuando el navegador desplaza; con el mouse no se mueve nada que el gancho mueva |
| 2026-12-08 | La sonda táctil salta los controles desactivados | No reciben toques; los contaba como chicos |
| 2026-12-08 | La caja de borradores de Nueva rutina no se toca por su CLS | Es de `main` y su arreglo es una elección (ver propuestas) |
| 2026-12-09 | Filtros de Historial: el panel cerrado es `invisible` y se pliega con filas `0fr`/`1fr`, sin alto medido | Los 13 campos ocultos salen del orden de Tab y del árbol accesible; `visibility` cambia al final del cierre, así se sigue animando |
| 2026-12-09 | El panel abre ya abierto en el primer cuadro desde `md` (efecto de layout) y solo anima después | Abría con animación al cargar y empujaba la lista |
| 2026-12-09 | El anillo de foco del calendario de las fechas va en `Input` (`[type=date]:focus-within`), no en Historial | Es el mismo defecto en las cinco pantallas con fecha; sin variante suelta. Toca un primitivo: sweep completo |
| 2026-12-09 | Detalle de sesión, opción A: una grilla `subgrid` de seis columnas desde 375, el tipo de serie arriba de «Planificado» bajo `sm` | Una tabla a todo ancho; en la columna Serie, «Calentamiento» la ensanchaba para todas las filas |
| 2026-12-09 | La columna «Hecha» lleva su título solo para lectores de pantalla bajo `sm` | El ✓ lo dice; la palabra le quitaba lugar a «Planificado». Desde `sm`, igual que antes |
| 2026-12-09 | Se borran cuatro claves que quedaron sin uso (`setComparisonRow.*Caption`) | Eran los títulos por valor del teléfono; la cabecera usa las de `historyExerciseGroup` |
| 2026-12-09 | La marca de estado de la cabecera lee `status`, no el texto traducido | Comparaba «Completed» con `COMPLETED`: ninguna sesión mostraba su marca (§4.3) |
| 2026-12-09 | Error del detalle de sesión: un 4xx dice «Session not found» con los textos de la sesión en vivo; otra falla, el título de la página, «Check your connection…», «Try again» y «Go back» | Mismo criterio que el detalle de rutina (lote 2); textos que ya existen |
| 2026-12-09 | `useWorkoutSessionData` devuelve `isFetching` | «Try again» espera el reintento en curso, como en el detalle de rutina. No cambia lecturas |
| 2026-12-09 | El observador de la página siguiente de Historial mide contra `<main>` (`root`), no contra la ventana | Solo `<main>` se desplaza; su recorte anulaba el margen, así que ni los 200 px de antes ni los 600 aprobados se aplicaban (CLS con scroll igual al de antes). Misma llamada |
| 2026-12-09 | Progreso › Resumen se llena en orden de lectura: Metas espera sus sugerencias y las secciones de abajo aparecen cuando Metas terminó; nada se retiene mientras la analítica se construye | Metas crecía dos veces y empujaba Plateau y Señales, que ya habían llegado (CLS 0,23 a 390). Las lecturas arrancan igual; solo cambia cuándo se muestra cada sección |
| 2026-12-09 | `LoadingRows` con `border-t-0` donde va debajo de la regla de su sección (Ejercicios, «In your routines») | La regla de la sección ya es la línea de arriba; dos juntas serían una regla doble |
| 2026-12-09 | Ejercicios: las filas esperan la primera respuesta del historial (`isLoading && !isFetched && failureCount === 0`) | No crecen al llegar las fechas; si falla, aparecen sin esperar los reintentos, y un «Try again» del miembro no las vuelve a ocultar |
| 2026-12-09 | La Semana del Calendario usa la cabecera del Mes: controles en el renglón del título (propio bajo `sm`), totales abajo | Lo aprobado en 4.3; arregla también el salto de carga, que venía de los controles |
| 2026-12-09 | Los totales del Mes guardan su alto con un espacio duro mientras carga | Fuera del plan (un carácter): el espacio común medía 0, el defecto que el plan creía en la Semana. Lo dice el PDF |
| 2026-12-09 | Línea de tiempo de Progreso: `max-md:gap-y-8` entre «Open session recap» y «Send in a message» | 32 px separan las dos áreas de 44 cuando se parten; en un renglón `gap-y` no actúa |
| 2026-12-09 | Detalle de ejercicio cargando: «Exercises» real, en una fila del alto que tiene cargada (`min-h-9`, 44 con controles grandes), sin h1 | Volver no se mueve al llegar el ejercicio; sin h1 por la decisión del lote 0 |
| 2026-12-09 | Notificaciones: «Updates» se muestra cuando `useTodaysWorkouts().isPending` es falso; la página lee el mismo gancho que «Today» | Lo aprobado en 5.1. Son las mismas lecturas (las comparten la barra lateral y la inferior): no agrega pedidos; solo cambia cuándo aparece la sección |
| 2026-12-09 | `LoadingRows` con `border-rule-faint` en Actividad («Following», «Yours» y la vista previa) | La lista de entradas abre con su regla tenue (`ActivityEntryList`); la carga dibuja la misma |
| 2026-12-09 | `LoadingRows` con `border-t-0` en la lista de Mensajes y en las dos secciones de Notificaciones | La lista de Mensajes no tiene regla arriba (va bajo las pestañas); en Notificaciones la doble regla del título ya es la línea de arriba |
| 2026-12-09 | Las cargas antes de hidratar (Actividad, Mensajes) usan `LoadingRows` con su regla por defecto | Todavía no están las pestañas; la regla separa la carga del masthead |
| 2026-12-09 | Conversación cargando: «All messages» real, la cabecera como bloques (avatar, nombre y usuario, opciones) sobre su doble regla y los mensajes con `LoadingRows` de 4 filas; sin h1 | El enlace es el mismo nodo cargando y cargado (React lo reutiliza): no se mueve. Sin h1 por la decisión del lote 0 |
| 2026-12-09 | `touchTarget` en los dos enlaces de volver de Mensajes, sin componente nuevo | Lo aprobado; un `BackLink` compartido sigue como propuesta 6 de componentes |
| 2026-12-09 | Vacío de Mensajes con `EmptyModule`: el título pasa de `type-body` a `type-panel` | Es el estado estándar (§28.6); mismos textos, sin el punto final (aprobado) |
| 2026-12-09 | Error de la conversación: el envoltorio pasa de `space-y-3 py-4` a `flex flex-col gap-4`, el de cargando y cargada | Con volver ya en la carga, al llegar el error bajaba 16 px (CLS 0 → 0,0032 a 390, 0,0009 a 1440): el lote no debe agregar CLS. Fuera del plan (una clase); lo dice el PDF |
| 2026-12-09 | Dentro del marco del rango, @usuario, la fecha y las etiquetas de seguidores van en `text-ink-2`; sin marco siguen en `text-ink-3` | `ink-3` no llega a AA sobre el campo de ningún rango (3,91–3,95:1 en el peor); `ink-2` llega en los 18 pigmentos, los tres fondos y los dos temas (5,61:1 de día y 6,77:1 de noche en el peor, calculado). Medido por píxel en la build, 6 rangos × 3 estilos × 2 temas × 390/1440: 6,15:1 el peor renglón, 5,24:1 el peor píxel |
| 2026-12-09 | El alto que guarda el perfil público es `100svh` menos la cabecera y el padding de `main`, no `100dvh` | `dvh` cambia cuando el navegador del teléfono esconde su barra, y ese cambio movería el pie: lo que el lote quiere quitar |
| 2026-12-09 | Los errores del perfil propio salen solo si la lectura pública nunca respondió | Una relectura de fondo que falla conserva lo leído; reemplazarlo por un error sería perder datos que ya se ven |
| 2026-12-09 | Controles de notificación: la misma cabecera (icono, título, descripción) en carga, error y cargada | Antes el título se corría 28 px a la derecha y la descripción aparecía tarde al responder la lectura; la tarjeta ya no cambia de forma |
| 2026-12-09 | Filas de carga por tarjeta de Ajustes: 1 bloqueados; 2 objetivos; 3 lugares, destacados, compañeros, actividad y controles de notificación | Cerca del alto que reemplazan con la cuenta de prueba (medido en la build de `main`), así lo de abajo se mueve menos al llegar. Lugares empezó con 2; medido en la rama, vacío mide 49 px más que dos filas a 390 (30 en escritorio) y con error 31 menos: ninguna cantidad sirve para los dos. Con 3, CLS normal 0,0014 a 390 y 0,0203 con la API en error; con 2, 0,0091 y 0,0068. Elegí la carga normal, la que ve todo el mundo |
| 2026-12-09 | «Tu plan» guarda su renglón con un espacio oculto (`aria-hidden`) mientras no hay respuesta del plan, también si la lectura falla | El renglón llega siempre que la lectura responde; un esqueleto en una sola línea sería un estado de carga más, y §28.6 deja `LoadingRows` para secciones. La primera versión lo soltaba al fallar (CLS 0,0146 con el plan en 500, sonda); medido otra vez: 0 |
| 2026-12-09 | Se borran `ProfileLoading` y las claves `tryAgain` de cinco tarjetas de Ajustes | Quedaron sin uso: la carga usa `LoadingRows` y el reintento es el de `InlineError` («Try again» / «Reintentar», el mismo texto) |
| 2026-12-09 | El pie de Entrada espera al montaje y a la comprobación de sesión (`!isLoading`) | Login y restablecer esperan esa comprobación antes de dibujar el formulario. Con el pie al montar, Login con «Account created» (más alto que la pantalla) lo empujaba: 0,0056 en `main` → 0,0158 en la primera build; con la espera, 0. Es la intención de 3a: el pie llega con la página |
| 2026-12-09 | «Fuerte» en `bg-foreground`; «buena» sigue en `bg-ink-2` | La tinta de 2a: la plena para fuerte y la segunda para buena, así el tono también ordena la fuerza |
| 2026-12-09 | El aviso de cuenta creada de registro con `role="status"` | Lo anuncia el lector de pantalla al aparecer; antes no tenía rol (el de error ya tenía `role="alert"`) |
| 2026-12-09 | El aviso de Login después de crear la cuenta también pasa a `AuthNotice` | Era la misma copia a mano que el de registro; el componente dibuja lo mismo (comparado en captura) |
| 2026-12-09 | La espera de Google: `ClassicalLoader` mediano (antes grande), `type-panel` y `type-body-sm text-ink-3`, en una función local que usan el contenido y el `Suspense` | Como la espera de Login; `text-lg`/`text-sm` sueltos no son rangos de tipo (§5.3). Dos copias del mismo bloque en el archivo pasan a una |
| 2026-12-09 | Bienvenida: la columna y el masthead en una función local (`OnboardingColumn`); el lugar de «Skip for now» se guarda con un `span` invisible (`aria-hidden`) | El mismo nodo cargando y cargado, para que React no lo corra; el espacio guardado mantiene el alto y el corte del renglón del título. En el estado final no hay «Skip» ni lugar guardado: al terminar, el renglón del título puede acortarse (llega después de guardar el último paso; no medido) |
| 2026-12-09 | `figures.mjs` acepta `columns` | La barra de fuerza va en una grilla (antes y después × cuatro fuerzas). Sin `columns`, la misma fila de siempre: las figuras del lote 6 salen iguales (792 px) |
| 2026-12-09 | Las familias de reemplazo se llaman por la cara local cuyas medidas usan: «Oswald Fallback Arial», «… Roboto», «Space Mono Fallback Consolas/Menlo/Courier», «Cinzel Fallback Times» | Cada nombre dice sobre qué cara se dibuja; no chocan con los «X Fallback» que Next generaba. El test exige `adjustFontFallback: false` en cada fuente, así Next no vuelve a emitir los suyos |
| 2026-12-09 | Cada cara nombra también las que miden igual en Linux (Liberation Sans/Serif/Mono; Arimo, Tinos y Cousine en Chrome OS) y, la de Courier en 400, Droid Sans Mono (Android) | Mismas medidas que la cara de referencia, así el mismo tamaño sirve. «Courier New en el resto» (OK 1a): en Android el Courier es Droid Sans Mono (1229/2048, el avance de Courier New); no tiene negrita, así que en 700 sigue como hoy |
| 2026-12-09 | Bebas Neue al 71,92 % y Menlo al 101,65 % (el plan decía 71,93 % y 101,64 %) | Salen de las unidades de los archivos (cifras de Bebas 400/1000 y de Arial 1139/2048; Menlo 1233/2048), no de una medición redondeada. La diferencia es de una centésima |
| 2026-12-09 | Roboto: la regular hasta 500 y la negrita desde 600 (sin Roboto Medium), con su nombre completo y el PostScript | Como Arial. Si un Android con Roboto variable no encuentra «Roboto Bold», el texto en negrita sigue como hoy (no medible acá) |
| 2026-12-09 | Las medidas que Capsize no tiene van escritas en `scripts/font-fallbacks.mjs` con su origen: avance de Consolas (1126/2048) y de Menlo (1233/2048), cifras de Bebas Neue, «SUNNSTEEL» en Cinzel SemiBold (6037/1000) y en Times New Roman Negrita (12179/2048, con kerning) y el interlineado del archivo de Bebas (0,1 em) | El resto sale de la tabla de Capsize que trae Next. Las de Bebas, Cinzel y Consolas se midieron en Chrome sobre los archivos |
| 2026-12-09 | La sonda (`e2e/ui-pass/fonts.mjs`) saca de la página las caras con fuente `url()` en vez de cambiar las variables | Mide cualquier build tal como sale (también la palabra de la portada, que nombra 'Cinzel' después de la variable). Sobre la build de base da los mismos números que la primera sonda |
| 2026-12-10 | `PageTabs` observa también el tamaño de cada pestaña (`95174526`, fuera del plan) | Una pestaña cambia de ancho sin que cambie la lista: el subrayado quedaba donde lo dejó la fuente de reemplazo (en `main`, hasta 16 px a 1440). Cuatro líneas; no cambia el dibujo. Commit aparte, para sacarlo con un revert |
| 2026-12-10 | La cara de Oswald 500 se mide sobre mayúsculas: 75,83 % de Arial (`6dad9b41`, fuera del plan) | `type-label` es el único rango en Oswald 500 y va en mayúsculas (§5.3); el promedio de Capsize es de minúsculas. El alfabeto en mayúsculas con la frecuencia del inglés y sus espacios da 75,83 %; los textos de las etiquetas, 77,22 %, que en la sonda deja más textos cambiando de renglón (36 contra 33). Roboto, con la misma proporción (acá no hay Roboto para medirla). Oswald 600 queda como en el plan: lo comparten un rango en mayúsculas (`type-button`) y dos que no (`type-panel`, `type-action`) |
| 2026-12-10 | La tarjeta de Fuerza a 1440 cambia de alto entre cargas: no es la fuente | `content-visibility: auto` con `contain-intrinsic-size: auto 9rem`: una fila fuera de pantalla guarda el último alto que se dibujó. Tres cargas iguales dieron hasta 177 px de diferencia |
| 2026-12-10 | Inicio a 390 se compara el mismo día | El entrenamiento del día cambia la tarjeta. El 10, la etiqueta va en su propio renglón con cualquier cara (real 197 px, la del lote 196, la del plan 216), y el CLS de Inicio no se compara con el del 9. El salto y su arreglo se midieron el 9, tres corridas por variante |
| 2026-12-10 | Historial con scroll a 390 no es del lote | 0,0589 en una corrida de la primera build y 0 en la repetición, en `main` y en la build final: el «Load more» que ya se anotó a 1440 (0,048) |
| 2026-12-10 | Las bandas Night (el hero con la banda de cifras, el interludio y el cierre) quedan sin `content-visibility` | Así se midió la prueba del plan (bloqueo 1,2–1,3 s). El hero es la primera pantalla; el interludio y el cierre llevan video y póster |
| 2026-12-10 | Una reserva por sección y por layout: debajo de 768, desde 768 y desde 1024, con el alto medido a 390, 768 y 1440 (1000 px si una sección no la tiene) | `contain-intrinsic-size: auto` guarda el alto que la sección tuvo al dibujarse; la reserva cuenta solo hasta entonces |
| 2026-12-10 | Cada sección pinta hasta 120 px debajo de su contenido, y su margen devuelve ese espacio | `content-visibility` contiene la pintura: el teléfono de Rangos se sale 56 px de su sección y su luz 112, y las entradas arrancan 24 px más abajo. Sin esto se cortaban |
| 2026-12-10 | Una visita que empieza abajo calcula todas las secciones a su alto: una dirección que nombra un lugar (salvo `#content`, el del salto al contenido), una recarga o una vuelta por el historial (un script en línea, antes de las secciones), una llegada desde otra página del sitio y un enlace de esta a una sección (`SiteMotion`, antes del scroll de Next) | Fuera del plan, lo pide 9.1. Al volver hacia arriba, cada sección pasaba de su reserva a su alto: el scroll se ajustaba y nada se veía moverse, pero Chrome cuenta cada ajuste como un salto (0,28–0,31 a 390 subiendo desde Preguntas). Con esto, 0,0249 a 390 y 0,0122 a 1440, lo mismo que `main` (Encontrado al medir) |
| 2026-12-10 | El salto al contenido no cuenta como ancla | Lleva al hero, en la primera pantalla; contado, pulsarlo calculaba la página entera |
| 2026-12-10 | La dirección la lee el script en línea, no una regla `:has(:target)` | Con la regla, cada cuadro del conteo de cifras era una tarea larga a CPU ×4 (412×823): 15 tareas y 416–499 ms de bloqueo después de 1,5 s; sacándola de la hoja de la misma build, 1 tarea y 211–216 ms. En la base, agregarla no cambia nada (3 tareas con y sin ella). Encontrado al medir la segunda build |
| 2026-12-10 | Las secciones no se calculan de a una cuando el navegador está libre: se calculan todas en el primer movimiento más largo que la pantalla (el script en línea y `SiteMotion`, que cubre la visita que empezó en otra página del sitio) | Fuera del plan, lo pide 9.1. Llegar abajo sin pasar por las secciones (un enlace a un pasaje, buscar en la página, arrastrar la barra de scroll, un `scrollTo`) y volver a subir daba 0,3282 a 390 (`main`: 0,0266). Calculadas de a una al quedar libre el navegador: 0,0255, pero cada visita del teléfono suma tareas largas después de cargar (288–296 ms de bloqueo a CPU ×4, contra 92–94). Calculadas en el salto: 0,0249, lo de Rangos, como `main`; el salto cuesta 326–492 ms de bloqueo a CPU ×4, solo en las visitas que saltan. Un movimiento más corto que la pantalla no saltea nada: cada sección pasa por ella y queda medida (Encontrado al medir) |
| 2026-12-10 | El script en línea no lee el scroll mientras se parsea la página: cuenta desde 0 | Una visita sin lugar, sin recarga y sin historial empieza arriba. Leer `scrollY` ahí forzaba un layout a mitad del parseo (31–32 ms en las trazas de Lighthouse sin limitar; unas cuatro veces eso en su simulación del teléfono). Encontrado al medir la cuarta build |
| 2026-12-10 | El póster del hero se decodifica con su frame (`decoding="sync"`; era `async`) | Con las secciones de abajo sin dibujar al cargar, el primer frame salía antes de que terminara una decodificación `async`: en 7 de 16 corridas de Lighthouse de la cuarta build el título se pintó solo y el póster 133–167 ms después, y Lighthouse simuló el LCP en 2,87–2,97 s (no 1,44), 4–5 puntos menos. Con `sync`, el póster entró en el primer frame en las 6 corridas de prueba. Si el póster todavía no llegó (una red lenta), el frame sale igual, sin él |
| 2026-12-10 | `touchTarget` en la clase de los enlaces del pie, no solo en «Terms» | El área no se ve y crece solo donde el enlace mide menos de 44 (hoy, «Terms» en inglés); un enlace corto nuevo la tiene igual |
| 2026-12-10 | El logo del menú abierto también lleva `touchTarget` | No estaba en el plan: el menú abierto se midió por primera vez en este lote, y su logo da 153×31 en las dos builds, como el de la barra. Es el mismo control |
| 2026-12-10 | El salto al contenido va sobre el logo (`z-index: 1`) | El área táctil posiciona el logo, que va después en la barra y tapaba el salto cuando el teclado llegaba a él |
| 2026-12-10 | «Sign in» y la acción de la barra comparten una celda de grilla, del ancho de la más ancha; la que no toca queda oculta (`visibility`) | 9.3: el grupo no se mueve al cambiar. La que llega aparece en 240 ms, como antes; la que se va, de una vez |
| 2026-12-10 | El selector de idioma en el teléfono: 14 px entre EN, el punto y ES (`gap-3.5`) | Con 44 px de área cada uno, sus centros quedan a 45 px y no se pisan (antes, 29). Es lo único de 9.4 que cambia a la vista |
| 2026-12-10 | El título: la marca va con la palabra anterior salvo que esa cierre una oración, y cada oración menos la última termina en un salto de renglón (`headlineRuns`, con tests) | 2b, para cualquier texto del título y en los dos idiomas, no solo para el de hoy |
| 2026-12-10 | El video del hero, 2 px más bajo que el hero; el del cierre sigue 1 px más bajo | 9.2: el póster del hero ya es 1 px más bajo, y el video tiene que ser más bajo que el póster para no reemplazarlo como LCP. El cierre no cambia |
| 2026-12-10 | Un enlace del pie o de una respuesta hace prefetch solo si va a una página del sitio (`isSitePath`) | 9.5 nombraba los legales y Reembolsos; la regla por destino cubre también los que se agreguen (el CLAUDE.md pide `prefetch={false}` entre las dos raíces) |
| 2026-12-10 | Buscar en la página no se mide con un script | `window.find`, la única búsqueda que un script maneja, no busca en lo que `content-visibility` salta (la del navegador sí: es la regla de la propiedad), y en la base encontraba Preguntas antes que el pie. La del navegador no la pude probar |
| 2026-12-10 | Rangos monta sus seis paneles desde la carga; acercarse decide solo la decoración (`wanted`/`load`) | 1a. La pila tiene su alto final desde la carga (crecía 16–21 px en inglés y 31–95 en español); la decoración, lo pesado, sigue llegando a una pantalla. Lighthouse del teléfono 92,5 → 93 (la regla del plan: volver atrás si bajaba) |
| 2026-12-10 | La banda: `.site-proof-label` a 12 px con 4 px arriba, solo en la regla del teléfono | 2a. A 375×667 el español termina en 659 de 667; en inglés a 360×640 dos etiquetas pasan a dos renglones y terminan en 632 de 640 |
| 2026-12-10 | «How to install»: la lista de preguntas escucha los clics de la página en enlaces a un `#id` de la misma página y abre esa pregunta | 7a. El enlace de Next cambia la dirección sin `hashchange`; escuchar el clic no toca los enlaces ni el router. Desde otra página, la lista ya leía la dirección al montarse |
| 2026-12-10 | Entrada: `retry: false` (`SAY_AT_ONCE`) en las mutaciones de Login, registro, recuperar y restablecer | 8a. Un rechazo se dice al momento; la regla general de la app no cambia |
| 2026-12-10 | «Complete in Settings»: un `Button` de enlace a `/settings` al final de About (mientras falte la bio o el lugar), Training Identity y Body Metrics vacíos, solo en el perfil propio | 3a, texto 7. Las tres se editan en Ajustes › Perfil |
| 2026-12-10 | «Your plan»: `InlineError` cuando no hay datos del plan y la lectura falló (`!billing.data && billing.isError`) | 6a. Una relectura que falla conserva lo leído, como los errores del perfil propio (lote 6) |
| 2026-12-10 | Lugares carga con dos renglones (eran tres) | Decisión al medir. Con `EmptyModule` (146 px a 390, 126 a 1440), tres renglones (183) hacían subir la tarjeta de Objetivos 37 px a 390 y 57 a 1440 al llegar el vacío: CLS 0,0058 y 0,0088, peor que la base (0,0014 y 0,0046). Con dos (122): 0,0043 y 0,0006, y con error 0,0202 → 0,0067 a 390. Ninguna cantidad da los dos anchos (propuesta 18) |
| 2026-12-10 | Ejercicios: el número en su renglón, guardado con un espacio duro mientras carga | 4a. El renglón existe desde la carga y al llegar el número no mueve nada (0,0022 → 0 a 390) |
| 2026-12-10 | Reacciones: debajo de `md`, una grilla de dos columnas con el nombre a la vista (`md:hidden`) y cada botón del ancho de su contenido (`justify-self-start`); desde `md`, la fila de íconos de siempre | 5a. Las áreas de 44 no se pisan (auditoría de 320 a 390) |
| 2026-12-10 | Línea de tiempo: el botón de enviar sin el relleno que hereda (`p-0`, `has-[>svg]:px-0`, `h-auto`); la fila separa las acciones con su espacio | Componente 5. Partidas, las dos empiezan en x 16; en un renglón siguen a 32 px |
| 2026-12-10 | Nuevo mensaje: la carga es `NewMessageLoading`, también el `fallback` del `Suspense`; volver es `BackToMessages`, el mismo en la carga, el error y la página | Componente 8: una sola forma desde el primer cuadro, y la carga sigue anunciándose con su etiqueta |
| 2026-12-10 | Nuevo mensaje: la línea de cifrado va real en la carga, fuera del `role="status"` | Decisión al medir. Como bloque de un renglón, el bloque del compositor quedaba 27 px más arriba que el compositor a 390, donde la línea ocupa dos. Es el mismo texto para todos los miembros |
| 2026-12-10 | Plateau watch carga con `LoadingRows` de dos renglones | Componente 14: 122 px (antes 140, dos bloques sueltos) |
| 2026-12-10 | Las sondas de CLS de la app dan por vista la animación de entrada (`ss-splash-played`) | Mientras corre, Chrome no informó saltos: «Your plan» con error dio 0 a 390 con ella y 0,0467 sin ella. `cls.spec.ts`, `audit.spec.ts` y `focus.spec.ts` ya lo hacían |
| 2026-12-10 | Las capturas de la app con la base, con su build en el puerto 3000 | El backend solo acepta `http://localhost:3000` (CORS): en el 3001 la app de la base no leía nada |
| 2026-12-11 | Doce anclas pasan a `scroll-mt-6`, no trece: las filas de ejercicio del asistente conservan `scroll-mt-24` | 6a: «La sesión y el asistente ya despejan las suyas y no cambian». El asistente no usa la reserva de `<main>` |
| 2026-12-11 | La reserva de la fila fija suma 8 px para el anillo de foco (`FOCUS_RING_ROOM`) | Decisión al medir (6a). Con el alto de la fila solo, el control enfocado quedaba pegado a ella (arriba en 117, la fila termina en 117) y el borde de arriba de su anillo, tapado (`ring-2` y `ring-offset-2`: 4 px; 5 con más contraste). Las anclas caen a 32 px de la fila, no a 24 |
| 2026-12-11 | `SkipLink` mueve el foco él mismo, y `<main>` lleva `tabindex="-1"` solo durante ese salto, hasta que pierde el foco | 3a. Seguir el enlace agregaba `#main-content` a la dirección, que `useScrollToHash`, `useHashForward` y Atrás leen; un `tabindex` fijo haría de `<main>` un destino del clic |
| 2026-12-11 | La cara de mayúsculas de `type-button`: Arial Bold y Roboto Bold locales al 76,01 % | 7a. Es la mediana del ancho de Oswald SemiBold sobre Arial Bold en los 46 textos que `type-button` pone en la app, en los dos idiomas |
| 2026-12-11 | Lugares: el vacío, invisible y fuera del árbol de accesibilidad, sostiene el alto bajo los dos renglones de carga; no un alto mínimo en `LoadingRows` | 8a pedía un alto mínimo en esa llamada, pero el vacío mide 126 a 186 px según el ancho y el idioma: ningún alto fijo da todos |
| 2026-12-11 | …en una grilla de una columna del ancho de la tarjeta (`grid-cols-1`) | Decisión al medir. Con la columna automática, la columna crecía a la barra de 288 px de los renglones: a 320 pasaban 56 px de la tarjeta, `<main>` se corría 40 px de costado y el vacío invisible, más ancho que el real, cortaba menos renglones (en español, la carga quedaba 41 px más baja) |
| 2026-12-11 | El aviso lleva su borde arriba, a la derecha y abajo (`border-y border-r`); a la izquierda, solo en `default` e `info` | Decisión al medir (5a). `border border-rule` es una utilidad y pinta los cuatro lados por encima de `.mark-warning` (`@layer components`): la regla ámbar no se veía. Tampoco se veía la verde de los avisos de éxito, desde `4ad4be83`: ahora sí |
| 2026-12-11 | `BackLink` fija su ancho (`w-fit`), no su alineación (sin `self-start`) | Decisión al medir (4a). En la fila del detalle de ejercicio quedaba 8 px más arriba que «Star»; en una columna, `w-fit` ya lo deja al principio |
| 2026-12-11 | La línea del mes guarda los dos renglones hasta que llega el mes (`!month`), también si la lectura falla | Decisión al medir (8a decía «mientras carga»). Con dos renglones solo al cargar, la leyenda y el aviso subirían 21 px al llegar el error; así cuesta 21 px en blanco sobre el aviso debajo de `sm`. Propuesta 27, si el owner prefiere el plan |
| 2026-12-11 | La semana cancela el margen del shell con `max-sm:mx-[calc(-1*var(--shell-gutter,0px))]`, en la banda y en su carga | 3a. Lee `--shell-gutter`, como `shell-bleed`, y la carga ocupa lo mismo que la banda |
| 2026-12-11 | Volumen se oculta con un selector (`section:has(#progress-muscles-body>[aria-busy=true]) ~ &`), no con estado | 7a: solo CSS, las dos lecturas siguen en paralelo. Un navegador sin `:has` ve Volumen como antes |
| 2026-12-11 | La calculadora: `InlineError` con el título de Ajustes › Entrenamiento (`settings.trainingLocations.loadFailed`) y `retrying` mientras vuelve a leer; `LoadingRows` de dos renglones; `EmptyModule` con un enlace | 4a, sin textos nuevos |
| 2026-12-11 | El aviso de la foto muestra el motivo solo si es uno de nuestros textos (`imageTooLarge`, `imageInvalid`); si no, «Error selecting image.» | 6a: nunca el texto del error tal como llega (I18N-06) |
| 2026-12-12 | La tira parte en dos con `max-lg:block` y oculta « · » entre las partes debajo de `lg`; una función pura nueva (`routineScheduleParts`) da las partes y `describeRoutineSchedule` las une como antes | 1a. El historial de versiones sigue leyendo la cadena entera; las mismas palabras |
| 2026-12-12 | Un mensaje del proveedor que la app no conoce dice el texto inesperado (`unexpectedTitle` y `unexpectedGuidance`, los de un error sin mensaje), nunca el del proveedor; lo mismo un 5xx («{}»). Login (6a) usa la misma pareja, o la de `networkError` sin conexión (`getUnreachableErrorMessage`) | 2a. Los conocidos, como antes. `core.errorMessages.genericError` («An error occurred»), que salía cuando el del proveedor venía vacío, queda sin uso: no lo borro (las claves sin uso quedan fuera del lote) |
| 2026-12-12 | La banda sale de la cookie de LIVE-30 leída en el primer cuadro del shell (`useDeviceLiveWorkout`, con `useSyncExternalStore`), sin script en `<html>` | 3a. El shell protegido se dibuja solo en el navegador, así que su primer cuadro ya puede leer la cookie; medido: la banda está antes de que responda el servidor, CLS 0. La respuesta sigue decidiendo: si no hay ninguno, la banda se va y la cookie se borra |
| 2026-12-12 | «Terminada aquí» es la mutación de terminar de esta pestaña (`useFinishSentHere`: `useMutationState` sobre su `mutationKey`, pendiente o hecha), no un estado de la página | Decisión al construir (5a). Con un estado en la página, el «Discard» del diálogo de 48 h, que corre en el shell, contaba como terminada en otro lado y podía saltar a Historial en lugar de Inicio. Medido: Inicio |
| 2026-12-12 | La banda se aparta solo en la pantalla de su propio entrenamiento (`isOnLiveWorkout`), no en cualquier `/workouts/sessions/*`; la barra de abajo sigue como antes | Decisión al medir (5a). En el paso de una sesión pasada a Historial con otro entrenamiento en curso, la banda se iba y volvía: 0,0675 a 390 y 0,0281 a 1440; ahora 0 |
| 2026-12-12 | El barrido abre en la dirección del vivo una sesión marcada en curso (`showAsInProgress` en `e2e/fixtures.ts`) para sus casos del vivo (`session`, `session-display`, los diálogos y la selección) | 5a: esas pruebas son del vivo; con la sesión de historial tal como está, ahora llegarían a Historial |
| 2026-12-12 | La barra pública pone «Sign in» y «Join» en un componente de cliente (`PublicAccountLinks`) que lee la sesión del proveedor de auth, como `/baja` | 8a. El layout público es de servidor y estático; sin lecturas nuevas. Los mismos `Button` |
| 2026-12-12 | Editar una rutina: «Try again» llama al `refetch` de la lectura y pasa `isFetching` a `retrying` | 9a. Una lectura sin datos que vuelve a empezar pasa a «cargando» (TanStack Query v5), así que la sección muestra su carga y no el aviso con `retrying`, como las demás secciones con `InlineError` |
| 2026-12-12 | Restablecer con la contraseña actual: `samePassword` entra en la tabla de mensajes conocidos por el texto del proveedor («New password should be different from the old password.»), sin frase de guía; la tabla acepta un mensaje sin guía | 1a. El mensaje ya dice qué hacer: con guía, `joinGuidance` le sumaría una segunda frase |
| 2026-12-12 | Un 429 dice «Demasiados intentos» por su código, no por sus palabras: `getProviderErrorMessage` para el proveedor (registro, recuperar, restablecer, Google) y `rateLimited` en `signInFailure` para Login, con el texto que ya existía (`getRateLimitErrorMessage`) | 3a. En Login la regla no distingue de dónde viene el error, como ya no lo hacía con los 5xx: un 429 de la API al verificar también lo dice (antes, «Revisa tus credenciales.») |
| 2026-12-12 | El detalle de Historial espera la primera respuesta del resumen y de las correcciones con `awaitsFirstAnswer` (sus datos o su primer fallo): la regla de Ejercicios (lote 4), con nombre y test | 2a. Una lectura que ya respondió una vez, o que no se hace (una sesión terminada antes), no se espera; un fallo no se espera en sus reintentos |
| 2026-12-12 | Después de una corrida con un entrenamiento en curso, renovar el inicio de sesión guardado (`npm run ui:sign-in`) antes de la siguiente | Se queda con la cookie y la copia de LIVE-30 del entrenamiento; una corrida que lo reusa hace saltar cada página del shell al irse la banda (sesión 36) |
| 2026-12-12 | 7a: la clave 27 (`workout.sessionResolution.finish.confirmLabel`, «Finish Session») también va en sentence case: es el mismo texto que el aprobado (`sessionActionCard.finishSession`), en el botón relleno del diálogo de terminar | Decisión al construir. Se dibuja en mayúsculas: no cambia lo que se ve; su nombre accesible queda igual al del botón de la tarjeta, y el spec de CI nombra los dos «Finish session». El plan no la contaba por eso |
| 2026-12-12 | 4a: el encabezado del perfil va en fila desde 860 px de encabezado, con `flex-wrap` y una columna de texto de 16rem como mínimo (`@min-[860px]:basis-64`), con y sin decoración: los botones van al lado solo si entran; si no, en su renglón | Decisión al construir. Los 860 px solos no alcanzaban: a 1280 el encabezado mide 976 px y los cinco botones de otro miembro (≈730) dejaban la columna en 96 px. Con la regla, otro miembro tiene los botones en su renglón en todos los anchos (a 1440 también: antes al lado, con la columna en 159 px); el perfil propio sigue al lado donde entran |
| 2026-12-12 | 4a: «Profile not found» sin botón, como el 404 del perfil público; `RouteError` deja su fila de acciones vacía, como en `/members` | Decisión al construir. Una dirección mal escrita no se arregla reintentando |
| 2026-12-12 | 1a: Búsqueda (All) dibuja su carga como un árbol aparte (`AllResultsLoading`), con las tres secciones y las filas que ya mostraba; `useOwnMatches` dice si sus dos lecturas esperan su primera respuesta | Decisión al construir. La misma carga de antes, entera hasta que responden las tres |
| 2026-12-12 | 1a: Logros espera con `isPending` de su única lectura (no `awaitsFirstAnswer`): mientras reintenta sigue diciendo que carga, como sus cuatro secciones antes; si falla, el aviso de siempre | Decisión al construir. Las cuatro secciones salen de esa lectura |
| 2026-12-12 | 1a: el perfil de otro miembro espera la lectura de compañeros con la misma consulta que ya lee su botón (`useTrainingPartners()`, la misma clave): ninguna lectura nueva | Decisión al construir |
| 2026-12-12 | 8a: el `h1` solo para el lector va fuera de la región que carga (`role="status"`/`aria-busy`), para que la carga se anuncie una vez | Decisión al construir |
| 2026-12-12 | 5a: el límite de error del sitio público (`(site)/error.tsx`) queda como está | No estaba entre los cinco límites del plan; el sitio sigue §33. Propuesta aparte (texto 26) |
| 2026-12-12 | Los tres commits del lote parten por partes del diff los archivos que mezclan decisiones (`git apply --cached --unidiff-zero`; `TodaysWorkouts`, con una versión intermedia, porque 3a y 6a caen en la misma parte) | Cada decisión aprobada se puede revertir sola |
| 2026-12-12 | `cls.spec.ts` lee sus anchos de `UI_PASS_CLS_WIDTHS` (por defecto 390 y 1440, como antes) | «Cómo se verifica» pedía las páginas que saltan también a 320, 375, 768 y 1280 |
| 2026-12-12 | Lighthouse con la base y la rama por turnos en :3000, en bloques de cinco intercalados (base, rama, base, rama), con la pestaña del navegador de la app en `/api/health` | El backend acepta solo `http://localhost:3000` (CORS): una base en :3001 mediría su error. Con la pestaña en una página de la app, la máquina medía también esa página (TBT 4,65 s en un bloque, que quedó afuera) |
| 2026-12-12 | Si el backend local se reinicia sin parar con `--watch`, levantarlo sin él (`node -r ts-node/register -r tsconfig-paths/register src/main.ts`) y comprobar `/api/health` y la verificación antes de seguir | Sesión 37: el vigilante se reiniciaba con archivos de `node_modules` que no cambiaban; sin él, la tanda corrió entera |
| 2026-12-12 | Los dos textos del sitio público que cambian de renglón cuando llega la fuente (`/reembolsos` y la rutina compartida, a 390) quedan como están; propuesta nueva, componente 30 | Decisión al medir. El margen de 16 px está aprobado (3a) y el corrimiento es de la cara de reemplazo: un alto reservado o un ancho a medida arreglaría esas dos frases y no la próxima. Llevarlo a cero en todas es no cambiar de fuente después de pintar, una decisión de diseño |
| 2026-12-13 | 2a: se borran las cuatro claves que solo leía el resumen viejo del adjunto (`messaging`: `duration`, `sets`, `volume` y `recordsHeading`, en los dos idiomas) | Decisión al construir. Ninguna otra pantalla las lee: quedaban como texto muerto en los dos archivos |
| 2026-12-13 | 4a: la siembra del estado de la conexión es `seedOnlineState`, en `hooks/use-connection.ts`, y el proveedor la llama al crear el cliente | Decisión al construir. Su test la importa sin el proveedor: Vitest corre en Node y no compila el JSX de un `.tsx`. Ese archivo ya era el dueño del estado de la conexión (TRUST-03) |
| 2026-12-13 | 5a: empezar un día con un 4xx sin código dice «Unexpected error. Please try again.» / «Error inesperado. Inténtalo de nuevo.», la frase que su 5xx ya decía | Decisión al construir. El aviso no tiene otra línea que lo explique; es un lugar más que los once del plan |
| 2026-12-13 | 5a: el 401 que escribe el propio cliente sin código («Session expired», en `httpClient`) pasa a la frase de su lugar | La regla mira la clase del error, no quién escribió el texto: un `HttpError` sin un código conocido dice el título o la frase. Ese texto salía en inglés en los dos idiomas |
| 2026-12-13 | Para medir, la comprobación de `next-font-manifest-plugin.js` en `node_modules` acepta las dos barras (copia del original en el scratchpad); nunca se commitea, y `npm ci` la deshace | Decisión al medir. Con `optional`, la build de Windows, que no precarga ninguna fuente, no las usa nunca en una primera visita: medía otra cosa que producción, que precarga las siete. Con el parche, la build local precarga las mismas siete. Queda en el `CLAUDE.md` (Gotchas) |
| 2026-12-18 | 1a: el error de la foto es una clase propia, `AvatarUploadError`, en `lib/api/services/avatar-upload-error.ts`, junto a `http-error.ts`; lo que dice Ajustes, `avatarUploadErrorText`, va con las demás reglas de la foto en `lib/utils/avatar-storage.ts` | Decisión al construir. Es el patrón de `HttpError`: un error con lo que la app necesita saber, en un archivo sin el cliente de Supabase, para que la función que lo dice se pruebe en Node en los dos idiomas |
| 2026-12-18 | 1a: el mensaje del error es para los registros («No session to store the photo with», «Storage did not store the photo (413)»), y el error del proveedor queda en su `cause` | Decisión al construir. Nunca llega a la pantalla, que lo dice desde los mensajes; los registros siguen diciendo qué contestó el almacenamiento |
| 2026-12-18 | 2a: la regla de reintentos de las escrituras (`query-provider.tsx`) queda como está; el error lleva `status`, que la regla ya lee, y sin sesión, 401 | Decisión al construir. Es lo que hizo `HttpError` (TD-23). Cambiar la regla tocaba todas las escrituras de la app; sin sesión, reintentar no cambia nada |
| 2026-12-18 | Un commit por decisión aunque las dos tocan las mismas líneas: 1a sin el código, 2a con él | Decisión al construir, como en el lote 16: cada commit se deshace solo |
| 2026-12-19 | 1a: `max-w-[calc(100vw-2rem)]` en el contenedor de los avisos, con `right-4` como está | Decisión al construir. El margen izquierdo queda igual al derecho (16 px), y nada cambia de 352 en adelante |
| 2026-12-19 | 2a: el foco vuelve cuando el recorte se cierra, de cualquier forma (guardar, Cancelar, Escape), no solo cuando termina la subida; si la subida sigue, cuando termina | Decisión al construir, al criticar. El recorte se abre sin un disparador propio y al cerrarse no devuelve el foco: con la regla del plan, guardar sin sesión (la subida falla antes de que el botón se deshabilite), Cancelar y Escape lo seguían perdiendo. Es el mismo defecto que el componente 32 |
| 2026-12-19 | 2a: el foco que queda dentro de un diálogo que se cierra (`[role="dialog"][data-state="closed"]`) cuenta como perdido, como el que queda en el cuerpo | Decisión al construir. Con Cancelar, el foco sigue en el botón del recorte mientras sale, y al terminar de salir cae al cuerpo. Un diálogo abierto no cuenta: si la persona abrió otro, el foco se queda ahí |
| 2026-12-19 | La base de las posiciones de los avisos es la build de `npm run verify` del lote 17 (el código de `main`, sin el parche de las fuentes); la del foco, una build de `main` con el parche, en un worktree temporal | Decisión al medir. La posición y el ancho no dependen de la letra; para Cancelar y Escape hacía falta medir `main` |

## Aprobado por el owner

| Fecha | Qué |
| --- | --- |
| 2026-12-08 | Auditoría; orden: lote 0 (transversal) y después lote 1 (Entrenar) |
| 2026-12-08 | Lote 0 (PDF `lote0-ui-pass-1.pdf`): merge a `main` («si»). No aprueba las listas de propuestas |
| 2026-12-08 | Lote 1: las cuatro propuestas (aviso en el vivo, error en Entrenar, masthead de Entrenar, un nombre para Inicio); opción A para el vivo a 768; enmendar la carga de Inicio a esqueleto, mostrado lado a lado con `?ui=b` |
| 2026-12-08 | Inicio se llama «Dashboard/Inicio» en todas partes: la barra inferior deja «Today/Hoy» |
| 2026-12-08 | Lote 1 (PDF `lote1-ui-pass-1.pdf`): la carga de Inicio con esqueleto («1.B»), el aviso del vivo en la cabecera fija («2.la cabecera») y el OK para merge, push y despliegue («Doy el OK») |
| 2026-12-08 | Plan del lote 2 («Si, elige tu que es mejor»): el plan entero y las tres preguntas delegadas. Elegí: 1 sí (`RouteError` salvo en un 4xx, que sigue diciendo «Routine not found»), 2 opción A (sin construir B: el owner delegó la elección), 3 sí (sin la línea del mensaje crudo) |
| 2026-12-09 | Lote 2 (PDF `lote2-ui-pass-1.pdf`): OK para merge, push y despliegue, y la opción 1 para el salto de Nueva rutina (la caja de borradores debajo del formulario), en el lote 3 («Doy el OK, opción 1») |
| 2026-12-09 | Plan del lote 3 («Si soy el ok. 1A»): el plan, la opción A para las series del detalle (B no se construye) y, leído como OK general, las preguntas 2 (`RouteError` en el detalle), 3 (sin el mensaje crudo en Historial y el detalle) y 4 (la página siguiente 600 px antes). El PDF lo dice, para que pueda corregirlo |
| 2026-12-09 | Lote 3 (PDF `lote3-ui-pass-1.pdf`): OK para merge, push y despliegue («Doy el OK»). No corrigió la lectura de las preguntas 2–4 ni el orden del Resumen |
| 2026-12-09 | Plan del lote 4 («Si»): el plan entero y el texto del aviso de historial de Ejercicios, «Retry» → «Try again» (en español ya dice «Reintentar») |
| 2026-12-09 | Lote 4 (PDF `lote4-ui-pass-1.pdf`): OK para merge, push y despliegue («Doy el OK»). No objetó el espacio duro del Mes (fuera del plan) ni el diagnóstico corregido del Calendario. No aprueba las propuestas nuevas |
| 2026-12-09 | Plan del lote 5 («OK, los cuatro»): el plan entero y los cuatro puntos: «Updates» aparece cuando «Today» respondió (con su costo: espera los reintentos si solo fallan las lecturas de «Today»), sin la línea «Internal server error» en los errores de Mensajes, «Retry» → «Try again» en el menú de la campana y sin punto final en los títulos del vacío de Mensajes (en los dos idiomas) |
| 2026-12-09 | Lote 5 (PDF `lote5-ui-pass-1.pdf`): OK para merge, push y despliegue («Doy el OK»). No objetó el envoltorio del error de la conversación (fuera del plan). No aprueba las propuestas nuevas |
| 2026-12-09 | Plan del lote 6 («ok, elijo los recomendados»): el plan entero; Ajustes con `HeroSection` (el subtítulo se oculta en el teléfono); los seis textos de error nuevos; el pie del perfil público, opción (a), solo `/members`; @usuario y la fecha, opción (a): la propuesta 9 de componentes en un lote propio (no entra en el 6); Planes espera al plan. El opcional (propuesta 7) no tenía recomendación: no entra |
| 2026-12-09 | Lote 6 (PDF `lote6-ui-pass-1.pdf`): OK para merge, push y despliegue («Doy el OK»). No objetó las tres filas de carga de Lugares (decisión al medir: la carga normal a 0,0014 y el error a 0,020) ni el renglón de «Your plan» guardado también cuando la lectura falla. No aprueba las propuestas nuevas |
| 2026-12-09 | Plan del lote 7 («Sí, 1a 2a 3a 4a»): el plan entero; el pie legal con áreas de 44 en `LegalLinks` (también el layout público); la barra de fuerza con la marca de riesgo en «débil» y «regular» y tinta en «buena» y «fuerte»; el pie de Entrada llega con la página; Bienvenida con la lectura caída: `InlineError` con los títulos que ya existen y «Continue» desactivado hasta que la lectura responda. Sin textos nuevos. No aprueba las propuestas nuevas (textos 15–17, componentes 12, fuera de alcance 4) |
| 2026-12-09 | Lote 7 (PDF `lote7-ui-pass-1.pdf`): OK para merge, push y despliegue («Doy el OK»). No objetó el pie que espera también la comprobación de sesión (decisión al medir) ni las demás decisiones del lote. No aprueba las propuestas nuevas (fuera de alcance 5) |
| 2026-12-09 | Plan del lote 8 («Ok», a «¿Das el OK al plan del lote 8 con 1a, 2a y 3?»): el plan entero; Space Mono, opción (a): Consolas en Windows, Menlo en Mac y Courier New en el resto; Android, opción (a): caras sobre Roboto con sus medidas publicadas; el token `--font-mono` con `ui-monospace, monospace` al final |
| 2026-12-10 | Lote 8 (PDF `lote8-ui-pass-1.pdf`): OK para merge, push y despliegue, con los dos arreglos fuera del plan: el subrayado de las pestañas (`95174526`) y la cara de Oswald 500 medida sobre mayúsculas (`6dad9b41`) («Doy el OK», a «¿Das el OK al lote 8, con los dos arreglos fuera del plan?»). No aprueba las propuestas nuevas (componentes 13 y 14) |
| 2026-12-10 | Plan del lote 9 («Si», a «¿Das el OK al plan del lote 9 con 1a, 2b, 3 y 4?»): el plan entero (9.1 a 9.5); la acción del hero compacta en los dos idiomas (1a); el título con una oración por renglón y la preposición con la marca, enmendando §33.3 (2b); sin prefetch hacia la app desde el sitio (3); la barra dice «Start free» / «Empezá gratis», como el hero (4, propuesta de textos 18). Fuera de la pregunta: la propuesta de tokens 15 |
| 2026-12-10 | Lote 9 (PDF `lote9-ui-pass-1.pdf`): OK para merge, push y despliegue, con los dos arreglos fuera del plan: las secciones calculadas cuando la visita empieza abajo o salta (`74500dfc`) y el área del logo del menú abierto (`f04101b2`) («Si», a «¿Das el OK para mergear el lote 9 a `main` y pushear, con los dos arreglos fuera del plan?»). No objetó la diferencia sin explicar con la tecla Fin (0,0017 en `main`, 0,0249 en la rama a 390) ni el 90 del teléfono, por debajo del 95 de §33. No aprueba las propuestas nuevas (componentes 16 y lógica 6) |
| 2026-12-10 | Plan del lote 10 («OK, todas en (a)», a «¿Das el OK al plan del lote 10 con 1a 2a 3a 4a 5a 6a 7a 8a?»): el plan entero (10.1 a 10.5); Rangos con los seis paneles desde el principio (1a); la banda a 12 px con 4 px arriba (2a); los textos 7, 9, 11, 15 y 16 (3a); el número de Exercises en su renglón (4a); el nombre de las reacciones a la vista en el teléfono (5a); `InlineError` en «Your plan», con su costo cuando la lectura falla (6a); «How to install» abre su pregunta también con la navegación de Next (7a, lógica 6); Entrada sin reintentos (8a, lógica 5) |
| 2026-12-10 | Lote 10 (PDF `lote10-ui-pass-1.pdf`): OK para merge, push y despliegue («Doy el OK», a «¿Das el OK para mergear el lote 10 a `main` y hacer push?»). No objetó las dos decisiones al medir (Lugares carga con dos renglones; la línea de cifrado real en la carga de Nuevo mensaje) ni sus costos. No aprueba las propuestas nuevas (componentes 17 y 18) |
| 2026-12-11 | Plan del lote 11 («OK, todas en (a)», a «¿Das el OK al plan del lote 11 con las ocho decisiones en (a)?»): el plan entero (11.1 a 11.4); sentence case en los 65 títulos en inglés (1a); «Try again» / «Reintentar» en los cinco reintentos (2a); `SkipLink` en el shell y en el layout público (3a); `BackLink` en las cinco copias (4a); los avisos de un fallo pasan a `warning` con el triángulo, y la banda de conexión también (5a); `<main>` reserva el alto medido de la fila fija y las anclas pasan a `scroll-mt-6` (6a); una cara de reemplazo de mayúsculas para `type-button` (7a); la carga de Lugares con el alto de su vacío (8a) |
| 2026-12-11 | Lote 11 (PDF `lote11-ui-pass-1.pdf`): OK para merge, push y despliegue («Doy el OK», a «¿Doy el merge de la rama ui-pass-1 a main y hago push, que despliega en Vercel?»). No objetó los cinco arreglos al medir ni el costo de 8a (Lugares con la API caída, 0,0067 → 0,0119 a 390). No aprueba las propuestas nuevas (textos 20 y 21; componentes 22 a 24) |
| 2026-12-11 | Plan del lote 12 («Si», a «¿Das el OK al plan del lote 12, con las diez decisiones en (a), para construirlo en la rama ui-pass-1?»): el plan entero (12.1 a 12.5); el renglón de la serie pinta solo su borde de arriba (1a); la serie que no se guardó pasa a advertencia, la línea y el anillo, con una enmienda de §11.7 (2a); la semana de Inicio de borde a borde debajo de `sm` (3a); la calculadora con `InlineError`, `LoadingRows` y `EmptyModule` (4a); los cuatro errores de lectura con `InlineError`, sin el segundo «Back to routines» (5a); los textos 19 a 21, con «Your profile was not saved» y las siete frases en sentence case (6a); Volumen espera a Distribución muscular (7a); la línea del mes con dos renglones mientras carga en el teléfono (8a); la fuente de cuerpo sin cambio, la propuesta cerrada con la medición (9a); `docs/` fuera de la hoja de la app (10a). Tres textos nuevos. Fuera: textos 14 y 17, componente 26 y lógica 1, 3, 7 y 8 |
| 2026-12-12 | Lote 12 (PDF `lote12-ui-pass-1.pdf`): OK para merge, push y despliegue («OK, todas en (a)», a «¿Hago el merge de la rama ui-pass-1 a main y el push, que despliega en Vercel?»). «Todas en (a)», tomado como el paso siguiente: el lote 13 con las propuestas que quedan, cada una en su (a), con su plan antes |
| 2026-12-12 | Plan del lote 13 («Doy el OK», a «¿Das el OK al plan del lote 13 con las nueve en (a), las cuatro de lógica incluidas, para construirlo en la rama `ui-pass-1`?»): el plan entero (13.1 a 13.3); la tira de días en dos renglones debajo de `lg` (1a); los errores de Entrada que la app no conoce con el texto genérico traducido (2a); la banda de la sesión activa desde el primer cuadro con la cookie de LIVE-30 (3a); la línea del mes como está (4a); una sesión terminada pasa a Historial (5a, lógica 1); Login conserva el código del proveedor (6a, lógica 9); borrar las sesiones de prueba de la base local (7a, lógica 3); la barra pública sin «Sign in» ni «Join» para quien tiene sesión (8a, lógica 7); «Try again» de editar una rutina vuelve a leer (9a, lógica 8) |
| 2026-12-12 | Lote 13 (PDF `lote13-ui-pass-1.pdf`): OK para merge, push y despliegue («Sí, mergeá», a «¿Das el OK para mergear `ui-pass-1` a `main` y hacer push, que despliega en Vercel?») |
| 2026-12-12 | Plan del lote 14 («OK, todas en (a)», a «¿Das el OK al plan del lote 14, con las tres decisiones en (a), para construirlo en la rama ui-pass-1?»): el plan entero (14.1 a 14.3); restablecer con la contraseña actual dice «Elige una contraseña distinta de la actual.» / «Choose a password different from your current one.» (1a, texto nuevo); el detalle de Historial espera la primera respuesta del resumen y de las correcciones y aparece una vez (2a); un 429 del proveedor dice «Demasiados intentos» en Login, registro y recuperar (3a, lógica 10) |
| 2026-12-12 | Lote 14 (PDF `lote14-ui-pass-1.pdf`): OK para merge, push y despliegue («Sí, mergeá», a «¿Das el OK para mergear `ui-pass-1` a `main` y hacer push, que despliega en Vercel?») |
| 2026-12-12 | Plan del lote 15 («OK, todas en (a)», a «¿Das el OK al plan del lote 15 con las nueve decisiones en (a)?»): el plan entero; cada página aparece una vez: el layout público guarda la primera pantalla y Búsqueda, Logros y el perfil de otro miembro esperan su primera respuesta (1a); la rutina compartida con su carga mientras se sabe si hay sesión (2a); la etiqueta del día con «…», el botón del perfil en dos renglones y el enlace del dueño a 44 (3a); el encabezado del perfil de otro miembro con los botones en su renglón cuando no entran, y sus estados como el perfil público (4a); sin el texto crudo del servidor, con el texto 25 (5a); «Siguiente» y «Compare {name}» (6a, texto 23); los 26 en sentence case (7a, texto 24); el masthead en las páginas legales y de consumo, el layout público a 16 px, «← All messages» arriba y un `h1` mientras cargan (8a); el anillo del mes y los siete enlaces subrayados con una clase compartida (9a). Tres textos nuevos. Fuera: componente 29 y lógica 11 y 12 |
| 2026-12-12 | Lote 15 (PDF `lote15-ui-pass-1.pdf`): OK para merge, push y despliegue («Si», a «¿Das el OK para mergear `ui-pass-1` a `main` y hacer push, que despliega en Vercel?») |
| 2026-12-13 | Plan del lote 16 («OK, lo recomendado», a «¿Das el OK al lote 16 con lo recomendado: todas en (a), salvo la 8 en (b)?»): el plan entero (16.1 a 16.3); la página de error del sitio dice su descripción, nunca el texto del error (1a); el adjunto de entrenamiento con las cifras y los récords del resumen de Historial y los ejercicios debajo (2a); `font-display: optional` en las fuentes de las dos raíces (3a); `navigator.onLine` solo en el navegador (4a); un pedido que falla sin un código que la app conozca dice solo su título, o la frase que ya tenía su lugar (5a); los metadatos en el `<head>` para cualquiera (6a); `prefetch={false}` en la marca del layout público y en los siete enlaces de Precios a la app (7a); los enlaces a las cinco páginas legales sin precarga, estén donde estén (8b); `AppLink` en los tres archivos de la app, y la prueba de las dos raíces y el e2e que cuentan los paquetes y los trozos de cada raíz (9a) |
| 2026-12-13 | Lote 16 (PDF `lote16-ui-pass-1.pdf`): OK para traer `main`, merge, push y despliegue («OK, a main», a «¿Das el OK para traer `main` a la rama, mergear `ui-pass-1` a `main` y hacer push (Vercel despliega)?») |
| 2026-12-18 | Plan del lote 17 («OK, 1a y 2a», a «¿Das el OK al lote 17 con lo recomendado, 1a y 2a?»): el plan entero (17.1 y 17.2); una foto que no se guardó dice solo su título, y sin sesión «Tu sesión terminó. Inicia sesión de nuevo para cambiar tu foto.» / «Your session has ended. Sign in again to change your photo.» (1a, texto nuevo en español); un rechazo y la sesión terminada no se reintentan (2a) |
| 2026-12-18 | Lote 17 (PDF `lote17-ui-pass-1.pdf`): OK para merge, push y despliegue («OK, a main», a «¿Das el OK para mergear `ui-pass-1` a `main` y hacer push (Vercel despliega)?») |
| 2026-12-18 | Plan del lote 18 («OK, 1a y 2a», a «¿Das el OK al lote 18 con lo recomendado, 1a y 2a, o cerramos la pasada acá?»): el plan entero (18.1); los avisos nunca pasan del ancho de la pantalla menos sus márgenes (1a); el foco vuelve a «Cambiar foto» cuando termina la subida, si se había perdido (2a) |
| 2026-12-19 | Lote 18 (PDF `lote18-ui-pass-1.pdf`): OK para merge, push y despliegue («OK, a main», a «¿Das el OK para mergear `ui-pass-1` a `main` y hacer push (Vercel despliega)?») |

## Mediciones

| Fecha | Pantalla | Build | Métrica | Valor |
| --- | --- | --- | --- | --- |
| 2026-12-08 | todas (37 + vivo) | dev | contraste AA / texto < 12 px | 0 / 0 |
| 2026-12-08 | todas | dev | errores de consola (lleno) | 0 |
| 2026-12-08 | progress-workouts | dev | desborde horizontal (largo) | 221 px @390, 144 @768 |
| 2026-12-08 | vivo / Inicio / Entrenar | dev | objetivos < 44 px @390 | 7 / 8 / 1 |
| 2026-12-08 | Ejercicios / Actividad / Ajustes | dev | objetivos < 44 px @390 | 81 / 109 / 39 |
| 2026-12-08 | Ejercicios / Ajustes › Privacidad / Ajustes / Perfil | dev | alto de main @390 | 8.129 / 6.811 / 5.854 / 5.060 px |

Lote 0, build de producción; «antes» = `dc569c24` construido igual
(`capturas/before-prod`), «después» = la rama (`capturas/lote0`):

| Fecha | Pantalla | Build | Métrica | Antes → después |
| --- | --- | --- | --- | --- |
| 2026-12-08 | 37 pantallas, 390 oscuro | prod | controles < 44 px (sonda táctil) | 448 → 106 |
| 2026-12-08 | 37 pantallas, 390 oscuro | prod | pantallas sin ninguno | 7 → 14 |
| 2026-12-08 | Actividad / Ejercicios / Ajustes | prod | controles < 44 px @390 | 109 / 81 / 36 → 8 / 0 / 2 |
| 2026-12-08 | 37 pantallas, 375 y 390, ambos temas | prod | controles < 44 px | — → 106 en los cuatro |
| 2026-12-08 | todas, 375–1440 | prod | desborde horizontal | solo progress-workouts largo (236 @375, 221 @390, 144 @768), sin cambio |
| 2026-12-08 | todas | prod | contraste AA / texto < 12 px / consola | 0 / 0 / 0, sin cambio |
| 2026-12-08 | 14 rutas × 390/1440 | prod | teclado: paradas / sin anillo / tapado | 784 / 1 (fechas de Historial) / 0, mismo orden |
| 2026-12-08 | 15 rutas × 390/1440 × 3 modos | prod | CLS ≥ 0,1 / peor | 5–6 / 0,229 → 5–6 / 0,229 (ver nota) |
| 2026-12-08 | landing | prod | Lighthouse teléfono / escritorio / a11y / BP / SEO | 66–68 / 95–97 / 100 / 100 / 58–66 (base para el lote 8) |
| 2026-12-08 | app y landing | prod | CSS del área táctil | +825 B, ~+110 B gzip por hoja |
| 2026-12-08 | — | — | tests / lint / typecheck / build | 1.410/1.410, verdes, OK |
| 2026-12-08 | todas | prod | sweep completo inglés / español | 712/712 (14,6 min) / 712/712 (13,9 min), 3 workers |
| 2026-12-08 | 15 rutas × 390/1440 | prod | CLS con scroll, peor | 0,090 → 0,090 (Historial) |
| 2026-12-08 | /login, producción | Vercel | área táctil del botón @390 / @1440; consola | 316×44 / sin área; 0 errores |
| 2026-12-08 | landing, producción | Vercel | Lighthouse teléfono / escritorio | 82 / 99 · a11y 100 · BP 100 · SEO 92 / 100 · LCP 3,35 s / 0,72 s · CLS 0 |

Nota CLS: el único caso que sube es Progreso @1440 normal (0,058 → 0,116);
6 repeticiones de cada build dan 0,058 o 0,116 (antes 4 y 2, después 2 y 4): depende de si dos
lecturas llegan en el mismo cuadro. No es del lote.

CLS con scroll (, 15 rutas × 390/1440): 28 de 30 en
0; Historial 0,090 @390 y 0,064 @1440, idéntico antes (3 repeticiones):
«Load more» baja al llegar filas nuevas (lote 3).

CLS que ya estaba (para el lote de cada pantalla): Progreso 0,11–0,23 @390;
perfil público 0,12 @390 (el pie); Perfil con error 0,14 @390; Historial
~0,08 @1440; Inicio 0,06; Entrenar 0,03; Historial › detalle 0,03.

Lote 1, build de producción; «antes» = las capturas del lote 0 (`main`
después del lote 0, misma build), el vivo de antes = la auditoría (dev):

| Fecha | Pantalla | Build | Métrica | Antes → después |
| --- | --- | --- | --- | --- |
| 2026-12-08 | Inicio 390 / 1440 | prod | CLS normal, peor de 3 | 0,062 / 0,012 → 0,0001 / 0 |
| 2026-12-08 | Inicio 390 | prod | CLS fuente 3 s tarde | 0,062 → 0,0002 |
| 2026-12-08 | Inicio opción B 390 / 1440 | prod | CLS normal | — → 0 / 0 |
| 2026-12-08 | Entrenar 390 / 1440 | prod | CLS normal | 0,034 / 0,033 → 0,0001 / 0,0001 |
| 2026-12-08 | Entrenar 390 | prod | CLS con la API en 500 | 0,034 → 0 |
| 2026-12-08 | Vivo 390 / 1440 | prod | CLS normal / con la lectura en 500 | — → 0,0003 / 0,0004 · 0,109 / 0,043 |
| 2026-12-08 | Inicio, Entrenar, vivo | prod | CLS con scroll | 0 → 0 |
| 2026-12-08 | Inicio, 375 y 390, ambos temas | prod | controles < 44 px | 20 → 0 |
| 2026-12-08 | Vivo 390 | prod | controles < 44 px | 7 (dev) → 3 (casillas de serie, área 42–43) |
| 2026-12-08 | Inicio, Inicio B, Entrenar, vivo | prod | capturas 375–1440, 6 estados | 145/145 |
| 2026-12-08 | las mismas | prod | desborde / contraste AA / texto < 12 px / consola | 0 / 0 / 0 / solo los 500/503 forzados |
| 2026-12-08 | Inicio, Entrenar, vivo × 390/1440 | prod | teclado: paradas / sin anillo / tapado | 28 c/u / 0 / 0, igual que el lote 0 |
| 2026-12-08 | cargas de Inicio A, B y Entrenar | prod | animaciones con movimiento reducido | 0 (sin él: pulso de 1,6 s) |
| 2026-12-08 | todas | prod | sweep completo inglés / español | 700/712 + 24/24 al corregir el selector, en los dos |
| 2026-12-08 | — | — | tests / lint / typecheck | 1.410/1.410, verdes |

Lote 1 con las elecciones del owner (build de producción, `25371e98`):

| Fecha | Pantalla | Build | Métrica | Antes → después |
| --- | --- | --- | --- | --- |
| 2026-12-08 | Vivo 390 / 1440 | prod | CLS con la lectura en 500, peor de 3 | 0,109 / 0,043 → 0,0003 / 0,0004 |
| 2026-12-08 | Vivo 390 / 1440 | prod | CLS normal / fuente tarde / scroll | ≤ 0,0005 / ≤ 0,0004 / 0 |
| 2026-12-08 | Vivo, 320–1440, 7 estados | prod | capturas / desborde / contraste AA / texto < 12 px / consola | 49/49 / 0 / 0 / 0 / solo los 503 forzados |
| 2026-12-08 | Vivo sin actualizar, español, 320–1440 | prod | capturas | 15/15, el aviso entero en una línea o apilado |
| 2026-12-08 | Vivo sin actualizar 390 / 1440 | prod | «Reintentar»: Tab llega / anillo / Enter relee | sí / sí / sí |
| 2026-12-08 | Vivo 390 / 1440 | prod | teclado: paradas / sin anillo / tapado | 28 / 0 / 0 |
| 2026-12-08 | Inicio 390 / 1440, solo esqueleto | prod | CLS normal / fuente tarde / API en 500 / scroll | 0 / ≤ 0,0003 / 0 / 0 |
| 2026-12-08 | — | — | `npm run verify` | 1.410/1.410, build OK |
| 2026-12-08 | todas | prod | sweep completo inglés / español | 712/712 (13,8 min) / 712/712 (13,7 min), 3 workers |
| 2026-12-08 | /login, producción | Vercel | hoja servida / consola | `faebcbb1…`, la de la build local / 0 errores |

Lote 2, build de producción de la rama; «antes» = `lote2-antes` (`main`
`47541ad9`, misma build) y, para el CLS de Rutinas y el detalle, el lote 0:

| Fecha | Pantalla | Build | Métrica | Antes → después |
| --- | --- | --- | --- | --- |
| 2026-12-08 | Rutinas, detalle, nueva, editar; 5 estados | prod | capturas | 72 (390/768/1440) → 120 (375–1440) |
| 2026-12-08 | las mismas | prod | desborde / contraste AA / texto < 12 px | 0 / 0 / 0 → 0 / 0 / 0 |
| 2026-12-08 | las mismas | prod | consola fuera del error forzado | 0 → 0 |
| 2026-12-08 | las mismas, 390 | prod | controles < 44 px (sonda vieja / corregida) | 32 / — → — / 0 (los 32 eran botones desactivados) |
| 2026-12-08 | Vivo 375 y 390, ambos temas | prod | controles < 44 px | 3 (casillas, 42–43) → 0 |
| 2026-12-08 | Asistente: editar paso 1 y 3, nueva paso 1 × 390/768/1280 | prod | paradas de Tab con el centro tapado | hasta 62 de 238 → 0 en los 9 casos |
| 2026-12-08 | Rutinas 390 / 1440 | prod | CLS normal / fuente tarde / error / scroll | ≤ 0,0004 → ≤ 0,0004, sin cambio |
| 2026-12-08 | Detalle 390 / 1440 | prod | CLS normal / fuente tarde / error / scroll | ≤ 0,0014 → ≤ 0,0007 |
| 2026-12-08 | Editar 390 / 1440 | prod | CLS normal / fuente tarde / error / scroll | — → ≤ 0,0035 |
| 2026-12-08 | Nueva rutina 390 / 1440 | prod | CLS normal / fuente tarde / error / scroll | — → 0,086 / 0,086 / 0,117 / 0 · 0,040 / 0,040 / 0,054 / 0 (de `main`, ver propuestas) |
| 2026-12-08 | Rutinas, detalle, nueva, editar × 390/1440 | prod | teclado: sin anillo / tapado (`focus.spec`) | 0 / 0 |
| 2026-12-08 | Detalle 390 | prod | foco al cerrar «Send in a message» | `body` → «Routine actions» con anillo |
| 2026-12-08 | — | — | `npm run verify` | 1.410/1.410, build OK |
| 2026-12-08 | rutinas, sesión e interacción | prod | sweep acotado inglés / español | 143/143 (4,6 min) / 143/143 (4,6 min), 2 workers |

Movimiento reducido: el lote no agrega animaciones. Lighthouse no se corrió:
las cuatro pantallas piden sesión y nada del lote llega a la hoja de la
landing.

| Fecha | Pantalla | Build | Métrica | Valor |
| --- | --- | --- | --- | --- |
| 2026-12-09 | /login, producción (`baa03b7d`) | Vercel | hojas servidas / consola | `75d32981…` y `bdb99c88…`, las de la build local / 0 errores |

Base del lote 3 (`lote3-antes`, build de producción de `main` `baa03b7d`):

| Fecha | Pantalla | Build | Métrica | Valor |
| --- | --- | --- | --- | --- |
| 2026-12-09 | Historial, detalle, Progreso (5 pestañas); 5 estados × 390/768/1440 | prod | desborde | solo Entrenamientos largo: 221 @390, 144 @768 |
| 2026-12-09 | las mismas | prod | contraste AA / texto < 12 px / consola (lleno) | 0 / 0 / 0 |
| 2026-12-09 | Historial / detalle / Fuerza, 390 | prod | controles < 44 px | 1 (Apply, tapado: panel cerrado) / 5 (filas de 43) / 4 |
| 2026-12-09 | Historial 390 | prod | paradas de Tab invisibles (filtros cerrados) | 13 |
| 2026-12-09 | Historial 390 / 1440 | prod | paradas sin anillo | 2 / 1 (ícono del calendario) |
| 2026-12-09 | detalle 390 | prod | alto de main | 3.122 px (17 series) |
| 2026-12-09 | Progreso › Resumen 390 / 1440 | prod | CLS normal | 0,229 / 0,118 |
| 2026-12-09 | Historial 390 / 1440 | prod | CLS normal / scroll | 0,060 / 0,106 · 0,068 / 0,071 |
| 2026-12-09 | Fuerza / Carga / Entrenamientos 390 | prod | CLS con la API en 500 | 0,158 / 0,105 / 0,032 |
| 2026-12-09 | detalle 390 | prod | CLS normal | 0,027 |
| 2026-12-09 | Cuerpo, Carga y las demás | prod | CLS normal / scroll | ≤ 0,011 / 0 |

Lote 3 en la rama (`lote3-despues`, build de producción de `ui-pass-1`):

| Fecha | Pantalla | Build | Métrica | Valor |
| --- | --- | --- | --- | --- |
| 2026-12-09 | 9 pantallas (las 8 + Nueva rutina); 5 estados × 375/390/768/1280/1440 | prod | capturas | 270/270 (10,9 min, 2 workers) |
| 2026-12-09 | las mismas | prod | desborde / contraste AA / texto < 12 px | 0 / 0 / 0 |
| 2026-12-09 | las mismas, 375 y 390 | prod | controles < 44 px | 0 (antes 10 a 390) |
| 2026-12-09 | Historial 390 / 1440 | prod | paradas de Tab invisibles / sin anillo | 0 / 0 (antes 13 / 2) |
| 2026-12-09 | 9 pantallas × 390/1440 | prod | teclado: sin anillo / tapados | 0 / 0 (las «(body)» son el fin del ciclo) |
| 2026-12-09 | detalle 390 | prod | alto de main | 1.840 px (antes 3.122) |
| 2026-12-09 | Progreso › Resumen 390 / 1440 | prod | CLS normal / fuente tardía | 0,0001 / 0,0003 · 0,0002 / 0,0004 |
| 2026-12-09 | Historial 1440 | prod | CLS normal / error / fuente tardía | 0 / 0,0001 / 0,0007 |
| 2026-12-09 | Historial 390 | prod | CLS fuente tardía | 0,062 (igual: las filas se reacomodan con la fuente) |
| 2026-12-09 | Historial 390 / 1440 | prod | CLS scroll | 0 / 0,048 (con el margen medido contra `<main>`; sin eso, igual que antes) |
| 2026-12-09 | Nueva rutina 390 / 1440 | prod | CLS normal / error | 0,0003 / 0,0002 · 0 / 0,0001 |
| 2026-12-09 | detalle, Fuerza, Carga, Entrenamientos, Cuerpo, sesión | prod | CLS 4 modos | iguales a la base (± 0,001) |
| 2026-12-09 | la rama | local | lint / typecheck / tests | verdes / verdes / 1.410/1.410 |
| 2026-12-09 | todas | prod | sweep completo inglés / español | 712/712 (13,4 min) / 712/712 (13,5 min), 3 workers |
| 2026-12-09 | /login, producción (`a9f09f7f`) | Vercel | hojas servidas / consola | `e2da34d6…` y `bdb99c88…`, las de la build local / 0 errores |

Base del lote 4 (`lote4-antes`, build de producción con el código de `main`
`a9f09f7f`):

| Fecha | Pantalla | Build | Métrica | Valor |
| --- | --- | --- | --- | --- |
| 2026-12-09 | Ejercicios, detalle de ejercicio, Calendario; 5 estados × 375/390/768/1280/1440 | prod | capturas | 90/90 (3,8 min) |
| 2026-12-09 | las mismas | prod | desborde / contraste AA / texto < 12 px / consola | 0 / 0 / 0 / solo 500 forzados |
| 2026-12-09 | Ejercicios / detalle / Calendario, 390 | prod | controles < 44 px | 0 / 2 (volver, la rutina) / 10 (títulos de cada entrada) |
| 2026-12-09 | detalle, español largo, 375 | prod | enlaces tapados | 3 «Abrir resumen de la sesión» (el área de «Enviar en un mensaje») |
| 2026-12-09 | Ejercicios / detalle / Calendario, 390 | prod | alto de main | 8.129 (10.601 en español largo) / 3.622 / 1.649 px |
| 2026-12-09 | Ejercicios 390 / 1440 | prod | CLS normal / fuente tardía | 0,045 / 0,045 · 0,0006 / 0,0006 |
| 2026-12-09 | Calendario 390 / 1440 | prod | CLS normal / fuente tardía | 0,032 / 0,032 · 0 / 0 |
| 2026-12-09 | detalle 390 / 1440 | prod | CLS 4 modos | 0 / 0 |
| 2026-12-09 | las tres, error y scroll | prod | CLS | ≤ 0,0001 |
| 2026-12-09 | las tres × 390/1440 | prod | teclado: sin anillo / tapados | 0 / 0 |
| 2026-12-09 | detalle | prod | h1 cargando | ninguno (tres bloques, sin volver ni `aria-busy`) |
| 2026-12-09 | Calendario 390, navegador | prod | controles de la semana | bajan 56 px entre «This week» y «Next week» |
| 2026-12-09 | detalle 320, español, navegador | prod | toque en «Abrir resumen de la sesión» | abre «Enviar el récord…» |
| 2026-12-09 | Calendario 390, navegador | prod | área de «This week» | 44 px, sin vecino encima (el hallazgo del lote 0 ya no ocurre) |

Lote 4 en la rama (`lote4-despues`, build de producción de `ui-pass-1`
`b2983e00`):

| Fecha | Pantalla | Build | Métrica | Valor |
| --- | --- | --- | --- | --- |
| 2026-12-09 | Ejercicios, detalle de ejercicio, Calendario; 5 estados × 375/390/768/1280/1440 | prod | capturas | 90/90 |
| 2026-12-09 | las mismas | prod | desborde / contraste AA / texto < 12 px / consola | 0 / 0 / 0 / solo 500 forzados |
| 2026-12-09 | Ejercicios / detalle / Calendario, 390 | prod | controles < 44 px | 0 / 0 / 0 (antes 0 / 2 / 10) |
| 2026-12-09 | detalle / Calendario, las 90 capturas | prod | controles < 44 px (desde 768, por diseño) | 525 / 615 (antes 545 / 661) |
| 2026-12-09 | Ejercicios 390 / 1440 | prod | CLS normal / fuente tardía | 0,0040 / 0,0037 · 0,0007 / 0,0006 |
| 2026-12-09 | Calendario 390 / 1440 | prod | CLS normal / fuente tardía | 0 / 0 · 0 / 0 |
| 2026-12-09 | detalle 390 / 1440 | prod | CLS 4 modos | 0 / 0 |
| 2026-12-09 | las tres, error y scroll | prod | CLS | ≤ 0,0005 (Ejercicios con error a 390: 0,0001 → 0,0005) |
| 2026-12-09 | las tres × 390/1440 | prod | teclado: sin anillo / tapados / fuera de vista | 0 / 0 / 0 (28 paradas c/u, como la base) |
| 2026-12-09 | Ejercicios 390, solo el historial en 500, navegador | prod | filas / aviso / lecturas del historial | 0,76 s, sin fechas / 7,9 s / 4 |
| 2026-12-09 | Ejercicios 390 | prod | «Try again»: dibujo / área | 53×21 / 53×44 |
| 2026-12-09 | detalle, español 320 y 375, inglés 390 | prod | enlaces tapados (6 por pantalla) | 0 / 0 / 0; partidos, a 46 px de renglón a renglón |
| 2026-12-09 | detalle 390 | prod | volver y la rutina | área de 44, sin tapar |
| 2026-12-09 | detalle cargando, 390 | prod | estado / h1 / volver | uno («Loading exercise», `aria-busy`) / ninguno / a 80 px cargando y cargado |
| 2026-12-09 | Calendario 390, navegador | prod | controles en seis cambios de semana | quietos |
| 2026-12-09 | Calendario 390 | prod | toques tapados | 0 de 10 títulos, 0 de 4 botones |
| 2026-12-09 | las tres, 390 | prod | movimiento reducido | 9/9 casos, 0 controles chicos |
| 2026-12-09 | la rama | local | `npm run verify` | 1.410/1.410, build OK |
| 2026-12-09 | las tres, Progreso › Fuerza e interacción | prod | sweep acotado inglés / español | 157/157 (4,8 min) / 157/157 (4,9 min), 2 workers |

Movimiento reducido: el lote no agrega animaciones. Lighthouse no se corrió:
las tres pantallas piden sesión y nada del lote llega a la hoja de la
landing.

| Fecha | Pantalla | Build | Métrica | Valor |
| --- | --- | --- | --- | --- |
| 2026-12-09 | /login, producción (`5596ca29`) | Vercel | hojas servidas / consola | `7097d4f8…` (con `max-md:gap-y-8`) y `bdb99c88…`, las de la build local / 0 errores |

Base del lote 5 (`lote5-antes`, build de producción con el código de `main`
`5596ca29`):

| Fecha | Pantalla | Build | Métrica | Valor |
| --- | --- | --- | --- | --- |
| 2026-12-09 | Actividad (Following y Yours), Notificaciones, Mensajes, conversación; 5 estados × 375/390/768/1280/1440 | prod | capturas | 150/150 (5,7 min) |
| 2026-12-09 | las mismas | prod | desborde / contraste AA / texto < 12 px / consola | 0 / 0 / 0 / solo 500 forzados |
| 2026-12-09 | Following / Yours / Notificaciones / Mensajes / conversación, 390 | prod | controles < 44 px | 0 / 0 / 0 / 0 / 1 («All messages», 95×21) |
| 2026-12-09 | las mismas, 390 | prod | alto de main | 3.991 / 4.695 / 1.118 / 731 / 753 px |
| 2026-12-09 | Notificaciones 390 / 1440 | prod | CLS normal / fuente tardía / error | 0,066 / 0,066 / 0,0115 · 0,0090 / 0,0032 / 0,0032 |
| 2026-12-09 | conversación 390 / 1440 | prod | CLS normal / fuente tardía | 0,0070 / 0,0071 · 0 / 0 |
| 2026-12-09 | Yours 390 / 1440 | prod | CLS normal / fuente tardía / error | 0,0008 / 0,0020 / 0,0011 · 0,0001 / 0,0002 / 0,0001 |
| 2026-12-09 | Following, Mensajes | prod | CLS 4 modos | ≤ 0,0001 |
| 2026-12-09 | las cinco, scroll | prod | CLS | 0 |
| 2026-12-09 | las cinco × 390/1440 | prod | teclado: sin anillo / tapados / fuera de vista | 0 / 0 / 0 (28 paradas c/u) |
| 2026-12-09 | conversación | prod | h1 cargando | ninguno (tres bloques, sin volver ni cabecera) |
| 2026-12-09 | Notificaciones 390 / 1440, navegador | prod | «Today»: bloque cargando / fila cargada | 48 / 114 px · 48 / 60 px |
| 2026-12-09 | Notificaciones 390, tres cargas en frío | prod | lecturas de «Today» / de «Updates» terminadas | 0,40–0,42 s / 0,40–0,47 s |
| 2026-12-09 | conversación 390 con toque, dos sondas | prod | CLS | 0 / 0 |

Lote 5 en la rama (`lote5-despues`, build de producción de `ui-pass-1`
`d1c96d0a`):

| Fecha | Pantalla | Build | Métrica | Valor |
| --- | --- | --- | --- | --- |
| 2026-12-09 | Actividad (Following y Yours), Notificaciones, Mensajes, conversación; 5 estados × 375/390/768/1280/1440 | prod | capturas | 150/150 |
| 2026-12-09 | las mismas | prod | desborde / contraste AA / texto < 12 px / consola | 0 / 0 / 0 / solo 500 forzados |
| 2026-12-09 | Following / Yours / Notificaciones / Mensajes / conversación, 390 | prod | controles < 44 px | 0 / 0 / 0 / 0 / 0 (antes 0 / 0 / 0 / 0 / 1) |
| 2026-12-09 | las mismas, 390 | prod | alto de main | 3.991 / 4.695 / 1.118 / 731 / 753 px (iguales) |
| 2026-12-09 | Notificaciones 390 / 1440 | prod | CLS normal / fuente tardía / error | 0 / 0 / 0 · 0 / 0,0001 / 0 |
| 2026-12-09 | conversación 390 / 1440 | prod | CLS normal / fuente tardía / error | 0,0071 / 0,0070 / 0 · 0 / 0 / 0 |
| 2026-12-09 | Yours 390 / 1440 | prod | CLS normal / fuente tardía / error | 0,0011 / 0,0020 / 0,0011 · 0,0003 / 0,0002 / 0,0003 |
| 2026-12-09 | Following, Mensajes | prod | CLS 4 modos | ≤ 0,0001 |
| 2026-12-09 | las cinco, scroll | prod | CLS | 0 |
| 2026-12-09 | las cinco × 390/1440 | prod | teclado: sin anillo / tapados / fuera de vista | 0 / 0 / 0 (28 paradas c/u, como la base) |
| 2026-12-09 | conversación cargando, 390, navegador | prod | estado / h1 / volver | uno («Loading messages…», `aria-busy`) / ninguno / a 72 px cargando y cargado |
| 2026-12-09 | conversación y nuevo mensaje, 390, navegador | prod | volver: dibujo / toque a ±20 px | 95×21 / llega |
| 2026-12-09 | Notificaciones 390, cargas en frío, navegador | prod | «Updates» aparece: con entrenamiento / descanso / solo «Today» en 500 | 0,59 / 0,56 / 7,66 s; CLS 0 en las tres |
| 2026-12-09 | campana 1280, notificaciones en 500, navegador | prod | menú | «Try again», «See all notifications» |
| 2026-12-09 | conversación 390, cuatro cargas, navegador | prod | CLS por la fuente | 0,007 en 1 de 4 (la fila de «Leg day…», 88 → 76 px) |
| 2026-12-09 | las cinco, 390 | prod | movimiento reducido | 15/15 casos, 0 defectos |
| 2026-12-09 | las cinco, 390, español (vacío, error, carga) | prod | desborde / contraste / controles < 44 px | 0 / 0 / 0 (15/15) |
| 2026-12-09 | la rama | prod | `npm run verify` | 1.410/1.410, build OK |
| 2026-12-09 | las cinco, nuevo mensaje e interacción | prod | sweep acotado inglés / español | 143/143 (4,7 min) / 143/143 (4,5 min), 2 workers |

Movimiento reducido: el lote no agrega animaciones (las filas de carga usan
el pulso de los bloques que reemplazan, que se apaga). Lighthouse no se
corrió: las cinco pantallas piden sesión y nada del lote llega a la hoja de
la landing.

| Fecha | Pantalla | Build | Métrica | Valor |
| --- | --- | --- | --- | --- |
| 2026-12-09 | /login, producción (`eaa0be1b`) | Vercel | hojas servidas / consola | `9209ad65…` y `bdb99c88…`, las de la build local / 0 errores |

Base del lote 6 (`lote6-antes`, build de producción con el código de `main`
`eaa0be1b`; CLS 390 y 1440 en el orden normal / fuente tardía / error):

| Fecha | Pantalla | Build | Métrica | Valor |
| --- | --- | --- | --- | --- |
| 2026-12-09 | Perfil, perfil público, Ajustes (5 pestañas), Planes; 5 estados × 375/390/768/1280/1440 | prod | capturas | 240/240 (10 min); el perfil público, 30/30 otra vez con el arnés corregido |
| 2026-12-09 | las mismas | prod | desborde / contraste AA (arnés) / texto < 12 px / consola | 0 / 0 / 0 / solo 500 forzados |
| 2026-12-09 | Perfil / perfil público / Ajustes / Planes, 390 | prod | controles < 44 px | 25 (el rango, seguidores y seguidos, 21 «View session», «Log on Progress») / 6 (logo y pie del layout público) / 0 / 0 |
| 2026-12-09 | Perfil / público / Ajustes: Perfil, Entrenamiento, Privacidad, Notificaciones, Cuenta / Planes, 390 | prod | alto de main | 5.060 / 1.484 / 5.854, 1.149, 6.811, 2.174, 2.583 / 1.941 px |
| 2026-12-09 | perfil público 390 · 1440 | prod | CLS | 0,1208 / 0,1208 / 0,0306 · 0,0185 / 0,0185 / 0,0088 (el pie, al llegar el contenido) |
| 2026-12-09 | Perfil 390 · 1440 | prod | CLS | 0,0002 / 0,0004 / 0,1436 · 0,0001 / 0,0004 / 0,0004 |
| 2026-12-09 | Planes 390 · 1440 | prod | CLS | 0,0184 / 0,0185 / 0,0185 · 0,0071 / 0,0072 / 0,0072 |
| 2026-12-09 | Ajustes › Cuenta 390 · 1440 | prod | CLS | 0,0130 / 0,0130 / 0,0130 · 0,0067 / 0,0068 / 0,0068 |
| 2026-12-09 | Ajustes › Entrenamiento 390 · 1440 | prod | CLS | 0,0146 / 0,0155 / 0,0031 · 0,0117 / 0,0126 / 0,0035 |
| 2026-12-09 | Ajustes › Notificaciones 390 · 1440 | prod | CLS | 0,0053 / 0,0052 / 0 · 0,0038 / 0,0038 / 0,0001 |
| 2026-12-09 | Ajustes › Perfil y Privacidad | prod | CLS 4 modos | ≤ 0,0001 |
| 2026-12-09 | las ocho, scroll | prod | CLS | 0 |
| 2026-12-09 | las ocho × 390/1440 | prod | teclado: sin anillo / tapados / fuera de vista | 3 / 0 / 0 (28 paradas c/u; los tres campos de hora de Notificaciones a 390; los «(body)» del fin del ciclo no cuentan) |
| 2026-12-09 | Perfil 390, sonda con la API en 500 | prod | qué salta | la vista llega a 1,5 s, antes que las fuentes; @usuario y la fecha van en dos renglones con la fuente de reemplazo y en uno con Space Mono: todo sube 24 px |
| 2026-12-09 | perfil público 390, sonda | prod | qué salta | a 0,4 s el contenido empuja el pie fuera de la pantalla (el documento pasa de 844 a 1.653 px) |
| 2026-12-09 | perfil público, Lighthouse teléfono (2 corridas) | prod | rendimiento / a11y / BP / SEO | 53–57 / 95 / 100 / 90 · LCP 9,4–9,7 s · CLS 0–0,001 · TBT 740–1.000 ms |
| 2026-12-09 | perfil público, Lighthouse | prod | qué falla | contraste: @usuario, la fecha y seguidores (`text-ink-3`, #8f8c85) sobre el marco del rango (#3d2e39), 3,79:1; SEO: «sin meta description» (el HTML la tiene; Next la transmite en el body salvo a los bots) |

Lote 6 en la rama (`lote6-despues`, build de producción de `ui-pass-1`
`459f12ab`; CLS 390 y 1440 en el orden normal / fuente tardía / error):

| Fecha | Pantalla | Build | Métrica | Valor |
| --- | --- | --- | --- | --- |
| 2026-12-09 | las ocho; 5 estados × 375/390/768/1280/1440 | prod | capturas | 240/240 |
| 2026-12-09 | las mismas | prod | desborde / contraste AA (arnés) / texto < 12 px / consola | 0 / 0 / 0 / solo 500 forzados |
| 2026-12-09 | Perfil / perfil público / Ajustes / Planes, 390 | prod | controles < 44 px | 0 / 6 (layout público, lote 8) / 0 / 0 (antes 25 / 6 / 0 / 0) |
| 2026-12-09 | Ajustes › Notificaciones con error, 768–1440 | prod | controles < 44 px | uno más: el «Try again» de `InlineError` (95×36; 44 en el teléfono) |
| 2026-12-09 | Perfil / público / Ajustes: Perfil, Entrenamiento, Privacidad, Notificaciones, Cuenta / Planes, 390 | prod | alto de main | 5.060 / 1.484 / 5.806, 1.101, 6.763, 2.126, 2.535 / 1.941 px (Ajustes −48: el subtítulo; 768 igual) |
| 2026-12-09 | perfil público 390 · 1440 | prod | CLS | 0,0004 / 0,0004 / 0 · 0,0003 / 0,0003 / 0 |
| 2026-12-09 | Perfil 390 · 1440 | prod | CLS | 0,0002 / 0,0004 / 0,1438 · 0,0001 / 0,0004 / 0,0003 (el error: la fuente, propuesta 9) |
| 2026-12-09 | Planes 390 · 1440 | prod | CLS | 0 / 0 / 0 · 0 / 0 / 0 |
| 2026-12-09 | Ajustes › Cuenta 390 · 1440 | prod | CLS | 0 / 0 / 0 · 0,0001 / 0,0001 / 0 |
| 2026-12-09 | Ajustes › Entrenamiento 390 · 1440 | prod | CLS | 0,0014 / 0,0022 / 0,0203 · 0,0046 / 0,0054 / 0,0163 |
| 2026-12-09 | Ajustes › Notificaciones 390 · 1440 | prod | CLS | 0 / 0 / 0 · 0,0001 / 0,0001 / 0,0001 |
| 2026-12-09 | Ajustes › Perfil y Privacidad | prod | CLS 4 modos | ≤ 0,0004 (Perfil a 390: la fuente en «First Name / Last Name», ahora dentro de la pantalla) |
| 2026-12-09 | las ocho, scroll | prod | CLS | 0 |
| 2026-12-09 | las ocho × 390/1440 | prod | teclado: sin anillo / tapados / fuera de vista | 0 / 0 / 0 (28 paradas c/u; los «(body)» del fin del ciclo no cuentan) |
| 2026-12-09 | encabezado con rango, 6 rangos × 3 estilos × 2 temas × 390/1440 | prod | contraste del texto contra el fondo dibujado (por píxel) | 6,15:1 el peor renglón (2.º percentil), 5,24:1 el peor píxel; el nombre ≥ 12,09:1 |
| 2026-12-09 | perfil público, Lighthouse teléfono (2 corridas) | prod | rendimiento / a11y / BP / SEO | 63 y 53 / 100 / 100 / 90 · LCP 4,8 y 9,1 s · CLS 0–0,001 · TBT 790–1.010 ms · 0 nodos de contraste |
| 2026-12-09 | Ajustes › Entrenamiento, Lugares cargando → cargado | prod | alto, 375–390 / 768 / 1280–1440 | 424 → 412 / 365 → 334 / 319 → 288 px con 3 filas (con 2: 363 → 412 / 304 → 334 / 258 → 288) |
| 2026-12-09 | Planes 390 (inglés y español) y 1440, sonda con el plan en 500 | prod | qué se ve / CLS | `InlineError` «Your plan could not be loaded» / «No se pudo cargar tu plan» con Reintentar / 0 |
| 2026-12-09 | Planes 390, cargas en frío, sonda | prod | Preguntas aparece | 0,93–0,97 s; con el plan en 500, 8,0 s |
| 2026-12-09 | Ajustes › Cuenta 390, sonda con el plan en 500 | prod | CLS | 0 (la primera versión de la rama, 0,0146) |
| 2026-12-09 | las ocho, 390 | prod | movimiento reducido (carga, vacío, error) | 24/24, 0 defectos; filas de carga sin animación (4–14 sin él) |
| 2026-12-09 | las ocho, 390, español (carga, vacío, error) | prod | desborde / contraste / controles < 44 px | 0 / 0 / solo los 6 del layout público (24/24) |
| 2026-12-09 | la rama | prod | `npm run verify` | 1.410/1.410, build OK |
| 2026-12-09 | todas las rutas e interacción | prod | sweep completo | 712/712 (17,5 min, 2 workers) |
| 2026-12-09 | las ocho e interacción | prod | sweep acotado español | 171/171 (5,3 min, 2 workers) |

Base del lote 7 (`lote7-antes`, build de producción con el código de `main`
`12cd9a63`; CLS 390 y 1440 en el orden normal / fuente tardía / error):

| Fecha | Pantalla | Build | Métrica | Valor |
| --- | --- | --- | --- | --- |
| 2026-12-09 | Login, registro, recuperar, restablecer (sin sesión y con el formulario), Bienvenida; 375/390/768/1280/1440 | prod | capturas | 105/105 (3,3 min): sin sesión en lleno y largo (español); Bienvenida en los 5 estados, pero la carga y el error se ven como el lleno (el arnés deja viva la lectura del perfil) |
| 2026-12-09 | las mismas | prod | desborde / contraste AA (arnés) / texto < 12 px / consola | 0 / 0 / 0 / solo 500 forzados |
| 2026-12-09 | Login / registro / recuperar / restablecer (los dos) / Bienvenida, 390 | prod | controles < 44 px | 7 (el logo 174×33, «Forgot password?» 119×37 y los 5 enlaces legales de 21 px) / 6 / 6 / 6 / 1 («Skip for now» 73×21) |
| 2026-12-09 | las mismas, 390 | prod | alto de main | 684 / 849 / 684 / 684 / 731 px |
| 2026-12-09 | registro 390 · 1440 | prod | CLS | 0,0241 / 0,0242 / 0,0242 · 0,0086 / 0,0086 / 0,0086 (el pie: a los 263 ms la página monta y lo empuja fuera de la pantalla) |
| 2026-12-09 | Bienvenida 390 · 1440 | prod | CLS | 0,0004 / 0,0001 / 0,0001 · 0,0425 / 0,0424 / 0,0424 (la columna: la carga va a la izquierda y el contenido centrado; React reusa el contenedor) |
| 2026-12-09 | Login, recuperar, restablecer (los dos) | prod | CLS, 4 modos, 390 y 1440 | 0 |
| 2026-12-09 | las seis, scroll | prod | CLS | 0 |
| 2026-12-09 | las seis × 390/1440 | prod | teclado: sin anillo / tapados / fuera de vista | 0 / 0 / 0 (25–27 paradas) |
| 2026-12-09 | Login, Lighthouse teléfono (2 corridas) | prod | rendimiento / a11y / BP / SEO | 76 y 67 / 100 / 100 / 92 · LCP 4,8 y 9,1 s (la descripción bajo el título) · CLS 0 · TBT 314–335 ms |
| 2026-12-09 | registro, Lighthouse teléfono (2 corridas) | prod | rendimiento / a11y / BP / SEO | 78 y 77 / 100 / 100 / 92 · LCP 4,3 y 4,7 s · CLS 0,019 · TBT 294–316 ms |
| 2026-12-09 | Login y registro, Lighthouse | prod | qué falla | SEO: el canonical apunta a la portada |

Lote 7 en la rama (`lote7-despues`, build de producción de `ui-pass-1`
`c70c7e4a`; CLS 390 y 1440 en el orden normal / fuente tardía / error):

| Fecha | Pantalla | Build | Métrica | Valor |
| --- | --- | --- | --- | --- |
| 2026-12-09 | las seis y el perfil público; 5 estados × 375/390/768/1280/1440 | prod | capturas | 135/135; en español 135/135; con movimiento reducido (Login, registro, Bienvenida y perfil público; lleno, carga y error; 390/1440) 24/24 |
| 2026-12-09 | las mismas, en los tres pases | prod | desborde / contraste AA (arnés) / texto < 12 px / consola | 0 / 0 / 0 / solo 500 forzados |
| 2026-12-09 | Login / registro / recuperar / restablecer (los dos) / Bienvenida, 375 y 390 | prod | controles < 44 px | 0 / 0 / 0 / 0 / 0 (antes, a 390, 7 / 6 / 6 / 6 / 1) |
| 2026-12-09 | perfil público, 375 y 390 | prod | controles < 44 px | 1: el logo del layout público, 28×35 (antes 6) |
| 2026-12-09 | Login / registro / recuperar / restablecer (los dos), 768–1440 | prod | controles < 44 px | iguales a la base (11 / 13 / 8 / 7 / 10); el área de 44 aplica bajo `md` |
| 2026-12-09 | Login / recuperar / restablecer (los dos) / registro / Bienvenida, 390 | prod | alto de main | 644 / 644 / 644 / 849 / 731 px (el pie crece 40 px) |
| 2026-12-09 | registro 390 · 1440 | prod | CLS | 0 / 0,0001 / 0,0001 · 0 / 0 / 0 (el 0,0001: «Terms» con la fuente) |
| 2026-12-09 | Bienvenida 390 · 1440 | prod | CLS | 0,0004 / 0,0004 / 0,0004 · 0 / 0,0001 / 0,0001 |
| 2026-12-09 | Login, recuperar, restablecer (los dos), 4 modos, 390 y 1440 | prod | CLS | 0 |
| 2026-12-09 | perfil público | prod | CLS | igual al lote 6 (0,0004 / 0,0003 normal y fuente tardía; 0 error) |
| 2026-12-09 | las siete, scroll | prod | CLS | 0 |
| 2026-12-09 | las siete × 390/1440 | prod | teclado: sin anillo / tapados / fuera de vista | 0 / 0 / 0 (9–27 paradas) |
| 2026-12-09 | Login, Lighthouse teléfono (2 corridas) | prod | rendimiento / a11y / BP / SEO | 76 y 79 / 100 / 100 / 92 · LCP 4,6 y 4,6 s · CLS 0 · TBT 240–320 ms |
| 2026-12-09 | registro, Lighthouse teléfono (3 corridas) | prod | rendimiento / a11y / BP / SEO | 70, 80 y 80 / 100 / 100 / 92 · LCP 6,3, 4,3 y 4,3 s · CLS 0 · TBT 267–329 ms |
| 2026-12-09 | sonda: registro que falla, 390 (claro, oscuro, español) | prod | marca / CLS sin input reciente | `warning` en lugar de carmesí / 0,11 (antes 0,12–0,13); el pedido sale 3 veces, antes y después |
| 2026-12-09 | sonda: Login y registro rechazados, 390 | prod | envíos / aviso | 3, a 0, 1 y 2 s / a los 2,4 s |
| 2026-12-09 | sonda: barra de fuerza, claro y oscuro | prod | color | débil y regular `warning-strong`; buena `ink-2`; fuerte `foreground` (antes débil `destructive`, fuerte `success-strong`) |
| 2026-12-09 | sonda: Login con «Account created», 390 | prod | CLS | 0 (antes 0,0056; 0,0158 en la primera build de la rama) |
| 2026-12-09 | sonda: vuelta de Google con la verificación retenida, 390 · 1440 | prod | alto del documento / CLS | 844 · 900 / 0,0002 · 0 (antes 1084 · 1171 / 0,035 · 0,0165) |
| 2026-12-09 | sonda: Bienvenida con el perfil retenido, 390 · 1440 | prod | carga con `role=status` / CLS | 1 / 0 (igual que antes) |
| 2026-12-09 | sonda: Bienvenida, pasos 5 y 6 con las lecturas en 500 (inglés 390, español oscuro 390, 1440) | prod | error / «Continue» / «Skip» / CLS | `InlineError` con su título / desactivado / activo / 0,0066 · 0,0113 · 0,0022 (antes sin error / activo / activo / 0,0035 · 0,2075 · 0,0439); 15 escrituras cortadas, nada guardado |
| 2026-12-09 | sonda: movimiento reducido, espera de Google y carga de Bienvenida, 390 | prod | animaciones corriendo | 0 / 0 (sin reducir, 2 / 2) |
| 2026-12-09 | barrido acotado (login, signup, forgot-password, reset-password, members y welcome, más las suites de interacción) | prod | casos | 143/143 en inglés y 143/143 en español (4,5 min cada uno, 2 workers) |
| 2026-12-09 | rama | — | lock:check / lint / typecheck / tests / build | verde / verde / verde / 1.410 / OK |

Base del lote 8 (`lote8-antes`, build de producción con el código de `main`
`748a2e6c`; la sonda de fuentes cambia la fuente real por la de reemplazo en
cada vista; «textos» son los que cambian de renglón, «se corren» los
elementos de la primera pantalla que cambian de lugar):

| Fecha | Pantalla | Build | Métrica | Valor |
| --- | --- | --- | --- | --- |
| 2026-12-09 | /login, /terminos · /members/x, /shared/sessions/x (producción, sin sesión) | Vercel | fuentes precargadas | 7 en el HTML · 7 en la cabecera `Link` |
| 2026-12-09 | build local (Windows) | prod | manifiesto de fuentes / precargas | vacío / ninguna, también con build limpia (Next busca `/next-font-loader/index.js?`; en Windows la ruta del cargador lleva `\`) |
| 2026-12-09 | 38 rutas × 390 (inglés y español) y 1440 (inglés), 114 vistas | prod | sonda, reemplazo de Next: vistas / en la primera pantalla / textos / se corren | 30 / 16 / 79 (Source Sans 3 37, Oswald 29, Space Mono 11, Archivo 2) / 1.834 |
| 2026-12-09 | las mismas | prod | sonda, caras por peso con el promedio publicado (8.1–8.3) | 24 / 10 / 45 (Source Sans 3 24, Oswald 12, Space Mono 9) / 1.090 |
| 2026-12-09 | las mismas | prod | sonda, caras por peso medidas sobre los textos de la app / ídem con las mayúsculas aparte | 24 / 10 / 60 / 1.161 · 24 / 10 / 60 / 1.143 |
| 2026-12-09 | las mismas, por página | prod | sonda: textos hoy → propuesta | Historial 26 → 0; detalle de Historial 11 → 9 (0 en la primera pantalla); Progreso › Carga 9 → 0; Logros 3 → 0; Mensajes 2 → 2; Ejercicios 4 → 3; resto ≤ 6 |
| 2026-12-09 | portada (390 inglés y español, 1440 inglés) | prod | sonda, hoy → propuesta | 39 → 27 textos (18 de Space Mono en la tabla de 1440, por el ancho de las columnas) |
| 2026-12-09 | 39 rutas × 390 y 1440, inglés (78 vistas) | prod | sonda, Android simulado (sin Arial, Segoe UI sin ajustar) / con caras ajustadas a Segoe UI | 77 vistas, 1.545 textos / 10 vistas, 24 textos (hoy, con Arial: 17 y 65) |
| 2026-12-09 | 39 rutas × 390, lecturas en 500 | prod | sonda: vistas con textos que cambian, hoy → propuesta | 4 páginas (las 4 en la primera pantalla), 5 textos, 193 se corren → 2 (2), 2, 153; el Perfil, 2 → 0 |
| 2026-12-09 | Space Mono contra Courier New 101,98 % y Consolas 111,31 % | prod | ancho de cada texto | ±0,2 px (hoy, Arial 137,28 %: −1 a +30 px) |
| 2026-12-09 | Bebas Neue, `line-height: normal`, 100 px | prod | alto real / reemplazo de Next | 130 / 120 px (con el interlineado del archivo: 130) |
| 2026-12-09 | 36 rutas × 390 / 1440 (el vivo, salteado) | prod | CLS ≥ 0,001 en normal / fuente tardía / error / scroll | 11 / 13 / 10 / 1, de 72 cada uno (288 casos, 23,8 min, 2 workers) |
| 2026-12-09 | las mismas | prod | CLS que pone la fuente (fuente tardía − normal) | Historial 390 0,0620; conversación 390 0,0070; Fuerza 390 0,0023; Ejercicios 390 0,0013; Yours 390 0,0009; Ajustes › Entrenamiento 1440 0,0009; el resto < 0,001 |
| 2026-12-09 | Perfil 390 | prod | CLS con la API en 500 | 0,1438 (la fuente: @usuario y la fecha en dos renglones) |
| 2026-12-09 | Inicio 390 | prod | CLS normal / fuente tardía | 0,0227 / 0,0230 (a los 0,76 s, el aviso de pasos nuevos; no es la fuente) |
| 2026-12-09 | ya anotados | prod | CLS | detalle de Historial 390, normal 0,0274; con la API en 500, Fuerza / Carga / Entrenamientos 0,158 / 0,105 / 0,027 a 390 y 0,046 / 0,044 / 0,060 a 1440, Ajustes › Entrenamiento 0,020 / 0,016; Historial con scroll a 1440, 0,048 |
| 2026-12-09 | Login, Lighthouse teléfono (2 corridas) | prod | rendimiento / a11y / BP / SEO | 72 y 78 / 100 / 100 / 92 · LCP 5,3 y 4,6 s · CLS 0 · TBT 358 y 270 ms |
| 2026-12-09 | perfil público, Lighthouse teléfono (2 corridas) | prod | rendimiento / a11y / BP / SEO | 66 y 68 / 100 / 100 / 90 · LCP 9,6 y 5,9 s · CLS 0,0002 · TBT 370 y 424 ms |

Lote 8 en la rama. `lote8-a` es la primera build (solo el plan, `12e751b8`);
`lote8-despues`, la final (más `95174526` y `6dad9b41`). La sonda de la
final corre también, el mismo día, las caras de `main` y las del plan
inyectadas en la página:

| Fecha | Pantalla | Build | Métrica | Valor |
| --- | --- | --- | --- | --- |
| 2026-12-09 | Inicio 390, inglés (miércoles: «WED · FULL BODY B») | prod (`lote8-a`) | CLS con la fuente 3 s tarde, 3 corridas: caras del plan / Oswald 500 al 75,83 % inyectada | 0,0552, 0,0548, 0,0553 / 0,0227, 0,0228, 0,0228 (`main`, el mismo día: 0,0230) |
| 2026-12-09 | 114 vistas | prod (`lote8-a`) | sonda, textos que cambian de renglón: plan / Oswald 500 al 77,22 % / al 75,83 % | 45 (24 vistas; 10 en la primera pantalla) / 36 (21; 8) / 33 (19; 8); ninguna página peor |
| 2026-12-09 | 117 vistas, con la fuente real | prod (`lote8-a`) | layout igual a `main` el mismo día (el mismo criterio) | 105; las 12 restantes: el reloj del entrenamiento en curso (3: el tiempo transcurrido se alarga y corre lo que tiene al lado) y el subrayado (9; en Fuerza a 1440, también filas con `content-visibility`) |
| 2026-12-10 | 132 etiquetas (`type-label`) de 11 páginas, inglés y español, 1440 | prod | ancho con la cara de reemplazo frente a Oswald, mediana (p10 a p90): `main` 81,43 % / plan 87,03 % / rama 75,83 % | +5,6 % (0,1 a 9,6) / +12,1 % (6,2 a 16,4) / −0,9 % (−6,1 a 2,7) |
| 2026-12-10 | 114 vistas | prod | sonda, textos que cambian de renglón (vistas; en la primera pantalla) / se corren: `main` / plan / rama | 79 (30; 25) / 1.821 · 44 (23; 9) / 1.043 · 33 (19; 8) / 993 |
| 2026-12-10 | las mismas, por fuente | prod | sonda, rama | Source Sans 3 22, Space Mono 9, Oswald 2, Archivo 0 (`main`: 37, 11, 29, 2) |
| 2026-12-10 | portada (390 inglés y español, 1440 inglés) | prod | sonda, textos: `main` / rama | 39 / 26 (18 de Space Mono en la tabla de 1440) |
| 2026-12-10 | 114 vistas, Android simulado | prod | sonda, textos (vistas; en la primera pantalla): hoy / con las caras de Roboto / sin Roboto | 2.174 (113; 469) / 49 (23; 15) / 2.057 (113; 453) |
| 2026-12-10 | 117 vistas, con la fuente real | prod | layout igual a `lote8-a` (cada elemento en el mismo lugar y con el mismo alto; un texto que cambia sin mover nada cuenta como igual) | 92; las 25 restantes: el subrayado (9, ahora en su lugar), el contenido del día, que cambió pasada la medianoche (13: Inicio, Rutinas, el detalle de rutina y la Agenda en las tres vistas, y la cuenta regresiva de la portada a 1440) y filas con `content-visibility` (3: Fuerza a 390, detalle de ejercicio a 1440; dos cargas de la misma build ya difieren) |
| 2026-12-10 | 12 páginas con pestañas × 768/1440 × inglés/español × fuente a tiempo y 3 s tarde (96 casos) | prod | subrayado contra su pestaña | 0 px en los 96 (antes del arreglo: en `main` hasta 16 px, con las caras del plan hasta 23) |
| 2026-12-10 | 36 rutas × 390 / 1440 (el vivo, salteado) | prod | CLS ≥ 0,001 en normal / fuente tardía / error / scroll | 8 / 11 / 10 / 1, de 72 cada uno (288/288, 23,9 min, 2 workers) |
| 2026-12-10 | las mismas | prod | CLS con la fuente tardía, `main` → rama | Historial 390 0,0622 → 0,0023; detalle de Historial 390 0,0277 → 0,0002; Fuerza 390 0,0026 → 0; Ejercicios 390 0,0037 → 0,0031; Yours 390 0,0020 → 0,0016; Ajustes › Entrenamiento 1440 0,0054 → 0,0048; conversación 390 0,0070 → 0,0070; Inicio 390 0,0230 → 0,0061 (el contenido del día cambió); el resto, menos de 0,0005 |
| 2026-12-10 | las mismas | prod | CLS normal, error y scroll, `main` → rama | bajan el detalle de Historial 390 normal 0,0274 → 0, el Perfil 390 con la API en 500 0,1438 → 0 y el detalle de ejercicio 1440 normal 0,0097 → 0 (no es la fuente: con la fuente tardía no salta en ninguna build, y el salto de `main` es un esqueleto de carga); sube Progreso 1440 con la API en 500, 0,0002 → 0,0014 (una carrera de la página que también tiene `main`: ver abajo); Inicio 390 0,0227 → 0,0057 (el contenido del día cambió); el resto, menos de 0,001 |
| 2026-12-10 | Login, Lighthouse teléfono (3 corridas) | prod | rendimiento / a11y / BP / SEO | 78, 74 y 77 / 100 / 100 / 92 · LCP 4,6 s · CLS 0 · TBT 280–380 ms (`main`: 72 y 78) |
| 2026-12-10 | perfil público, Lighthouse teléfono (3 corridas) | prod | rendimiento / a11y / BP / SEO | 65, 68 y 71 / 100 / 100 / 90 · LCP 5,6–6,4 s · CLS 0 · TBT 350–460 ms (`main`: 66 y 68, CLS 0,0002) |
| 2026-12-10 | hojas de estilo de la app y de la portada | prod | las 28 caras | +5,8 KB cada una, +0,8 KB con gzip (Next deja de emitir sus 6) |
| 2026-12-10 | rama | — | lock:check / lint / typecheck / tests / build | verde / verde / verde / 1.414 / OK |
| 2026-12-10 | 39 rutas × 390, lecturas en 500 | prod | sonda, caras inyectadas el mismo día: `main` → rama | 4 páginas (las 4 en la primera pantalla), 5 textos, 193 se corren → 2 (2), 2, 152; el Perfil 2 → 0, Ajustes › Notificaciones 1 → 0; portada 5 → 2 |
| 2026-12-10 | Inicio 390, inglés (jueves: la etiqueta del día va en su propio renglón) | prod | CLS con la fuente 3 s tarde: rama (6 cargas) / caras del plan (3) / caras de `main` (3), inyectadas | 0,0055–0,0061 / 0,0057–0,0061 / 0,0058–0,0061: igual con cualquier cara; el salto, entre 0,7 y 1,9 s, es antes de que llegue la fuente |
| 2026-12-10 | Progreso 1440, API en 500 | prod; `main` en una build de `748a2e6c` del mismo día | CLS: más cargas, y con la lectura de Plateau watch fallando 0,4 s más tarde en cada intento | rama: 0,0014 en 2 de 10 cargas, 0,0002 en las otras 8; `main`: 0,0002 en 7 de 7. Con la lectura de Plateau watch fallando después que la de objetivos, 0,0014 en 2 de 2 en la rama y en 2 de 2 en `main`: la sección muestra un momento su estado de carga, 22 px más alto que el de error, y «Training signals» sube 22 px cuando llega el error (0,0012). Sale según qué lectura falla primero, y el lote no toca esa página (propuesta 14) |
| 2026-12-10 | detalle de sesión 390, la tabla de series | prod | ancho de las columnas, fuente real / de reemplazo | Set 28,8 / 28,7; Planned 122,7 / 117,1; Reps 28,4 / 30,6; Weight 40,8 / 40,6; RPE 23,3 / 27,0 (Reps y RPE toman el ancho de su encabezado, en Source Sans 3; Planned, lo que sobra) |
| 2026-12-10 | Historial y su detalle, Perfil, conversación, Logros, Progreso › Carga × 375/390/768/1280/1440 (30 vistas) | prod | capturas con la fuente real y con la de reemplazo: desbordes / consola / contraste / objetivos < 44 px | 0 / 0 / 0 / los mismos que `main` en las 30 (la barra lateral a 36 px y los botones de la barra superior a 40, ya anotados) |
| 2026-12-10 | las mismas 6 × 390 y 1440, movimiento reducido | prod | ídem | 0 / 0 / 0 / los mismos que sin movimiento reducido |
| 2026-12-10 | Historial y su detalle, Perfil, conversación, Carga | prod | teclado (`focus.spec`) | 10/10 a 390 y 1440: 28 paradas cada una, todas con anillo y a la vista, igual que `main`; lo único sin anillo es el cuerpo de la página cuando el foco da la vuelta (también en `main`) |
| 2026-12-10 | barrido completo, inglés | prod | `ui:regression`, 2 workers | 712/712 (21,9 min), sin inestables |
| 2026-12-10 | barrido completo, español | prod | ídem | 712/712 (19,0 min), sin inestables |

Base del lote 9 (la landing: `/` sin sesión, con la cookie de vista
previa). `lote9-antes` es la build local de producción de la rama, el código
de `main` `6d7fd7b5` (con la banda de cifras ficticias); `prod`, producción
el mismo día. Lighthouse 13.7.0, 3 corridas por fila, en español. Lo
«inyectado» se probó en la página, sin cambiar código:

| Fecha | Pantalla | Build | Métrica | Valor |
| --- | --- | --- | --- | --- |
| 2026-12-10 | landing, teléfono | prod | Lighthouse: rendimiento / accesibilidad / buenas prácticas / SEO | 71, 75, 86 / 100 / 100 / 92 (link-text: «Empezar») |
| 2026-12-10 | landing, teléfono | prod | FCP / LCP / TBT / CLS / Speed Index | 1,45–1,58 s / 1,72–2,56 s (el póster; demora de render 708 ms en la 1.ª) / 526–1.194 ms / 0 / 2,74–4,06 s |
| 2026-12-10 | landing, escritorio | prod | Lighthouse | 73, 92, 96 / 100 / 100 / 100 |
| 2026-12-10 | landing, escritorio | prod | FCP / LCP / TBT | 0,42–0,50 s / 0,88–0,95 s (el video) / 110–531 ms |
| 2026-12-10 | landing, teléfono | `lote9-antes` | Lighthouse | 70–71 / 100 / 100 / 58 (`noindex` local y link-text) |
| 2026-12-10 | landing, teléfono | `lote9-antes` | FCP / LCP / TBT / CLS / Speed Index | 1,21–1,51 s / 1,44–1,51 s (el póster; demora de render 1.255 ms) / 1.874–2.228 ms / 0,001–0,003 / 3,95–4,12 s |
| 2026-12-10 | landing, escritorio | `lote9-antes` | Lighthouse; LCP; TBT | 60, 68, 75 / 100 / 100 / 66; 1,23–1,31 s; 474–1.726 ms |
| 2026-12-10 | landing, teléfono | prod | peso / elementos / CSS que bloquea | 597 KB / 1.719 / 27 + 1,5 KB |
| 2026-12-10 | landing, primera pantalla: 375×667, 390×844, 768×1024, 1024×768, 1280×800, 1440×900, inglés y español | prod | la acción sin scroll / dónde, a 375×667 | 12/12 / 323–371 (en), 352–400 (es) |
| 2026-12-10 | ídem | prod | ancho de la acción | teléfono: en 118, es 343–358 (288 a 320); desde 768: en 144, es 173 |
| 2026-12-10 | ídem, y 375 y 1440 con movimiento reducido | prod | elemento LCP | teléfono: el póster (456–912 ms); desde 768: el video (752–972 ms); 1440 con movimiento reducido: el título |
| 2026-12-10 | ídem | prod | CLS / pausa | ~0 (es-1280, 0,0011 una vez) / 44×44 |
| 2026-12-10 | póster 1 px y video 2 px más bajos que el hero (inyectado) | `lote9-antes` | elemento LCP a 768×1024 / 1440×900 / 1440×1100 | el póster, 285–292 ms; el video no lo reemplaza |
| 2026-12-10 | landing, carga normal, teléfono | `lote9-antes` | CLS y de dónde | 0,0004–0,0011: las cifras que cuentan (`span.type-site-numeral`) |
| 2026-12-10 | landing, fuente 3 s tarde, movimiento reducido | `lote9-antes` | CLS en-390 / es-375 / es-390 | 0,00035 (palabras del título, la acción 126 → 118 px, las etiquetas ficticias) / 0,00042 / 0,0388 (una etiqueta ficticia cambia de renglón; producción no la tiene) |
| 2026-12-10 | ídem | `lote9-antes` | CLS en-768 / en-1440 / es-1440 | 0,00114 (el título y «Pricing», 37 → 45 px) / 0,00109 / 0,00076 |
| 2026-12-10 | landing, scroll hasta el pie | `lote9-antes` | CLS en-390 / es-390 / 1440 | 0,0017 (`.site-bar-actions`: Sign in ↔ Get started) / 0,0001 / 0,0003 (las cifras que cuentan) |
| 2026-12-10 | landing, 375 y 390 | `lote9-antes` | objetivos < 44 px (sin el salto ni los enlaces en una frase) | logo de la barra 153×31, Sign in 39×44, semanas 63–64×36, How to install 80×20, logo del pie 343–358×31, Terms 38×44 (en), EN y ES 13×16 |
| 2026-12-10 | landing, 390 | `lote9-antes` | texto < 12 px | etiquetas de la banda 11 px; «Mock figure» 10 px (solo fuera de producción) |
| 2026-12-10 | landing, 390 / 1440 | `lote9-antes` | teclado | 73 / 86 paradas, todas con anillo y a la vista |
| 2026-12-10 | landing, 375/390/768/1280/1440 × 2 temas, y en español 390 y 1440 | `lote9-antes` | desborde | 0 en las 12 |
| 2026-12-10 | landing sin JavaScript, 390 / 1440 | `lote9-antes` | estado final / desborde | sí (el paginador de Verbs no se muestra, como pide §33) / 0 |
| 2026-12-10 | landing, 390 y 1440, inglés y español, recorrida entera | prod | consola | 0 errores, 0 avisos |
| 2026-12-10 | landing, 390×844 | prod | qué se pide al cargar | el póster del hero (235 ms), el del interludio (502 ms; `loading="lazy"`, a 1.119 px de la primera pantalla), el video del hero (695 ms) |
| 2026-12-10 | ídem, recorrida entera | prod | qué se pide al hacer scroll | 46 recursos, 1.458 KB; de ellos, el prefetch de 5 páginas de la app: 26 archivos, 1.016 KB, más su CSS (129 KB). Los scripts de sección, 112–226 px antes de su sección |
| 2026-12-10 | landing, traza a CPU ×4, 412×823 | `lote9-antes` | bloqueo del hilo principal / recálculo forzado al hidratar | 1.994, 2.221, 2.048 ms / 395 ms |
| 2026-12-10 | ídem, con `content-visibility` (inyectado) | `lote9-antes` | bloqueo / pintura / recálculo forzado | 1.370, 1.604 ms / ~600 → ~200 ms / 160 ms |
| 2026-12-10 | ídem, numeración de renglones diferida (inyectada) | `lote9-antes` | bloqueo | 2.013, 2.247 ms |
| 2026-12-10 | ídem, las dos | `lote9-antes` | bloqueo | 1.335, 1.340, 1.160 ms |
| 2026-12-10 | ídem, las dos y las clases antes de pintar (no se propone) | `lote9-antes` | bloqueo | 1.191, 1.137 ms |
| 2026-12-10 | título: una oración por renglón y la preposición con la marca (inyectado) | prod | renglones / la acción a 375×667 / etiquetas de la banda | «Train with a plan. / Leave the math / to SUNNSTEEL.» de 320 a 1440; el español igual de 375 arriba, y a 320 «Entrená / con un plan. / Dejá las cuentas / a SUNNSTEEL.» / 338–386 (hoy 323–371) / hasta 648 de 667, como hoy |
| 2026-12-10 | la acción compacta en español (inyectado) | prod | ancho a 375 y 390 | 142 px (hoy 343 y 358) |
| 2026-12-10 | la barra con «Empezá gratis» / «Start free» (inyectado) | prod | ancho / desborde de 320 a 768 | 122 / 98 px (hoy 83 / 106); a 375 en español, a 16 px del logo / no |
| 2026-12-10 | landing | `lote9-antes` | barrido `layout site`, inglés / español | 14/14 / 14/14 |

Lote 9 después. Las dos builds de producción con `VERCEL_ENV=production` y
la cookie de vista previa, el 10: `lote9-base` es `main` `6d7fd7b5`;
`lote9-despues`, la build final de la rama (la quinta). Lighthouse 13.7.0,
5 corridas por build y dispositivo, intercaladas, y 5 más del teléfono;
trazas a CPU ×4 (412×823), 3 por build, intercaladas. Lo que los dos
últimos cambios (el script cuenta desde 0, el póster se decodifica con su
frame) no tocan es de la tercera build:

| Fecha | Pantalla | Build | Métrica | Valor |
| --- | --- | --- | --- | --- |
| 2026-12-10 | landing, teléfono | base → rama | Lighthouse: rendimiento (mediana de 10 y rango) / a11y / BP / SEO | 79,5 (74–85) → 90 (77–94) / 100 → 100 / 100 → 100 / 58 → 66 (el texto del enlace; las dos llevan `noindex`) |
| 2026-12-10 | landing, teléfono | base → rama | FCP / LCP / TBT / CLS / Speed Index (medianas) / el póster en el primer frame | 1,21 s / 1,44 s / 850 ms (553–1.414) / 0,0004 / 3,14 s / 10 de 10 → 1,21 s / 1,44 s / 401 ms (270–969) / 0,0004 / 2,84 s / 10 de 10 |
| 2026-12-10 | landing, escritorio | base → rama | Lighthouse: rendimiento (mediana de 5 y rango) / a11y / BP / SEO | 88 (81–93) → 99 (96–100) / 100 / 100 / 66, igual |
| 2026-12-10 | landing, escritorio | base → rama | LCP / TBT (medianas) | 1,17 s (el video) / 233 ms → 0,39 s (el póster) / 23 ms |
| 2026-12-10 | landing, traza a CPU ×4, 412×823 | base → rama | bloqueo del hilo principal / tareas largas | 2.694–2.990 ms en 8–9 tareas largas → 1.394–1.492 ms en 7–8 (estilo 1.123–1.603 → 671–736 ms, layout 1.158–1.291 → 681–838, pintura 613–721 → 248–303). La máquina cambia de una tanda a otra; dentro de cada una, la rama bloquea la mitad: con la tercera build, 1.860–2.084 → 1.133–1.164; con la cuarta, 1.824–2.215 → 935–993 |
| 2026-12-10 | landing, primera pantalla: 6 tamaños × 2 idiomas, y 375 y 1440 con movimiento reducido (16) | base → rama | la acción sin scroll / dónde, a 375×667 | 16/16 → 16/16 / en 323–371 → 338–386, es 352–400 → 352–400 |
| 2026-12-10 | ídem | base → rama | ancho de la acción en el teléfono | en 118, es 343–358 → en 118, es 142 |
| 2026-12-10 | ídem | base → rama | el título en inglés a 375 y 390 | «Train with a plan. Leave / the math to Sunnsteel.» → «Train with a plan. / Leave the math / to Sunnsteel.», como desde 768 |
| 2026-12-10 | ídem | base → rama | elemento LCP | teléfono: el póster (228–300 ms) → el póster (172–220); desde 768: el video (632–832) → el póster (200–296); 1440 con movimiento reducido: el título (268–280) → el póster (236–264) |
| 2026-12-10 | landing, carga normal | base → rama | CLS en el teléfono / desde 768 | 0,0001–0,0002 (las cifras que cuentan) → 0 / 0,0008–0,0027 → 0,0009–0,0025 (el título cuando llega la fuente: la build local no la precarga) |
| 2026-12-10 | landing, scroll hasta el pie | base → rama | CLS en-390 / es-390 / en-1440 / es-1440 | 0,0017 (la barra) / 0,0001 / 0,0001 / 0,0001 (las cifras) → 0 / 0 / 0 / 0 |
| 2026-12-10 | landing, fuente 3 s tarde | base → rama | CLS en-390 / es-390 / en-1440 | 0,0004 / 0,0003 / 0,0008 → 0,0002–0,0004 / 0,0005–0,0009 (la barra, la acción del hero y palabras del título; tres corridas) / 0,0008 |
| 2026-12-10 | la barra, 375, scroll 0 → 900 | rama | el grupo de la barra | no se mueve: en x 209, 150 px; es x 185, 174 px |
| 2026-12-10 | landing 375/390 × 2 temas, es-390 | base → rama | objetivos < 44 px (la sonda toma la unión del control y su `::after`) | 15 (en) y 13 (es): logo de la barra 153×31, Sign in 39×44, semanas 63–64×36, How to install 80×20, logo del pie 343–358×31, Terms 38×44, EN y ES 13×16, y 4 enlaces en una frase → los 4 enlaces en una frase |
| 2026-12-10 | ídem | base → rama | se pisan / tapados / texto < 12 px | 0 / 0 / las 4 etiquetas de la banda (11 px, propuesta 15) → igual |
| 2026-12-10 | menú abierto, 375/390 × en/es | base → rama | objetivos < 44 px | el logo, 153×31 → ninguno |
| 2026-12-10 | layout público (`/terminos`), 375/390 × 2 temas × en/es | base → rama | objetivos < 44 px (sin los enlaces en una frase) / tapados | el logo, 28×35 → 0 / en español a 375, dos enlaces de una frase que cortan renglón, en las dos builds (la sonda mira su rectángulo entero) |
| 2026-12-10 | landing 375/390/768/1280/1440 × 2 temas, es-390, es-1440 | base → rama | desborde / alto de la página | 0 → 0 / igual en las 12 |
| 2026-12-10 | landing 390 y 1440 × 2 temas, y en español | rama | contraste AA (la barra fija, contra lo que tiene debajo) | 0 de 261–273 textos |
| 2026-12-10 | landing, 390 / 1440 | rama | teclado | 73 / 86 paradas, todas con anillo y a la vista (como la base) |
| 2026-12-10 | landing sin JavaScript, 390 / 1440 | rama | estado final / desborde | sí; el paginador de Verbs oculto, como pide §33 / 0 |
| 2026-12-10 | landing, 390/768/1440 × en/es | rama | algo dibujado fuera de su sección | nada |
| 2026-12-10 | `/#questions`, `/#install`, recarga en Planes y de `/features` a `/#questions`, 390 / 1440 | base → rama | dónde queda el destino / CLS subiendo hasta arriba | igual (0 y 24 px), salvo `/#install` a 1440 en la rama: 4 px (ver Encontrado) / 0,0269–0,0282 → 0,0249 (390) y 0,0123 → 0,0122 (1440); en la rama, un solo salto: Rangos |
| 2026-12-10 | «How to install» del menú (390) y del panel de Product (1440) | rama | destino / CLS subiendo | a 24 px, la pregunta cerrada (también en `main`) / 0,0249 y 0,0122 |
| 2026-12-10 | saltar al final o a Planes sin pasar por las secciones (un `scrollTo`), y subir | `main` / la rama sin el arreglo / la rama | CLS | al final: 0,0266 / 0,3282 / 0,0249 (390), 0,0122 / 0,0361 / 0,0122 (1440); a Planes: 0,0266 / 0,1991 / 0,0249 y 0,0122 / 0,0221 / 0,0122. Lo que queda es Rangos |
| 2026-12-10 | ídem, las secciones calculadas de a una al quedar libre el navegador (inyectado; la opción descartada) | rama sin el arreglo | tareas largas después de `load` a CPU ×4, 412 / CLS al subir al final | 1 → 5–6 (bloqueo 92–94 → 288–296 ms) / 0,4824 → 0,0255; a 1440, ninguna tarea larga y 0,0361 → 0,0124 |
| 2026-12-10 | un enlace a un pasaje (`#:~:text=`), y subir | `main` / la rama sin el arreglo / la rama | CLS al subir | 0,0266 / 0,3140 / 0,0249 (390); 0,0122 / 0,0173 / 0,0122 (1440) |
| 2026-12-10 | la tecla Fin con movimiento reducido (salta), y subir | `main` / sin el arreglo / la rama | CLS al subir | 0,0017 / 0,0249 / 0–0,0249 (390); 0 / 0 / 0,0122 (1440). Lo de la rama es Rangos |
| 2026-12-10 | saltar al final, teléfono a CPU ×4 (3 corridas) | `main` / sin el arreglo / la rama | tareas largas en el salto | ninguna / ninguna / 333–507 y 85–93 ms (bloqueo 326–492 ms) |
| 2026-12-10 | de Planes a otra página del sitio y «atrás» (Chromium de Playwright) | base → rama | dónde vuelve / CLS subiendo | 390: a 10.419 (salió de 10.440) en las dos, por el historial y sin la caché de atrás/adelante; la rama, calculada entera / 0,0266 → 0,0249. 1440: a 7.982 (de 8.000) / 0,0122 → 0,0122 |
| 2026-12-10 | red al hacer scroll, 390×844 | base → rama | pedidos / KB comprimidos / páginas con prefetch | 45 → 21 / 1.412 → 318 / 11 del sitio y 5 de la app (términos, privacidad, reembolsos, baja, arrepentimiento, con el código de la app) → las 11 del sitio |
| 2026-12-10 | rama | — | lock:check / lint / typecheck / tests / build | OK / OK / OK / 1.417/1.417 / OK |
| 2026-12-10 | barrido `layout site @` y `layout members @`, inglés / español | rama | `ui:regression`, 2 workers | 28/28 (1,9 min) / 28/28 (0,8 min) |

Lote 9 en `main` (`67aa1361`), en producción el 10, después del despliegue;
«antes» es producción con `main` `6d7fd7b5` (la base del lote 9, más arriba).
Lighthouse con la misma cookie y el mismo idioma (español) que la base:

| Fecha | Pantalla | Build | Métrica | Valor |
| --- | --- | --- | --- | --- |
| 2026-12-10 | landing, teléfono | prod | Lighthouse: rendimiento (mediana y rango) / a11y / BP / SEO | 75 (71–86, 3 corridas) → 92,5 (89–97, 10) / 100 / 100 / 92 → 100 (el texto del enlace) |
| 2026-12-10 | landing, teléfono | prod | FCP / LCP / TBT / CLS / Speed Index (medianas) / el LCP en el primer frame | 1,55 s / 1,78 s / 1.158 ms / 0,0002 / 3,33 s / 2 de 3 → 1,26 s / 1,67 s / 298 ms (168–403) / 0 / 2,43 s / 10 de 10 |
| 2026-12-10 | landing, escritorio | prod | Lighthouse: rendimiento (mediana y rango) / a11y / BP / SEO | 92 (73–96, 3) → 100 (99–100, 5) / 100 / 100 / 100 |
| 2026-12-10 | landing, escritorio | prod | FCP / LCP / TBT (medianas) | 0,46 s / 0,88 s (el video) / 195 ms → 0,36 s / 0,41 s (el póster) / 0 ms (0–13) |
| 2026-12-10 | landing, primera pantalla: 6 tamaños × 2 idiomas, y 375 y 1440 con movimiento reducido (16), dos tandas | prod | la acción sin scroll / dónde, a 375×667 / ancho | 12/12 → 16/16 en las dos / en 323–371 → 338–386, es 352–400 → 352–400 / teléfono: en 118, es 343–358 → en 118, es 142; desde 768: en 144, es 173, igual |
| 2026-12-10 | ídem | prod | elemento LCP | el póster en el teléfono, el video desde 768 y el título a 1440 con movimiento reducido → el póster en las 32 cargas: 396–956 ms en la primera tanda, salvo su primera carga (en-375×667, la primera después del despliegue: 3.704 ms), y 428–552 ms en la segunda |
| 2026-12-10 | ídem | prod | CLS / pausa / desborde / errores de consola | ~0 → 0 en las 32 / 44×44 / 0 / 0 |
| 2026-12-10 | landing, 390 y 1440 × en/es | prod | CLS al cargar / al hacer scroll / con la fuente 3 s tarde | 0 / 0 / en-390 0,0004, es-390 0,0007, en-1440 0,0008, es-1440 0,0008 (la barra, la acción del hero y palabras del título, como en la build local) |
| 2026-12-10 | landing, 390×844, recorrida entera | prod | red al hacer scroll | 46 recursos y 1.458 KB, con el prefetch de 5 páginas de la app → 20 pedidos y 320 KB comprimidos, con el prefetch de las 11 del sitio y ninguna de la app |
| 2026-12-10 | `/#questions`, `/#install`, recarga en Planes y de `/features` a `/#questions`, 390 / 1440 | prod | dónde queda el destino / CLS subiendo hasta arriba | 0 y 24 px, `/#install` a 1440 a 4 px (como la build local), y `/#install` abre su pregunta al llegar / 0,0249 (390) y 0,0122 (1440), un solo salto: Rangos |

Base del lote 10. La landing, en producción (`main` `67aa1361`, con la cookie
de vista previa y movimiento reducido); la app, en una build de producción
local de la rama, que es `main` más este registro (`lote10-antes`, con
`VERCEL_ENV=production`), con el backend local y la cuenta de prueba. Los
errores, la carga y el login rechazado, respondidos en el navegador:

| Fecha | Pantalla | Build | Métrica | Valor |
| --- | --- | --- | --- | --- |
| 2026-12-10 | landing, Rangos, antes → después de acercarse | prod | alto de la pila (px) | en: 320 626,6 → 626,6; 375 y 390 584,6 → 605,6; 768 y 1440 500,1 → 517,8; 1024 y 1280 440,8 → 456,3. es: 320 626,6 → 721,6; 375 y 390 605,6 → 647,6; 768 y 1440 517,8 → 553,1; 1024 y 1280 456,3 → 487,3 |
| 2026-12-10 | ídem, en-390 | prod | elementos de la sección / de la página | 196 → 800 (los otros cinco paneles, unos 280; la decoración de los dos que se piden, 155 y 173) / 1.701 → 2.305 |
| 2026-12-10 | ídem, 390 | prod | el panel más alto solo / la pila | Gym Legend 585,6 (su encabezado, 419,1, el más alto) / 605,6; en español, Leyenda del gimnasio 627,6 / 647,6: cada renglón de la pila toma el de su panel más alto |
| 2026-12-10 | landing, etiquetas de la banda a 11 px / 12 / 12 con 4 px arriba (inyectado) | prod | dónde terminan (el alto de la pantalla) | en-375×667 648 / 648 / 648 (667); es-375×667 663 / 667 / 659; en-360×640 622 / 640 / 632 (640); es-360×640 663 / 667 / 659, ya debajo; 390×844 y 412×915, 825 y 896 de 11 a 14 px; 320×568, debajo en todos |
| 2026-12-10 | ídem | prod | renglones de las cuatro etiquetas | es-375×667 1/1/1/2 a 11 y 1/1/2/2 a 12; en-375×667 1/1/1/1 a 11 y a 12 |
| 2026-12-10 | «How to install»: el menú (390), el panel de Product (1440), el cierre y el pie (390 y 1440) | prod | destino / la pregunta | a 24 px / cerrada en los cuatro |
| 2026-12-10 | ídem, de `/features` a Product › How to install; un ancla común o `location.hash` en la landing | prod | la pregunta | abierta (al montarse la lista; con `hashchange`) |
| 2026-12-10 | auditoría: lleno a 320/390/1440 en los dos temas (Activity, Exercises, Login, restablecer, Signup, Workouts, Progress y Strength; los dos últimos, también con error y cargando), vacío a 320/390/1440 (Profile, Body, Settings › Training), y en español a 390 (Login, restablecer, Signup y Workouts llenos; Profile, Body y Settings › Training vacíos) | build local | casos / desborde / áreas < 44 en el teléfono | 76/76 / 0 / 0 |
| 2026-12-10 | 11 pantallas × 390 / 1440 × normal, fuente tarde, error y scroll | build local | CLS (`cls.spec.ts`, 88/88) | menos de 0,0005, salvo: Exercises 0,0022 / 0,0031 (normal / fuente tarde) a 390 y 0,0003 / 0,0004 a 1440; Settings › Training 0,0014 / 0,0019 / 0,0202 (normal / fuente tarde / error) a 390 y 0,0046 / 0,0048 / 0,0159 a 1440, como en el lote 6; Strength con error 0,1578 a 390 y 0,0456 a 1440, como en los lotes 3 y 8. Los 0,0002–0,0003 de Progress y Body a 1440 son sus pestañas |
| 2026-12-10 | Exercises, la fila de «Catalog» | build local | qué se mueve | el grupo de la derecha y «Catalog» (alineado por la base) cuando llega el número; con la fila centrada (inyectado, 1440), solo el grupo: 0,00027 |
| 2026-12-10 | Settings › Account con la lectura del plan en 500 | build local | lo que se ve / CLS | el título, un renglón vacío y «Compare plans», sin aviso / 0 a 390, 0,0001 a 1440 |
| 2026-12-10 | ídem, un bloque de 90 px que aparece al principio de `main` / al principio de la tarjeta / después de la tarjeta (inyectado) | build local | CLS 390 · 768 · 1440 | no lo cuenta / 0,0683 / 0,0533 · no lo cuenta / 0,0422 / 0,0361 · 0,0439 / 0,0309 / 0,0252 |
| 2026-12-10 | ídem, el aviso de Planes (`InlineError`, 358×92 a 390 y 541×93 a 1440) en lugar del renglón (inyectado) | build local | CLS 1440 | 0,0205–0,0235 (a 390 esa sonda no registró el salto; ver Encontrado) |
| 2026-12-10 | Progress › Plateau watch: carga / error / lista | build local | alto de la sección y del bloque (px), 390 · 1440 | 210 y 140 / 208 y 138 / 732 y 452 · 213 y 140 / 190 y 118 / 400 y 237 |
| 2026-12-10 | ídem, cargando | build local | dónde empieza el bloque (el alto de la pantalla) | 390: 1.074 (844); 768: 983 (1.024); 1440: 942 (900) |
| 2026-12-10 | Activity, reacciones | build local | hoy / con el nombre a la vista (inyectado), 320/375/390 en y es | cuatro de 40×36 en un renglón (36 px) / 85–106 px cada una: tres y una (76 px con el espacio de hoy) |
| 2026-12-10 | Strength, línea de tiempo | build local | renglones / el ícono de enviar | es-320: dos; el resumen empieza en x 16 y el ícono en x 32 (su texto, en 50) / en-320, en-375 y es-390: uno, con el espacio de la fila (16) más el relleno del botón (16) |
| 2026-12-10 | Messages › New (`?to=`), cargando | build local | lo que se ve a 390 | el masthead (el h1 en y 72), un bloque de 224×40 y otro de 358×96; volver aparece al llegar el miembro |
| 2026-12-10 | ídem, con el propio usuario | build local | estado / CLS | no disponible (volver y el aviso) / 0 |
| 2026-12-10 | Login rechazado (respuesta dada en el navegador) | build local | pedidos / el aviso / CLS en-390 · es-390 · en-1440 | a 43, 1.061 y 2.075 ms / a unos 2,45 s / 0,0675 · 0,0642 · 0,0146 |

Lote 10 en la rama. La build de producción de `ui-pass-1` con
`VERCEL_ENV=production` (la última, con las dos decisiones al medir), contra
una build de `main` `67aa1361` (`base10`) para la landing y las sondas de
la app, y contra `lote10-antes` para la auditoría y `cls.spec.ts`. Los
errores, la carga y el login rechazado, respondidos en el navegador:

| Fecha | Pantalla | Build | Métrica | Valor |
| --- | --- | --- | --- | --- |
| 2026-12-10 | landing, Rangos, antes → después de acercarse, 7 anchos × en/es | base → rama | cuánto crece la pila | en: 0 / 21 / 17,6 / 15,5 px (320 / 375 y 390 / 768 y 1440 / 1024 y 1280); es: 95 / 42 / 35,3 / 31,1 → 0 en los 14 |
| 2026-12-10 | ídem, al cargar | base → rama | elementos de la sección | en 196 → 493; es 200 → 497 |
| 2026-12-10 | landing, el HTML | base → rama | bytes (con gzip) | en 374.347 (63.585) → 401.113 (64.829); es 386.515 (68.645) → 413.538 (70.014) |
| 2026-12-10 | landing, subir hasta arriba después de la tecla Fin / de un `scrollTo` al final | base → rama | CLS en-390 · es-390 · en-1440 · es-1440 | 0,0249 / 0,0249 · 0,0498 / 0,0498 · 0 / 0,0122 · 0,0244 / 0,0244 → 0 en los 8 |
| 2026-12-10 | `/#questions`, `/#install`, recarga en Planes, de `/features` a `/#questions`, 390 / 1440 | base → rama | dónde queda el destino / CLS subiendo | igual en las dos (0 y 24 px; `/#install` a 1440, 4 px) / 0,0249 y 0,0122 → 0 en los 8 |
| 2026-12-10 | landing, teléfono | base → rama | Lighthouse: rendimiento (mediana de 10 y rango) / FCP / LCP / TBT / CLS / SI | 92,5 (81–95) / 1,21 s / 1,44 s / 312 ms (254–762) / 0,0003 / 2,84 s → 93 (89–96) / 1,21 s / 1,44 s / 301 ms (228–411) / 0,0004 / 2,71 s; a11y 100, BP 100 y SEO 66 en las dos (`noindex`) |
| 2026-12-10 | landing, escritorio | base → rama | Lighthouse: rendimiento (mediana de 5 y rango) / LCP / TBT | 97 (87–100) / 0,40 s / 142 ms → 99 (94–100) / 0,39 s / 59 ms |
| 2026-12-10 | landing, la banda | base → rama | dónde terminan las etiquetas (renglones) | en-375×667 648 → 648; es-375×667 663 (1/1/1/2) → 659 (1/1/2/2); en-360×640 622 (1/1/1/1) → 632 (1/1/2/2); es-360×640 663 → 659, debajo de 640 en las dos; 390×844 y 412×915, 825 y 896 en las dos; 320×568, debajo en las dos (es: 694 → 705, 1/1/2/2 → 1/2/2/2) |
| 2026-12-10 | landing, primera pantalla (16 casos) | base → rama | la acción sin scroll / dónde, a 375×667 / LCP | 16/16 → 16/16 / en 338–386 → 341–389, es 352–400 → 352–400 / el póster en los 16, en las dos |
| 2026-12-10 | landing, 390 y 1440 × en/es | rama | CLS al cargar / al hacer scroll / con la fuente 3 s tarde | 0 a 390 y 0,0009–0,0011 a 1440 (el título con la fuente) / 0 / 0,0004 (en-390), 0,0009 (es-390), 0,0008 (1440), como en el lote 9 |
| 2026-12-10 | landing 375/390/768/1280/1440 × 2 temas, es-390, es-1440 | rama | desborde / h1 / áreas < 44 sin los enlaces de una frase / se pisan / tapados / texto < 12 px | 0 / 1 / 0 / 0 / 0 / 0 (antes, las 4 etiquetas de la banda) |
| 2026-12-10 | landing, teclado 390 / 1440 | base → rama | paradas / sin anillo, tapadas o fuera | 73 / 86 / 0 → igual |
| 2026-12-10 | landing sin JavaScript, 390 / 1440 | rama | estado final / desborde | sí, el paginador de Verbs oculto como antes / 0 |
| 2026-12-10 | «How to install»: el menú (390), el panel de Product (1440), el cierre y el pie (390 y 1440), un ancla común y de `/features` a Product | base → rama | la pregunta | cerrada desde los 4 enlaces de la landing → abierta en los 9, a 24 px |
| 2026-12-10 | Login rechazado, en-390 / es-390 / en-1440 | base → rama | pedidos / el aviso / CLS | 3 (a 43, 1.061 y 2.075 ms) / a 2,45 s / 0,0675 · 0,0642 · 0,0146 → 1 (a 37–70 ms) / a 80–122 ms / 0 · 0 · 0 |
| 2026-12-10 | Ajustes › Cuenta, «Your plan» con el plan en 500 (la animación de entrada, por vista) | rama | CLS 390 / 768 / 1024 / 1440 | 0,0467 / 0,0282 / 0,0285 / 0,0205 (en la base, sin aviso: 0 a 390 y 0,0001 a 1440) |
| 2026-12-10 | Ajustes › Entrenamiento, el cuerpo de las tarjetas: cargando / vacío, 390 · 1440 | base → rama | alto (px) | Lugares 183 / 172 · 152 (la caja) → 122 / 146 · 126; Objetivos 122 / 180 · 160 → 122 / 133 · 134 |
| 2026-12-10 | Ajustes › Entrenamiento, 390 · 1440 | base → tres renglones → dos (la rama) | CLS normal / fuente tarde / error / scroll | 0,0014 · 0,0046 / 0,0019 · 0,0048 / 0,0202 · 0,0159 / 0 → 0,0058 · 0,0088 / 0,0058 · 0,0089 / 0,0202 · 0,0158 / 0 → 0,0043 · 0,0006 / 0,0043 · 0,0007 / 0,0067 · 0,0044 / 0 (`cls.spec.ts` con la build final) |
| 2026-12-10 | Ajustes › Entrenamiento, Shift+Tab desde «Save goals» hacia arriba, 320 / 375 / 390 / 600 | base → rama | el control tapado por el selector fijo | «Save equipment» / nada / «Add location» / nada → «Save equipment» / «Add location» / «How this works» / nada |
| 2026-12-10 | Exercises | base → rama | CLS 390 normal / fuente tarde · 1440 normal / fuente tarde | 0,0022 / 0,0031 · 0,0003 / 0,0004 → 0 / 0,0005 · 0 / 0 |
| 2026-12-10 | Exercises, la lista a 390 | base → rama | dónde empieza | 325 → 350 (el renglón del número) |
| 2026-12-10 | Progress › Plateau watch: carga / error / lista | base → rama | alto de la sección y del bloque, 390 · 1440 | 210 y 140 / 208 y 138 / 732 y 452 · 213 y 140 / 190 y 118 / 400 y 237 → 192 y 122 / igual / igual · 195 y 122 / igual / igual; CLS 0 y 0,0002 (las pestañas) en las dos |
| 2026-12-10 | Strength, línea de tiempo | base → rama | dónde empieza el ícono de enviar | es-320, partida: x 32 → 16 (el resumen, 16); en-320, en-375 y es-390, en un renglón: x 158, 158 y 200, igual |
| 2026-12-10 | Activity, reacciones, 320/375/390 × en/es | base → rama | alto / renglones | 36 / 1 (íconos de 40×36) → 80 / 2 (dos columnas con el nombre); a 768, íconos de 40×36 como antes |
| 2026-12-10 | Messages › New con un miembro que se puede escribir, 390 / 1440 | base → rama | cargando → llegado / CLS | dos bloques sueltos (224×40 y 358×96), volver al llegar / 0 → volver, la cabecera, la línea de cifrado (y 251) y el bloque del compositor (y 309) desde el principio; llegado, la línea en y 252 y el compositor en y 310 (a 1440, 322 → 323) / 0 |
| 2026-12-10 | auditoría de lo tocado (lleno, vacío, error, carga): 320/390/768/1440 × 2 temas, 375/1280, español a 320/390 | rama | capturas / desborde / áreas < 44 en el teléfono / contraste / texto chico / consola fuera de los errores / h1 | 182 / 0 / 0 / 0 / 0 / 0 / 1 |
| 2026-12-10 | ídem, las 76 con base (65 en inglés, 11 en español) | base → rama | diferencias | 75 iguales; Perfil vacío a 1440: áreas < 44, 49 → 52 (los tres enlaces nuevos, 36 px desde `md`; en el teléfono miden 44) |
| 2026-12-10 | `cls.spec.ts`, 11 pantallas × normal, fuente tarde, error y scroll × 390 y 1440 | base → rama | casos por debajo de 0,0005 | 78 → 79 de 88; Strength con error 0,1578 / 0,0456, igual (fuera del lote) |
| 2026-12-10 | `focus.spec.ts`, 11 pantallas × 390 / 1440 | rama | paradas sin anillo o fuera de la vista | ninguna, sin contar el documento al dar la vuelta; Ajustes › Entrenamiento a 390: «How this works» tapado por el selector fijo en la segunda vuelta (propuesta 17) |
| 2026-12-10 | rama | — | lock:check / lint / typecheck / tests / build | ok / ok / ok / 1417/1417 (170 archivos) / ok |
| 2026-12-10 | barrido de lo tocado e interacciones (297 casos), inglés / español | rama | `ui:regression`, 2 workers | 297/297 · 297/297 (8,2 · 8,1 min); `layout messages-new` con la build final, 14/14 · 14/14 |

Lote 10 en `main` (`3766c293`), en producción el 10, después del despliegue,
sin iniciar sesión (la cookie de vista previa); «antes» es producción con el
lote 9 (`67aa1361`, más arriba). Lighthouse con la misma cookie y el mismo
idioma (español) que el lote 9:

| Fecha | Pantalla | Build | Métrica | Valor |
| --- | --- | --- | --- | --- |
| 2026-12-10 | /login (en-390, es-1440) y la landing (en-390, es-1440) | prod | hojas servidas / precargas de fuente / h1 / consola | `19baabc9…` y `6b271d9f…` en Login, `ea063bb7…` y `6b271d9f…` en la landing, las de la build local de la rama / 7 / 1 / 0 errores |
| 2026-12-10 | landing, teléfono | prod | Lighthouse: rendimiento (mediana y rango) / a11y / BP / SEO | 92,5 (89–97, 10) → 90,5 (75–96, 10) en una primera tanda y 92,5 (83–95, 10) en una segunda / 100 / 100 / 100 |
| 2026-12-10 | landing, teléfono | prod | FCP / LCP / TBT / CLS / Speed Index / hilo principal (medianas) | 1,26 s / 1,67 s / 298 ms (168–403) / 0 / 2,43 s / 2,9 s → primera tanda 1,28 s / 1,70 s / 364 ms (214–1.134) / 0 / 2,56 s / 3,0 s (2,8–4,2); segunda 1,28 s / 1,69 s / 325 ms (232–653) / 0 / 2,49 s / 3,0 s (2,8–3,2) |
| 2026-12-10 | landing, escritorio | prod | Lighthouse: rendimiento (mediana y rango) / LCP / TBT (medianas) | 100 (99–100, 5) / 0,41 s / 0 ms → 99 (79–100, 5) / 0,44 s / 61 ms (0–449); la de 79, con el hilo principal en 1,6 s (las otras, 0,9–1,2) |
| 2026-12-10 | landing, primera pantalla (16 casos) | prod | la acción sin scroll / dónde, a 375×667 / LCP / CLS | 16/16 / en 341–389, es 352–400 / el póster en los 16, 424–564 ms / 0 en los 16 |
| 2026-12-10 | landing, Rangos, antes → después de acercarse, 7 anchos × en/es | prod | cuánto crece la pila / elementos de la sección al cargar | 0 en los 14 / en 493, es 497, como en la rama |
| 2026-12-10 | landing, subir hasta arriba después de la tecla Fin / de un `scrollTo` al final, 390 y 1440 × en/es | prod | CLS | 0 en los 8 |
| 2026-12-10 | `/#questions`, `/#install`, recarga en Planes, de `/features` a `/#questions`, 390 / 1440 | prod | dónde queda el destino / CLS subiendo | 0 y 24 px, `/#install` a 1440 a 4 px, y `/#install` abre su pregunta / 0,0249 (390) y 0,0122 (1440) → 0 en los 8 |
| 2026-12-10 | landing, 390 y 1440 × en/es | prod | CLS al cargar / al hacer scroll / con la fuente 3 s tarde | 0 / 0 / 0,0004 (en-390), 0,0007 (es-390), 0,0008 (en-1440), 0,0009 (es-1440): la barra, la acción del hero y palabras del título, como en el lote 9 |
| 2026-12-10 | landing, la banda a 12 px | prod | dónde terminan las etiquetas (renglones) | como en la rama: en-375×667 648 (1/1/1/1); es-375×667 659 (1/1/2/2); en-360×640 632 (1/1/2/2); es-360×640 659, debajo de 640; 390×844 y 412×915, 825 y 896; 320×568, debajo (en 632, es 705) |
| 2026-12-10 | «How to install»: el menú (390), el panel de Product (1440), el cierre y el pie (390 y 1440), un ancla común y de `/features` a Product | prod | la pregunta | abierta en los 9, a 24 px |
| 2026-12-10 | landing recorrida entera, 390 y 1440 × en/es | prod | errores o avisos de consola | 0 en los 4 |

Base del lote 11. Una build de producción local de la rama, que es `main`
`3766c293` más este registro (`lote11-antes`, con `VERCEL_ENV=production`),
con el backend local y la cuenta de prueba. Las cargas, los errores y el
guardado fallido, respondidos en el navegador:

| Fecha | Pantalla | Build | Métrica | Valor |
| --- | --- | --- | --- | --- |
| 2026-12-11 | auditoría de todas las pantallas: lleno, vacío y carga a 390 y 1440 (tema oscuro) / lleno en español a 390 y 1440 | build local | casos | 220 (más 6 que no aplican) / 80 |
| 2026-12-11 | ídem, títulos dibujados en Title Case, inglés / español | build local | títulos | 44 (con el código, 62 claves y 53 textos: 58 de títulos y 4 de botones) / 0 |
| 2026-12-11 | código, claves «Retry» en inglés | — | las que lee un componente / sin leer | «Retry» en 3, «Retry edit» y «Retry session» / 23 (achievements 1, planning 6, progress 10, routines 3, settings 1, social 2) |
| 2026-12-11 | 19 páginas del shell / el perfil de un miembro / la conversación, 390 · 1440 | build local | paradas de Tab antes de `<main>` | 5 · 19 / 4 · 4 / 0 · 0 (el foco va al compositor) |
| 2026-12-11 | detalle de ejercicio, de rutina y del historial, sesión, conversación, perfil propio y de un miembro, cargando (la API sin responder), 390 · 1440 | build local | `h1` / anunciada | ninguno en las 7 / 5 con etiqueta y `aria-busy`; rutina y sesión, con etiqueta y sin `aria-busy` |
| 2026-12-11 | ídem, al llegar | build local | CLS | menos de 0,0005, salvo la conversación a 390: 0,0070 (la lista y el compositor; el mismo salto que con la fuente tarde) |
| 2026-12-11 | volver, 390 · 1440 | build local | caja / área | «Exercises» (detalle de ejercicio, `ink-3`) 73×21 / 74×44 · 74×22; «All messages» (conversación y Nuevo mensaje, `ink-2`) 95×21 / 96×44 · 96×22; las vistas de una rutina y de un entrenamiento enviados, sin `touchTarget` en el código (la cuenta no tiene adjuntos para medirlas); botones con texto: «Profile» (seguidores) 81×36 y «Back to routines» (asistente) 138×36, con el área de 44 en el teléfono; íconos (rutina, historial, sesión) 44×44 en el teléfono y 36×36 desde 768 |
| 2026-12-11 | Ajustes › Cuenta, el aviso de la semana que no se guardó (la respuesta en 500), 390 y 1440 × dos temas | build local | la marca / su contraste (advertencia, para comparar) / el del título | regla y cruz en carmesí / oscuro 5,41:1 (8,06:1), claro 6,24:1 (4,54:1) / 15,11:1 y 15,56:1 |
| 2026-12-11 | código, avisos | — | `destructive` / `warning` | 68 llamadas en 46 archivos, todas de «no se pudo» / 0 |
| 2026-12-11 | todas las pantallas, cada texto de los rangos de Oswald con la cara de reemplazo / con Oswald, 390 · 1440 | build local | ancho, mediana (rango) | `type-button` 1,10 (1,05–1,12) · 1,098; `type-action` 0,984 · 0,949; `type-label` 1,014; `type-panel` 1,011 · 1,008; ningún botón cambia de renglón |
| 2026-12-11 | ídem, `type-button` con una cara medida sobre mayúsculas (`size-adjust` 76 %, inyectada) | build local | ancho, mediana / p90 / cajas más anchas que con Oswald | 1,008 · 1,006 / 1,02 / 4 de 10 · 9 de 32 (hoy 7 de 10 · 31 de 32) |
| 2026-12-11 | Progreso, Strength, Ajustes y Privacidad a 1440, con la fuente 3 s tarde, hoy → con esa cara inyectada (Oswald primero) | build local | CLS | 0,0004 · 0,0002 · 0,0001 · 0,0001 → 0 en las cuatro (las pestañas, y «Add goal» / «Not now» en Progreso); la conversación, Historial, Actividad › Tuyas y Ejercicios a 390, iguales con y sin ella (0,0070, 0,0023, 0,0016 y 0,0005: texto de Source Sans) |
| 2026-12-11 | 15 páginas con fila fija × 320 / 375 / 390 / 768 / 1440 | build local | alto de la fila (px) | 60–63 (Rutinas, Historial), 78 (Ejercicios) y 61 (pestañas) en el teléfono; 56, 55, 74 y 40 a 768; a 1440 igual, sin fila en Ejercicios; el asistente, 106–119 arriba y 65 abajo |
| 2026-12-11 | ídem, Shift+Tab desde el último control de `<main>` / Tab desde arriba | build local | pasos con el control bajo la fila | 481 de 2.685, en 47 de 75 recorridos / 0 (4 con el centro tapado) |
| 2026-12-11 | ídem, Shift+Tab por página, 320 · 375 · 390 · 768 · 1440 | build local | bajo la fila / con el centro tapado | Actividad 35/63 · 26/56 · 26/53 · 7/11 · 22/20 (de 120); Ejercicios 54/52 · 50/40 · 41/30 · 28/24 · 0 (de 160); Ajustes 14/14 · 9/8 · 12/12 · 4/3 · 7/4 (de 51); Privacidad 8/7 · 7/5 · 6/3 · 4/3 · 7/6 (de 36); Historial 14/9 · 11/8 · 7/3 · 12/10 · 14/6; Progreso 4/2 · 9/8 · 4/2 · 1/1 · 0; Strength 5/6 · 3/3 · 1/1 · 3/3 · 2/0; Notificaciones 4/1 · 0 · 0 · 1/1 · 1/1; Cuenta 1/0 · 2/2 · 3/3 · 1/1 · 2/2; Entrenamiento 2/2 · 1/1 · 2/1 · 0 · 0; búsqueda 2/2 · 1/0 · 0 · 0 · 0; el asistente 1/1 a 320; Rutinas, Mensajes y seguidores, 0 |
| 2026-12-11 | ídem, con `scroll-padding` del alto de la fila en `<main>` (inyectado): siempre / solo con `:has(:focus-visible)` | build local | Shift+Tab: bajo la fila / con el centro tapado; Tab: bajo la fila | 4 / 135 · 5 / 141 (hoy 481 / 494); 0 en los dos. Quedan, en parte, la bio de Ajustes y un campo de Notificaciones a 320, y con el segundo un campo de Historial a 768 |
| 2026-12-11 | 6 anclas de Ajustes y Progreso (`#time-calendar`, `#training-partners`, `#activity-sharing`, `#volume-trends`, `#session-comparison`, `#progress-timeline`), 390 · 1440 | build local | dónde cae el destino desde arriba de `<main>` (bajo la fila) | hoy 96 · 96 (35 · 56); con la reserva siempre, 157 · 136 (96 · 96: se suman la reserva y `scroll-mt-24`); `#volume-trends` a 1440, 242 en los dos (el final de la página) |
| 2026-12-11 | todas las pantallas (`cls.spec.ts`): normal, fuente 3 s tarde, error y scroll, 390 y 1440 | build local | casos / con menos de 0,0005 | 288 (más 8 que no aplican) / 260 |
| 2026-12-11 | ídem, carga normal, las que saltan | build local | CLS | Progreso › Carga 0,0090 a 1440 (Distribución muscular); Ajustes › Entrenamiento 0,0043 a 390 y 0,0006 a 1440 (Lugares); Progreso › Workouts 0,0035 a 390 (la línea del mes de Constancia); el asistente de editar 0,0031 a 1440 (el paso 4, al llegar Source Sans); Actividad › Tuyas 0,0006 a 390; las pestañas de Progreso y de Ajustes, 0,0001 a 0,0002 a 1440 |
| 2026-12-11 | ídem, solo con la fuente tarde | build local | CLS | la conversación 0,0070, Historial 0,0023, Actividad › Tuyas 0,0016 y Ejercicios 0,0005, a 390: texto de Source Sans que cambia de renglón |
| 2026-12-11 | ídem, con error / al bajar | build local | CLS | Progreso con la API caída: Strength 0,1578 y Load 0,1045 a 390, Workouts 0,0273, Ajustes › Entrenamiento 0,0067 (como en `main`) / Historial, «Load more», 0,0484 a 1440 (lote 3) |
| 2026-12-11 | Progreso › Carga, 390 / 768 / 1024 / 1440 | build local | carga de Distribución muscular / el mapa, con datos (px) / CLS al llegar | 476 en los cuatro / 1.817 · 1.601 · 1.485 · 1.452 / 0 · 0,0497 · 0 · 0,0090 (la sección de abajo, que asoma al pie de la pantalla, se va) |

Lote 11 en la rama. La build de producción final de `ui-pass-1` (con
`VERCEL_ENV=production` y los doce commits), contra la base (`lote11-antes`:
`fc225932`, la rama antes del lote, que es `main` `3766c293` más este
registro), cada una con su build en el puerto 3000 para la app (el backend
solo contesta a ese origen) y la de la base en el 3001 para la landing. La
auditoría de 220 + 80 casos se tomó con la build anterior a los dos últimos
arreglos (`BackLink` en su fila y la grilla de Lugares); las dos pantallas
que tocan se volvieron a auditar con la final. Las cargas, los errores y los
guardados fallidos, respondidos en el navegador:

| Fecha | Pantalla | Build | Métrica | Valor |
| --- | --- | --- | --- | --- |
| 2026-12-11 | auditoría de todas las pantallas: lleno, vacío y carga a 390 y 1440 (oscuro) / lleno en español a 390 y 1440 | base → rama | casos iguales | 206 de 220 (los otros 14, las siete cargas con su `h1`: 0 → 1) / 80 de 80 |
| 2026-12-11 | ídem, títulos dibujados en Title Case, inglés / español | base → rama | títulos | 44 → 0 (quedan nombres: de ejercicios, logros, miembros y rutinas) / 0 → 0 |
| 2026-12-11 | detalle de ejercicio y Ajustes › Entrenamiento (lleno, carga y vacío a 390 y 1440; lleno en español), con la build final | rama | casos / desborde / áreas < 44 en el teléfono / contraste / texto chico / consola / `h1` distinto de 1 | 12 + 4 / 0 / 0 / 0 / 0 / 0 / 0 |
| 2026-12-11 | todas las pantallas, lleno: 375, 768 y 1280 (oscuro); 320, 390 y 1440 (los dos temas); movimiento reducido a 390 y 1440 | rama | casos / desborde / áreas < 44 en el teléfono / contraste / texto chico / consola / `h1` distinto de 1 | 120 + 240 + 80 / 0 (la página no se corre en ninguno; la tabla de Distribución muscular de Progreso › Carga pasa de su caja, que se desplaza, a 320–768, como en la base a 390) / a 320, la semana de Inicio (siete días de 38×64) y los campos de reps y RPE de la serie en vivo (41–42×44), como en la base (propuesta 24) / 0 / 0 / 0 / 0 |
| 2026-12-11 | mensajes | base → rama | claves cambiadas | inglés: 65 títulos en sentence case y 5 reintentos («Try again»); español: «Reintentar la edición» y «Reintentar sesión» → «Reintentar»; una nueva en los dos (`core.common.skipToContent`, «Skip to content» / «Saltar al contenido») |
| 2026-12-11 | 19 páginas del shell / el perfil de un miembro / la conversación, 390 · 1440 | base → rama | paradas de Tab antes de `<main>` | 5 · 19 / 4 · 4 / 0 · 0 → 1 · 1 (el salto) / 1 · 1 / 0 · 0 (el foco sigue empezando en el compositor) |
| 2026-12-11 | «Skip to content», 21 páginas × 390 y 1440 | rama | primera parada / caja / contraste / Enter | 40 de 42 (las otras 2, la conversación) / 122×44 / 16,39:1, con anillo / el foco en `<main>`, sin `#` en la dirección ni scroll; `tabindex="-1"` solo hasta que sale |
| 2026-12-11 | ídem, con el menú abierto a 390, 40 Tabs | rama | veces que se llega al salto | 0 |
| 2026-12-11 | 15 páginas con fila fija × 320 / 375 / 390 / 768 / 1440: Shift+Tab desde el último control de `<main>` / Tab desde arriba | base → rama | pasos con el control bajo la fila | 481 de 2.685 / 0 de 2.819 → 4 de 2.685 / 1 de 2.814; todos a 320 y en parte: la bio de Ajustes, un campo de Notificaciones (3) y el del asistente |
| 2026-12-11 | ídem, las dos direcciones | base → rama | pasos con el centro del control tapado | 498 → 161 (160 en Actividad, por el tooltip de una reacción vecina; el otro, el campo del asistente bajo su barra de abajo a 320) |
| 2026-12-11 | 6 anclas de Ajustes y Progreso, 390 · 1440 | base → rama | dónde cae el destino desde arriba de `<main>` (bajo la fila) | 96 · 96 (35 · 56) → 93 · 72 (32 · 32); `#volume-trends` a 1440, 242 en las dos (el final de la página) |
| 2026-12-11 | Ajustes › Cuenta, el aviso de la semana que no se guardó, 390 y 1440 × dos temas | base → rama | la marca / su contraste, oscuro · claro / el del título | regla y cruz en carmesí / 5,41 · 6,24:1 → regla y triángulo en ámbar (`mark-warning`) / 8,06 · 4,54:1 / 15,11 · 15,56:1, igual |
| 2026-12-11 | un aviso de éxito, 390 × dos temas | base → rama | la regla de la izquierda | el borde de la tarjeta (1 px en `rule`) → la marca verde (3 px) |
| 2026-12-11 | la banda, un cambio que no se guardó al volver la red, 390 y 1440 × dos temas, con movimiento y sin | base → rama | el ícono / contraste del ícono · del texto | cruz en carmesí → triángulo en ámbar (`warning-strong`) / 8,06 y 4,54:1 · 15,11 y 15,56:1 |
| 2026-12-11 | código, avisos | base → rama | `destructive` / `warning` | 68 llamadas en 46 archivos / 0 → 0 / 68; `ToastVariant` ya no tiene `destructive` |
| 2026-12-11 | volver, a 390 | base → rama | «Exercises»: caja / área / color · «All messages» | 73×21 / 74×44 / `ink-3` → 73×21 / 74×44 / `ink-2` · 95×21 / 96×44, igual |
| 2026-12-11 | detalle de ejercicio, «Exercises» y «Star», 320 / 390 / 768 / 1440 × en/es | base → rama | diferencia entre los centros / color de «Exercises» | 0 → 0 en los 8 (la base ya estaba alineada; la primera versión de `BackLink`, con `self-start`, 8 px) / `oklch(0.64 0.01 80)` → `oklch(0.79 0.01 84)` (`ink-3` → `ink-2`) |
| 2026-12-11 | las siete cargas (la API sin responder), 390 · 1440 × en/es | base → rama | `h1` / `aria-busy` | ninguno → el de la sección, solo para el lector, en las 7 / 5 de 7 → 7 de 7 |
| 2026-12-11 | ídem, al llegar | base → rama | CLS | menos de 0,0005, salvo la conversación a 390 (0,0070) → igual |
| 2026-12-11 | Ajustes › Entrenamiento, Lugares: el cuerpo cargando / vacío, 320 · 390 · 768 · 1440 | base → rama | alto (px) | en: 122 / 146 · 122 / 146 · 122 / 126 · 122 / 126 → 146 / 146 · 146 / 146 · 126 / 126 · 126 / 126; es: 122 / 186 · 122 / 146 · 122 / 147 · 122 / 126 → igual al vacío en los cuatro |
| 2026-12-11 | ídem, la tarjeta | rama | alto cargando = vacío / CLS al llegar el vacío / desborde, 320–1440 × en/es | en 386 · 386 · 308 · 262, es 448 · 386 · 350 · 262 / 0,0001 o menos (las pestañas) / 0 en los 12 |
| 2026-12-11 | ídem, con la API caída: cargando → error, 390 · 1440 | base → rama | cuánto sube Objetivos al llegar el error / la tarjeta con error | 31 · 30 px → 54 · 33 px (la carga, ahora del alto del vacío, es más alta que el error) / 332 · 229, y Objetivos termina donde en la base (608 · 541) |
| 2026-12-11 | todas las pantallas, cada texto de `type-button` con la cara de reemplazo / con Oswald, 390 · 1440 | base → rama | ancho, mediana | 1,10 · 1,098 → 1,008 (p90 1,021) · 1,006; `type-action`, `type-label` y `type-panel`, igual (sin contar «Skip to content», que es `type-action`); ningún botón cambia de renglón |
| 2026-12-11 | Progreso, Strength, Ajustes y Privacidad a 1440, con la fuente 3 s tarde | base → rama | CLS | 0,0004 · 0,0002 · 0,0001 · 0,0001 → 0 en las cuatro |
| 2026-12-11 | la conversación, Historial, Actividad › Tuyas y Ejercicios a 390, con la fuente tarde | base → rama | CLS | 0,0070 · 0,0023 · 0,0016 · 0,0005 → igual (texto de Source Sans: propuesta 21) |
| 2026-12-11 | todas las pantallas (`cls.spec.ts`): normal, fuente 3 s tarde, error y scroll, 390 y 1440 | base → rama | casos con menos de 0,0005 | 260 → 264 de 288 (y 8 que no aplican) |
| 2026-12-11 | ídem, los que cambian 0,0003 o más | base → rama | CLS | Ajustes › Entrenamiento, normal / fuente tarde / error, 390 · 1440: 0,0043 · 0,0006 / 0,0043 · 0,0007 / 0,0067 · 0,0044 → 0 · 0 / 0 · 0 / 0,0119 · 0,0048 (iguales en cuatro corridas de cada build); a 1440, con la cara de los botones, Progreso con la fuente tarde 0,0004 → 0, Body normal, con la fuente tarde y con error 0,0003 → 0 y Strength con la fuente tarde 0,0003 → 0 (las pestañas y los rangos); Progreso › Workouts con error a 1440, 0,0601 → 0,0309, es ruido: en cuatro corridas sale 0,031 o 0,060 en las dos builds |
| 2026-12-11 | 29 páginas, las marcas de color (`.mark-*`), 390 en oscuro · 1440 en claro | rama | las que no muestran su color | 1 de 28 en las dos: la serie actual del vivo (propuesta 23) |
| 2026-12-11 | `focus.spec.ts` | rama | paradas sin anillo o fuera de la vista | 36 pantallas × 390 y 1440, 1.972 paradas: 0 sin anillo, 0 fuera de la vista, 0 tapadas (sin contar el documento al dar la vuelta) |
| 2026-12-11 | las hojas de estilo | base → rama | bytes (con gzip) | la app 131.983 (23.255) → 133.051 (23.390); el sitio 141.842 (26.170) → 142.890 (26.325) |
| 2026-12-11 | landing, Lighthouse 13.7 en el teléfono, 10 corridas intercaladas (`ss-site-preview`) | base → rama | rendimiento, mediana (rango) / LCP / TBT / CLS | 87 (82–94) → 86 (80–91) / 1,44 s en las dos / 486 → 522 ms (229–700 · 355–755) / 0,0004 en las dos; accesibilidad y buenas prácticas 100 y SEO 66 en las dos (falla solo `is-crawlable`: el `noindex` hasta el lanzamiento) |
| 2026-12-11 | ídem, escritorio, 5 + 5 corridas (la segunda tanda con la rama primero) | base → rama | rendimiento, mediana (rango) / TBT | 96,5 (81–99) → 93,5 (87–99) / 136 → 197 ms; por tandas, 126 → 221 con la base primero y 155 → 84 con la rama primero: es el orden, no el código (el chunk principal de la landing mide 186.012 y 186.008 bytes, el mismo código) |
| 2026-12-11 | landing, `landing.mjs shifts`, `anchors` y `hero`, inglés y español | base → rama | CLS al cargar, con la fuente 3 s tarde y al bajar / las anclas / el botón a 375×667 | 0 a 0,0011 en las dos (con la fuente tarde, es-390 0,0009 → 0,0005 y es-1440 0,0008 → 0,0009) / iguales / visible en las dos (341–389 en inglés, 352–400 en español, de 667) |
| 2026-12-11 | rama | — | lock:check / lint / typecheck / tests / build | ok (812 entradas) / ok / ok / 1418/1418 (170 archivos) / ok |
| 2026-12-11 | barrido completo (712 casos), inglés / español | rama | `ui:regression`, 2 workers | 712/712 · 712/712, sin reintentos (17,8 · 18,5 min) |

Lote 11 en `main`. Producción (`https://sunnsteel-frontend.vercel.app`,
`dpl_GuPvmwLnFKcLFKRHCE5wHtxZtfnv`, `d1a2181e`), sin iniciar sesión, con la
cookie de vista previa para la landing.

| Fecha | Pantalla | Build | Métrica | Valor |
| --- | --- | --- | --- | --- |
| 2026-12-11 | Login y la landing, en-390 y es-1440 | prod | hojas / precargas de fuente / `h1` / consola | la landing, las de la build local (`c5b6a8a0…` y `6b271d9f…`); Login, `6b271d9f…` y `64d4041f…`, que es la hoja de la app de la build local más `.border-t-rule-faint` (133.107 bytes contra 133.051; no cambia nada más) / 7 / 1 / 0 |
| 2026-12-11 | Login y un miembro que no existe, en-390 y es-1440 | prod | caras de mayúsculas / fuente del botón / primer Tab / Enter | `Oswald Fallback Arial Caps` y `Oswald Fallback Roboto Caps` en las cuatro / Oswald y después esas dos / Login, la marca (su layout no tiene el salto); el miembro, «Skip to content» 122×44 y «Saltar al contenido» 142×44, en 8,8 / el foco en `<main>`, sin `#` |
| 2026-12-11 | ídem, consola | prod | errores | Login 0; el miembro que no existe, 2: el 404 de `GET /api/profiles/<usuario>`, el del navegador y el `logger.error` del cliente HTTP |
| 2026-12-11 | landing: `hero` a 375×667, `shifts`, `anchors` y consola | prod | el botón / CLS al cargar, con la fuente 3 s tarde y al bajar / anclas / consola | visible (341–389 en inglés, 352–400 en español, de 667) / 0, hasta 0,0009 y 0 / como en la rama / 0 en los cuatro |
| 2026-12-11 | landing, Lighthouse 13.7 | prod | teléfono, 10 + 10 corridas: rendimiento, mediana (rango) · LCP · TBT / escritorio, 5 | 86 (74–95) y 84 (72–95) · 1,70 s · 528 y 593 ms (220–1.563) / 99 (70–99), LCP 0,46 s; accesibilidad, buenas prácticas y SEO 100 |
| 2026-12-11 | ídem, contra el lote 10 en producción (01:57 UTC) | prod | scripts / hilo principal en el teléfono, medianas | 21 y 669.840 bytes en los dos, iguales uno por uno / evaluación de scripts 855 → 1.148 ms, estilo y layout 789 → 1.040, dibujo 233 → 276: todo más lento, la máquina |

Base del lote 12. Una build de producción local de la rama, que es `main`
`d1a2181e` más este registro (`lote12-antes`, con `VERCEL_ENV=production`),
con el backend local y la cuenta de prueba. Los campos y la semana, con el
teléfono emulado (`isMobile`: barras de desplazamiento superpuestas, como
en un teléfono); las cargas, los errores y el guardado fallido, respondidos
en el navegador:

| Fecha | Pantalla | Build | Métrica | Valor |
| --- | --- | --- | --- | --- |
| 2026-12-11 | entrenamiento en vivo, serie hecha / actual / por venir, dos temas, 320 · 360 · 375 · 390 · 768 · 1440 | build local | borde izquierdo | `rule-faint` de 3 px en todas; nunca `--primary` ni `--success-strong` |
| 2026-12-11 | ídem, los campos con el teléfono emulado, 320 · 360 | build local | ancho de reps y RPE / del peso, hecha y actual (alto 44) | 46,2 y 45,0 / 64,7 y 63,0 · 57,9 y 56,8 / 81,1 y 79,5; con Chromium de escritorio a 320 (barra de 15 px), 41,8 y 40,6 / 58,5 y 56,8; «102.5» en Space Mono de 16 px, 49 |
| 2026-12-11 | Inicio, la semana, teléfono emulado, 320 · 360 · 375 · 390 · 414 | build local | ancho de los días (alto 64) / de borde a borde (inyectado) | 40,1–41,1 · 45,8–46,9 · 48,0–49,0 · 50,1–51,1 · 53,6–54,6 / 44,7–45,7 · 50,4–51,4 · 52,6–53,6 · 54,7–55,7 · 58,1–59,1 |
| 2026-12-11 | vivo, una serie que no se guardó (el PUT en 500), 390 en los dos temas · 1440 | build local | color de la línea y de su viñeta / del anillo | `destructive`: oklch(0,66 0,15 28) en oscuro, oklch(0,495 0,17 28) en claro / el mismo (§11.7) |
| 2026-12-11 | calculadora de discos (Bench Press), 390 · 1440 | build local | error / carga / vacío | regla `border-l-destructive`, «Internal server error» en carmesí y «Try again» / un ícono que gira y «Loading equipment…» / caja punteada, texto centrado y «Open settings» con su ícono |
| 2026-12-11 | Descubrir rutinas / el historial de un bloque / editar una rutina, con la API en 500, 390 · 1440 | build local | el error | recuadro con borde carmesí, «Internal server error» y «Try again» / «Revision history could not be loaded…» en carmesí, sin reintento / ícono en un recuadro carmesí, «Error loading routine», «Internal server error», «Back to routines» y «Try again», que no vuelve a leer (4 lecturas antes y después) |
| 2026-12-11 | Ajustes › Perfil, un archivo que no es imagen / el perfil que no se guardó (el PATCH en 500), inglés · español | build local | el aviso | «Error — Please upload a valid image file.» · «Error — Sube un archivo de imagen válido.» / «Error — Error saving profile: Internal server error» · «Error — Error al guardar el perfil: Internal server error» |
| 2026-12-11 | Progreso › Carga, Distribución muscular, 390 · 768 · 1440 | build local | alto de la carga / del mapa / del vacío (px) | 476 en los tres / 1.817 · 1.601 · 1.453 / 90 · 70 · 70 |
| 2026-12-11 | ídem, los datos 1,5 s tarde, sin sesión, teléfono emulado a 390 | build local | CLS, cuenta con series · cuenta nueva (el vacío, simulado) | hoy 0 · 0,0498 · 0,0088 y 0,1488 · 0,1119 · 0,1028; con la carga del alto del mapa (inyectada), 0 · 0 · 0 y 0,3250 · 0,2821 · 0,3501; con Volumen oculto mientras carga Distribución muscular (inyectado), 0 en los seis |
| 2026-12-11 | `/progress/load#volume-trends`, los datos 1,5 s / 4 s tarde, 390 · 1440 | build local | dónde queda el título desde arriba de `<main>` | hoy y con Volumen oculto, 93 · 242 (el final de la página) / hoy 1.443 · 1.219, con Volumen oculto 2.169 · 1.798: fuera de la pantalla en los dos |
| 2026-12-11 | Progreso › Workouts, Constancia, los cuatro meses (el actual primero), inglés / español | build local | renglones de la línea del mes, 320 · 360 · 375 · 390 · 414 · 768 | 2-2-2-1 · 2-2-2-1 · 2-2-1-1 · 2-1-1-1 · 2-1-1-1 · 1-1-1-1 / 3-2-2-2 · 2-2-2-2 · 2-2-2-2 · 2-2-2-1 · 2-2-2-1 · 2-1-1-1; cargando, un renglón vacío |
| 2026-12-11 | 16 páginas, 390 en inglés y en español y 1440, la cara de Source Sans 3 de hoy (`size-adjust` 93,76 %) / por 0,97 · 0,985 · 1,015 · 1,03 (inyectadas) | build local | textos que cambian de renglón al llegar la fuente (en la primera pantalla) | 15 (6) / 17 (7) · 12 (4) · 34 (11) · 43 (15); la conversación a 390, 1 (1) en las cinco |
| 2026-12-11 | la hoja de la app, con y sin `docs/` | build local | clases que salen solo de `docs/` / bytes, minificada · brotli | 113, ninguna en uso / 136.173 → 118.094 · 18.532 → 16.595 |
| 2026-12-11 | Progreso › Carga con un entrenamiento en curso, 390 · 768 · 1440 | build local | CLS de `<main>` al llegar la banda de la sesión activa | 0,0626 · 0,0323 · 0,0281; sin sesión, 0 |

Lote 12 en la rama. La build de producción local de la rama (con
`VERCEL_ENV=production`) contra la de la base (`base12w`, `6e4e7aae`), con
el backend local y la cuenta de prueba; debajo de 768, las sondas emulan
el teléfono. «base → rama»:

| Fecha | Pantalla | Build | Métrica | Valor |
| --- | --- | --- | --- | --- |
| 2026-12-11 | vivo, serie hecha / actual / por venir, dos temas, 320 · 360 · 375 · 390 · 768 · 1440 | base → rama | borde izquierdo (3 px) | `rule-faint` en las tres → `success` / `primary` / transparente, en los 12 casos; el de arriba sigue en `rule-faint` |
| 2026-12-11 | ídem, contraste de la regla con el fondo (las capturas), 390, oscuro · claro | base → rama | hecha / actual | 1,30 · 1,53 → 8,14 · 4,11:1 / 1,47 · 1,19 → 17,09 · 12,09:1 |
| 2026-12-11 | ídem, los campos a 320 | base → rama | reps · peso · RPE | 45–46 · 63–65 · 45–46 × 44, iguales |
| 2026-12-11 | vivo, una serie que no se guardó (el PUT en 500), 390 en los dos temas · 1440 | base → rama | la línea / la marca / el anillo | `destructive` (5,41 · 6,24:1) → `ink-2` (9,28 · 8,64:1) / viñeta carmesí → `TriangleAlert` en `warning-strong` (8,06 · 4,54:1) / `destructive` → `warning-strong`, 2 px |
| 2026-12-11 | Inicio, la semana, teléfono emulado, 320 · 360 · 375 · 390 · 414 | base → rama | ancho de los días (alto 64) | 40,1–41,1 · 45,8–46,9 · 48,0–49,0 · 50,1–51,1 · 53,6–54,6 → 44,7–45,7 · 50,4–51,4 · 52,6–53,6 · 54,7–55,7 · 58,1–59,1; la banda, de borde a borde |
| 2026-12-11 | ídem, en la auditoría (Chromium de escritorio: 305 px a 320) | base → rama | ancho de los días / controles de menos de 44 | 38 → 43 / 7 → 6 |
| 2026-12-11 | calculadora de discos, 390 | base → rama | alto del diálogo: error / carga / vacío | 237 / 236 / 302 → 253 / 258 / 253; de la carga al vacío, +66 → −5 |
| 2026-12-11 | ídem | base → rama | el error / la carga / el vacío | recuadro con regla y texto carmesí → `InlineError` «Training locations could not be loaded», «Internal server error» y «Try again» / ícono que gira → `LoadingRows` («Loading equipment…») / caja punteada → `EmptyModule` con «Open settings» |
| 2026-12-11 | Descubrir / el historial de un bloque / editar una rutina / los entrenamientos de hoy, con la API en 500 | base → rama | el error | carmesí en los cuatro → `InlineError` (`mark-warning`) en los cuatro: «Shared routines could not be loaded» con «Try again» / su texto de hoy como título, sin reintento / «Error loading routine» con «Try again» y un solo «Back to routines» / «Today’s workouts could not be loaded», sin reintento |
| 2026-12-11 | ídem, alto | base → rama | Descubrir a 320 · 375 · 390 / editar a 320 | +33 · +14 · +14 / −91 |
| 2026-12-11 | editar una rutina, «Try again» | base → rama | lecturas de la rutina antes / después del clic | 4 / 4 → 4 / 4 (lógica 8) |
| 2026-12-11 | Ajustes › Perfil, la foto / el perfil que no se guardó (el PATCH en 500), inglés · español | base → rama | el aviso | «Error — Please upload a valid image file.» → «Your photo was not changed — Please upload a valid image file.» · «Tu foto no se cambió — Sube un archivo de imagen válido.» / «Error — Error saving profile: Internal server error» → «Your profile was not saved — Internal server error» · «Tu perfil no se guardó — Internal server error» |
| 2026-12-11 | mensajes | base → rama | claves | 3 nuevas en los dos idiomas (`settings.profilePage.profileNotSaved`, `routines.discovery.loadError`, `planning.dashboardActions.todayLoadError`); 7 frases en inglés en sentence case; 4 sin uso |
| 2026-12-11 | Progreso › Carga, el mapa 1,5 s tarde, 390 (teléfono) · 768 · 1440 | base → rama | CLS, cuenta con series · cuenta nueva (el vacío, simulado) | 0 · 0,0498 · 0,0088 y 0,1488 · 0,1119 · 0,1028 → 0 en los seis |
| 2026-12-11 | ídem, cargando, 390 | base → rama | alto de `<main>` / de la carga de Distribución muscular | 1.346 → 795 (Volumen, oculto) / 476, igual |
| 2026-12-11 | `/progress/load#volume-trends`, los datos 1,5 s / 4 s tarde, 390 · 1440 | rama | dónde queda el título desde arriba de `<main>` | 1,5 s: 93 · 242 px, como la base; 4 s: queda debajo de la pantalla (la página no baja), como la base |
| 2026-12-11 | Progreso › Workouts, Constancia, los cuatro meses, inglés / español, 320 a 768 | base → rama | renglones de la línea del mes cargado | los mismos |
| 2026-12-11 | ídem, cargando y con error, debajo de `sm` | base → rama | alto de la línea | 1 renglón → 2 (+21 px) |
| 2026-12-11 | las ocho pantallas que cambian (`cls.spec.ts`): normal, fuente 3 s tarde, error y scroll, 390 y 1440, y el vivo | base → rama | casos con menos de 0,0005 | 51 → 57 de 64; ninguno empeora 0,0005 o más |
| 2026-12-11 | ídem, los que cambian | base → rama | CLS | Progreso › Carga con error, 390 · 1440: 0,1045 · 0,0441 → 0 · 0; normal y con la fuente tarde a 1440: 0,0088 · 0,0089 → 0 · 0,0001; Progreso › Workouts normal y con la fuente tarde a 390: 0,0035 · 0,0035 → 0,0004 · 0,0004; con error a 390, 0,0273 → 0,0234, y a 1440, 0,0599 → 0,0309 (el ruido conocido) |
| 2026-12-11 | auditoría de las ocho pantallas: llena, con error y cargando a 320 · 375 · 390 · 768 · 1280 · 1440 (llena también en claro), y el vivo / en español a 320 y 390 | base → rama | casos / desborde / contraste / texto chico / consola / `h1` distinto de 1 | 192 + 24 / 64 + 8 / 0 / 0 / 0 / 0 / 0, en las dos |
| 2026-12-11 | ídem | base → rama | controles de menos de 44, inglés · español | 4.054 · 30 → 4.046 · 28: se van «Back to routines» (136×40) y «TRY AGAIN» (104×40) de editar y, mientras carga, los de Volumen (30 → 27); entra el «Try again» de `InlineError` (95×36 desde 768) |
| 2026-12-11 | las capturas llenas de las ocho pantallas a 390, 768 y 1440 (oscuro) y 1440 (claro) | base → rama | píxeles distintos | 0,021 % o menos en las 32: los datos de hoy (las sesiones de prueba) y «Profile privacy» |
| 2026-12-11 | `focus.spec.ts`, 7 pantallas × 390 y 1440 | base → rama | paradas sin anillo / fuera de la vista / tapadas | 445 paradas: 0 / 0 / 0, en las dos |
| 2026-12-11 | la hoja de la app | base → rama | bytes (brotli · gzip) / selectores | 133.107 (18.670 · 23.397) → 116.586 (16.723 · 20.937) / 1.431 → 1.318: se van 111 que salían solo de `docs/` (ninguna en uso) y 5 que el lote dejó de usar (`h-1.5`, `w-1.5`, `ring-destructive`, `border-dashed`, `py-12`); entran 3 |
| 2026-12-11 | las hojas del sitio | base → rama | nombre | `c5b6a8a0…` y `6b271d9f…`, iguales |
| 2026-12-11 | JavaScript con gzip, por ruta | base → rama | primera carga | igual o hasta 1 KB menos; la landing 197.734 → 197.182, Login 261.290 → 260.893 |
| 2026-12-11 | Login, Lighthouse 13.7 en el teléfono, 10 corridas intercaladas | base → rama | rendimiento, mediana (rango) / LCP / FCP / TBT / SI / CLS | 69 (59–73) → 70,5 (48–77) / 4.952 → 4.892 ms / 1.378 → 1.369 / 535 → 451 / 1.463 → 1.629 / 0; accesibilidad y buenas prácticas 100 en las dos; CSS transferido 25.973 → 23.513 B |
| 2026-12-12 | la rama | prod | `npm run verify` | lock:check, lint y typecheck OK; 1.418/1.418 (170 archivos); build OK |
| 2026-12-11 | barrido completo, español | prod | `ui:regression`, 2 workers | 712/712 (25,7 min), sin inestables |
| 2026-12-12 | barrido completo, inglés | prod | ídem | 712/712 (21,3 min), sin inestables; la primera vez no corrió (el backend se reinició, sesión 28) |

Lote 12 en `main` (producción, `7058a8d3`, Vercel
`dpl_FPDn1maCvrtkm46SmTSwNwYKH4yK`), sin iniciar sesión:

| Fecha | Pantalla | Build | Métrica | Valor |
| --- | --- | --- | --- | --- |
| 2026-12-12 | Login y la landing, 390 en inglés y 1440 en español | prod | hojas | Login: `3894053b65636dde.css` (la de la app) y `6b271d9fc345fb55.css`; la landing: `c5b6a8a097c41e78.css` y `6b271d9fc345fb55.css`; las cuatro, con el nombre de la build local |
| 2026-12-12 | ídem, y el perfil de un miembro que no existe | prod | `h1` / consola | 1 / 0 en Login y la landing; el miembro que no existe, «Skip to content» primero y los 404 esperados |
| 2026-12-12 | Login, Lighthouse 13.7 en el teléfono (10 corridas) | prod | rendimiento, mediana (rango) / FCP / LCP / TBT / SI / CLS | 59,5 (50–69) / 1.507 / 5.391 ms (5.234–6.829) / 632 / 3.730 / 0 |
| 2026-12-12 | Login, Lighthouse 13.7 en escritorio (5 corridas) | prod | rendimiento, mediana (rango) / FCP / LCP / TBT / CLS | 87 (75–95) / 613 / 1.243 ms / 152 / 0 |
| 2026-12-12 | ídem, las 15 | prod | accesibilidad / buenas prácticas / SEO / CSS transferido | 100 / 100 / 92 (el canonical, lote 7) / 22,7–22,9 KB |

Lote 13, base (`lote13-antes`, build local de `main` `7058a8d3` más el
registro):

| Fecha | Pantalla | Build | Métrica | Valor |
| --- | --- | --- | --- | --- |
| 2026-12-12 | Rutinas, la tira de días de las dos rutinas (tres y cuatro días de descanso), 320 · 390 · 768 · 1440 | build local | renglones, inglés / español | 2 y 2 / 3 y 3 · 2 y 2 / 2 y 2 · 2 y 1 / 2 y 2 · 1 y 1 / 1 y 1 |
| 2026-12-12 | ídem, en dos renglones en su columna (simulado) | build local | renglones, inglés / español; alto de la tarjeta | 2 y 3 / 2 y 3 · 2 y 2 / 2 y 2 · 2 y 2 / 2 y 2 · 2 y 2 / 2 y 2; la segunda +20 px a 320 y a 768 en inglés, la primera −20 a 320 en español, +19 por tarjeta a 1440 |
| 2026-12-12 | Registro, recuperar y Login con el proveedor simulado, 390 en español | build local | aviso | registro (400 con mensaje propio): «No se pudo crear la cuenta» + «Signups not allowed for this instance. Inténtalo de nuevo…»; recuperar (500): «No se pudo enviar el enlace» + «{}. Inténtalo de nuevo…»; Login (correo sin confirmar, y 500): «No se pudo iniciar sesión» + «Revisa tus credenciales.»; en inglés, lo mismo |
| 2026-12-12 | Progreso › Carga con un entrenamiento en curso, 390 · 390 teléfono · 768 · 1440 | build local | CLS (3 corridas, iguales) | hoy 0,0626 · 0 · 0,0323 · 0,0281; con su alto desde el primer cuadro (simulado) 0 · 0 · 0 · 0; terminado en otro dispositivo (2 corridas): simulado 0,0626 · 0 · 0,0323 · 0,0281, hoy 0 |
| 2026-12-12 | Progreso › Workouts con la lectura del mes en 500, 320 es · 390 en · 390 es · 768 es | build local | CLS | como está 0 · 0,0244 · 0,0245 · 0,03; un renglón con error (simulado) 0,0093 · 0,0621 · 0,0622 · 0,03 |
| 2026-12-12 | Una sesión terminada en `/workouts/sessions/<id>`, 390 | build local | lo que muestra | ABORTED de 13 min 36 s: «Elapsed 2h 31m» contando, «Finish Session» (dos) y «Discard», 12 campos editables; COMPLETED: «Elapsed 342h 50m», los mismos botones; en Historial, «Ended early» o «Completed» con su duración |
| 2026-12-12 | La cuenta de prueba | API local | sesiones | 54: 43 completas (4 «PLAT-04 dry run (delete me)», de 14 a 18 s) y 11 ABORTED (2 de esta base) |
| 2026-12-12 | El perfil propio con sesión, 390 en · 1440 es | build local | la barra | marca, tema, «Sign in», «Join» / «Iniciar sesión», «Unirme» |
| 2026-12-12 | Editar una rutina con la lectura en 500, 390 | build local | lecturas antes / después de «Try again» | 4 / 4 |

Lote 13 en la rama. La build de producción local de la rama (con
`VERCEL_ENV=production`, después de `a8704351`) contra la de la base
(`base13w`, `7058a8d3`), con el backend local y la cuenta de prueba;
debajo de 768, las sondas emulan el teléfono. «base → rama»:

| Fecha | Pantalla | Build | Métrica | Valor |
| --- | --- | --- | --- | --- |
| 2026-12-12 | Rutinas, la tira semanal de las dos tarjetas (tres y cuatro días de descanso), inglés · español | base → rama | renglones (alto de la tarjeta) | 320 en: la segunda 2 → 3 (164 → 184); 320 es: la primera 3 → 2 (275 → 256), la segunda 3, partida en una coma; 768 en: la segunda 1 → 2 (+19); 375 y 390: los mismos dos, partidos entre los días y el descanso; desde 1024, uno; el texto, igual |
| 2026-12-12 | ídem, una rotación (la primera tarjeta) | base → rama | renglones | 390: 4 → 5 (+20 px); 768: 3 → 4 (+19); 320 en, la segunda +1; 320 es, 375 y desde 1024, iguales |
| 2026-12-12 | ídem, el color de la tira | rama | color calculado | `oklch(0.64 0.01 80)` en todas sus partes, como la base (el naranja de una captura era el suavizado) |
| 2026-12-12 | Registro, recuperar y Login con el proveedor simulado, 390, español · inglés | base → rama | aviso | registro con un mensaje que la app no conoce (400) y con 500, recuperar con 500: «Signups not allowed…», «Database error…», «{}.» → «Ocurrió un error inesperado. Inténtalo de nuevo. Si el problema continúa, contacta a soporte.» / «An unexpected error occurred…»; Login: correo sin confirmar → «Primero confirma tu correo con el enlace que te enviamos.», 500 → el texto inesperado, sin conexión → «Error de conexión. No se pudo conectar con el servidor…» (los tres decían «Revisa tus credenciales.»); credenciales malas, igual |
| 2026-12-12 | Progreso › Carga con un entrenamiento en curso, 390 · 390 teléfono · 768 · 1440 | base → rama | CLS (3 corridas, iguales) | 0,0626 · 0 · 0,0323 · 0,0281 → 0 · 0 · 0 · 0; la banda, antes de que responda el servidor (la lectura retenida 3 s) |
| 2026-12-12 | ídem, el dispositivo nombra un entrenamiento terminado | base → rama | CLS (2 corridas) / la cookie después | 0 · 0 · 0 · 0 → 0,0626 · 0 · 0,0323 · 0,0281 / borrada en las dos |
| 2026-12-12 | Una sesión pasada en `/workouts/sessions/<id>`: ABORTED y COMPLETED, 390 en · 390 es · 1440 en | base → rama | dónde queda | el vivo («Elapsed» contando, «Finish Session», «Discard», campos) → `/workouts/history/<id>` en los seis, con `replace` (el historial del navegador, 2 entradas), sin botones ni campos del vivo |
| 2026-12-12 | ídem, con otro entrenamiento en curso, 390 · 1440 | rama | CLS del paso | primer arreglo (`d76d1971`): 0,0675 · 0,0281 (la banda se iba y volvía); con `a8704351`, 0 · 0 en la ABORTED; la COMPLETED, lo mismo que abierta directo (0,36 · 0,31, el resumen; propuesta 28) |
| 2026-12-12 | Enlaces a sesiones pasadas: Inicio (actividad reciente), Progreso › Fuerza, Progreso › Workouts, Agenda | base → rama | adónde llevan / «atrás» | el vivo → Historial en los tres primeros, y «atrás» vuelve al origen; los dos de la Agenda eran del entrenamiento en curso y abren el vivo, en las dos |
| 2026-12-12 | El vivo, con entrenamientos de prueba, 390 | rama | terminar / descartar / terminado en otro dispositivo / el diálogo de 48 h | el resumen sigue en su lugar a los 7 s y «Continue to dashboard» lleva a Inicio / Inicio / sigue abierto hasta que la app lo sabe (al reconectar) y pasa a Historial / «Recover your workout» y «Discard» lleva a Inicio, sin pasar por Historial |
| 2026-12-12 | La barra pública con sesión: un perfil y `/baja`, 390 en · 1440 es · 320 es | base → rama | la barra / dónde queda el botón del tema (x) / CLS | marca, tema, «Sign in», «Join» → marca y tema / 215 → 330 · 1044 → 1232 · 88 → 260 / 0 → 0 a 390 y 320; 1440, el perfil 0 → 0,0009 y `/baja` 0,0002 → 0,0095 |
| 2026-12-12 | ídem, sin sesión | base → rama | la barra / CLS | igual / igual (`/baja` a 1440 en español, 0,0282 en las dos: el pie) |
| 2026-12-12 | Editar una rutina con la lectura en 500, 390 | base → rama | lecturas antes / después de «Try again» | 4 / 4 → 4 / 8; mientras vuelve a leer, la carga de la sección («Loading routine data»); el aviso, 117–118 px; sin saltos después del clic |
| 2026-12-12 | La cuenta de prueba | base local | sesiones | 20 borradas (11 ABORTED de antes, 4 «PLAT-04 dry run», y 2 COMPLETED y 3 ABORTED de las sondas de este lote): 59 → 39, todas completas; la API borró las 20 |
| 2026-12-12 | Restablecer con la contraseña actual (el proveedor simulado, 422 `same_password`), 390, español · inglés | base → rama | aviso | «New password should be different from the old password.. Inténtalo de nuevo…» / «….. Please try again…» → el texto inesperado en los dos idiomas (propuesta 22 de textos) |
| 2026-12-12 | Login con 429 (`over_request_rate_limit`), ídem | base → rama | aviso | «Revisa tus credenciales.» / «Please check your credentials.» en las dos (lógica 10) |
| 2026-12-12 | Login, teléfono (Lighthouse 13.7, 10 corridas intercaladas, base en :3001) | base → rama | rendimiento, mediana (rango) · LCP · TBT · CLS | 74,5 (65–79) → 77 (69–79) · 4.774 → 4.607 ms · 351 → 295 ms · 0 → 0; accesibilidad 100 en las dos |
| 2026-12-12 | ídem | base → rama | CSS · JavaScript transferidos | 23.513 → 23.526 B · 428.904 → 429.744 B |
| 2026-12-12 | La hoja de la app (`next build`) | base → rama | bytes · brotli · gzip · selectores | 116.586 → 116.682 · 16.723 → 16.729 · 20.889 → 20.903 · 1.362 → 1.363 (`max-lg:hidden`); las del sitio, iguales |
| 2026-12-12 | JavaScript por ruta (`next build`) | base → rama | primera carga | 16 de 60 rutas iguales, las demás ±0,4 kB; primera carga igual o 1 kB menos; Login 3,52 → 3,51 kB (261 kB); el vivo 68,7 → 69,1 kB (400 kB); compartido 109 kB; middleware 100 → 99,8 kB |
| 2026-12-12 | Auditoría de las ocho pantallas que toca el lote (`UI_PASS_ONLY`: rutinas, editar rutina, `session`, detalle de Historial, Inicio, Login, registro, recuperar), llena, error y carga: 156 en inglés (320–1440) y 52 en español (320, 390) | base → rama | casos · desborde · contraste · texto chico · consola · sin `h1` | 156 + 52 → 156 + 52 · 0 · 0 · 0 · 0 · 0 en las dos |
| 2026-12-12 | ídem | base → rama | controles de menos de 44 px, inglés · español | 1.750 · 12 → 1.696 · 12 (−54, todos en `session`, que ahora es la página de Historial); el resto, la barra lateral (239×36) y la semana de Inicio a 320 en español (43×64), como antes |
| 2026-12-12 | ídem | base → rama | alto de `<main>` | igual salvo `session`: el vivo → la página de Historial (966 → 2.808 a 1280, 1.019 → 3.434 a 390, 1.183 → 4.745 a 320) |
| 2026-12-12 | ídem | base → rama | capturas píxel a píxel, inglés · español | 183 de 229 · 62 de 80 idénticas; las demás: la tira de Rutinas (en español a 320, 727 → 747 px de página), `session` y el ángulo del spinner de Editar rutina cargando |
| 2026-12-12 | Rutinas en español a 305 px (Chromium de escritorio a 320, con la barra de desplazamiento) | base → rama | renglones de la primera tarjeta | 3 → 4 («Sáb» y «Mié» quedan solos; +20 px); en el teléfono a 320, 3 → 2 |
| 2026-12-12 | CLS de las mismas pantallas y los perfiles (`cls.spec.ts`: normal, fuente tarde, error y scroll a 390 y 1440; 72 casos) | base → rama | casos por debajo de 0,0005 | 62 → 59: `session` 0 → 0,4080 a 390 y 0 → 0,3684 a 1440 (con la fuente tarde, 0,0441 → 0,4038 y 0 → 0,3488), que es el detalle de Historial; el detalle mismo, 0,4087 → 0,4074 a 390 y 0,3700 → 0,3698 a 1440 (propuesta 28); los demás, ±0,0003 |
| 2026-12-12 | Teclado (`focus.spec.ts`, 16 recorridos de 28 pasos, sin las paradas en `body`) | base → rama | paradas · sin anillo · fuera de la vista · tapadas | 433 · 0 · 0 · 0 → igual, en el mismo orden |
| 2026-12-12 | Barridos completos (`npm run ui:regression`, 2 workers, después de `ui:refresh`) | rama | inglés · español | 712/712 (18,3 min) · 712/712 (20,5 min) |
| 2026-12-12 | `npm run verify`, con los servidores parados | rama | lock:check · lint · typecheck · tests · build | OK (812 entradas) · OK · OK · 1.425/1.425 (172 archivos; la base, 1.418 en 170) · OK |

Lote 13 en `main` (producción, `51fb39f6`, Vercel
`dpl_5JeGaKUdEaYLmXMiartJ8jHaKasr`), sin iniciar sesión:

| Fecha | Pantalla | Build | Métrica | Valor |
| --- | --- | --- | --- | --- |
| 2026-12-12 | Login y la landing, 390 en inglés y 1440 en español | prod | hojas | Login: `edd80efafecd9f67.css` (la de la app, nueva por `max-lg:hidden`) y `6b271d9fc345fb55.css`; la landing: `c5b6a8a097c41e78.css` y `6b271d9fc345fb55.css`; las cuatro, con el nombre de la build local |
| 2026-12-12 | ídem | prod | `h1` / consola | 1 / 0 en las cuatro |
| 2026-12-12 | La barra pública con la sesión cerrada: un miembro que no existe y `/baja`, 390 en inglés y 1440 en español | prod | enlaces / consola | marca, «Sign in» y «Join» / «Iniciar sesión» y «Unirme», como antes (8a) / 0 en `/baja`; en el miembro, los dos 404 esperados |
| 2026-12-12 | Login, Lighthouse 13.7 en el teléfono (10 corridas) | prod | rendimiento, mediana (rango) / FCP / LCP / TBT / SI / CLS | 66,5 (61–72) / 1.398 / 5.808 ms (5.771–5.873) / 480 / 1.824 / 0 |
| 2026-12-12 | Login, Lighthouse 13.7 en escritorio (5 corridas) | prod | rendimiento, mediana (rango) / FCP / LCP / TBT / CLS | 97 (97–97) / 364 / 1.277 ms / 9 / 0 |
| 2026-12-12 | ídem, las 15 | prod | accesibilidad / buenas prácticas / SEO / CSS transferido | 100 / 100 / 92 (el canonical, lote 7) / 22,8–23,0 KB |

Lote 14, base (`lote14-antes`, build local de `main` `51fb39f6` más el
registro):

| Fecha | Pantalla | Build | Métrica | Valor |
| --- | --- | --- | --- | --- |
| 2026-12-12 | Restablecer con la contraseña actual (`same_password`, 422, simulado), 390 | build local | aviso, español / inglés | «No se pudo actualizar tu contraseña» + «Ocurrió un error inesperado. Inténtalo de nuevo. Si el problema continúa, contacta a soporte.» / «Unable to update your password» + «An unexpected error occurred. Please try again. If the problem persists, contact support.» |
| 2026-12-12 | Login con un 429 (`over_request_rate_limit`, simulado), 390 | build local | aviso, español / inglés | «No se pudo iniciar sesión» + «Revisa tus credenciales.» / «Unable to sign in» + «Please check your credentials.»: lo mismo que con credenciales malas |
| 2026-12-12 | Registro y recuperar con un 429 (simulado), 390 | build local | aviso con «Email rate limit exceeded» / con «For security purposes, you can only request this after 46 seconds.» | «Demasiados intentos. Hiciste demasiadas solicitudes. Espera unos minutos e inténtalo de nuevo.» / el error inesperado; en inglés, igual |
| 2026-12-12 | Detalle de Historial de una sesión completa (`749c…`), directo, 320 · 375 · 390 · 768 · 1280 · 1440 en inglés; 320 · 390 en español | build local | CLS | 0,1854 · 0,2969 · 0,4275 · 0,3138 · 0,3416 · 0,3703; 0,1871 · 0,4274 |
| 2026-12-12 | ídem | build local | la sesión en pantalla / el resumen, desde la navegación; lecturas | 580–808 ms / 0,18–0,33 s después; resumen y correcciones empiezan cuando llega la sesión y tardan 20–60 ms cada una |
| 2026-12-12 | ídem, 390 · 768 · 1440 | build local | cifras de la cabecera / alto del resumen / los ejercicios, antes → después | 97 · 64 · 43 px (se van) / 1.602 · 1.340 · 1.187 px / 400 → 1.963 · 405 → 1.743 · 347 → 1.553 |
| 2026-12-12 | ídem, desde la dirección del vivo (5a) / desde la lista de Historial, 390 · 1440 | build local | CLS | 0,4405 · 0,3703 / 0 · 0 (el salto cae dentro de los 500 ms del clic: la métrica no lo cuenta) |
| 2026-12-12 | ídem, con el resumen en 500 / la sesión leída como ABORTED (simulado), 390 · 1440 | build local | CLS; lo que muestra | 0,0479 · 0,0299 (llegan las correcciones) y «Loading session recap...» durante los reintentos (unos 7 s) / 0 · 0, sin leer resumen ni correcciones |
| 2026-12-12 | Detalle de Historial de 12 sesiones de la cuenta, 390 · 1440 | build local | alto del resumen / CLS | 865–1.761 · 685–1.348 px / 0,32–0,43 · 0,16–0,39 |
| 2026-12-12 | Auditoría del detalle de Historial, Login, registro, recuperar y restablecer: llena, con error y cargando a 320 · 375 · 390 · 768 · 1280 · 1440 / en español a 320 y 390 | build local | casos; desborde, contraste, texto chico, `h1` | 72/72 / 24/24; 0 en todos; consola: solo los 500 del estado de error |
| 2026-12-12 | Las mismas cinco (`cls.spec.ts`: normal, fuente tarde, error y scroll, 390 y 1440) | build local | casos por debajo de 0,0005 | 36 de 40: los otros cuatro, el detalle de Historial normal y con la fuente tarde (0,4085 · 0,3703 y 0,4085 · 0,3696) |
| 2026-12-12 | `focus.spec.ts`: detalle de Historial, Login y restablecer, 390 y 1440 | build local | paradas sin anillo / fuera de la vista / tapadas | 161 paradas: 0 / 0 / 0 |

Lote 14, rama (`lote14-despues`, build local de `9f2d135c`; el CLS del
detalle, el movimiento reducido, Lighthouse y los barridos en `dbc3f1a5`),
contra la base (`lote14-antes`):

| Fecha | Pantalla | Build | Métrica | Valor |
| --- | --- | --- | --- | --- |
| 2026-12-12 | Restablecer con la contraseña actual (`same_password`, 422, simulado), 390 | base → rama | aviso, español / inglés | el error inesperado → «No se pudo actualizar tu contraseña» + «Elige una contraseña distinta de la actual.» / «Unable to update your password» + «Choose a password different from your current one.»; una llamada al proveedor en las dos |
| 2026-12-12 | Login con un 429 (`over_request_rate_limit`, simulado), 390 | base → rama | aviso, español / inglés | «Revisa tus credenciales.» → «Demasiados intentos. Hiciste demasiadas solicitudes. Espera unos minutos e inténtalo de nuevo.» / «Please check your credentials.» → «Too many attempts. You have made too many requests. Please wait a few minutes and try again.»; con credenciales malas, igual |
| 2026-12-12 | Registro y recuperar con un 429 con «For security purposes, you can only request this after 46 seconds.» / con «Email rate limit exceeded» (simulado), 390 | base → rama | aviso | el error inesperado → «Demasiados intentos…» / «Demasiados intentos…», igual; en inglés, lo mismo |
| 2026-12-12 | Detalle de Historial (`749c…`), directo, 320 · 375 · 390 · 768 · 1280 · 1440 en inglés; 320 · 390 en español | base → rama | CLS | 0,1854 · 0,2969 · 0,4275 · 0,3138 · 0,3416 · 0,3703; 0,1871 · 0,4274 → 0 en los ocho |
| 2026-12-12 | ídem | base → rama | cuándo aparece, desde que llega la sesión (una corrida por ancho) | la sesión sola a +13–135 ms y completa a +247–400 ms → completa, de una vez, a +158–204 ms: lo primero llega 62–191 ms más tarde y lo completo 43–242 ms antes |
| 2026-12-12 | ídem, desde la dirección del vivo / desde la lista de Historial, 390 · 1440 | base → rama | CLS | 0,4405 · 0,3703 → 0 · 0 / 0 · 0 (el salto caía dentro de los 500 ms del clic) → 0 · 0, sin ningún desplazamiento registrado |
| 2026-12-12 | ídem, con el resumen en 500 (simulado), 390 · 1440 | base → rama | CLS; lo que muestra | 0,0479 · 0,0299 → 0 · 0 (las correcciones llegan con la página); «Loading session recap...» de 0,9 s a 8,1 s y el aviso → de 0,75–0,88 s a 7,9–8,0 s y el aviso, en los dos idiomas |
| 2026-12-12 | ídem, la sesión leída como ABORTED (simulado), 390 · 1440 | base → rama | CLS; lecturas | 0 · 0 → 0 · 0; ni resumen ni correcciones, como antes |
| 2026-12-12 | ídem, con el resumen retenido 2,5 s, 390 · 1440 · 390 en español | base → rama | CLS; cuándo aparece | 0,4408 · 0,3506 · 0,451 → 0 · 0 · 0; la página espera con sus filas de carga y aparece a los 3,0 s con todo |
| 2026-12-12 | Detalle de Historial de 12 sesiones de la cuenta, 390 · 1440 | base → rama | CLS | 0,32–0,43 · 0,16–0,39 → 0 en las 24 |
| 2026-12-12 | Auditoría del detalle de Historial, Login, registro, recuperar y restablecer: llena, con error y cargando a 320 · 375 · 390 · 768 · 1280 · 1440 / en español a 320 y 390 | base → rama | casos; desborde, contraste, texto chico, `h1`, consola | 72/72 y 24/24 → 72/72 y 24/24; el resumen, idéntico en los dos idiomas |
| 2026-12-12 | Las mismas cinco (`cls.spec.ts`: normal, fuente tarde, error y scroll, 390 y 1440) | base → rama | casos por debajo de 0,0005 | 36 → 40 de 40: los cuatro del detalle, de 0,3696–0,4085 a 0–0,0001; ninguno empeora. En `dbc3f1a5`: 0–0,0001 en los ocho |
| 2026-12-12 | `focus.spec.ts`: detalle de Historial, Login y restablecer, 390 y 1440 | base → rama | paradas; sin anillo / fuera de la vista / tapadas | 161; 0 / 0 / 0 → igual, en el mismo orden |
| 2026-12-12 | Movimiento reducido (`UI_PASS_REDUCED_MOTION=1`): las cinco, 390 y 1440 | rama | casos; desborde, contraste, texto chico, `h1`, consola | 22/22 (las cinco llenas en los dos temas; el detalle, también cargando): sin desbordes, contraste, texto chico ni consola; un `h1` en cada una |
| 2026-12-12 | Peso (las dos builds en la misma carpeta) | base → rama | JavaScript de la página; primera carga; hojas | recuperar, Login, restablecer y registro 2,67 · 3,51 · 6,32 · 5,36 kB, iguales; detalle de Historial 16,9 → 17 kB; primera carga igual (331 kB); las hojas, las mismas |
| 2026-12-12 | Login, teléfono (Lighthouse 13.7, 10 corridas intercaladas, base en :3001) | base → rama | rendimiento, mediana (rango) · LCP · TBT · CLS · accesibilidad | 70 (61–75) · 5,06 s · 391 ms · 0 · 100 → 72 (59–75) · 4,85 s · 390 ms · 0 · 100; CSS transferido, 23.526 B en las dos |
| 2026-12-12 | Barrido de Login, registro, recuperar, restablecer, Historial y su detalle con las suites de interacción, inglés / español, 2 workers | rama | casos | 143/143 / 143/143 (4,6 y 4,7 min) |
| 2026-12-12 | `npm run verify` | rama | tests; build | 1.433/1.433 (173 archivos; la base, 1.425 en 172); OK, con `lock:check` (812 entradas), lint y typecheck |

Lote 14 en `main` (producción, `dee7f806`, Vercel
`dpl_D9gnhqPMHfHakZVD9SgJxKw9PCxB`), sin iniciar sesión:

| Fecha | Pantalla | Build | Métrica | Valor |
| --- | --- | --- | --- | --- |
| 2026-12-12 | Login y la landing, 390 en inglés y 1440 en español | prod | hojas; precargas de fuente | Login: `edd80efafecd9f67.css` y `6b271d9fc345fb55.css`; la landing: `c5b6a8a097c41e78.css` y `6b271d9fc345fb55.css`, las de la build local; 7 precargas en las cuatro |
| 2026-12-12 | Login, registro y recuperar, 390 en inglés y 1440 en español | prod | estado / `h1` / consola | 200 / 1 / 0 en las seis |
| 2026-12-12 | Login, ídem | prod | lo del lote 14 en lo servido | el texto nuevo en la página («different from your current one» / «distinta de la actual»), y en los 51 scripts el mensaje del proveedor que reconoce («different from the old password») y `rateLimited`, en las dos |
| 2026-12-12 | Login, Lighthouse 13.7 en el teléfono (10 corridas) | prod | rendimiento, mediana (rango) / FCP / LCP / TBT / SI / CLS | 64 (55–70) / 1.406 / 6.097 ms (5.251–6.272) / 598 / 1.716 / 0 |
| 2026-12-12 | Login, Lighthouse 13.7 en escritorio (5 corridas) | prod | rendimiento, mediana (rango) / FCP / LCP / TBT / CLS | 97 (96–99) / 394 / 1.312 ms (982–1.342) / 39 / 0 |
| 2026-12-12 | ídem, las 15 | prod | accesibilidad / buenas prácticas / SEO / CSS transferido | 100 / 100 / 92 (el canonical, lote 7) / 22,8–22,9 KB |

Lote 15, base (`lote15-antes`, build local de `main` `dee7f806` más el
registro; el vivo, en `lote15-antes-live`; 320, en `lote15-antes-320`):

| Fecha | Pantalla | Build | Métrica | Valor |
| --- | --- | --- | --- | --- |
| 2026-12-12 | Toda la app, 57 rutas (`audit.spec.ts`): llena, larga en español, vacía, con error y cargando a 390 · 768 · 1440, llena también en claro; el vivo, con un entrenamiento de prueba | build local | casos | 891 + 18 (el perfil de otro miembro) + 21 (el vivo): todos pasan (33,4 · 1,4 · 2,2 min, 2 workers) |
| 2026-12-12 | ídem | build local | contraste AA / texto < 12 px | 0 / 0 |
| 2026-12-12 | ídem | build local | desborde horizontal | Inicio, largo: 264 px @390 y 150 @768 (la etiqueta del día); el entrenamiento compartido, largo: 210 @390 («Ver el perfil de…»); nada más |
| 2026-12-12 | ídem | build local | áreas < 44 @390 | 1: el enlace del dueño en el entrenamiento compartido (216×41; área 43) |
| 2026-12-12 | ídem | build local | consola fuera del estado de error | la rutina compartida: React #418 en sus 18 casos; el 404: su propio 404 |
| 2026-12-12 | ídem | build local | `h1` | uno en cada estado, salvo la carga de los dos enlaces compartidos y de los dos adjuntos (ninguno) |
| 2026-12-12 | Errores con un 500 | build local | «Internal server error» en pantalla | Logros, Moderación (reportes y solicitudes), Descubrir rutinas, Progreso › Entrenamientos, Editar rutina (debajo del título) y Búsqueda (de título) |
| 2026-12-12 | Inicio, la etiqueta del día con un nombre de 40 caracteres (el máximo), en español, teléfono emulado | build local | desborde | 35 px a 320; a 375 y 390 entra (borde derecho en 355) |
| 2026-12-12 | El entrenamiento compartido, «Ver el perfil de {nombre}» con nombres reales, teléfono emulado | build local | desborde a 320 / 375 / 390 | «María de los Ángeles Fernández» 17 / 0 / 0; «Juan Pablo Ezequiel Rodríguez Peña» 42 / 0 / 0 (a 375 pasa 14 px el borde del contenido) |
| 2026-12-12 | El perfil de otro miembro, con sesión, 768 / 1024 / 1280 / 1440 | build local | lo que tapan los botones; ancho de la columna del texto | el usuario y los seguidores / los seguidores / «Following» / nada; 0 / 0 / 96 / 159 px |
| 2026-12-12 | El layout público, teléfono a 320 y 390 / 1440 | build local | borde izquierdo de la marca y del `h1`; `h1` debajo de la barra | marca 16; `h1` 12 (rutina compartida, Términos) y 28 (entrenamiento compartido); 53 y 89 px / marca 168; `h1` 336 y 360; 69 y 121 px |
| 2026-12-12 | Toda la app a 320, llena y larga en español, oscuro (Chromium de escritorio: 305 px útiles) | build local | casos | 114/114 (Historial largo falló una vez en el arnés, «Fetch response has been disposed», y pasó al repetirlo) |
| 2026-12-12 | ídem | build local | desborde / áreas < 44 / consola | Inicio largo (la etiqueta del día) y el entrenamiento compartido largo (el botón del perfil) / la semana de Inicio (43 de ancho: la barra de desplazamiento; con el teléfono emulado, 45) y «Revisar N cambios de series» en español (35: la pisa el área del enlace de abajo, también con el teléfono emulado) / la rutina compartida (#418) y el 404 |
| 2026-12-12 | El perfil de otro miembro, 1024 y 1280, claro y oscuro (`lote15-antes-w`) | build local | casos | 4/4 |
| 2026-12-12 | Toda la app, 57 pantallas × 390 · 1440 × normal, fuente tarde, error y scroll (`cls.spec.ts`, con el inicio de sesión renovado) | build local | casos; ≥ 0,001 | 570 + 10 saltados, con el teclado (44,2 min, 2 workers); normal 22 de 114, fuente tarde 23, error 19, scroll 2 |
| 2026-12-12 | ídem, normal, lo que salta por primera vez medido | build local | CLS 390 · 1440 | Búsqueda 0,3824 · 0,2364 (sus secciones); la rutina compartida 0,1706 · 0,0600 y el entrenamiento compartido 0,1706 · 0,0435 (el pie); Logros 0,1618 · 0,0094 (el rango); `/baja` 0,0921 · 0,0282 (el pie); el perfil de otro miembro 0,0643 · 0,0608 (los botones); `/baja` con sesión 0,0268 · 0,0064 (el pie y la barra, lote 13); con la fuente tarde, lo mismo |
| 2026-12-12 | ídem, con error | build local | CLS 390 · 1440 | el entrenamiento compartido 0,1271 · 0,1291 (el pie, a los 7,3 s); la rutina compartida 0,0146 · 0,0028; Strength 0,1578 · 0,0454 y Workouts 0,0234 · 0,0599 (lote 11); Ajustes › Entrenamiento 0,0119 · 0,0048 (lote 11, 8a) |
| 2026-12-12 | ídem, lo ya registrado | build local | CLS | Inicio 0,0061 a 390 (la semana); Progreso › Workouts 0,0084 · 0,0048 (la línea del mes); el asistente de editar 0,0031 a 1440; Moderación 0,0027 y 0,0033 a 1440 (la carga de la lista); `/members` con sesión 0,0029 a 390 (lote 13, 8a); Privacidad 0,0023 a 1440; con la fuente tarde, la conversación 0,0087 y Actividad › Tuyas 0,0016 a 390; Historial al bajar 0,0484 · 0,0198 (lote 3) |
| 2026-12-12 | ídem, teclado (`focus.spec.ts`), 57 pantallas × 390 · 1440 | build local | paradas; sin anillo / tapadas / fuera de vista | 3.192; 2 / 0 / 0: el campo del mes de Moderación › Cobros, a 390 y 1440 (los «(body)» del fin del ciclo no cuentan; los campos de hora de Notificaciones y uno de Historial tienen anillo, sin `:focus-visible`) |
| 2026-12-12 | Páginas públicas, Lighthouse 13.7 en el teléfono (3 corridas cada una, en español) | build local | rendimiento, mediana (rango) / LCP / TBT / CLS / accesibilidad · buenas prácticas | rutina compartida 53 (45–56) / 7,4 s / 1.000 ms / 0,0001 / 96 (un enlace en una frase, 2,81:1 y sin subrayado) · 96 (la consola, #418); entrenamiento compartido 60 (58–71) / 4,6 s / 809 ms / 0,1203 (el pie) / 100 · 100; perfil público 61 (52–64) / 8,8 s (5,2–9,3) / 801 ms / 0 / 100 · 100; Términos 87 (86–91) / 1,37 s / 499 ms / 0,0007 / 100 · 100; Arrepentimiento 83 (83–92) / 1,38 s / 665 ms / 0 / 100 · 100 |
| 2026-12-12 | ídem | build local | SEO | rutina compartida 54 (`noindex`, a propósito en las dos compartidas, y el canonical); entrenamiento compartido y perfil 90 (la descripción); Términos y Arrepentimiento 91 (el canonical) |

Lote 15, rama (`lote15-despues`, build de producción local con el código
de `8bc5683b`; 320, movimiento reducido, español, CLS, teclado y los
barridos, en sus carpetas), contra la base (`lote15-antes`):

| Fecha | Pantalla | Build | Métrica | Valor |
| --- | --- | --- | --- | --- |
| 2026-12-12 | Toda la app, 57 rutas (`audit.spec.ts`): llena, larga en español, vacía, con error y cargando a 390 · 768 · 1440, llena también en claro | base → rama | casos | 891 + 18 → 909/909 (36 min, 2 workers); el vivo (21 casos de la base) no se repitió |
| 2026-12-12 | ídem | base → rama | contraste AA / texto < 12 px | 0 / 0 → 0 / 0 |
| 2026-12-12 | ídem | base → rama | desborde horizontal | Inicio largo 264 px @390 y 150 @768; el entrenamiento compartido largo 210 @390 → ninguno |
| 2026-12-12 | ídem | base → rama | áreas chicas (todas, también las de escritorio) | 16.605 → 16.606: −3, el enlace del dueño en el entrenamiento compartido a 390 (216×41, área 43 → 44); +4, los «Try again» nuevos del perfil de otro miembro (104×40) y de Búsqueda (95×36) a 768 y 1440, el tamaño de `Button` en escritorio; a 390, ninguno nuevo |
| 2026-12-12 | ídem | base → rama | consola fuera del estado de error | la rutina compartida, #418 en 15 capturas, y el 404, su propio 404 en 9 → solo el 404, en 9 |
| 2026-12-12 | ídem | base → rama | `h1` | ninguno en la carga de los dos enlaces compartidos y de los dos adjuntos → solo en la de la rutina compartida, como decía el plan (se anuncia «Loading shared routine») |
| 2026-12-12 | ídem, con un 500 | base → rama | «Internal server error» en pantalla | Logros, Moderación (reportes y solicitudes), Descubrir, Progreso › Entrenamientos, Editar rutina y Búsqueda (de título) → en ninguna: el título de la sección; Búsqueda, «Results could not be loaded» con «Try again» |
| 2026-12-12 | El perfil de otro miembro con un 500 / uno que no existe (404), con sesión, 390 y 1440 | base → rama | lo que dice | «User not found — Check the username and try again.», centrado, en los dos → «Could not load this profile» con «Check your connection and try again.» y «Try again» / «Profile not found» con «Check the username and try again.», sin botón; en español, «Perfil no encontrado» y «Revisa el nombre de usuario e inténtalo de nuevo.»; los dos con su masthead, consola 0 |
| 2026-12-12 | La rutina compartida, el HTML del servidor | base → rama | lo que dibuja | «Routine unavailable» con «Try again» (la rama de error) → la carga (`aria-busy`, «Loading shared routine»); el título del error queda solo en los mensajes de la página |
| 2026-12-12 | ídem, con y sin sesión, 320 · 390 · 1440 | rama | consola; `h1`; enlaces a iniciar sesión | sin #418 en las seis; el nombre de la rutina; 2 sin sesión (la barra y el del pie, subrayado) y 0 con sesión |
| 2026-12-12 | Inicio, la etiqueta del día con un nombre de 40 caracteres (el máximo), en español, teléfono emulado, 320 · 375 · 390 | base → rama | desborde | 35 / 0 / 0 → 0 / 0 / 0: la etiqueta termina en «…» dentro de la columna (borde derecho en 279, 334 y 349) |
| 2026-12-12 | El entrenamiento compartido, «Ver el perfil de {nombre}» con nombres reales, teléfono emulado, 320 · 375 · 390 | base → rama | desborde | «María de los Ángeles Fernández» 17 / 0 / 0 y «Juan Pablo Ezequiel Rodríguez Peña» 42 / 0 / 0 → 0 en los seis: el botón baja de renglón |
| 2026-12-12 | El perfil de otro miembro, con sesión, 768 · 1024 · 1280 · 1440 | base → rama | lo que tapan los botones; ancho de la columna del texto | el usuario y los seguidores / los seguidores / «Following» / nada; 0 · 0 · 96 · 159 px → nada en los cuatro; 449 · 705 · 845 · 908 px, con los botones en su renglón |
| 2026-12-12 | El layout público, teléfono a 320 y 390 / 1440 | base → rama | borde izquierdo del `h1`; `h1` debajo de la barra | 12 (rutina compartida, Términos) y 28 (entrenamiento compartido) → 16 en los tres, el de la marca; rutina y entrenamiento 53 y 89 → 53 y 57 px / 336 y 360 → 336 en los tres; 69 y 121 → 69 y 73 px |
| 2026-12-12 | Búsqueda (All), Logros y el perfil de otro miembro con una lectura retenida 2 s (cada una de las tres de Búsqueda, la de Logros, la de compañeros, la del perfil), 390 y 1440 | rama | CLS; cuándo aparece | 0 en los 12; la página espera con su carga y aparece de una vez: Búsqueda 18–60 ms después de la lectura retenida, Logros 108–132, el perfil 211–416 (después de la suya vienen otras lecturas) |
| 2026-12-12 | Toda la app a 320, llena y larga en español, oscuro (`lote15-despues-320`) | base → rama | casos; desborde; áreas < 44; consola | 114/114 → 114/114; Inicio largo y el entrenamiento compartido largo → ninguno; 18 → 17 (el enlace del dueño; siguen la semana de Inicio y «Revisar N cambios de series», como en la base); la rutina compartida (#418) y el 404 → el 404 |
| 2026-12-12 | Las 11 pantallas que cambian llenas (los dos enlaces compartidos, `/members`, Términos, Arrepentimiento, `/baja`, el adjunto de un entrenamiento, Nuevo mensaje, el perfil de otro miembro, el propio e Inicio), en español, 320 · 375 · 390 · 768 · 1024 · 1280 · 1440, claro y oscuro | rama | casos; desborde, contraste, texto chico, consola; `h1` | 154/154 (132 en seis anchos y 22 a 1024); ninguno; uno en cada una |
| 2026-12-12 | 16 pantallas que cambian, larga, vacía, con error y cargando, en español, 320 y 390 | rama | casos; desborde, contraste, texto chico, consola; `h1` | 128/128; ninguno; uno en cada una, salvo la carga de la rutina compartida, como decía el plan |
| 2026-12-12 | Movimiento reducido: el entrenamiento compartido, Términos, el perfil de otro miembro, Búsqueda, Logros y Nuevo mensaje, llenas, 390 y 1440, claro y oscuro | rama | casos; desborde, contraste, texto chico, consola; `h1` | 24/24; ninguno; uno en cada una |
| 2026-12-12 | El perfil de otro miembro y el propio, 1024 y 1280, claro y oscuro (`lote15-despues-w`) | base → rama | casos; lo que se ve | 4/4 → 8/8 (el propio, nuevo en esta corrida); otro miembro: a 1024 la columna del texto mide 0 px y los botones tapan la fecha y los seguidores; a 1280, el nombre en dos renglones y «Share profile» encima de «Following» → a 1024 la foto arriba (el encabezado mide menos de 860) y a 1280 al lado; el nombre, el usuario y la fecha, un renglón cada uno, y los botones en el suyo; el propio, con su decoración, nada tapado. Sin desborde, contraste ni consola; un `h1` en cada una |
| 2026-12-12 | Toda la app, 57 pantallas × 390 · 1440 × normal, fuente tarde, error y scroll (`cls.spec.ts`) | base → rama | casos; ≥ 0,001 | 456 → 456; normal 22 → 10, fuente tarde 23 → 12, error 19 → 14, scroll 2 → 2. Nuevos, dos, por el margen de 16 px y la cara de reemplazo (Encontrado): `/reembolsos` a 390, 0,0001 → 0,0024 en normal, fuente tarde y error, y la rutina compartida con la fuente tarde a 390, 0,0141 (base 0,1706, el pie). El resto, como en la base o menos |
| 2026-12-12 | ídem, lo que saltaba por primera vez medido, normal | base → rama | CLS 390 · 1440 | Búsqueda 0,3824 · 0,2364, la rutina compartida 0,1706 · 0,0600, el entrenamiento compartido 0,1706 · 0,0435, Logros 0,1618 · 0,0094, `/baja` 0,0921 · 0,0282 y el perfil de otro miembro 0,0643 · 0,0608 → 0 · 0 en las seis; `/baja` con sesión 0,0268 · 0,0064 → 0,0037 · 0,0008: queda el corrimiento de la barra cuando se van «Sign in» y «Join» (decidido en el lote 13, 8a; `/members` con sesión, 0,0029, como en la base) |
| 2026-12-12 | ídem, con error | base → rama | CLS 390 · 1440 | el entrenamiento compartido 0,1271 · 0,1291, la rutina compartida 0,0146 · 0,0028 y `/baja` 0,0921 · 0,0282 → 0 · 0 en las tres (el entrenamiento a 390 dio 0,0025 en la tanda, la barra a los 0,4 s; repetido tres veces, 0); Progreso › Workouts a 1440, 0,0599 → 0,0309; Strength y Ajustes › Entrenamiento, como en la base |
| 2026-12-12 | Las páginas que saltaban (Búsqueda, los dos enlaces compartidos, Logros, `/baja` con y sin sesión, el perfil de otro miembro, `/members`), 320 · 375 · 768 · 1280, normal, fuente tarde, error y scroll | rama | casos; ≥ 0,001 | 128/128; ≥ 0,001: `/baja` con sesión en normal, fuente tarde y error (0,0044 · 0,0039 · 0,0023–0,0024 · 0,0010 a 320 · 375 · 768 · 1280, la barra) y Búsqueda con la fuente tarde a 375 (0,0013: el título de una sesión, en Oswald, pasa a dos renglones al llegar la fuente; esas filas no cambiaron); el resto, 0, también la rutina compartida con la fuente tarde |
| 2026-12-12 | Teclado (`focus.spec.ts`), 57 pantallas × 390 · 1440 | base → rama | paradas; sin anillo / tapadas / fuera de vista | 3.192; 2 / 0 / 0 → 3.192; 0 / 0 / 0 |
| 2026-12-12 | Peso (`next build` de las dos) | base → rama | JavaScript de la página | Búsqueda 11,1 → 11,2 kB; Logros 12,1 → 12; el perfil 18,8, igual; la rutina compartida 7,85 → 7,58; el entrenamiento compartido 8,97 → 9,02; `/baja` 11,5 → 11,7; Arrepentimiento 8,25 → 8,43; Inicio 34 → 33,8; lo compartido por todas, 109 kB en las dos |
| 2026-12-12 | La rutina compartida, teléfono (Lighthouse 13.7, en español, 10 corridas por build en bloques de cinco intercalados, en :3000) | base → rama | rendimiento, mediana (rango) / FCP / LCP / TBT / SI / CLS | 51,5 (41–71) / 1.408 / 6.569 ms (4.684–9.294) / 1.575 ms (462–3.456) / 2.555 / 0,0602 (0–0,12) → 62,5 (47–72) / 1.390 / 5.440 ms (4.501–7.783) / 874 ms (442–3.794) / 2.042 / 0 en las 10 |
| 2026-12-12 | ídem | base → rama | accesibilidad / buenas prácticas / SEO | 96 (un enlace en una frase sin subrayado) / 96 (la consola, #418) / 54 → 100 / 100 / 90 (Lighthouse ya no ve el `noindex`: lógica 13) |
| 2026-12-12 | Barrido completo con las suites de interacción, inglés / español, 2 workers | rama | casos | inglés: 710 y dos que fallaron por la red de la máquina (`net::ERR_NETWORK_CHANGED`: `offline` a 320 y Logros a 390), que pasan al repetirlos (2/2) → 712/712, 20,3 min; español: 712/712, 17,2 min |
| 2026-12-12 | `npm run verify` | rama | tests; build | 1.433 en 173 archivos; la build pasa |

Lote 15 en `main` (producción, `55284696`, Vercel
`dpl_BkGg5RbwFV8YXqyN6hbJSd1LQtwc`), sin iniciar sesión:

| Fecha | Pantalla | Build | Métrica | Valor |
| --- | --- | --- | --- | --- |
| 2026-12-12 | Términos (390 en inglés y 1440 en español), Baja (390), registro (1440 en español) y la landing (390) | prod | hojas; precargas de fuente | las de la build local: `22d4f44b2d18ae81.css` y `6b271d9fc345fb55.css` en las tres de la app; `0639f66493371fb2.css` y `6b271d9fc345fb55.css` en la landing; 7 precargas en las cinco |
| 2026-12-12 | Términos, Privacidad, Reembolsos, Arrepentimiento, Baja y registro, 390 en inglés y 1440 en español | prod | estado / `h1` / consola / desborde / CLS | 200 / 1 / 0 / 0 / 0 en las doce |
| 2026-12-12 | ídem | prod | lo del lote 15 en lo servido | a 390, el `h1` a 16 px del borde en las seis (a 1440, 336 en las cinco legales y de consumo y 512 en registro); el masthead de la app (`HeroSection`, con sus esquinas) en las cinco legales y de consumo; en registro, «Full name» y «Confirm password» («Nombre completo» y «Confirmar contraseña» en español) |
| 2026-12-12 | Reembolsos, 390 en inglés, cinco cargas | prod | CLS; las 7 fuentes, cargadas a los | 0 en las cinco (la build local, sin precargas: 0,0024); 0,3–0,6 s |
| 2026-12-12 | Términos, Lighthouse 13.7 en el teléfono (10 corridas) | prod | rendimiento, mediana (rango) / FCP / LCP / TBT / SI / CLS | 90,5 (66–96) / 1.400 / 1.400 ms (1.392–1.552) / 389 / 1.474 / 0; el 66, con la máquina ocupada: índice de CPU de Lighthouse 996, contra 2.086–2.419 en las otras nueve |
| 2026-12-12 | Términos, Lighthouse 13.7 en escritorio (5 corridas) | prod | rendimiento, mediana (rango) / FCP / LCP / TBT / CLS | 100 (100–100) / 373 / 373 ms (364–377) / 0 / 0 |
| 2026-12-12 | ídem, las 15 | prod | accesibilidad / buenas prácticas / SEO / CSS transferido | 100 / 100 / 91 (falla el canonical, que apunta a la portada, como en Login) / 22,9 KB las dos hojas de la página, más los 28,2 de la hoja de la landing que precarga (abajo) |
| 2026-12-12 | ídem, las 15 | prod | lo que precarga después de cargar (los enlaces a la vista) | `/`, la landing: su RSC 35,5 KB, su hoja 28,2 KB y su JavaScript 8,9 KB; `/login`, `/signup` y `/privacidad`: sus RSC, 85,7 / 85,8 / 86,2 KB (289–293 KB sin comprimir, con los mensajes de la app), y su JavaScript. En total 377 KB de los 1.190 KB que baja la página, desde los 691 ms (medianas de las 15) |
| 2026-12-12 | ídem, las 15 | prod | lo que baja al cargar sin usarlo | `(site)/page`, el JavaScript de la landing (15,3 KB, pedido a los 380 ms) y otros 5 trozos: los 6 solo los pide la fila de `next/link` en el HTML (la fila lista 14 trozos, con `(site)/page`); 41 KB (mediana de las 15) |
| 2026-12-12 | HTML sin sesión: Login, registro, recuperar contraseña, las cinco legales y de consumo, un perfil y una rutina compartida (enlaces que no existen), `/offline` | prod | pide `(site)/page` | todas, salvo `/offline` |
| 2026-12-12 | Login, Lighthouse de los lotes 12, 13 y 14 (producción, ya en sus carpetas) | prod | `(site)/page` al cargar; lo que precarga | 12 y 14 sí, 13 no; siete páginas de la app, 85,5–86,3 KB cada una: 601 KB de 1.544 (lote 13) y 603 de 1.581 (lote 14), medianas de 15 |

Base del lote 16 (build local `lote16-antes`, `43ee4c74`, y producción
`55284696` sin iniciar sesión):

| Fecha | Pantalla | Build | Métrica | Valor |
| --- | --- | --- | --- | --- |
| 2026-12-13 | Manifiestos de cliente (`page_client-reference-manifest.js`) de la landing, Términos, Login, un perfil, Inicio, `/offline` y Precios | base | a qué trozos lleva `next/link` | los 9 de la entrada `(app)/(public)/layout` en las cinco del nivel de `[locale]` (la landing incluida); `/offline` y Precios, los suyos |
| 2026-12-13 | La landing (con la cookie de vista previa), Términos, Login, registro, un perfil, `/offline` | base | trozos que solo pide la fila de `next/link`, al cargar | la landing: 6, 76,3 KB transferidos (264 KB sin comprimir: el trozo del layout público y cinco con el cliente de Supabase y lo que lo usa); `next/link` está en un trozo que la landing ya pide; las demás, 0 (en `/offline`, los suyos) |
| 2026-12-13 | Rutina compartida, entrenamiento compartido y perfil público, sin sesión, 7 pedidos por caso | base | HTML del servidor: estado / título, `noindex` y canonical / primer byte, mediana | carga (`aria-busy`) en las tres; con un navegador, en el cuerpo; con el bot de WhatsApp, en el `<head>` / navegador 84, 82 y 60 ms; bot 77, 58 y 58 ms (Términos, estática: 15 y 18) |
| 2026-12-13 | Login y Términos, teléfono (Pixel 7), 5 cargas por caso: sin limitar la red, 4G (9 Mbps, 60 ms) y la red del teléfono de Lighthouse (1,6 Mbps, 150 ms, CPU ×4) | prod | primer pintado / fin de la última de las 7 fuentes, medianas | Login 380 / 336, 476 / 438, 1.532 / 1.467 ms; Términos 404 / 316, 516 / 459, 1.724 / 1.469 ms; en las 30, ninguna fuente termina después del primer pintado |
| 2026-12-13 | Lighthouse de producción de los lotes 13, 14 y 15 (60 corridas, ya en sus carpetas) | prod | la última fuente, contra el primer pintado | 8 después; 2 más de 0,1 s después (escritorio: 360 / 520 y 399 / 564 ms) |
| 2026-12-13 | Login, primera carga en frío de la sesión, sin limitar la red | prod | primer pintado / última fuente | 3.100 / 3.245 ms |
| 2026-12-13 | Términos → Login, Login → registro y Login → Términos, teléfono (Pixel 7), 5 por caso, con las precargas y sin ellas (el observador de enlaces de Next inerte y el clic sin pasar por encima: lo que haría `prefetch={false}`), navegación suave en todas | prod | lo bajado antes del clic; del clic al `h1` nuevo, mediana (sin limitar / 4G / lenta) | con la precarga / sin ella, en ms (sin limitar; 4G; lenta): Términos → Login 40 / 223; 40 / 335; 413 / 1.239. Login → registro 28 / 184; 27 / 211; 588 / 1.308. Login → Términos 59 / 217; 39 / 229; 1.101 / 1.719. Antes del clic: Términos 1.133 y 784 KB, Login 1.488 y 887. En la primera corrida, un caso de la red lenta no llegó al `h1` en 60 s; la red lenta, repetida sola, no falló ninguno |
| 2026-12-13 | ídem, primera forma: rechazando los pedidos de precarga | prod | descartada | Next carga la página entera cuando falla una precarga, y rechazar pedidos apaga la caché: el clic bajaba 887 KB. No mide `prefetch={false}` |
| 2026-12-13 | Términos, Privacidad, Login y registro, teléfono, 3 cargas por caso: todo como hoy, sin precargar la marca (`/`), sin precargar las cinco páginas legales, sin ninguna de las dos, y sin ninguna precarga | prod | lo bajado después de cargar, mediana | como hoy / sin la marca / sin las legales / sin las dos / sin ninguna, en KB: Términos 1.133 / 1.063 / 1.053 / 984 / 784; Privacidad 1.053 / 984 / 1.053 / 984 / 783; Login 1.488 / 1.488 / 1.052 / 1.052 / 887; registro 1.329 / 1.329 / 892 / 892 / 806. La marca son 69 KB en cada página pública; las cinco legales, 437 KB en Login y en registro y 79 en Términos |
| 2026-12-13 | Las 12 páginas del sitio (la landing con la cookie de vista previa), teléfono, recorridas hasta el final y con todas sus preguntas abiertas | prod | qué precargan de la app | solo Precios: al llegar al pie precarga Reembolsos, Baja y Arrepentimiento y baja 19 trozos de la app, con el cliente de Supabase: 707 KB después de cargar, contra 250 sin esas precargas (dos corridas iguales). La landing, Funciones, sus seis páginas y las tres de casos de uso, nada de la app (172 a 288 KB después de cargar, todo del sitio) |
| 2026-12-13 | Pedidos que dicen el texto de un error (`useApiErrorMessage`), en el código | base | dónde lo muestran | 86 llamadas en 64 archivos: 64 avisos y 10 `InlineError` bajo su título, 6 como único texto, 2 dentro de una frase, 4 ya con su reemplazo; nadie pasa el reemplazo del hook |
| 2026-12-13 | Arrepentimiento (sin sesión) y Ajustes › Privacidad (con sesión), con el envío en 500 sin código, inglés y español | base | qué dice | Arrepentimiento (390): «The request could not be sent» / «No se pudo enviar el pedido» y debajo «Internal server error», en los dos idiomas; Ajustes › Privacidad, el aviso (390 en los dos idiomas, 1440 en inglés): «Could not update discovery» / «No se pudo actualizar el descubrimiento» y «Internal server error» |
| 2026-12-13 | La página de error del sitio, con un `IntersectionObserver` que falla en los efectos de la landing, 320, 390 y 1440, dos idiomas y dos temas | base | qué dice | los 12 casos: «Something went wrong» / «Ocurrió un error», el texto del error en un recuadro de letra de código, en inglés en los dos idiomas, y Reintentar e Ir al inicio; sin desborde; en consola, solo los dos errores de la prueba |
| 2026-12-13 | El adjunto de entrenamiento de un mensaje y el enlace compartido, 320/375/390/768/1280/1440, dos temas, y en español a 320 y 390 | base | capturas; lo que dibuja cada uno | el adjunto (390, oscuro): cifras en tres columnas sin iconos (Duration 1h 10m, Sets 17, Volume 5,977 kg), «Records set» con cuatro récords y el trofeo gris, «Exercises» con cinco ejercicios y sus series. El enlace compartido del mismo entrenamiento: las cifras en filas con icono («Completed sets»), «Personal records» con el trofeo de honor, los cambios de progresión y las notas. Los 32 casos sin desborde, sin errores de consola, sin objetivos chicos ni contraste bajo (las primeras capturas en inglés salieron con el backend reiniciándose; están repetidas) |

Lote 16, rama (`lote16-despues`, build de producción local con el código
de `753d2d5f`), contra la base (`lote16-antes`, una build nueva de
`43ee4c74` en :3001). Las dos, con la comprobación de fuentes de Next
parcheada para medir: las siete precargas, como producción (Decisiones):

| Fecha | Pantalla | Build | Métrica | Valor |
| --- | --- | --- | --- | --- |
| 2026-12-13 | Manifiestos de cliente de la landing, Términos, Login, un perfil, Inicio, `/offline` y Precios | base → rama | a qué trozos lleva `next/link` | los 9 de la entrada `(app)/(public)/layout` en las cinco del nivel de `[locale]`, la landing incluida (como en la base del plan) → los 14 de `(site)/page` en las cinco: a ese nivel solo el sitio dibuja `next/link`; `/offline` y Precios, los suyos, en las dos |
| 2026-12-13 | La landing (con la cookie de vista previa), Términos, Login, registro, un perfil, `/offline` | base → rama | trozos que solo pide la fila de `next/link`, al cargar | la landing: 6, 76,2 KB (el trozo del layout público y cinco con el cliente de Supabase) → 0: su fila lista 14 trozos del sitio, que la landing ya pide; las páginas de la app: una fila con los 9, ninguno de más → sin fila; `/offline`, solo los suyos en las dos. El id de `next/link` cambia con la carpeta de la build (72451 en la base, 52619 en la rama): la sonda lo lee del manifiesto |
| 2026-12-13 | `root-chunks.spec.ts` (el control nuevo de CI): la landing no carga trozos de la app; Login y Términos, ninguno del sitio | base → rama | casos | 2/3 (la landing carga 3 trozos de la app) → 3/3 |
| 2026-12-13 | Rutina compartida, entrenamiento compartido y perfil público, sin sesión, 7 pedidos por caso, nueve rondas con las dos builds intercaladas | base → rama | título, `noindex` y canonical; primer byte, mediana | con un navegador, en el cuerpo → en el `<head>` en las tres (con el bot, en el `<head>` en las dos); primer byte, mediana de 9 rondas: navegador 39 · 33 · 30 → 37 · 24 · 29 ms, bot 38 · 32 · 29 → 28 · 28 · 29 (Términos, estática, 8 → 8). Los metadatos de las tres leen solo los mensajes, sin pedir nada al backend: esperarlos no cuesta, y las diferencias son ruido (las medianas de cada ronda van de 21 a 101 ms en las dos) |
| 2026-12-13 | Términos, Privacidad, Login y registro, teléfono, 3 cargas por caso | base → rama | lo bajado después de cargar, mediana; lo que precarga | Términos 920 → 766 KB (`/` y Privacidad, fuera; quedan Login y registro); Privacidad 842 → 766 (`/`, fuera); Login 1.267 → 819 (las cinco legales, fuera; quedan recuperar la contraseña y registro); registro 1.111 → 663 (las cinco legales, fuera; queda Login). Sin ninguna precarga, 570 / 569 / 659 / 579 en las dos |
| 2026-12-13 | Las 12 páginas del sitio (la landing con la cookie de vista previa), teléfono, recorridas hasta el final y con todas sus preguntas abiertas | base → rama | precargas de la app; lo bajado después de cargar | solo Precios precargaba la app (Reembolsos, Baja y Arrepentimiento, al llegar al pie): 622 → 249 KB, sin ninguna; las otras 11, nada de la app en las dos (172 a 288 KB, iguales ± 0,2) |
| 2026-12-13 | La página de error del sitio, con un `IntersectionObserver` que falla en los efectos de la landing, 320 · 390 · 1440, dos idiomas y dos temas | base → rama | qué dice | el texto del error en un recuadro de letra de código, en inglés en los dos idiomas → «An unexpected error occurred.» / «Ocurrió un error inesperado.» debajo del título; los 12, sin desborde y con Reintentar e Ir al inicio; en consola, los dos errores de la prueba, como en la base |
| 2026-12-13 | Arrepentimiento (sin sesión, 390) y Ajustes › Privacidad (con sesión: 390 en los dos idiomas, 1440 en inglés), con el envío en 500 sin código | base → rama | qué dice | el título y debajo «Internal server error», en los dos idiomas → solo el título: «The request could not be sent» / «No se pudo enviar el pedido» y «Could not update discovery» / «No se pudo actualizar el descubrimiento» |
| 2026-12-13 | El adjunto de un entrenamiento y el enlace compartido del mismo, 320 · 375 · 390 · 768 · 1280 · 1440, dos temas, y en español a 320 y 390 (`audit.spec.ts`) | base → rama | casos; desborde, contraste, áreas < 44, consola | 32 → 32/32; ninguno en las dos |
| 2026-12-13 | ídem, el adjunto | base → rama | lo que dibuja; alto de `<main>` a 390 | cifras en tres columnas sin iconos y «Records set» con el trofeo gris → el resumen de Historial (filas con icono, «Completed sets», «Personal records» con el trofeo de honor), con un `h2` para el lector, y «Exercises» con sus series debajo; 1.479 → 1.594 px (en español, 1.500 → 1.615). El enlace compartido, igual (1.456) |
| 2026-12-13 | Teclado (`focus.spec.ts`): el adjunto y el enlace compartido, 390 y 1440 | rama | paradas; sin anillo / tapadas / fuera de la vista | 105; 0 / 0 / 0 |
| 2026-12-13 | Las seis pantallas que saltaban con la fuente (la rutina compartida, la conversación, Moderación, Búsqueda, Actividad › Tuyas y Reembolsos), 375 · 390 · 1440, normal, fuente tarde, error y scroll (`cls.spec.ts`) | base → rama | casos; ≥ 0,001 | la base, la rama del lote 15 (el mismo código, sin precargas): con la fuente tarde, la rutina compartida 0,0141, la conversación 0,0087, Moderación 0,0055 (1440), Reembolsos 0,0024, Actividad › Tuyas 0,0016 (390) y Búsqueda 0,0013 (375); Reembolsos también en normal y error, y Moderación 0,0026–0,0027 a 1440 → 72/72, ninguno: lo más alto, Moderación a 375 y 390, 0,0005–0,0006, el salto de «Dismissed» que la base ya tenía |
| 2026-12-13 | La landing, Términos y Login, teléfono (Lighthouse 13.7, 10 corridas por build, intercaladas y alternando el orden) | base → rama | rendimiento, mediana (rango) / FCP / LCP / TBT / CLS | landing 87,5 (74–93) / 1.215 / 1.747 / 459 / 0 → 89,5 (80–95) / 1.215 / 1.748 / 395 / 0; Términos 97 (92–99) / 1.365 / 1.365 / 192 / 0 → 96 (87–99) / 1.368 / 1.368 / 229 / 0; Login 71,5 (65–76) / 1.367 / 5.206 (4.904–9.565) / 370 / 0 → 70 (65–77) / 1.367 / 5.746 (4.906–6.359) / 348 / 0. El LCP de Login es el subtítulo, que se pinta a los ~0,4 s o a los ~0,8 s; cuando es tarde, Lighthouse cuenta lo pedido antes: en la base, hasta 8 precargas y 1,3 MB pedidos antes, y da 9,5 s (4 de 10); en la rama, 3 precargas y 850 KB, y hasta 6,4 s, pero tocó tarde 7 de 10. Transferido: landing 676 → 600 KB (JavaScript 293 → 216), Términos 955 → 789, Login 1.325 → 849 |
| 2026-12-13 | ídem | base → rama | accesibilidad / buenas prácticas / SEO | 100 / 100 en las seis; SEO: la landing 66 en las dos (`noindex` hasta el lanzamiento); Términos 100 → 91 y Login 100 → 92 por el canonical que apunta a la portada, como en producción (lotes 14 y 15): en :3001 el canonical de la base (en :3000) es de otro origen y Lighthouse no lo compara |
| 2026-12-13 | Login y Términos, teléfono (Pixel 7), 5 cargas por caso: sin limitar la red, 4G y la red del teléfono de Lighthouse | base → rama | primer pintado / fin de la última de las 7 fuentes, medianas; cargas sin las fuentes | Login 128 / 32 → 128 / 31, 380 / 351 → 356 / 340, 1.448 / 1.387 → 1.456 / 1.379 ms; Términos 144 / 35 → 148 / 37, 360 / 335 → 396 / 353, 1.628 / 1.402 → 1.636 / 1.393 ms; en las 30 cargas de cada build, ninguna fuente termina después del primer pintado: con `optional` se usan las siete |
| 2026-12-13 | Login → Términos, teléfono, 5 por caso | base → rama | lo bajado antes del clic; del clic al `h1` nuevo, mediana (sin limitar / 4G / lenta) | Términos ya no se precarga desde Login: 1.267 → 820 KB antes del clic; 42 → 75, 47 → 277 y 249 → 954 ms. Sin ninguna precarga, la rama: 78 / 269 / 1.020 ms. Navegación suave en todas |
| 2026-12-13 | La landing, el script de scroll | base → rama | CLS; saltos | al cargar y al bajar, 0 en las dos (390 y 1440, inglés y español); con las fuentes 3 s tarde, 0,0004–0,0008 → 0 en los cuatro |
| 2026-12-13 | Barrido completo con las suites de interacción, inglés / español, 2 workers | rama | casos | inglés 712/712 (18,0 min); español 712/712 (19,0 min); sin inestables |
| 2026-12-13 | `npm run verify` | rama | tests; build | 1.446 en 174 archivos (la base, 1.433 en 173); la build pasa |

Lote 16 en `main` (producción, `1a53274d`, Vercel
`dpl_BSKvLu6SxR4NpBzYZdk9t9QdUDYr`), sin iniciar sesión, contra la base del
plan del lote 16 en producción (`55284696`):

| Fecha | Pantalla | Build | Métrica | Valor |
| --- | --- | --- | --- | --- |
| 2026-12-13 | `root-chunks.spec.ts` contra producción (la landing con la cookie de vista previa) | prod | casos | 3/3: la landing no carga trozos de la app; Login y Términos, ninguno del sitio |
| 2026-12-13 | Términos, Privacidad, Login y registro, teléfono, 3 cargas por caso | base → prod | lo bajado después de cargar, mediana; lo que precarga | Términos 1.133 → 943 KB (la portada y Privacidad, fuera; quedan Login y registro); Privacidad 1.053 → 943 (la portada, fuera); Login 1.488 → 999 (las cinco legales, fuera; quedan recuperar la contraseña y registro); registro 1.329 → 839 (las cinco legales, fuera; queda Login). Sin ninguna precarga, 784 → 744, 783 → 743, 887 → 834 y 806 → 753: lo que quitó la lógica 16 |
| 2026-12-13 | Las 12 páginas del sitio (la landing con la cookie de vista previa), teléfono, recorridas hasta el final | base → prod | precargas de la app; lo bajado después de cargar | Precios: Reembolsos, Baja y Arrepentimiento → ninguna, 707 → 250 KB; las otras once, sin precargas de la app en las dos e iguales (± 1 KB) |
| 2026-12-13 | Rutina compartida, entrenamiento compartido y perfil público (`ui-pass-probe` de token y de nombre) y Términos, 7 pedidos por caso | prod | título, `noindex` y canonical; primer byte, mediana | en el `<head>` en las tres, con un navegador y con el bot de WhatsApp (con un navegador, la build anterior los mandaba en el cuerpo: la espera del despliegue lo vio cambiar); primer byte, sin base en producción: navegador 275 · 364 · 285 ms, bot 252 · 293 · 244; Términos, estática, 80 |
| 2026-12-13 | Login y Términos, teléfono (Pixel 7), 5 cargas por caso: sin limitar, 4G y la red lenta de Lighthouse | base → prod | primer pintado / fin de la última de las 7 fuentes, medianas; cargas con una fuente más de 0,1 s después del primer pintado | Login 380 / 336 → 328 / 305, 476 / 438 → 480 / 454, 1.532 / 1.467 → 1.424 / 1.448 ms; Términos 404 / 316 → 364 / 317, 516 / 459 → 496 / 438, 1.724 / 1.469 → 1.580 / 1.446 ms; 0 de 30 → 1 de 30 (Login en la red lenta, 155 ms después) |
| 2026-12-13 | Términos → Login, Login → registro y Login → Términos, teléfono, 5 por caso, repetidos con la caché ya caliente | base → prod | del clic al `h1` nuevo, mediana (sin limitar / 4G / lenta), con las precargas / sin ninguna | Login → Términos, que ya no se precarga: 59 / 39 / 1.101 → 205 / 249 / 938 ms, como sin ninguna precarga (217 / 229 / 1.719 → 192 / 251 / 985). Términos → Login 40 / 40 / 413 → 38 / 38 / 294 (sin ninguna, 223 / 335 / 1.239 → 241 / 303 / 1.173). Login → registro 28 / 27 / 588 → 26 / 26 / 143 (sin ninguna, 184 / 211 / 1.308 → 179 / 223 / 764). Navegación suave en todas |
| 2026-12-13 | La landing, el script de scroll, 390 y 1440, inglés y español | prod | CLS | al cargar, al bajar y con las fuentes 3 s tarde: 0 en los cuatro |

Lote 17, base (`lote17-antes`, build de producción local de `4322ea87` con
la comprobación de fuentes parcheada; el backend local sin el vigilante y la
cuenta de prueba):

| Fecha | Pantalla | Build | Métrica | Valor |
| --- | --- | --- | --- | --- |
| 2026-12-13 | Ajustes › Perfil, una foto nueva con el almacenamiento en 413 (con su error), sin red y sin sesión en el dispositivo; inglés y español, 390 y 1440, dos temas: 24 casos (la sonda contesta o corta cada pedido al almacenamiento) | base | qué dice el aviso | el título, «Your photo was not changed» / «Tu foto no se cambió», en los 24; debajo, en inglés en los dos idiomas: «Your photo could not be uploaded: The object exceeded the maximum allowed size» (413), «Your photo could not be uploaded: Failed to fetch» (sin red), «Your session has ended. Sign in again to change your photo.» (sin sesión) |
| 2026-12-13 | ídem | base | pedidos al almacenamiento; del clic en Guardar al aviso | 3 con el 413 y sin red, 0 sin sesión; el aviso, de 2,40 a 2,51 s en los 24 (dos reintentos, 1 s entre cada uno) |
| 2026-12-13 | ídem | base | errores de consola | 4 con el 413 y sin red (los tres pedidos y el registro del error), 1 sin sesión (el registro del error) |

Lote 17, rama (`lote17-despues`, build de producción local de `2810c834` con
la comprobación de fuentes parcheada), contra la base (`lote17-antes`, sesión
41); el backend local sin el vigilante y la cuenta de prueba:

| Fecha | Pantalla | Build | Métrica | Valor |
| --- | --- | --- | --- | --- |
| 2026-12-18 | Ajustes › Perfil, una foto nueva con el almacenamiento en 413, sin red y sin sesión; inglés y español, 390 y 1440, dos temas: 24 casos | base → rama | qué dice el aviso | el título en los 24, como antes; debajo, con el 413 y sin red, la frase del proveedor en inglés → nada; sin sesión, «Your session has ended. Sign in again to change your photo.» en los dos idiomas → en español, «Tu sesión terminó. Inicia sesión de nuevo para cambiar tu foto.» |
| 2026-12-18 | ídem | base → rama | pedidos al almacenamiento; del clic en Guardar al aviso, mediana (rango) | con el 413, 3 → 1 y 2,46 → 0,17 s (0,15–0,27); sin red, 3 → 3 y 2,45 → 2,45 s; sin sesión, 0 → 0 y 2,46 → 0,12 s (0,10–0,16) |
| 2026-12-18 | ídem | base → rama | errores de consola | con el 413, 4 → 2; sin red, 4 → 4; sin sesión, 1 → 1 (los pedidos que fallaron y el registro del error) |
| 2026-12-18 | La subida que funciona, con el almacenamiento y la escritura del perfil contestados por la sonda: dos idiomas, 390 y 1440, dos temas | rama | qué dice; pedidos; del clic al aviso | «Avatar updated» / «Avatar actualizado» con su frase, como antes; una subida, la lista de la carpeta y la imagen nueva; 0,17 s (0,13–0,20); sin errores de consola |
| 2026-12-18 | El rechazo, sin sesión y la que funciona a 320, 375, 768 y 1280, dos temas y dos idiomas: 48 casos | rama | desborde; dónde queda el aviso | sin desbordes; a 320 el aviso empieza en x −16, como cualquier aviso (componente 31); de 375 en adelante, entero |
| 2026-12-18 | El aviso, en todos los casos de la sonda | rama | contraste del título / de la frase, oscuro · claro; área del cierre; CLS | 15,11 · 15,56 / 9,28 · 8,64; 46 px; 0 (el único salto, 1 px del botón Guardar del formulario al cerrarse el recorte, 0,00005–0,00006, cae dentro del medio segundo del clic) |
| 2026-12-18 | Movimiento reducido: el rechazo y sin sesión, 390 y 1440, dos temas y dos idiomas | rama | casos | 16/16: el mismo aviso, a 0,09–0,19 s |
| 2026-12-18 | Teclado: «Cambiar foto» con Enter, el selector, recortar y guardar con Enter; los tres casos, 390 y 1440, dos idiomas | rama | casos; dónde queda el foco | 12/12; en el cuerpo, y el siguiente Tab va a «Saltar al contenido», también al guardar bien (componente 32) |
| 2026-12-18 | Barrido de Ajustes (sus cinco pestañas) con las suites de interacción, inglés / español, 2 workers | rama | casos | inglés 129/129 (4,5 min); español 129/129 (4,4 min); sin inestables |
| 2026-12-18 | `npm run verify` | rama | tests; build | 1.453 tests en 175 archivos (la base, 1.446 en 174) y la build |

Lote 17 en `main` (producción, `8cb41247`, Vercel
`dpl_FSYw2ykpaDQb6G96znvbCMEgbPau`):

| Fecha | Pantalla | Build | Métrica | Valor |
| --- | --- | --- | --- | --- |
| 2026-12-18 | `/settings`, el HTML pedido con la marca de sesión que lee el middleware (`ss_session=1`, sin cuenta ni token) y el idioma en la cookie | base → prod | la frase de la sesión terminada | en español, no está → «Tu sesión terminó. Inicia sesión de nuevo para cambiar tu foto.»; en inglés, «Your session has ended. Sign in again to change your photo.» (antes, un literal en el código) |

Lote 18, rama (`lote18-despues`, build de producción local de `d0884943` con
la comprobación de fuentes parcheada), contra la base: para los avisos, la
build de `npm run verify` del lote 17 (el código de `main`); para el foco, una
build de `main` (`8cb41247`) con el parche, en un worktree temporal. El
backend local sin el vigilante y la cuenta de prueba:

| Fecha | Pantalla | Build | Métrica | Valor |
| --- | --- | --- | --- | --- |
| 2026-12-19 | Los avisos de la foto (advertencia y éxito) a 320, 336, 352, 375, 390 y 1440; en la rama, dos temas y dos idiomas (48 casos); en la base, en oscuro (24) | base → rama | x · ancho del aviso | 320: −16 · 320 → 16 · 288; 336: 0 · 320 → 16 · 304; 352: 16 · 320, igual; 375, 390 y 1440: igual (39, 54 y 1.104 · 320) |
| 2026-12-19 | ídem, en la rama | rama | desborde; contraste del título / de la frase, oscuro · claro; CLS | sin desbordes; 15,11 · 15,56 / 9,28 · 8,64; 0. A 320 y 336, la frase en inglés del aviso de éxito pasa a dos renglones (alto 79 → 100) |
| 2026-12-19 | Movimiento reducido: los avisos a 320 y 390, dos temas y dos idiomas | rama | casos | 16/16, en su lugar |
| 2026-12-19 | El recorte de la foto cerrado de cinco formas (guardar con el almacenamiento en 413, sin sesión y guardada; Cancelar; Escape), con el teclado y con el ratón (Escape, solo teclado); inglés y español, 390 y 1440: 36 casos | base → rama | dónde queda el foco; el siguiente Tab | en el cuerpo en los 36, y el Tab va a «Saltar al contenido» → en «Cambiar foto» en los 36 (con el teclado, con anillo; con el ratón, sin él), y el Tab va al campo de abajo |
| 2026-12-19 | ídem | rama | del cierre al foco en «Cambiar foto» | rechazada 0,08–0,19 s; sin sesión 0,08–0,17; guardada 0,10–0,30; Cancelar 0,04–0,07; Escape 0,03–0,04 |
| 2026-12-19 | Barrido completo con las suites de interacción, inglés / español, 2 workers | rama | casos | inglés 712/712 (19,8 min); español 712/712 (18,8 min); sin inestables |
| 2026-12-19 | `npm run verify` | rama | tests; build | 1.458 tests en 176 archivos (la base, 1.453 en 175) y la build |

Lote 18 en `main` (producción, `7d12b60c`, Vercel
`dpl_9aDrBHiGzYx9k8vfvNQvJ3YaNU2q`):

| Fecha | Pantalla | Build | Métrica | Valor |
| --- | --- | --- | --- | --- |
| 2026-12-19 | `/settings`, el HTML pedido con la marca de sesión que lee el middleware (`ss_session=1`, sin cuenta ni token), en inglés y en español, y los 46 scripts que lista | base → prod | dónde está la clase del contenedor de los avisos (`w-80 max-w-[calc(100vw-2rem)]`); dónde está el selector de `returnLostFocus` (`[role="dialog"][data-state="closed"]`) | en ningún script → en el layout de la app y en un trozo compartido; en ningún script → en la página de Ajustes. La página contesta 200 en los dos idiomas |

Para después, rama (build de producción local, sin el parche de Next), contra
la base: una build de `main` (`ca75ae39`) con la comprobación de fuentes
parcheada, como mide producción. El backend local sin el vigilante y la cuenta
de prueba:

| Fecha | Pantalla | Build | Métrica | Valor |
| --- | --- | --- | --- | --- |
| 2026-12-19 | Las fuentes de `main` en producción y en la build local | prod / base | los archivos | los 25 de producción tienen el mismo nombre de contenido que los de la build local: el mismo archivo, byte por byte; las 7 precargas de producción son los 7 latinos |
| 2026-12-19 | Landing, Login, Términos, Inicio, Ajustes y Progreso, 390 y 1440 (12 casos) | base → rama | precargas de fuente; pedidos de fuente; caché | 7 → 7, con `crossorigin` y `type` (Inicio: 0 → 7); 7 → 7, ninguno dos veces, 200; `immutable` por un año |
| 2026-12-19 | ídem | base → rama | archivos que llegan antes del primer pintado | 7/7 en los 12 casos, antes y después (la landing a 390, primer pintado 204–236 ms en tres corridas; una corrida con el servidor recién arrancado, 4,2 s, fuera) |
| 2026-12-19 | ídem | base → rama | ancho y alto de 12 a 39 textos por página (títulos, botones, párrafos, números) | idénticos en los 12 casos: las mismas caras |
| 2026-12-19 | ídem, captura de la segunda carga (fuentes en caché), movimiento reducido | base → rama | píxeles distintos | 0 en 10 casos; 26 y 24 en Inicio y Ajustes a 1440: el ícono de «History» del menú lateral, no texto |
| 2026-12-19 | La build | base → rama | archivos de fuente en `/_next/static/media`; en el precache del service worker | 25 → 0; los 25 de `public/fonts` (antes, los de `/_next/static/media`) |
| 2026-12-19 | Inicio, la cuenta de prueba con 7 pasos nuevos: 390 y 1440, normal (2 y 3 corridas) y 4G con CPU ×4 (2 y 3) | base → rama | CLS; cuándo aparecen el aviso y «This week» | normal: 0 → 0, en el mismo cuadro; 4G a 390: 0,0002–0,0063 → 0 (la línea de «This week», de uno a dos renglones, medio segundo después de la página: 0,0063 en 4 de 5 corridas); a 1440, 0 → 0 |
| 2026-12-19 | ídem, en español, 4G | rama | CLS | 0 a 390 y 1440 (2 corridas cada uno) |
| 2026-12-19 | Inicio a 390, normal, 8 corridas | base → rama | del inicio a la página compuesta | 554–579 ms (4 corridas) → 508–617 ms: las lecturas de la semana van en paralelo con las de la puerta |
| 2026-12-19 | La línea de «This week» de la cuenta de prueba | rama | renglones | inglés: 2 hasta 430, 1 desde 640; español: 3 a 320, 2 de 360 a 1440 |

Para después, rama (build de producción local de los mensajes por grupo y las
precargas), contra la base: la build de `main` con las fuentes desde el
repositorio (`907dd323`). El backend local sin el vigilante y la cuenta de
prueba:

| Fecha | Pantalla | Build | Métrica | Valor |
| --- | --- | --- | --- | --- |
| 2026-12-20 | Login, registro, recuperar, Términos, el perfil de un miembro e Inicio, 390, en inglés / español (2 corridas) | base → rama | el documento; los prefetch de sus enlaces (cuántos) | Login 80 → 18 KB / 86 → 19, prefetch 152 → 32 / 164 → 33 (2); registro y recuperar 80 → 18 / 86 → 19, prefetch 76 → 16 / 82 → 17 (1); Términos 84 → 75 / 90 → 79, prefetch 152 → 32 / 164 → 33 (2); el perfil 83 → 74 / 89 → 79, prefetch 152 → 32 / 164 → 33 (2); Inicio 83 → 78 / 88 → 84, prefetch 1.000 → 944 / 1.077 → 1.015 (13) |
| 2026-12-20 | Las páginas de entrada y públicas (Login, registro, recuperar y restablecer, el enlace vencido, las cinco legales y de consumo, `/baja` con sesión, el perfil con y sin sesión, uno que no existe, una sesión y una rutina compartidas y dos enlaces que no existen), inglés y español, cada formulario enviado vacío | rama | claves de mensaje a la vista (texto, `aria-label`, `placeholder`, `title`, `alt`) | 0 en los 36 casos |
| 2026-12-20 | Las 12 páginas del sitio, las 4 de entrada y las 6 públicas, 390 y 1440, inglés y español (88 casos) | base → rama | precargas de fuente; caras dibujadas sin precarga; avisos de «precargada y no usada» | el sitio 7 → 6 (la landing dibuja las 6), la entrada 7 → 4 (las 4 que dibuja), las legales y de consumo 7 → 4, el perfil 7 → 7; sin precarga solo Space Mono bold en la página de progresión (4 casos, a propósito); avisos 0 → 0 (42 con una lista por página en el sitio) |
| 2026-12-20 | 12 páginas con sesión, 390 y 1440, inglés y español | base → rama | caras dibujadas | todas Archivo, Cinzel, Oswald, Source Sans 3 y Space Mono; Bebas en Inicio, Ajustes y el perfil; Space Mono bold en el perfil y en Inicio según los datos del día: el shell sigue precargando las 7 |

Para después, el arranque de JavaScript de la landing (build de producción
local de `35717732` en :3001, la prueba en :3000; Lighthouse 13.7 en el
teléfono, 6 corridas intercaladas):

| Fecha | Pantalla | Build | Métrica | Valor |
| --- | --- | --- | --- | --- |
| 2026-12-20 | La landing, 5 corridas previas | base | rendimiento; bloqueo; LCP | 69–91; 348–2.298 ms; 1,60–1,64 s (el índice de CPU de la máquina varió de 877 a 2.068: la dispersión es de la máquina) |
| 2026-12-20 | ídem, la corrida de 91 | base | dónde va el hilo principal | evaluar scripts 1.094 ms, otro 998, estilo y diseño 869, pintar 257, compilar 153; el trozo del marco de Next 713 ms de script; tareas largas de hidratación de 213 y 172 ms |
| 2026-12-20 | La landing con un `Suspense` por sección debajo de la región nocturna | base → prueba | rendimiento (mediana); bloqueo (mediana); LCP; CLS | 88 → 82,5; 467 → 685 ms; 1,60 → 1,60 s; 0 → 0. Las secciones pasan a llegar como marcadores (`<!--$?-->`) que un script reemplaza. Deshecho |
| 2026-12-20 | El HTML de la landing | base | tamaño; datos de RSC; SVG; elementos | 393 KB (63 comprimido); 196 KB de datos en línea; 88 SVG, 82 KB; unos 1.984 elementos |

## Propuestas pendientes (textos, tokens, componentes)

Textos:

1. Sentence case en títulos (§5.2): «This week», «Your goals», «Recent
   activity», «Personal records», «Welcome back», «Workout note», «Routine
   days», «Personal information»…
   **Aprobada en el plan del lote 11 (OK 1a).**
2. Un solo nombre para Inicio: masthead «Dashboard/Inicio» vs barra
   «Today/Hoy». **Aprobada y aplicada (lote 1).**
3. Entrenar: masthead «Train/Entrenar»; «No active workout» como subtítulo.
   **Aprobada y aplicada (lote 1).**
4. Errores: nunca «Internal server error»; texto propio de cada sección.
   **Aplicada en Rutinas y en los borradores (lote 2), en Historial y su
   detalle (lote 3), en la lista y la conversación de Mensajes (lote 5) y en
   las tarjetas de Ajustes y Planes (lote 6). En el lote 15, en lo que
   quedaba: Logros, Moderación, Descubrir, Progreso › Entrenamientos,
   Editar rutina, Búsqueda, los comentarios de Actividad, Inicio, Entrenar,
   la sesión, las versiones de un bloque, la calculadora y los cinco
   límites de ruta (OK 5a, `ad435783`).**
5. Detalle de rutina: texto de error de servidor distinto de «not found».
   **Aplicada (lote 2), con textos que ya existían.**
6. Vivo: aviso cuando el servidor no responde (p. ej. «No pudimos actualizar
   el entrenamiento. Lo intentamos de nuevo cada 15 s»). **Aprobada; la
   reemplazó la 10.**
7. Perfil propio vacío: enlace «Completar en Ajustes».
   **Aprobada en el plan del lote 10 (OK 3a); construida en el lote 10; en `main` desde `3766c293`.**
8. Una etiqueta para la carga de Perfil y perfil público (hoy sin
   `role=status` ni nombre: el lector de pantalla no la anuncia).
   **Aplicada (lote 6) con «Profile», que ya existía (`shell.titles`).**
9. Entrenar: la descripción repite el subtítulo («No tienes un
   entrenamiento en curso…» bajo «Sin entrenamiento en curso»); dejar solo
   «Elige una rutina para empezar a entrenar, o revisa tu historial.».
   **Aprobada en el plan del lote 10 (OK 3a); construida en el lote 10; en `main` desde `3766c293`.**
10. Vivo: si el aviso pasa a la cabecera fija, un texto corto nuevo (p. ej.
    «Sin actualizar · Reintentar») en lugar de la línea de cifras.
    **Aprobada y aplicada (lote 1); en inglés «Not updated · Try again».**
11. Progreso › Cuerpo vacío: hoy una línea suelta («Log your weight or a
    measurement to start your history.»); `EmptyModule` (§28.6) pide un
    título corto nuevo (p. ej. «Sin medidas todavía») con esa línea debajo.
    **Aprobada en el plan del lote 10 (OK 3a); construida en el lote 10; en `main` desde `3766c293`.**
12. «Retry» → «Try again» en los cuatro que quedan en inglés: los errores de
    ruta de Rutinas y Entrenar (`routines.listing.retry`,
    `workout.errors.retry`), el menú de notificaciones
    (`social.notifications.retry`) y las secciones compartidas de un
    compañero (`social.partnerShared.retry`). En español ya dicen
    «Reintentar». Hay además 11 claves «Retry» que ningún componente lee
    (`achievements`, `planning`, `progress`). **Aplicada en el menú de la
    campana (lote 5); quedan los otros tres.**
    **Aprobada en el plan del lote 11 (OK 2a): los cinco dicen «Try again» / «Reintentar».**
13. Mensajes: sin punto final en los títulos del vacío («No conversations
    yet», «No message requests»; en español igual), como los demás títulos
    de `EmptyModule`. **Aprobada y aplicada (lote 5).**
14. Rutinas: los días de la tarjeta en una tira mono («Sun · Thu · Fri · Sat
    Rest Mon, Tue, Wed») son una sola cadena de `describeRoutineFrequency`;
    partirla cambia texto y lógica (visto en el lote 2).
    **Corregida en el lote 13: la función es `describeRoutineSchedule`.**
    **Aprobada en el plan del lote 13 (OK 1a); construida en el lote 13
    (`14c33608`); en `main` desde `51fb39f6`.**
15. Entrada: el marcador «••••••••» de las contraseñas (Login, registro y
    restablecer) parece un campo ya lleno. Sin marcador; la etiqueta ya dice
    «Password».
    **Aprobada en el plan del lote 10 (OK 3a); construida en el lote 10; en `main` desde `3766c293`.**
16. Registro: el nombre tiene el marcador «John Doe», en inglés también en
    español. Sin marcador, o uno traducido.
    **Aprobada en el plan del lote 10 (OK 3a); construida en el lote 10; en `main` desde `3766c293`.**
17. Registro, recuperar y restablecer que fallan con un mensaje del
    proveedor que la app no conoce: lo muestran (limpio) con la guía
    traducida. Los conocidos ya se traducen (`getFullErrorMessage`): en
    español, «User already registered» sale «Este correo ya está
    registrado…». Decirlo siempre en el idioma de la persona (§28.5;
    I18N-06). **Corregida en el lote 7: decía que el mensaje salía siempre
    en inglés.** Los títulos de Entrada en Title Case («Create Account»,
    «Reset Password», «Choose a New Password») van con la 1.
    En la base del lote 13, recuperar con un 5xx dice «{}.»: el cliente
    de Supabase escribe así un 5xx.
    **Aprobada en el plan del lote 13 (OK 2a); construida en el lote 13
    (`e0c6906d`); en `main` desde `51fb39f6`.**
18. Landing: la acción de la barra dice «Get started» / «Empezar» y la del
    hero «Start free» / «Empezá gratis»; las dos llevan al registro.
    Lighthouse marca «Empezar» como texto de enlace genérico: es lo único
    que le falta al SEO del teléfono (92; §33.12 pide 95). Que la barra diga
    lo mismo que el hero: un texto que ya existe, una acción con un solo
    nombre. Entra en la barra del teléfono (inyectado en producción: 122 px
    en español, a 16 px del logo a 375; sin desborde de 320 a 768). §33 la
    llama «Get started»: cambiaría también ahí. Lote 9. **Aprobada (plan del
    lote 9). Construida en el lote 9; en `main` desde `67aa1361` (el SEO del
    teléfono, 92 → 100 en producción).**
19. Ajustes › Perfil: tres avisos se titulan «Error» (la foto que no se pudo
    elegir, la altura inválida y el perfil que no se guardó). Un título que
    diga qué falló, como los demás avisos (textos nuevos), y el de la foto
    sin el texto del error tal como llega (`(error as Error).message`, que
    puede estar en inglés; I18N-06). Visto en la base del lote 11.
    **Aprobada en el plan del lote 12 (OK 6a); construida en el lote 12
    (`5d3b38cf`); en `main` desde `7058a8d3`.**
20. Con los títulos en sentence case (lote 11), cuatro frases en inglés
    nombran su sección como antes: «Download Your Data» (eliminar la
    cuenta, `core`), «Profile Privacy» (el aviso de un tope de privacidad
    y la pista del lugar en Ajustes › Perfil) y «Personal Records» (la
    descripción de Destacados), en `settings`. Que digan «Download your
    data», «Profile privacy» y «Personal records», como sus títulos; en
    español ya coinciden. Visto al medir el lote 11.
    **Aprobada en el plan del lote 12 (OK 6a); construida en el lote 12
    (`5d3b38cf`); en `main` desde `7058a8d3`.**
21. Quedan en Title Case el título del diálogo que aparece al empezar con
    otro entrenamiento en curso, «Active Session Detected» (no sale en las
    capturas), y los dos botones de Ajustes › Cuenta, «Delete Account…» y
    «Delete Account». Que digan «Active session detected», «Delete
    account…» y «Delete account»; en español ya van así. Visto al medir el
    lote 11.
    **Aprobada en el plan del lote 12 (OK 6a); construida en el lote 12
    (`5d3b38cf`); en `main` desde `7058a8d3`.**
22. Restablecer con una contraseña igual a la actual: el proveedor
    responde `same_password` («New password should be different from the
    old password.»), que la app no conoce. Desde 2a dice «No se pudo
    actualizar tu contraseña — Ocurrió un error inesperado…»; antes, su
    texto en inglés con la guía en español y dos puntos seguidos («New
    password should be different from the old password.. Inténtalo de
    nuevo…»), que al menos decía qué hacer. Un texto propio, conocido
    como los demás: «Elige una contraseña distinta de la actual.» /
    «Choose a password different from your current one.». Texto nuevo y
    una entrada en la tabla de mensajes conocidos. Visto al construir el
    lote 13 (sonda, con el proveedor simulado).
    **Aprobada en el plan del lote 14 (OK 1a); construida en el lote 14
    (`1ec0c572`); en `main` desde `dee7f806`.**
23. Inglés fijo en el código: Inicio, con una rutina por rotación, dice
    «Next · {día}» también en español (`TodaysWorkouts`), y el diálogo de
    comparar bloques se titula «Compare {bloque}»
    (`TrainingBlockComparison`). Que Inicio diga el «Next» / «Siguiente»
    que el detalle de rutina ya usa para el mismo día
    (`routines.card.next`), y el diálogo, «Compare {name}» / «Comparar
    {name}», nuevo. Visto en la base del lote 15.
    **Aprobada en el plan del lote 15 (OK 6a); construida en el lote 15
    (`ad435783`).**
24. Quedan 26 textos en inglés que se ven en Title Case: registro, Ajustes
    › Perfil y Entrenamiento, el asistente, el detalle de rutina, el vivo,
    las correcciones, Personalizar Inicio y el perfil de un miembro (la
    lista, en el plan del lote 15). Que vayan en sentence case, como los
    textos 1, 20 y 21; el español ya va así. Visto en la base del lote 15.
    **Aprobada en el plan del lote 15 (OK 7a, con una clave más: la del
    diálogo de terminar, en Decisiones); construida en el lote 15
    (`ad435783`).**
25. Búsqueda y los comentarios de Actividad usan de título el texto del
    servidor («Internal server error» con un 500), sin un título propio.
    «Results could not be loaded» / «No se pudieron cargar los
    resultados» y «Comments could not be loaded» / «No se pudieron cargar
    los comentarios», con «Try again». Visto en la base del lote 15.
    **Aprobada en el plan del lote 15 (OK 5a); construida en el lote 15
    (`ad435783`).**
26. El límite de error del sitio público (`(site)/error.tsx`) muestra el
    texto del error de JavaScript debajo de su título, como los cinco de la
    app antes del lote 15 (5a). Que diga su descripción
    (`core.appError.fallbackMessage`), como el de la app: sin textos
    nuevos. Visto al construir el lote 15.
    **Aprobada en el plan del lote 16 (OK 1a); construida en el lote 16
    (`a0317846`).**
27. La foto de perfil: si la subida falla, el aviso de Ajustes («Your photo
    was not changed» / «Tu foto no se cambió») dice debajo el texto que
    escribe `avatarService`, en inglés en los dos idiomas: «Your photo could
    not be uploaded: » seguido del texto del proveedor de almacenamiento, y
    sin sesión «Your session has ended. Sign in again to change your
    photo.». La regla del lote 16 (5a) no lo cubre: un error que escribe la
    app conserva sus palabras. Que la subida fallida diga solo su título,
    como un error sin código, y la sesión terminada lo diga desde los
    mensajes: «Tu sesión terminó. Inicia sesión de nuevo para cambiar tu
    foto.», un texto nuevo en español (el inglés ya existe, como literal).
    Visto al construir el lote 16.
    **Aprobada en el plan del lote 17 (OK 1a); construida en el lote 17
    (`1169de20`).**

Encontrado al medir el lote 0 (va con el lote de cada pantalla):

- Calendario: «This week» (36 px) tiene un vecino encima del área agregada;
  sigue tocándose en 36 px (lote 4). **Ya no ocurre (base del lote 4).**
- Ejercicios: «Training history is unavailable. Retry» en la fila de filtros
  sigue con su «Retry» en línea (lote 4). **Aplicada (lote 4): área de 44 y
  «Try again».**
- Inicio y Entrenar cargan con un ícono que gira (lote 1).
- Landing: Lighthouse 66–68 en el teléfono (meta ≥ 90) y el enlace «Empezar»
  sin texto que diga adónde lleva (lote 8).

Encontrado al medir el lote 18:

- El recorte de la foto se abre sin un disparador propio, y al cerrarse no
  le devuelve el foco a nadie: también lo perdían Cancelar, Escape y guardar
  sin sesión. Lo cubre el lote 18 (2a, Decisiones).
- La pestaña del navegador interno que seguía abierta en la landing de la
  base mostró «Failed to fetch RSC payload» cuando el puerto pasó a la build
  de la rama: precargas de una build pedidas a otra. Recargada, 11 precargas
  sin errores. No es del código.

Encontrado al medir el lote 17:

- Los avisos a 320 salen 16 px fuera de la pantalla, por la izquierda:
  componente 31.
- Al guardar la foto con el teclado, el foco cae en el cuerpo de la página:
  componente 32.
- Al cerrarse el diálogo de recorte, el botón Guardar del formulario de
  Ajustes se mueve 1 px (0,00005–0,00006): cae dentro del medio segundo del
  clic, así que no cuenta en el CLS. No lo propongo.

Encontrado al medir la base del lote 17:

- La foto de perfil que falla se intenta tres veces, y el aviso llega a los
  2,4–2,5 s: lógica 17.
- El backend local con `--watch` se reinició cinco veces en su primer
  minuto, como en las sesiones 37 y 40. Es del backend; no lo propongo acá.

Encontrado al medir el lote 16:

- Next 15.5 no precarga las fuentes en una build de Windows (ya en «Para
  después»), y con `optional` (3a) eso pesa más: una primera visita a la
  build local no usa nunca las fuentes, y las primeras capturas salieron
  así. Medí con la comprobación parcheada en `node_modules` (Decisiones y
  `CLAUDE.md`, Gotchas). Es local; producción precarga las siete.
- Dos capturas del formulario de Arrepentimiento con un 500 (01:58)
  salieron sin Oswald: la fuente llegó tarde a esa primera visita y la
  visita siguió con la cara de reemplazo, que es el costo aprobado en 3a.
  No encontré por qué llegó tarde; repetidas, y en diez cargas más, usan
  Oswald. En producción lo dice la medición de las fuentes contra el
  primer pintado, después del merge.
- Los errores de la foto de perfil salen en inglés en los dos idiomas: los
  escribe `avatarService`, y la regla de 5a deja las palabras de un error
  que escribe la app: texto 27.
- El backend local con `--watch` volvió a reiniciarse sin parar, como en
  la sesión 37. Es del backend; no lo propongo acá.

Encontrado al medir el lote 15 en `main`:

- Producción sirve la landing en `/` a quien no inició sesión, y la marca
  del layout público (`href="/"`) la enlaza sin `prefetch={false}`: cada
  página pública precarga, después de cargar, la raíz del sitio (RSC
  35,5 KB, hoja 28,2 KB y 8,9 KB de JavaScript), que no usa: lógica 14.
- Login, registro y Privacidad, a la vista en Términos, se precargan con los
  mensajes de toda la app, unos 86 KB cada una; Login precarga siete, unos
  600 KB: lógica 15.
- Al cargar, las páginas sin sesión (salvo `/offline`) bajan el JavaScript
  de la landing y otros cinco trozos, 41 KB en Términos, porque el HTML se
  los asigna a `next/link`: lógica 16.

Encontrado al medir el lote 15:

- Lighthouse no ve el `noindex` de los dos enlaces compartidos ni la
  descripción de las páginas dibujadas por pedido: Next 15.5 los manda en
  el cuerpo (lógica 13). En la base de la rutina compartida lo veía porque
  el #418 hacía dibujar el documento de nuevo en el navegador.
- El límite de error del sitio público muestra el texto del error, como
  los cinco de la app antes de 5a: texto 26.
- Con el margen de 16 px del layout público (8a), dos textos cambian de
  renglón cuando llega Source Sans 3, a 390 en inglés: párrafos de
  `/reembolsos` (0,0001 → 0,0024, también sin demorar la fuente: la página
  es estática y se pinta antes de que llegue, y la build local no precarga
  fuentes; producción sí, lote 8) y, en la rutina compartida con la fuente
  3 s tarde, «The programmed routine only: no workouts, records or notes.»,
  que entra en 356 px con la cara de reemplazo y no con la fuente (0,0141;
  la base, 0,1706 por el pie). Con los 12 px de la base entraban igual con
  las dos. Es el límite de las caras del lote 8 (cada renglón mide igual;
  cada palabra, no: en `/reembolsos`, ±4 %), así que cualquier margen deja
  alguna frase al borde. No lo arreglo en el lote: componente 30.
- Búsqueda con la fuente tarde a 375 (0,0013): el título de una sesión, en
  Oswald, pasa a dos renglones al llegar la fuente. Esas filas no
  cambiaron en el lote; la base no se midió a 375. También componente 30.
- Los «Try again» nuevos del perfil de otro miembro y de Búsqueda miden
  36–40 px en escritorio: el tamaño de `Button` e `InlineError` (44
  debajo de `md`). No lo propongo.
- El backend local con `--watch` se reinició sin parar (sesión 37 y
  Decisiones). Es del backend; no lo propongo acá.

Encontrado al medir la base del lote 15:

- Saltos al cargar en páginas que nunca se habían medido (Búsqueda, los
  dos enlaces compartidos, Logros, `/baja`, el perfil de otro miembro):
  OK 1 del plan. El campo del mes sin anillo y siete enlaces dentro de una
  frase sin subrayado: OK 9.
- El enlace compartido de una rutina dibuja su error en el servidor: el
  proveedor de consultas toma la conexión de `navigator.onLine` también
  al dibujar en el servidor. OK 2 del plan; la causa, lógica 11.
- Inglés fijo en el código (texto 23), 26 textos en Title Case (texto 24)
  y Búsqueda y los comentarios de Actividad con el texto del servidor de
  título (texto 25): OK 6, 7 y 5 del plan.
- El adjunto de un entrenamiento y el enlace compartido dibujan el mismo
  entrenamiento de dos formas: componente 29.
- Al guardar, un 5xx sin código dice «Internal server error» debajo del
  título: lógica 12.
- El 404 y `/offline` no tienen la barra pública; los dos tienen su botón
  de salida. No lo propongo.
- Moderación › Cobros: el mes del control nativo sale en el idioma del
  navegador, no en el de la app (es un control del navegador). No lo
  propongo.
- El inicio de sesión guardado al auditar el vivo se queda con la cookie
  de LIVE-30 del entrenamiento de prueba (Decisiones).

Encontrado al medir el lote 13:

- Restablecer con la misma contraseña pasó a decir el texto inesperado
  (2a): propuesta 22 de textos.
- Login con un 429 sigue diciendo «Revisa tus credenciales.»: lógica 10.
- El detalle de Historial de una sesión completa salta 0,37–0,41 al
  llegar el resumen; las pruebas lo muestran desde la limpieza (7a), y
  desde 5a también la dirección del vivo: componente 28.
- Los casos `session` de `audit.spec.ts`, `cls.spec.ts` y `focus.spec.ts`
  abren una sesión pasada en la dirección del vivo: desde 5a miden el paso
  a Historial y el detalle, no el vivo. El vivo se mide con `live` y una
  sesión de prueba (`UI_PASS_ALLOW_ACTIVE`), como antes.
- La rotación suma un renglón a 390 y a 768 (+20 y +19 px): sus días y
  debajo los de la semana, como decía 1a; el plan no lo había medido.
- Rutinas en español a 305 px (Chromium de escritorio a 320, con la
  barra de desplazamiento): la primera tarjeta pasa de 3 a 4 renglones,
  con «Sáb» y «Mié» solos; en el teléfono a 320, de 3 a 2 (1a).
- El botón del tema de la barra pública se corre cuando se van «Sign in» y
  «Join» (8a): 215 → 330 px a 390; CLS 0,0095 en `/baja` a 1440 con
  sesión (antes 0,0002), 0 a 390 y 320.
- Editar rutina, «Try again» (9a): mientras vuelve a leer se ve la carga
  de la sección, no el aviso con «retrying» (Decisiones).
- `core.errorMessages.genericError` («An error occurred» / «Ocurrió un
  error») quedó sin uso con 2a; las claves sin uso quedan fuera del lote.

Encontrado al medir la base del lote 12:

- Una serie que no se guardó va en carmesí: la línea, su viñeta y el anillo
  de la casilla (§11.7), contra §28.8 enmendado en el lote 11. OK 2 del
  plan. **Aprobada en el plan del lote 12 (OK 2a); construida en el lote
  12 (`03b5530b`); en `main` desde `7058a8d3`.**
- Cuatro errores de lectura en carmesí, fuera de `InlineError` (§28.6):
  Descubrir rutinas, el historial de un bloque, editar una rutina y los
  entrenamientos de hoy de Inicio. OK 5 del plan. **Aprobada en el plan
  del lote 12 (OK 5a); construida en el lote 12 (`5d3b38cf`); en `main`
  desde `7058a8d3`.**
- Editar una rutina: el «Try again» del error llama `router.refresh()`, que
  no vuelve a leer la rutina (4 lecturas antes y después del clic). Lógica
  8.
- La banda de la sesión activa empuja `<main>` al llegar (0,0626 a 390).
  Propuesta 26.
- Los 41–42 px de los campos de la serie a 320 (componente 24) eran la
  barra de desplazamiento de Chromium de escritorio, que deja 305 px; con
  el teléfono emulado miden 45–46. Las sondas a 320 emulan el teléfono
  desde este lote.

Encontrado al medir el lote 12:

- La línea del mes guarda los dos renglones también cuando la lectura
  falla, no solo mientras carga, como decía el plan (Decisiones): 21 px
  en blanco sobre el aviso debajo de `sm`. Propuesta 27.
- Las sesiones de prueba descartadas (ABORTED) cuentan como «Ended
  early» en la semana de Inicio y en la Agenda: con las dos de este lote,
  «5 ended early» pasa a 7 y la Agenda llena crece 57–106 px. Son datos
  de la cuenta local (lógica 3).
- Login: LCP 4,9 s en el teléfono, en las dos builds; es el de siempre
  (`AuthShell` dibuja después de hidratar, lote 7).
- El backend local (`node --watch`) se reinició solo durante el primer
  barrido en inglés, sin que cambiara ningún archivo de su árbol fuera
  de `node_modules` y `.git`; los casos en vuelo fallaron con «not
  answering». Es la herramienta, no la app: el barrido se repitió
  entero y pasó.
- Con dos workers, la auditoría en vivo (`audit.spec.ts`) leyó
  `.auth/state.json` mientras el otro worker lo escribía (en español);
  con uno pasa. Es la herramienta, no la app.
- Progreso › Workouts con error a 1440: 0,0599 en la base y 0,0309 en
  la rama; es el ruido conocido de ese caso (0,031 o 0,060 en las dos).

Encontrado al medir el lote 11:

- El aviso: `border border-rule`, una utilidad, pintaba los cuatro lados
  por encima de su marca (`.mark-*`, en `@layer components`): no se veía la
  regla ámbar nueva, ni la verde de los avisos de éxito desde `4ad4be83`.
  Arreglado en el lote (Decisiones).
- La serie actual del entrenamiento en vivo tiene el mismo defecto desde
  LIVE-22: su regla de `--primary` sale en `rule-faint`. Es la única de 28
  marcas de color, en 29 páginas, que no muestra su color. Propuesta 23 de
  componentes.
- Calculadora de discos: el error de carga en un recuadro propio, en
  carmesí, no en `InlineError`. Propuesta 22 de componentes.
- Con los títulos en sentence case, cuatro frases en inglés nombran su
  sección como antes («Download Your Data», «Profile Privacy» dos veces,
  «Personal Records»): propuesta 20 de textos. Quedan en Title Case
  «Active Session Detected» y los botones de «Delete Account»: propuesta
  21.
- Con la reserva del alto de la fila, el control enfocado quedaba pegado a
  la fila, con el anillo tapado arriba; la primera versión de la reserva
  había quedado dentro de la media query de 640 px, fuera de toda regla, y
  no se aplicaba (`f4c717e4`); `BackLink` quedaba 8 px más arriba que
  «Star»; Lugares, a 320, pasaba 56 px de la tarjeta. Arreglados en el
  lote (Decisiones).
- Con la reserva quedan 5 pasos de 5.499 con el control en parte bajo la
  fila, todos a 320: la bio de Ajustes (1), un campo de Notificaciones (3)
  y el del asistente (1, con Tab). Ninguno queda tapado entero (WCAG
  2.4.11).
- Los pasos con el centro del control tapado bajan de 498 a 161. De esos,
  160 son de Actividad, donde lo tapa el tooltip de una reacción vecina,
  como en la base; el otro es el campo del asistente bajo su barra de
  abajo, a 320.
- La conversación pone el foco en el compositor al cargar, como en la
  base: ahí «Skip to content» no es la primera parada (2 de 42 recorridos).
- Ajustes › Entrenamiento con la API caída: la carga de Lugares mide ahora
  lo del vacío, y el error es más bajo, así que al aparecer el error
  Objetivos sube 54 px a 390 y 33 a 1440 (en la base, 31 y 30). El CLS de
  ese caso pasa de 0,0067 a 0,0119 a 390 y de 0,0044 a 0,0048 a 1440,
  iguales en cuatro corridas de cada build. Sin error, lo que ve todo el
  mundo, baja de 0,0043 a 0 (390) y de 0,0006 a 0 (1440). No lo propongo: para igualarlo, el error también
  tendría que sostener el alto del vacío, con 54 px en blanco debajo del
  aviso.
- A 320 hay dos áreas de menos de 44 de ancho, como en la base: los siete
  días de la semana de Inicio (38×64; siete de 44 no entran en los 288 px
  de la columna) y los campos de reps y RPE de la serie en vivo (41–42×44).
  Las dos pasan el mínimo de WCAG 2.5.8 (24 px); los campos, no los 44
  que §22.3 pide en el vivo. Propuesta 24 de componentes.
- Progreso › Workouts con error a 1440 dio 0,0601 en la base y 0,0309 en
  la rama, pero es ruido: en cuatro corridas por build sale 0,031 o 0,060
  en las dos.
- La tabla de Distribución muscular de Progreso › Carga pasa de su caja,
  que se desplaza, a 320, 375, 390 y 768, como en la base: la página no
  se corre.
- En producción, la hoja de la app tiene una regla más que la de la build
  local, `.border-t-rule-faint`, que no usa nada: Tailwind lee también
  `docs/`, y la sacó del texto de la propuesta 23, escrito después de esa
  build. Propuesta 25 de componentes.

Encontrado al medir la base del lote 11:

- Ajustes › Perfil: tres avisos se titulan «Error» (elegir la foto, la
  altura inválida y el perfil que no se guardó), y el de la foto muestra el
  texto del error tal como llega (`(error as Error).message`), que puede
  estar en inglés. Propuesta 19 de textos.
- El perfil de un miembro (`/members/<usuario>`, el layout público) muestra
  «Sign in» y «Join» con la sesión iniciada. Lógica 7.
- Detalle de ejercicio, «Recent performances»: cada sesión es un acordeón
  cuyo `h3` (el de Radix) lleva la fila entera (rutina, estado, día, fecha y
  duración), así que la lista de títulos del lector de pantalla repite filas
  enteras. Sin propuesta: es el patrón del acordeón.
- Las sesiones «PLAT-04 dry run (delete me)» de la cuenta local siguen en
  las capturas (lógica 3).
- La regla de color de los avisos choca con §28.8: la línea de conexión
  dice en carmesí los cambios que no se guardaron, y §4.3 regla 5 reserva el
  carmesí para destruir datos. OK 5 del plan.
- El aviso `warning` lleva un círculo (`AlertCircle`) y §4.3 regla 8 da a la
  advertencia el triángulo, que ya usa `InlineError`. OK 5 del plan.
- Al llegar Oswald, las pestañas de Progreso y de Ajustes se corren a 1440
  (de 0,0001 a 0,0004, también con carga normal): es la cara de reemplazo
  de `type-button`. OK 7 del plan.
- Con la fuente tarde, los saltos que quedan son de texto de cuerpo (Source
  Sans 3) que cambia de renglón: la conversación a 390 (0,0070: un renglón
  de más con la lista anclada abajo), Historial (0,0023), Actividad › Tuyas
  (0,0016) y Ejercicios (0,0005: el «Last trained» que el lote 10 no
  buscó). El asistente de editar a 1440, también con carga normal: la
  descripción del paso 4 («Review and save changes», en 150 px) pasa de dos
  renglones a uno al llegar Source Sans (0,0031). Propuesta 21 de
  componentes.
- Progreso › Carga a 768: al llegar el mapa de Distribución muscular, la
  sección de abajo, que asomaba 87 px al pie de la pantalla, se va (0,0497;
  `cls.spec.ts` mide 390 y 1440, donde da 0 y 0,0090). Propuesta 19 de
  componentes.
- Progreso › Workouts a 390: la línea del mes de Constancia pasa de uno a
  dos renglones al llegar el mes, y la leyenda baja 21 px (0,0035). La
  misma vista está en Agenda. Propuesta 20 de componentes.

Encontrado al medir el lote 10:

- Volver hacia arriba con el teclado en Ajustes › Entrenamiento debajo de
  `sm` (Shift+Tab, o Tab después de dar la vuelta): el control enfocado
  puede quedar debajo del selector de sección fijo, a 320, 375 o 390 según
  dónde quedó el scroll. Igual en `main`. Propuesta 17 de componentes.
- La animación de entrada oculta saltos: mientras corre, Chrome no informó
  ninguno. La primera sonda de «Your plan» con error dio 0 a 390; dada por
  vista, 0,0467. Las sondas de CLS la dan por vista.
- Lugares con `EmptyModule` y tres renglones de carga quedaba peor que la
  base (0,0058 a 390, 0,0088 a 1440): decisión al medir, dos renglones
  (0,0043 y 0,0006). A 390 sigue por encima de la base (0,0014): propuesta
  18 de componentes.
- Nuevo mensaje: la línea de cifrado como bloque de un renglón dejaba el
  bloque del compositor 27 px más arriba que el compositor a 390, donde la
  línea ocupa dos: decisión al medir, la línea real.
- La banda en inglés a 360×640: a 12 px, dos etiquetas pasan a dos
  renglones; terminan en 632 de 640.
- Ejercicios con la fuente tarde a 390 deja 0,0005 (antes 0,0031); no
  busqué qué se mueve.
- El backend solo contesta a `localhost:3000` (CORS): las capturas de la
  app con la base se toman con su build en ese puerto.

Encontrado al medir la base del lote 10:

- «How to install» deja la pregunta cerrada desde los cuatro enlaces de la
  landing, no solo desde el menú y el panel de Product: también el cierre y
  el pie. Un ancla común al mismo lugar sí la abre. Propuesta de lógica 6
  (OK 7 del plan).
- Exercises a 390 deja 0,0022 (0,0031 con la fuente tarde), no 0,004, y
  0,0003 a 1440: se mueven el grupo de la derecha y «Catalog». Propuesta de
  componentes 4.
- Login rechazado: 0,0675 a 390 (0,11 en el lote 7); el aviso sigue
  llegando a los 2,45 s. Propuesta de lógica 5.
- Plateau watch: el 0,0012 del lote 8 no aparece hoy; con error, lo único
  que se mueve en Progress a 1440 son las pestañas (0,0002). La propuesta
  14 queda por §28.6 (la carga como las demás) y por el alto.
- Un bloque que aparece al principio de `main` no cuenta como salto a 390
  ni a 768 (sí a 1440, 0,0439); dentro o después de la tarjeta de «Your
  plan», cuenta en los tres anchos. La sonda que simuló el aviso de Planes
  en la tarjeta (`app10.mjs`) dio 0 a 390; la que inserta el bloque desde
  la página (`shiftcheck2.mjs`), 0,053–0,068. Sin explicar; el costo del
  OK 6 sale de la segunda.
- Strength con error: 0,158 a 390 y 0,046 a 1440, igual que en los lotes 3
  y 8: se mueve la línea de tiempo cuando el error reemplaza a la carga de
  lo de arriba (a los 7,4 s). El lote 3 lo dejó fuera.

Encontrado al medir el lote 9:

- Rangos crece al acercarse, en el teléfono y en la computadora: hasta que
  está a una pantalla dibuja solo el panel que se ve; cerca, apila los
  demás y el más alto la estira (21 px a 390; a 1440, el encabezado pasa de
  342 a 360 px). Al subir después de llegar abajo por un ancla o una
  recarga suma 0,0249 a 390 y 0,0122 a 1440, lo mismo que `main`: es el
  único salto que le queda a la rama al subir. Propuesta de tokens y
  componentes 16.
- Con la tecla Fin y movimiento reducido, `main` deja menos al subir
  (0,0017 a 390, 0 a 1440) y la rama, lo de Rangos (0,0249 y 0,0122). No
  encontré por qué; la propuesta 16 lo quitaría en las dos.
- «How to install» del menú (390) y del panel de Product (1440) llevan a la
  pregunta pero no la abren: la lista abre una pregunta al cargar o con
  `hashchange`, y el enlace de Next cambia la dirección sin ese evento.
  Igual en `main`. Propuesta de lógica 6.
- Llegar abajo sin pasar por las secciones (un enlace a un pasaje, buscar
  en la página, arrastrar la barra de scroll, un `scrollTo`) y volver a
  subir daba 0,20–0,33 a 390 en la tercera build, por la misma razón que
  las anclas: cada sección sin medir pasa de su reserva a su alto mientras
  entra. Lo arregla la cuarta (Decisiones).
- «Atrás» desde la app (otra raíz, una carga completa) no usa la caché de
  atrás/adelante en ninguna build: recarga la página y el navegador
  restaura el scroll 21 px más arriba de donde salió (18 a 1440), igual en
  `main`. La rama la calcula entera antes de dibujar (`back_forward`), y al
  subir queda Rangos.
- La cuarta build midió 85 en Lighthouse del teléfono (mediana de 10; la
  tercera, 92 en 5). En 7 de 16 corridas el primer frame salía con el
  título y sin el póster, que llegaba 133–167 ms después: Lighthouse toma
  entonces el trabajo de los scripts que corrió en el medio como parte del
  LCP y lo simula en 2,87–2,97 s. `main` no lo muestra porque su primer
  frame tarda más (dibuja la página entera) y el póster ya está listo. Lo
  arregla la quinta (Decisiones).
- Lighthouse varía mucho en esta máquina con la misma build (en el teléfono,
  TBT 219–963 ms): las trazas tienen tareas de 50–280 ms sin nada adentro
  justo después del primer frame, en las dos builds. Son del entorno
  (Chrome sin pantalla), no de la página; por eso diez corridas del teléfono
  y no cinco.
- `/#install` a 1440, en la sonda de anclas: la rama deja la pregunta a 4 px
  del borde (dos corridas) y `main` a 24; es el mismo lugar de la página,
  con el scroll 20 px más abajo. Siguiendo la carga cuadro a cuadro, las dos
  builds terminan a 24 px: algo de arriba se encoge 20 px justo después de
  `load` y el navegador vuelve a alinear el destino. Sin explicar del todo.
- La regla `:has(:target)` de la segunda build hacía de cada cuadro del
  conteo de cifras una tarea larga (en Decisiones); la reemplazó el script
  en línea.
- Las sondas: el área de un control con borde (las semanas) es la unión del
  control y su `::after` (la sonda tomaba el control solo y las daba de
  36 px); el contraste de la barra fija se mide contra lo que tiene debajo
  (el hero), no contra el fondo de la página (daba 1,02:1 en el tema claro).
  Corregidas, y vueltas a correr en las dos builds.
- El layout público en español a 375: dos enlaces de una frase que cortan
  renglón («Botón de arrepentimiento», «Política de reembolsos») salen
  tapados en 7 de 9 puntos, porque la sonda mira su rectángulo entero. Igual
  en `main`; no es del lote.

Encontrado al medir el lote 7:

- Login y registro rechazados tardan 2,4 s en decirlo: el pedido sale tres
  veces, a 0, 1 y 2 s (sonda). Los hooks de `useSupabaseAuth.ts` no fijan
  `retry`, la regla general de mutaciones (`query-provider.tsx`) repite
  dos veces todo error sin `status` 4xx, y el servicio de Supabase lanza un
  `Error` sin `status`. El aviso llega empujando el formulario: 0,11 sin
  input reciente (0,13 en `main`), sobre el umbral de 0,1. Igual en
  `main`. Lógica: fuera de alcance 5.
- La propuesta de textos 17 estaba mal: corregida arriba. El error de
  Google (`signInWithGoogle`) se lanza con el texto del proveedor sin
  traducir; no verifiqué cómo lo muestra Login.
- El logo del layout público sigue en 28×35 a 390 (lote 8). Va en el
  lote 9 (9.4).
- Bienvenida a 390: 0,0004 en los tres modos (antes solo en la carga
  normal): «Skip this step» se corre con el cambio de fuente. Registro con
  fuente tardía y error a 390: 0,0001, «Terms» en la línea de
  consentimiento. Los dos son la propuesta 9.
- Lighthouse de registro: una corrida de 70 (LCP 6,3 s) y dos de 80
  (4,3 s); corrida suelta, como el 9,1 s de Login en la base.

Encontrado al medir el lote 6:

- «Your plan» no tiene estado de error: con el plan en 500 muestra el
  título y «Compare plans», sin aviso. Con el renglón reservado ya no salta;
  el aviso es la propuesta 10 de componentes.
- Los vacíos de Lugares y Objetivos no son `EmptyModule` (propuesta 11).
- El «Try again» nuevo del error de Controles de notificación mide 36 px
  desde 768: es el de `InlineError`, con 44 en el teléfono, como en las
  demás tarjetas.
- axe no decide el contraste del encabezado con rango («incomplete»: el
  marco es una capa hermana que tapa el texto). Lo medí por píxel: texto
  transparente y el fondo dibujado bajo cada renglón.
- Ajustes › Perfil sube de 0 a 0,0004 a 390 (fuente tardía y error): es el
  cambio de fuente en «First Name / Last Name», que antes caía debajo de la
  pantalla y ahora, con la cabecera más baja, cae dentro. Propuesta 9.
- Rendimiento del perfil público en Lighthouse, 53–63 (LCP 4,8–9,1 s): la
  página pide el perfil después de hidratar. Fuera del lote, como en el plan.

Encontrado al medir el lote 5 (no se tocó):

- Conversación a 390: el 0,007 intermitente es el cambio de fuente. «Leg day
  tomorrow? I can spot you on the squats.» ocupa dos renglones con la fuente
  de reemplazo y uno con Source Sans 3: la fila pasa de 88 a 76 px y lo de
  abajo sube 12. Pasa cuando la conversación llega antes que las fuentes (1
  de 4 cargas en la sonda; con fuente tardía, siempre). Ya estaba. Ver la
  propuesta 9 de componentes.
- Nuevo mensaje carga con dos bloques sin volver; volver aparece al llegar
  el miembro (inserción, sin CLS). Ver la propuesta 8.

Encontrado al medir el lote 4 (no se tocó):

- Ejercicios a 390: queda 0,004 cuando aparece «80 exercises» junto a «New
  exercise» (la fila crece hacia la izquierda y «Catalog» baja 4 px). Ya
  estaba. Ver la propuesta 4 de componentes.
- Línea de tiempo de Progreso: partidos, «Send in a message» queda 16 px más
  adentro que «Open session recap» (hereda `has-[>svg]:px-4` del tamaño
  `default`). Ver la propuesta 5.
- Detalle de ejercicio: «Recent performances» y «Progression history» (los
  de Progreso) empiezan 16 px más adentro y usan tarjetas; cambiarlos toca
  Progreso.

Encontrado al medir el lote 3 (no se tocó):

- Detalle de sesión: el título gana una línea cuando llega el nombre del
  bloque (CLS 0,028 a 390).
- Historial con fuente tardía a 390: las filas se reacomodan (0,062).
- Historial con scroll a 1440: 0,048 con el script rápido (720 px cada
  300 ms); la última página llega con el pie a la vista.

Encontrado al medir el lote 2:

- Nueva rutina salta al cargar (CLS 0,086 a 390, 0,117 con la API en
  error; ya en `main`): la caja «Describe your routine» espera la respuesta
  del plan y aparece encima del formulario ~0,5 s después; con la API caída,
  su error llega a los ~7 s y empuja otra vez. Opciones: (a) la caja va
  debajo del formulario, donde aparecer no mueve nada; (b) se reserva su
  lugar mientras el plan no respondió y, en Free, se muestra su bloqueo
  (§29) en vez de nada. **El owner eligió (a); va en el lote 3.**
- Con el mouse, Chrome desplaza 35 px un `select` medio tapado por la barra
  del asistente al hacer clic (el `scroll-margin`). No pude comprobar si su
  lista se cierra: el navegador de prueba no abre listas nativas.
- A 1440 el vivo tiene 65 controles bajo 44 px: el área de 44 vale solo
  debajo de `md` por diseño (§11.4, §22.3).

Tokens y componentes:

1. «Saltar al contenido» en el shell (componente y texto nuevos).
   **Aprobada en el plan del lote 11 (OK 3a), en el shell y en el layout público.**
2. Área táctil de 44 px en `Button` `sm`/`default`, casilla e interruptor
   bajo `md` (área de toque, no tamaño visual). **Construida en el lote 0
   (`touchTarget`); la casilla y los interruptores ya la tenían (corrección
   de la auditoría, sesión 2).**
3. Masthead real durante la carga junto a `LoadingRows`.
   **Aprobada con el plan del lote 11 (11.3): un `h1` solo para lectores, el nombre de la sección.**
4. Ejercicios: el contador («80 exercises») en su propio renglón bajo
   «Catalog», como los totales del Calendario; el 0,004 que queda pasa a 0.
   Cuesta un renglón.
   **Aprobada en el plan del lote 10 (OK 4a); construida en el lote 10; en `main` desde `3766c293`.**
5. Línea de tiempo de Progreso: alinear «Send in a message» con «Open session
   recap» cuando se parten (una clase en el componente).
   **Aprobada con el plan del lote 10; construida en el lote 10; en `main` desde `3766c293`.**
6. Un `BackLink` compartido: hoy hay tres copias del mismo enlace de volver
   (detalle de ejercicio, conversación, nuevo mensaje). Uno solo, con el
   área de 44, en `components/layout/`.
   **Aprobada en el plan del lote 11 (OK 4a): las cinco copias.**
7. Actividad: el nombre de cada reacción visible en el teléfono (hoy solo el
   ícono, y el tooltip no se abre con el toque).
   **Aprobada en el plan del lote 10 (OK 5a); construida en el lote 10; en `main` desde `3766c293`.**
8. Nuevo mensaje: la carga con su forma, como la conversación (volver real y
   la cabecera como bloques). Hoy son dos bloques sueltos y volver aparece al
   llegar el miembro.
   **Aprobada con el plan del lote 10; construida en el lote 10; en `main` desde `3766c293`.**
9. Fuentes: que el cambio de la fuente de reemplazo a la definitiva no
   cambie el renglón de un texto (precargar Source Sans 3 en las pantallas
   de la app o ajustar la fuente de reemplazo). Es lo que mueve la
   conversación a 390 (ver lo encontrado en el lote 5). Global: sweep
   completo. **Aprobada en el plan del lote 6 (opción a): va en un lote
   propio; también arregla @usuario y la fecha del perfil (0,14 a 390).**
   **Construida en el lote 8 (en `main` desde el 2026-12-10).**
10. «Your plan» (Ajustes › Cuenta) sin estado de error: si el plan falla,
    muestra el título y «Compare plans» y no dice nada. `InlineError` con el
    título de este lote («Your plan could not be loaded» / «No se pudo
    cargar tu plan»), en el renglón que ya se reserva.
    **Aprobada en el plan del lote 10 (OK 6a); construida en el lote 10; en `main` desde `3766c293`.**
11. Los vacíos de Lugares y Objetivos (Ajustes › Entrenamiento) son cajas
    punteadas propias, no `EmptyModule` (§28.6). Pasarlos al componente.
    **Aprobada con el plan del lote 10; construida en el lote 10; en `main` desde `3766c293`.**
12. Avisos de «no se pudo guardar» en carmesí: 68 llamadas usan la
    variante `destructive` del aviso (Bienvenida también), y §4.3 regla 5
    reserva el carmesí para destruir datos. El aviso ya tiene `warning`.
    Transversal (visto en la base del lote 7).
    **Aprobada en el plan del lote 11 (OK 5a).**
13. `type-button` con su propia cara de reemplazo, medida sobre mayúsculas.
    Hasta que llega Oswald, los botones y las pestañas salen entre 6 y 11 %
    más anchos que la real (en `main`, entre 3 y 8 %; medido en las
    pestañas a 1440, lote 8), porque la cara de Oswald 600 se mide con
    minúsculas y la comparten `type-panel` y `type-action`, que no van en
    mayúsculas. Haría falta una familia de reemplazo aparte en el rango
    (token y CSS global): sweep completo. Visto en el lote 8.
    **Aprobada en el plan del lote 11 (OK 7a).**
14. Progreso › Plateau watch: que la carga mida lo mismo que el error. Hoy
    mide 22 px más (a 1440), y si su lectura falla después que la de
    objetivos, «Training signals» sube cuando llega el error (0,0012 con la
    API caída, también en `main`). Toca una sección: barrido de Progreso.
    Visto en el lote 8.
    **Aprobada con el plan del lote 10; construida en el lote 10; en `main` desde `3766c293`.**
15. Landing: las etiquetas de la banda de cifras bajan de 14 a 11 px en el
    teléfono (`.site-proof-label`), bajo los 12 que este registro mide. A
    12 puede no entrar: en español a 375×667 terminan hoy en 663 de 667, y
    la primera pantalla del teléfono incluye las cifras (§33.13). Haría
    falta medirlo. Visto en el lote 9.
    **Aprobada en el plan del lote 10 (OK 2a); construida en el lote 10; en `main` desde `3766c293`.**
16. Landing, Rangos: que la pila tenga desde el principio el alto de su
    panel más alto. Hoy crece cuando se acerca (21 px a 390, 18 a 1440), y
    al subir desde abajo (un ancla, una recarga, un salto) es el único salto
    que queda: 0,0249 a 390 y 0,0122 a 1440, igual en `main`. Visto en el
    lote 9.
    **Aprobada en el plan del lote 10 (OK 1a); construida en el lote 10; en `main` desde `3766c293`.**
17. Al volver hacia arriba con el teclado (Shift+Tab, o Tab después de dar
    la vuelta), el control enfocado queda bajo la fila fija de la página.
    Medido en Ajustes › Entrenamiento debajo de `sm` (el selector de
    sección), a 320, 375 y 390, también en `main`. Un margen de scroll
    (`scroll-padding-top`) en `<main>` del alto de la fila fija. Las
    páginas con fila fija son más (Rutinas, Historial, Ejercicios y las de
    pestañas): barrido completo. Visto en el lote 10.
    **Aprobada en el plan del lote 11 (OK 6a).**
18. `LoadingRows` con un alto mínimo, para que una carga mida lo mismo que
    su vacío: Lugares carga 122 px y su vacío mide 146 a 390 y 126 a 1440,
    y deja 0,0043 a 390 (en `main`, 0,0014). Componente compartido:
    barrido de las pantallas que lo usan. Visto en el lote 10.
    **Aprobada en el plan del lote 11 (OK 8a): la carga de Lugares.**
19. Progreso › Carga: la carga de Distribución muscular mide 476 px en todos
    los anchos y el mapa, con datos, de 1.452 (1440) a 1.817 (390); al
    llegar, la sección de abajo, que asoma al pie de la pantalla, se va
    (0,0497 a 768, 0,0090 a 1440). Una carga del alto del mapa haría saltar
    al revés a una cuenta sin series, cuyo vacío es mucho más bajo: decidir
    antes qué ve una cuenta nueva (por ejemplo, el mapa sin marcas en lugar
    del vacío). Barrido de Progreso. Visto en la base del lote 11.
    **Aprobada en el plan del lote 12 (OK 7a): Volumen espera a
    Distribución muscular. Construida en el lote 12 (`22e46b24`); en `main`
    desde `7058a8d3`.**
20. Constancia (Progreso › Workouts y Agenda): la línea del mes y sus
    totales pasa a dos renglones en el teléfono cuando llega el mes, y la
    leyenda y la grilla bajan 21 px (0,0035 a 390). Reservar dos renglones
    debajo de `sm` deja uno vacío en los meses que caben en uno. Visto en la
    base del lote 11.
    **Aprobada en el plan del lote 12 (OK 8a): dos renglones solo mientras
    carga. Construida en el lote 12 (`22e46b24`), con los dos renglones
    también si la lectura falla (Decisiones; propuesta 27); en `main` desde
    `7058a8d3`.**
21. La cara de reemplazo de Source Sans 3: con la fuente tarde, los saltos
    que quedan son de texto de cuerpo que cambia de renglón (la conversación
    0,0070, Historial 0,0023, Actividad › Tuyas 0,0016 y Ejercicios 0,0005,
    a 390), y el paso 4 del asistente de editar a 1440 cambia de renglón
    también con carga normal (0,0031). Medir el ancho de Source Sans con su
    cara de reemplazo, como se midió el de Oswald (lote 8). Token y CSS
    global: barrido completo. Visto en la base del lote 11.
    **Cerrada en el plan del lote 12 (OK 9a), sin cambio: ninguna de las
    cuatro caras medidas saca el salto de la conversación.**
22. Calculadora de discos: si la lectura del equipo falla, el error va en
    un recuadro propio con la regla y el texto en carmesí
    (`plate-calculator-dialog.tsx`). Que sea `InlineError` (§28.6, UX-26),
    con la marca de advertencia y «Try again»: el carmesí es para destruir
    datos (§4.3 regla 5). Visto al medir el lote 11.
    **Aprobada en el plan del lote 12 (OK 4a), con la carga y el vacío;
    construida en el lote 12 (`5d3b38cf`); en `main` desde `7058a8d3`.**
23. Entrenamiento en vivo: la serie actual no muestra la regla de
    `--primary` que le da §27 (LIVE-22), ni una serie completa la verde:
    `border-rule-faint`, una utilidad, pinta los cuatro lados del renglón
    por encima de la marca (`set-log-input.tsx`), como pasaba con el aviso
    (lote 11). Que el renglón pinte solo su borde de arriba
    (`border-t-rule-faint`). Es la única de 28 marcas de color, en 29
    páginas, que no muestra su color, en los dos temas; desde `40b58a9d`.
    Cambia cómo se ve el vivo: barrido de la sesión. Visto al medir el
    lote 11.
    **Aprobada en el plan del lote 12 (OK 1a); construida en el lote 12
    (`03b5530b`); en `main` desde `7058a8d3`.**
24. A 320, dos áreas de toque quedan por debajo de 44 de ancho, igual que
    en la base: los siete días de la semana de Inicio (38×64,
    `WeekStrip.tsx`: siete de 44 no entran en los 288 px de la columna) y
    los campos de reps y RPE de la serie en vivo (41–42×44,
    `set-log-input.tsx`, donde el peso se lleva 1,4 partes). Pasan el
    mínimo de WCAG 2.5.8 (24 px), no los 44 de la crítica; los de la serie,
    tampoco los que §22.3 pide en el vivo a todo ancho táctil. Que la
    semana llegue a los bordes de la pantalla debajo de `sm` (320 / 7 =
    45,7 px), y que el peso no tome más que reps y RPE debajo de `sm` si
    el número más largo entra. Cambia cómo se ven Inicio y el vivo a 320:
    barrido de los dos. Visto al medir el lote 11.
    **Medida otra vez en la base del lote 12, con el teléfono emulado: los
    campos de la serie miden 45–46 a 320 (los 41–42 eran la barra de
    desplazamiento de Chromium de escritorio); queda la semana, 40–41.**
    **Aprobada en el plan del lote 12 (OK 3a): la semana; construida en el
    lote 12 (`657e9978`); en `main` desde `7058a8d3`.**
25. La hoja de la app lee también `docs/`: palabras del registro y de
    las fuentes de los PDF que parecen clases salen como reglas que nada
    usa. Con el lote 11, `.border-t-rule-faint` (del texto de la
    propuesta 23, escrito después de la build local), y por eso la hoja
    de producción no se llama como la de esa build. Que
    `app/globals.css` no lea `docs/` (`@source not '../docs'`, como ya
    hace con `features/site`). Cambia solo qué reglas sobran: comparar
    la hoja antes y después, y el barrido completo. Visto en producción
    después del lote 11.
    **Aprobada en el plan del lote 12 (OK 10a); construida en el lote 12
    (`85c1be42`); en `main` desde `7058a8d3`.**
26. La banda de la sesión activa («Active workout session in progress» y
    «Resume») llega después de la página y la empuja entera cada vez que se
    abre la app con un entrenamiento en curso: 0,0626 a 390, 0,0323 a 768 y
    0,0281 a 1440 (Progreso › Carga). Reservar su alto mientras se lee la
    sesión haría saltar al revés a quien no entrena, que es casi siempre;
    el dispositivo ya sabe si tiene un entrenamiento en curso (LIVE-30), y
    la banda podría salir de ahí desde el principio. Toca el shell: barrido
    completo. Visto en la base del lote 12.
    **Aprobada en el plan del lote 13 (OK 3a); construida en el lote 13
    (`45d63c67`); en `main` desde `51fb39f6`.**
27. Constancia (Progreso › Workouts y Agenda): con 8a, la línea del mes
    guarda dos renglones debajo de `sm` hasta que llega el mes, también
    si la lectura falla: 21 px en blanco sobre el aviso. Con dos
    renglones solo mientras carga, como decía el plan, el aviso y la
    leyenda subirían 21 px al llegar el error. Decidir cuál. Visto al
    medir el lote 12.
    **Cerrada en el plan del lote 13 (OK 4a): queda como está; con un
    renglón, el salto a 390 pasaría de 0,0244 a 0,0621.**
28. El detalle de Historial de una sesión completa salta al llegar el
    resumen: la página sale con la sesión y «Loading session recap...», y
    el resumen (su propia lectura, unos 0,7 s después, 400–460 px) empuja
    los ejercicios fuera de la pantalla: 0,4074 a 390 y 0,3698 a 1440
    (`cls.spec.ts`; con la fuente tarde, 0,408 y 0,370), igual en la base
    (0,4087 y 0,3700). Desde 5a pasa también desde la dirección del vivo
    (0,408 y 0,368). Las capturas lo muestran desde 7a: su sesión pasó de
    una ABORTED, sin resumen, a una completa. Dos caminos: que la página
    espere al resumen y aparezca una vez, como el Resumen del lote 3, o
    que la carga del resumen tenga su forma y su alto. Visto al medir el
    lote 13.
    En la base del lote 14: el resumen de esa sesión mide 1.602 px a 390 y
    1.187 a 1440 (no 400–460) y llega 0,2–0,3 s después de la sesión (no
    0,7); en 12 sesiones de la cuenta, de 865 a 1.761 px a 390, y todas
    saltan (0,32–0,43). Un alto fijo no alcanza.
    **Aprobada en el plan del lote 14 (OK 2a); construida en el lote 14
    (`9f2d135c` y `dbc3f1a5`); en `main` desde `dee7f806`.**
29. El mismo entrenamiento, dos dibujos: el enlace compartido usa el
    resumen de Historial (`SessionRecapContent`) y el adjunto de un mensaje
    dibuja el suyo (tres cifras en columnas, «Records set», las series de
    cada ejercicio), con otras palabras («Sets» y «Completed sets», «Records
    set» y «Personal records»). Que el adjunto use el mismo resumen, con sus
    datos llevados a su forma como hace el enlace compartido
    (`sharedRecapToRecapView`). Cambia lo que muestra el adjunto: las series
    de cada ejercicio no están en el resumen. Visto en la base del lote 15.
    **Aprobada en el plan del lote 16 (OK 2a: los ejercicios siguen debajo);
    construida en el lote 16 (`658ff2d0`).**
30. Que la fuente no cambie después de pintar: `font-display: optional` en
    las fuentes de la app y del sitio (hoy `swap`). Lo que salta cuando la
    fuente llega tarde pasa a 0: en la rama del lote 15, con la fuente 3 s
    tarde, la rutina compartida suma 0,0141 a 390, la conversación de
    Mensajes 0,0087, Moderación 0,0028 a 1440, Búsqueda 0,0013 a 375 y
    Actividad › Yours 0,0010; `/reembolsos`, 0,0024 sin demorarla. El
    costo, el del lote 8: en una primera visita lenta la página queda con
    la cara de reemplazo hasta la próxima carga, y la app casi no recarga.
    Es una decisión de diseño. Visto al medir el lote 15.
    **Aprobada en el plan del lote 16 (OK 3a); construida en el lote 16
    (`32d59ad4`).**
31. Los avisos a 320: su contenedor mide 320 px (`w-80`) y está a 16 px del
    borde derecho, así que a 320 empieza en −16: se pierde la marca de color
    de la izquierda y el ícono queda pegado al borde; el texto se lee
    entero. Pasa con todos los avisos de la app. Que el contenedor no pase
    del ancho de la pantalla menos sus márgenes. Toca a todos los avisos:
    barrido completo. Visto al medir el lote 17.
    **Aprobada en el plan del lote 18 (OK 1a); construida en el lote 18
    (`af9938b4`).**
32. El foco después de guardar la foto con el teclado: al cerrarse el
    recorte vuelve a «Cambiar foto», que en ese momento está deshabilitado
    porque la foto sube, y cae en el cuerpo de la página: el siguiente Tab
    empieza en «Saltar al contenido». Pasa también cuando la foto se guarda
    bien. Que el foco vuelva a «Cambiar foto» cuando termina la subida.
    Visto al medir el lote 17.
    **Aprobada en el plan del lote 18 (OK 2a); construida en el lote 18
    (`66183a12` y `d0884943`): el foco vuelve de cualquier forma que se
    cierre el recorte (Decisiones).**

Fuera de alcance (lógica; solo con OK):

1. Una sesión ABORTED se ve como en curso en `/workouts/sessions/<id>`.
   Visto otra vez en la sesión 5: en el dispositivo que la tenía abierta,
   Inicio también la ofrece para retomar.
   En la base del lote 13, también una COMPLETED («Elapsed 342h 50m»), y
   llegan ahí cinco enlaces a sesiones pasadas (Inicio, Progreso, Agenda).
   **Aprobada en el plan del lote 13 (OK 5a); construida en el lote 13
   (`d76d1971`, con `34c4d22f` y `a8704351`); en `main` desde
   `51fb39f6`.**
2. Detalle de rutina trata un 500 como «sin datos» (Entrenar ya no, lote 1).
   **Resuelto en el lote 2 con el OK del owner.**
3. Sesiones «PLAT-04 dry run (delete me)» en la cuenta local ensucian las
   capturas: limpiar antes de las finales.
   En la base del lote 13: esas 4 y 11 ABORTED de barridos y sondas; la
   API no borra las del vivo.
   **Aprobada en el plan del lote 13 (OK 7a); hecha en el lote 13: 20
   sesiones borradas de la base local (solo datos).**
4. Bienvenida, pasos de lugares y meta semanal: si la lectura falla,
   «Continue» reemplaza los lugares que hubiera con uno nuevo, o suma una
   segunda meta semanal (visto en la base del lote 7; OK 4 del plan).
   **Resuelto en el lote 7 con el OK del owner (4a), en la rama.**
5. Login, registro, recuperar y restablecer sin reintentos: un rechazo se
   dice al momento. Hoy cada clic manda el pedido tres veces (a 0, 1 y 2
   s) y el aviso llega a los 2,4 s, empujando el formulario (0,11; visto
   en el lote 7). Un `retry: false` en esas mutaciones, o que la regla
   general no repita los errores de Supabase.
   **Aprobada en el plan del lote 10 (OK 8a); construida en el lote 10; en `main` desde `3766c293`.**
6. Landing: «How to install», en el menú y en el panel de Product, lleva a
   la pregunta sin abrirla: la lista abre una pregunta al cargar o con
   `hashchange`, y el enlace de Next cambia la dirección sin ese evento.
   Que la lista siga también la navegación de Next, o que esos enlaces sean
   anclas comunes. Igual en `main` (visto en el lote 9).
   **Aprobada en el plan del lote 10 (OK 7a); construida en el lote 10; en `main` desde `3766c293`.**
7. El perfil de un miembro (`/members/<usuario>`) muestra «Sign in» y «Join»
   con la sesión iniciada: la barra del layout público es estática y no
   mira la sesión. Decidir qué ve un miembro con sesión (su menú, o nada).
   Visto en la base del lote 11.
   **Aprobada en el plan del lote 13 (OK 8a); construida en el lote 13
   (`db111b37`); en `main` desde `51fb39f6`.**
8. Editar una rutina: el «Try again» del error de carga llama
   `router.refresh()`, que no vuelve a leer la rutina (los datos son de
   TanStack Query, no de la página): 4 lecturas antes y después del clic.
   Que llame al `refetch` de la lectura. Visto en la base del lote 12.
   **Aprobada en el plan del lote 13 (OK 9a); construida en el lote 13
   (`db111b37`); en `main` desde `51fb39f6`.**
9. Login: con «Email not confirmed» o con el servidor caído dice «Revisa
   tus credenciales.»: el servicio tira el código del proveedor, y la rama
   del formulario que dice «Primero confirma tu correo…» nunca corre. Que
   el error conserve el código. Visto en la base del lote 13.
   **Aprobada en el plan del lote 13 (OK 6a); construida en el lote 13
   (`e0c6906d`); en `main` desde `51fb39f6`.**
10. Login con un 429 (demasiados intentos) dice «Revisa tus
    credenciales.»: todo lo que no es el correo sin confirmar, la falta
    de conexión o un 5xx cuenta como credenciales rechazadas
    (`signInFailure`). Registro y recuperar reconocen el mensaje del
    proveedor («Request rate limit reached», `rateLimit` en la tabla de
    mensajes conocidos) y dicen «Demasiados intentos» y «Hiciste
    demasiadas solicitudes. Espera unos minutos e inténtalo de nuevo.».
    Que Login diga lo mismo: sin textos nuevos. Visto al construir el lote
    13 (sonda, con el proveedor simulado; igual en la base).
    En la base del lote 14, también registro y recuperar con el otro aviso
    de límite del proveedor («For security purposes, you can only request
    this after 46 seconds.», 429): dicen el error inesperado.
    **Aprobada en el plan del lote 14 (OK 3a); construida en el lote 14
    (`1ec0c572`); en `main` desde `dee7f806`.**
11. El proveedor de consultas toma el estado de la conexión de
    `navigator.onLine` también al dibujar en el servidor (TRUST-03), donde
    Node 22 tiene `navigator` sin `onLine`: una lectura que no espera la
    sesión queda en pausa, no «cargando», y la página dibuja su rama de
    error en el HTML. Hoy lo sufre la rutina compartida (2a del lote 15 lo
    evita en la página). Que solo el navegador lo tome. Visto en la base
    del lote 15.
    **Aprobada en el plan del lote 16 (OK 4a); construida en el lote 16
    (`0e1d6b25`).**
12. Al guardar, un 5xx sin código dice «Internal server error» debajo del
    título: Planes (empezar y confirmar el pago), los pedidos de consumo,
    Cobros, la revisión de Progreso, los borradores de rutina, el
    asistente y cancelar la suscripción. Que sin código se diga solo el
    título, decidido en un lugar (`useApiErrorMessage`); un rechazo con
    código dice por qué y se queda. Visto en la base del lote 15.
    **Aprobada en el plan del lote 16 (OK 5a); construida en el lote 16
    (`dcf9f05b`).**
13. Los metadatos de las páginas que el servidor dibuja por pedido (los
    dos enlaces compartidos y el perfil público: título, descripción,
    `noindex`, canonical) llegan en el cuerpo del HTML, no en el `<head>`,
    a los navegadores y a Googlebot: Next 15.5 los manda por streaming a
    todo lo que no reconoce como un bot sin JavaScript (a
    facebookexternalhit, en el `<head>`). Las estáticas, como Términos, los
    tienen en el `<head>`. Lighthouse no ve el `noindex` de los dos enlaces
    ni la descripción; si Google respeta el `noindex` fuera del `<head>` no
    lo verifiqué. Que vayan en el `<head>` para todos (`htmlLimitedBots` en
    `next.config`), medido contra lo que cuesta en la primera respuesta.
    Visto al medir el lote 15; ya pasaba en la base con el entrenamiento
    compartido.
    **Aprobada en el plan del lote 16 (OK 6a); construida en el lote 16
    (`83beac6f`).**
14. La marca del layout público enlaza `/` sin `prefetch={false}`, y
    producción sirve la landing en `/` a quien no inició sesión: cada página
    pública (las legales y de consumo, los dos enlaces compartidos y el
    perfil público) precarga, después de cargar, la raíz del sitio, su RSC
    (35,5 KB), su hoja (28,2 KB) y su JavaScript (8,9 KB). Entre la app y el
    sitio se navega con una carga completa, así que no se usa; el
    `CLAUDE.md` del frontend pide `prefetch={false}` en esos enlaces. Que lo
    lleve. Visto al medir el lote 15 en `main` (Lighthouse de Términos en
    producción).
    **Aprobada en el plan del lote 16 (OK 7a: la marca y los siete enlaces
    de Precios a la app); construida en el lote 16 (`b7116913`).**
15. Desde una página sin sesión, cada enlace a la vista hacia otra ruta de
    la app se precarga con los mensajes de toda la app (`AppMessages`): unos
    86 KB cada uno, 290 KB sin comprimir. En Términos a 390 son tres (Login
    y registro en la barra, Privacidad en el texto), 258 KB; en Login, siete
    (recuperar contraseña, registro y las cinco legales y de consumo), unos
    600 KB de los 1,5 MB que baja (Lighthouse de los lotes 13 y 14). Que
    esos enlaces no precarguen, medido contra lo que tarda después abrir la
    página, o que cada grupo lleve solo los mensajes que lee (arquitectura).
    Visto al medir el lote 15 en `main`.
    **Aprobada en el plan del lote 16 en (b): solo los enlaces a las cinco
    páginas legales dejan de precargar, estén donde estén; construida en el
    lote 16 (`cfc7f29a`). Los mensajes de cada grupo (c) pasan a «Para
    después».**
16. En producción, el HTML de las páginas sin sesión que miré (todas salvo
    `/offline`) le asigna a `next/link` los trozos de la landing: cada carga
    baja `(site)/page` y otros cinco trozos que nada más en la página pide,
    41 KB en Términos. Va y viene entre builds: estaba en las de producción
    de los lotes 12, 14 y 15, no en la del 13 ni en la local (Windows). No
    busqué la causa. Que se investigue y, si se puede, que la build no lo
    haga, con un chequeo que lo detecte. Visto al medir el lote 15 en
    `main`.
    **Aprobada en el plan del lote 16 (OK 9a); construida en el lote 16
    (`753d2d5f`).**
17. La foto de perfil: una subida que falla se intenta tres veces, 1 s entre
    una y otra, y el aviso llega 2,4–2,5 s después de Guardar, también
    cuando el almacenamiento la rechaza (un 413) o no hay sesión. El error
    que escribe `avatarService` no lleva el código del proveedor, y la regla
    de reintentos (un 4xx no se reintenta) no lo ve. Que lo lleve: un
    rechazo y la sesión terminada, sin reintentos; sin red, como hoy. Va con
    el texto 27, que cambia el mismo error. Visto en la base del lote 17.
    **Aprobada en el plan del lote 17 (OK 2a); construida en el lote 17
    (`2810c834`).**

## Para después

- **Assets con Nano Banana Pro** (el owner tiene acceso): anotar acá qué
  imágenes, vectores o assets mejorarían la app o la landing; se generan
  después, no en esta pasada. Candidatos: estados vacíos, primera pantalla de
  Login (hoy nada característico de Sunnsteel salvo el logo), landing.
  **Sigue (2026-12-20):** necesita al owner, que tiene el acceso.
- **Las fuentes desde el repositorio** (`next/font/local`): hoy el build
  descarga las seis de Google, y el 2026-12-09 un archivo que Google devolvió
  sin extensión tumbó el e2e de `main` (sesión 16). Es infraestructura, no
  de esta pasada.
  **Hecho el 2026-12-19 (sesión 46):** los 25 archivos, byte por byte, en
  `public/fonts`, con sus reglas en `app/styles/fonts.css`; la build no le
  pide nada a Google.
- **Next en Windows no precarga las fuentes**: `NextFontManifestPlugin`
  busca los módulos de `/next-font-loader/index.js?` y en Windows la ruta
  del cargador lleva `\`, así que el manifiesto queda vacío y la build
  local no precarga ninguna (la de Vercel, en Linux, sí). Solo afecta las
  mediciones locales. Con `optional` (lote 16) pesa más: sin precarga, una
  primera visita a la build local no usa nunca las fuentes. Para medir como
  producción, el parche que dice el `CLAUDE.md` (Gotchas), sin commitear.
  **Resuelto el 2026-12-19 (sesión 46)** con las fuentes desde el
  repositorio: RootDocument precarga los archivos él mismo, sin el
  manifiesto de `next/font`, así que una build de Windows precarga lo mismo
  que la de Vercel, sin parche.
- **Los mensajes de cada grupo de la app** (lote 16, 8c): un enlace de una
  página sin sesión a la app se precarga con los mensajes de toda la app,
  unos 86 KB (290 sin comprimir); con 8b siguen así los de Login, registro
  y recuperar la contraseña. Que cada grupo lleve solo los mensajes que lee:
  es arquitectura (qué mensajes lee cada página), no de esta pasada.
  **Hecho el 2026-12-20 (sesión 47):** cada grupo lleva solo las áreas que
  leen sus páginas; Login 80 → 18 KB y sus prefetch 152 → 32 KB.
- **Inicio, el aviso de pasos nuevos** (lote 1): «N new setup choices are
  waiting» aparece cuando llega el perfil, arriba de «This Week», y la baja
  (CLS 0,023 a 390, sesión 16). Solo lo ve quien tiene pasos pendientes.
  **Medido el 2026-12-19 (sesión 46): ya no salta** (CLS 0 a 390 y 1440, en
  los dos idiomas; lo arregló la puerta de Inicio, que espera al perfil). Al
  medirlo apareció otro salto en un teléfono lento, la línea de «This week»
  que crecía un renglón (0,0063 a 390 en 4G): arreglado, las lecturas de la
  semana empiezan con las de Inicio.
- **Claim en el roadmap**: la tabla In-flight de `main` está vacía; esta pasada
  no es un ítem del roadmap. Si al construir toca módulos de otro claim, parar.
  **Sin cambio (2026-12-20):** la tabla siguió vacía en todo el trabajo de
  las sesiones 46 a 48.
- **Arranque de JavaScript de la landing** (lote 9): unos 0,6 s a CPU ×4
  entre evaluar el código y la hidratación, lo que queda del hilo principal
  después de 9.1. Es arquitectura de la página (qué se hidrata y cuándo),
  no de esta pasada. En producción, el teléfono queda en 92,5 de mediana
  (89–97; con el lote 10, 92,5 en la segunda tanda, 83–95): lo que le
  falta para el 95 de §33.
  **Medido el 2026-12-20 (sesión 48), sin arreglo de código seguro:** partir
  la hidratación por secciones empeoró el bloqueo (467 → 685 ms); lo que
  queda es diseño de la página (menos islas de cliente, menos SVG en línea)
  y necesita una decisión del owner.
- **Precargas de fuente** (lote 9): las 7 de `RootDocument` se piden junto
  con el póster del hero en el teléfono y comparten la red con él. Son
  comunes a la app.
  **Hecho el 2026-12-20 (sesión 47):** cada página precarga las caras que
  dibuja, una lista por raíz o grupo; la landing, 6 (sin Space Mono bold),
  Login y las legales, 4.
