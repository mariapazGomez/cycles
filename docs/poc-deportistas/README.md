# Prueba de concepto: deportistas

CYC-330. Estrategia al 10 de diciembre de 2026.

Es la fuente común para UI/UX, Web y API y App móvil. Solo está aprobado lo que aparece en la sección [Aprobado](#aprobado). Todo lo demás es **propuesta** y sigue pendiente.

| Documento | Qué contiene |
|---|---|
| Este | Objetivo, alcance, decisiones, plan para levantar la prueba y riesgos |
| [Flujos](flujos.md) | Los 4 flujos con sus maquetas y lo que cambió desde que se dibujaron |
| [Perfil y modelo de datos](perfil-y-datos.md) | El perfil del deportista, el coach de IA y el diagrama |
| [Proveedor de IA](proveedor-ia.md) | Datos de partida para el benchmark de modelos |

## Objetivo

Validar Cycles con deportistas. La app móvil les permite crear su cuenta, contar quiénes son y entrenar fuerza con un coach de inteligencia artificial que planifica alrededor de su deporte.

La pregunta que la prueba debe responder: **¿una persona que ya practica un deporte sigue durante varias semanas un plan de fuerza que armó una IA a partir de su perfil?**

## Para quién

Deportistas: personas que hoy practican un deporte. Mayores de 18 años, como pide la casilla del flujo 1.

Qué pasa con quien no practica un deporte está pendiente.

## Alcance

**Dentro**

1. Registrarse.
2. La encuesta que arma el perfil del deportista.
3. El plan del coach de IA.
4. El registro de antes y después de entrenar, y el ajuste de la carga.
5. La pestaña Inicio y la barra con Ciclos, Inicio y Logros.

**Fuera**

- Chat con el coach, por costos.
- Conectar gimnasios, hasta que haya deportistas validando la app.
- El diseño de Logros. Solo se reserva su lugar en la barra.

**Supuesto:** la prueba es en iOS. Ninguna tarjeta incluye Android.

El único uso de IA es armar el plan. La carga y los ajustes se calculan con reglas.

La idea de que cada deportista funcione como un repositorio, y la de un ciclo con días en orden y sin fecha, quedan para más adelante. No se diseña ni se construye en torno a ellas.

## Aprobado

| Decisión | Frase textual y fecha |
|---|---|
| Flujo 1, crear cuenta | «el flujo 1 esta aprobado», 3-12-2026 |
| Público solo deportistas. Chat y gimnasios, para otra iteración | Anotado en CYC-330 como aprobado, sin frase textual |
| Dirección de la encuesta (no su diseño) | «lo que propongo es hacer la encuesta con una vista por pregunta, incluiremos animaciones e incluiremos iconos para las opciones cuando sea necesario», 4-12-2026 |
| La encuesta va justo después de crear la cuenta | «necesito que esto vaya inmediatamente despues de crear la cuenta.», 4-12-2026 |
| Las cuentas que ya existen no hacen la encuesta | «si», 4-12-2026 (CYC-335) |
| Barra con Ciclos, Inicio y Logros. Resumen pasa a Inicio por ahora | «los entrenamientos solo viviran solo en la vista de ciclos y por separado tendremos la pestaña de resumen que sera la pestaña de inicio por defecto», 4-12-2026 (CYC-342) |
| Diseño de Inicio | «listo ya me gusta este diseño de la pestaña inicial», 4-12-2026. [Ficha](../diseno/inicio/README.md) |
| La prueba se construye en `main`, con la base de datos actual | «en main. me gustaria que usemos la misma base de datos.», 10-12-2026 |
| Los datos y la API de la encuesta avanzan con su diseño en pausa | «si», 10-12-2026 |
| Los deportistas se registran | «se deben registrar.», 10-12-2026 |
| Antes de elegir la IA se comparan varios modelos | «por ahora no lo haremos, primero tenemos que hacer un benchmark con diferentes modelos.», 10-12-2026 |
| El criterio de éxito se define después de levantar la prueba | «primero necesito que lo levantemos.», 10-12-2026 |
| La encuesta se retoma donde quedó | «si», 10-12-2026 |
| Los días de su deporte pasan al calendario cuando los confirma | «despues de confirmarlos», 10-12-2026 |

Las respuestas del 10-12 se dieron en el chat de Organización y están anotadas en CYC-330 y CYC-335. No aprueban este documento ni autorizan cambiar el registro o la base de datos.

## Plan para levantar la prueba

**Propuesta:** la prueba está levantada cuando un deportista puede registrarse, contar quién es y entrenar su plan. Son las etapas 1 a 3. La 4 puede llegar después.

Lo primero es que valides este documento. CYC-336 espera a que esté en `main`.

### Etapa 1: puede registrarse y entrar a la app

No espera ningún diseño nuevo ni la IA. Al terminar, entra a la app, pero todavía no tiene plan.

| Orden | Parte | Responsable | Tarjeta | Antes necesita |
|---|---|---|---|---|
| 1 | La app abre en iOS 27 | App móvil | CYC-332, en desarrollo | Nada |
| 2 | Decidir quién puede registrarse | Usuaria | Nueva | Nada |
| 3 | Ajustar el registro web, que hoy dice que un coach debe invitarte | Web y API | Nueva | Nada |
| 4 | Aplicar la decisión y probar el registro de un deportista | Revisor | Nueva | Pasos 2 y 3, y tu orden para cambiar producción |
| 5 | Respaldo diario de la base | Revisor | Nueva | Tu orden |
| 6 | Inicio y barra nueva | App móvil | CYC-343 | CYC-332 |

**Se valida:** una cuenta de prueba se registra, recibe la invitación e inicia sesión en un iPhone.

**El registro, hoy:** está cerrado, y la app no crea cuentas: envía a la web. Para levantar antes, se propone usar ese registro web, que ya está preparado para invitar a TestFlight a quien tiene iPhone, y construir después el flujo 1 dentro de la app.

### Etapa 2: cuenta quién es

| Orden | Parte | Responsable | Tarjeta | Antes necesita |
|---|---|---|---|---|
| 7 | Preguntas de la encuesta | Web y API | CYC-336 | Este documento en `main` |
| 8 | Política de privacidad para datos de salud | Web y API redacta, tú apruebas | Nueva | Nada |
| 9 | Perfil: datos y API (migración 1) | Web y API | CYC-337 | CYC-336 y tu «apruebo» del diagrama |
| 10 | Retomar el diseño de la encuesta | UI/UX | CYC-334, en pausa | Que tú lo retomes |
| 11 | Encuesta en la app | App móvil | CYC-338 y 339 | Diseño aprobado y CYC-337 |
| 12 | Probarla en un iPhone | Revisor | CYC-341 | CYC-338, 339 y la política publicada |

**Se valida:** una cuenta nueva completa la encuesta, la cierra a la mitad, la retoma y ve su perfil.

Los pasos 7 a 9 pueden empezar en cuanto este documento esté en `main`. **Lo que frena esta etapa es el diseño en pausa:** sin él no hay pantallas.

### Etapa 3: recibe su plan

| Orden | Parte | Responsable | Tarjeta | Antes necesita |
|---|---|---|---|---|
| 13 | Benchmark de modelos | Agente de diseño | CYC-344, sin planificar | Que lo planifiques y cargues las claves |
| 14 | Elegir proveedor y presupuesto | Usuaria | CYC-329 | CYC-344 |
| 15 | Ejercicios: implementos y los que faltan | Web y API | Nueva | Nada |
| 16 | Coach de IA y generación del plan (migración 2) | Web y API | Nueva | CYC-329, ejercicios, la política y tu «apruebo» |
| 17 | Diseño del plan | UI/UX | Nueva | Flujo 3 aprobado (CYC-328) |
| 18 | Pantallas del plan | App móvil | Nueva | Diseño y coach de IA |

**Se valida:** perfiles ficticios reciben un plan que cumple todas las reglas, y una cuenta de prueba va de la encuesta a su primera sesión.

El benchmark no depende de código. **Conviene planificarlo ahora**, en paralelo con las etapas 1 y 2.

### Etapa 4: antes y después de entrenar

| Orden | Parte | Responsable | Tarjeta | Antes necesita |
|---|---|---|---|---|
| 19 | Diseño de antes y después | UI/UX | Nueva | Flujo 4 aprobado (CYC-328) |
| 20 | Datos, ajustes y carga semanal (migración 3) | Web y API | Nueva | Flujo 4 aprobado y tu «apruebo» |
| 21 | En la app | App móvil | Nueva | 19 y 20 |
| 22 | Recorrido completo en un iPhone | Revisor | Nueva | 21 |

Crear la cuenta dentro de la app (CYC-331, y confirmarla con un código) puede avanzar en paralelo, sin frenar ninguna etapa.

## Riesgos de usar la base de producción

La prueba comparte la base con las personas que ya usan Cycles.

| Riesgo | Cómo se reduce |
|---|---|
| Una migración mal hecha rompe la web y la app de todos. Mezclar a `main` la aplica de inmediato | Solo agregar tablas y columnas, una migración a la vez, respaldo de menos de 24 horas, tu «apruebo» y tu «mezcla» |
| Recuperar un respaldo borra todo lo registrado después de él | No contar con el respaldo para deshacer: los errores se corrigen con otro cambio |
| El respaldo automático es semanal. Se puede perder hasta una semana de registros | Hacerlo diario mientras dure la prueba |
| Una sesión de desarrollo se conecta a producción y borra o altera datos | Programar y probar siempre con una base local. Las pruebas automáticas ya se niegan a correr contra cualquier otra |
| Los datos de salud de la prueba quedan junto a todo lo demás: un error de permisos los expone | Tabla aparte, pruebas de los casos prohibidos, y ni coach humano ni administración los ven |
| Abrir el registro lo abre para todo Cycles, y envía correos reales | Empezar con código de acceso |
| Algo a medio hacer aparece a las personas actuales | Que lo nuevo llegue apagado hasta que tú lo actives |
| Las cuentas de prueba se mezclan con las reales y ensucian las cifras | Marcar como demostración las cuentas que creemos para probar |

«La misma base» se refiere a la prueba publicada. Programar y correr pruebas contra una base local no la cambia.

## Pendiente de la usuaria

| # | Decisión | Recomendación | Tarjeta |
|---|---|---|---|
| 1 | Validar este documento | | CYC-330 |
| 2 | Quién puede registrarse: cualquiera o con una restricción | Con código de acceso, que ya existe. Sirve solo para registrarse con correo, no con Google | Nueva |
| 3 | Si lo nuevo llega a `main` apagado hasta que lo actives | Sí | Nueva |
| 4 | Usar el registro web al principio y dejar el flujo 1 para después | Sí | CYC-331 |
| 5 | Retomar el diseño de la encuesta | Retomarlo ya, porque frena la etapa 2 | CYC-334 |
| 6 | Cuándo se hace el benchmark | Ahora, en paralelo | CYC-344 |
| 7 | Proveedor de IA y presupuesto | Se decide con el benchmark | CYC-329 |
| 8 | Sonido y vibración: ahora o después. Tu «si» no dejó claro cuál | Después | CYC-335 |
| 9 | Política de privacidad y modelo de datos de la encuesta | Ver cada tarjeta | CYC-335 |
| 10 | Flujos 2 a 4 y sus «Por decidir» | Ver [Flujos](flujos.md) | CYC-328 |
| 11 | Cuándo se da la prueba por buena | Se decide con la prueba levantada | CYC-330 |
| 12 | La regla de `AGENTS.md` §10 sobre Resumen y la diferencia de estilo (radios, pastillas y peso de títulos) | Actualizar §10 para que coincida con lo que ya aprobaste en Inicio | CYC-328 |

## Cómo se podría validar (para decidir después)

Una idea de partida: entre 5 y 10 deportistas usan la app durante 4 semanas, y se mira cuántos terminan la encuesta, cuántas sesiones planeadas hacen y cuántos siguen registrando en la cuarta semana. Las cifras salen de la base de datos y se completan con una conversación con cada persona.

## Inicio: los datos ya están en la API

**No falta una tarjeta de Web y API para construir CYC-343.** Revisado en el código de `main`; no se probó contra una base de datos.

| Parte de Inicio | De dónde sale |
|---|---|
| La semana en óvalos | `GET /cycles`, `GET /cycles/:id/sessions`, `GET /me/events` y `GET /me/team-events` |
| Avance del ciclo | `GET /cycles` y `GET /cycles/:id/sessions` |
| Recuperación muscular | `GET /me/summary?cycleId=` por cada ciclo con registros en los últimos 14 días. La app aplica la regla de la maqueta |
| Series de fuerza de la semana | `GET /me/summary` |
| Esfuerzo medio y número de sesiones | `GET /me/weekly-summary` |
| Dolor reportado en la semana | `GET /sessions/:id` de cada sesión hecha. El resumen semanal no entrega dolor a propósito |

Dos avisos para App móvil:

- Son varias llamadas. Si Inicio carga lento, se crea después una ruta que lo junte.
- `weekly-summary` cuenta cada sesión en la semana en que estaba planeada, y `summary` en el día en que se registró. Si alguien mueve una sesión de semana, las dos cifras pueden no coincidir.

Los parámetros de la recuperación muscular siguen por validar.

## Tarjetas que conviene ajustar

Para Organización:

- **CYC-338, 339 y 341** dicen «Hoy». Con la barra nueva, la encuesta termina en Inicio.
- **CYC-336** pide reutilizar las zonas del mapa corporal. Son 7 grupos musculares y no incluyen tobillo ni rodilla. La encuesta necesita su propia lista, con articulaciones.
- **CYC-343** ya tiene respuesta sobre los datos: no necesita tarjeta de API.
- Las partes marcadas «Nueva» no tienen tarjeta. Se crean cuando se planifiquen.
