# Prueba de concepto: deportistas

CYC-330. Estrategia al 10 de diciembre de 2026, validada ese día.

> **Reforma aprobada el 17-12-2026 (CYC-355).** La [estrategia de la reforma](../reforma-deportistas/estrategia.md) cambia lo que aquí se dice sobre las cuentas de entrenador y sobre tener un solo coach.

Es la fuente común para UI/UX, Web y API y App móvil. Solo está aprobado lo que aparece en la sección [Aprobado](#aprobado). Todo lo demás es **propuesta** y sigue pendiente.

| Documento | Qué contiene |
|---|---|
| Este | Objetivo, alcance, decisiones, plan para levantar la prueba y riesgos |
| [Flujos](flujos.md) | Los 4 flujos con sus maquetas y lo que cambió desde que se dibujaron |
| [Perfil y modelo de datos](perfil-y-datos.md) | El perfil del deportista, el coach de IA y el diagrama |
| [Proveedor de IA](proveedor-ia.md) | Datos de partida para el benchmark de modelos |
| [Comparación de modelos](benchmark.md) | Qué modelos se comparan, con qué perfiles y cómo se decide |
| [Prompt del plan](prompt-plan.md) | Instrucciones del coach de IA, datos que usa y preguntas opcionales |
| [Entorno de test](entorno-test.md) | Cómo llega un cambio a test y cómo pasa a producción |
| [Registro abierto](registro-abierto.md) | Lo que falta para que cualquier persona se registre en la app |

## Objetivo

Validar Cycles con deportistas. La app móvil les permite crear su cuenta, contar quiénes son y entrenar fuerza con un coach de inteligencia artificial que planifica alrededor de su deporte.

La pregunta que la prueba debe responder: **¿una persona que ya practica un deporte sigue durante varias semanas un plan de fuerza que armó una IA a partir de su perfil?**

## Para quién

Deportistas: personas que hoy practican un deporte. Mayores de 18 años, como pide la casilla del flujo 1.

Qué pasa con quien no practica un deporte está pendiente.

## Alcance

**Dentro**

1. Registrarse en la app. El registro es abierto.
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
| La encuesta sale con sonido y vibración desde la primera versión | «hazlo ahora.», 10-12-2026 |
| El registro es abierto y se hace en la app | «si dejemoslo abierto para que puedan registrarse en la app.», 10-12-2026 |
| Habrá un entorno de test antes de producción | «me gustaria que generemos un entorno de test antes de asar a prod .», 10-12-2026 |
| Este documento | «si.», 10-12-2026, a «¿Validas el documento?» |
| Test usa la misma base de datos que producción | «no, es la misma que la original.», 10-12-2026 |
| La app se publica en la App Store | «la publicaremos en la appstore.», 10-12-2026 |
| Se paga el plan de la API para que no se duerma, US$ 7 al mes | «si.», 10-12-2026 |
| Se retoma el diseño de la encuesta | «si.», 10-12-2026, a «¿Retomamos el diseño de la encuesta?» |
| La comparación de modelos de IA todavía no se planifica | «no aun no .», 10-12-2026 |
| Por ahora no se crean cuentas de coach | «si. ya no crearemos cuentas de coach por ahora.  reenfocaremos el foco ahora.», 10-12-2026 |
| Los coaches que ya tienen cuenta siguen usando Cycles como hoy, con sus atletas. Se pausan las invitaciones a coaches nuevos | «dejemos en que si .», 10-12-2026 |

Las ocho últimas se dieron en el chat del Agente de diseño; las demás del 10-12, en el de Organización. Validar el documento no decide lo que sigue en [Pendiente](#pendiente-de-la-usuaria), ni autoriza cambiar el registro, la base de datos o producción.

## Plan para levantar la prueba

**Propuesta:** la prueba está levantada cuando un deportista puede descargar la app, registrarse, contar quién es y entrenar su plan. Son las etapas 0 a 3. La 4 puede llegar después.

Lo primero es que el Revisor lleve este documento a `main`. CYC-333 y CYC-336 parten de él.

### Etapa 0: probar antes de publicar

| Orden | Parte | Responsable | Tarjeta | Antes necesita |
|---|---|---|---|---|
| 1 | [Entorno de test](entorno-test.md): API, web y cuentas de prueba, con la misma base | Web y API | CYC-333 | Este documento en `main` |
| 2 | La app abre en iOS 27 | App móvil | CYC-332, con PR abierto | Nada |
| 3 | La app «Cycles Test» | App móvil | Nueva | Pasos 1 y 2 |
| 4 | Producción publica solo con tu orden | Revisor | Nueva | Paso 1 y tu orden |

**Se valida:** un cambio en la app o en la API se ve en test y no llega a producción. Los cambios a la base sí llegan, porque es la misma.

Se puede programar mientras tanto. Se propone no publicar nada nuevo de la prueba en producción hasta terminar esta etapa.

### Etapa 1: se registra en la app

| Orden | Parte | Responsable | Tarjeta | Antes necesita |
|---|---|---|---|---|
| 5 | Diseño de crear cuenta | UI/UX | CYC-331, en curso | Nada |
| 6 | Crear la cuenta desde la app: API | Web y API | Nueva | Paso 5 |
| 7 | [Protecciones del registro](registro-abierto.md#protecciones) | Web y API | Nueva | Nada |
| 8 | Pantallas de crear cuenta | App móvil | Nueva | Pasos 5 y 6 |
| 9 | Inicio y barra nueva | App móvil | CYC-343 | Paso 2 |

**Se valida:** en test, una persona crea su cuenta en la app, la confirma y entra.

### Etapa 2: cuenta quién es

| Orden | Parte | Responsable | Tarjeta | Antes necesita |
|---|---|---|---|---|
| 10 | Preguntas de la encuesta | Web y API | CYC-336 | Este documento en `main` |
| 11 | Política de privacidad para datos de salud | Web y API redacta, tú apruebas | Nueva | Nada |
| 12 | Perfil: datos y API (migración 1) | Web y API | CYC-337 | CYC-336 y tu «apruebo» del diagrama |
| 13 | Retomar el diseño de la encuesta | UI/UX | CYC-334, por retomar | Nada |
| 14 | Encuesta en la app | App móvil | CYC-338 y 339 | Diseño aprobado y CYC-337 |
| 15 | Sonido y vibración | App móvil | CYC-340 | CYC-338 |
| 16 | Probarla en un iPhone | Revisor | CYC-341 | Pasos 14 y 15 |

**Se valida:** en test, una cuenta nueva completa la encuesta, la cierra a la mitad, la retoma y ve su perfil.

Los pasos 10 a 12 pueden empezar en cuanto este documento esté en `main`. Las pantallas esperan a que apruebes el diseño en el chat de UI/UX.

### Etapa 3: recibe su plan y se publica la app

| Orden | Parte | Responsable | Tarjeta | Antes necesita |
|---|---|---|---|---|
| 17 | Benchmark de modelos | Agente de diseño | CYC-344, todavía no | Que lo planifiques y cargues las claves |
| 18 | Elegir proveedor y presupuesto | Usuaria | CYC-329 | CYC-344 |
| 19 | Ejercicios: implementos y los que faltan | Web y API | Nueva | Nada |
| 20 | Coach de IA y generación del plan (migración 2) | Web y API | Nueva | CYC-329, ejercicios, la política y tu «apruebo» |
| 21 | Diseño del plan | UI/UX | Nueva | Flujo 3 aprobado (CYC-328) |
| 22 | Pantallas del plan | App móvil | Nueva | Pasos 20 y 21 |
| 23 | Contratar el plan pagado de la API | Usuaria | Nueva | Nada |
| 24 | Respaldo diario de la base | Revisor | Nueva | Tu orden |
| 25 | Abrir el registro en producción | Revisor | Nueva | Todo lo anterior probado en test, y tu orden |
| 26 | [Preparar la ficha y enviar la app a Apple](registro-abierto.md#publicar-en-la-app-store) | App móvil prepara, tú envías | Nueva | Paso 25 |

**Se valida:** una persona descarga la app desde la App Store, se registra, responde la encuesta y llega a su primera sesión.

**La [comparación](benchmark.md) está planificada y sin ejecutar.** Mientras no se haga, se pueden preparar los ejercicios y el diseño del plan, pero no hay planes con IA y esta etapa no se completa.

### Etapa 4: antes y después de entrenar

| Orden | Parte | Responsable | Tarjeta | Antes necesita |
|---|---|---|---|---|
| 27 | Diseño de antes y después | UI/UX | Nueva | Flujo 4 aprobado (CYC-328) |
| 28 | Datos, ajustes y carga semanal (migración 3) | Web y API | Nueva | Flujo 4 aprobado y tu «apruebo» |
| 29 | En la app | App móvil | Nueva | Pasos 27 y 28 |
| 30 | Recorrido completo en un iPhone | Revisor | Nueva | Paso 29 |

## Riesgos de usar la base de producción

La prueba y el entorno de test comparten la base con las personas que ya usan Cycles.

| Riesgo | Cómo se reduce |
|---|---|
| Una migración mal hecha rompe la web y la app de todos. Mezclar a `main` la aplica de inmediato, también con el entorno de test | Solo agregar tablas y columnas, una migración a la vez, respaldo de menos de 24 horas, tu «apruebo» y tu «mezcla» |
| Recuperar un respaldo borra todo lo registrado después de él | No contar con el respaldo para deshacer: los errores se corrigen con otro cambio |
| El respaldo automático es semanal. Se puede perder hasta una semana de registros | Hacerlo diario mientras dure la prueba |
| Una sesión de desarrollo se conecta a producción y borra o altera datos | Programar y probar siempre con una base local. Las pruebas automáticas ya se niegan a correr contra cualquier otra |
| Los datos de salud de la prueba quedan junto a todo lo demás: un error de permisos los expone | Tabla aparte, pruebas de los casos prohibidos, y ni coach humano ni administración los ven |
| El registro abierto permite abusos y envía correos reales | Las [protecciones](registro-abierto.md#protecciones) antes de abrirlo |
| Algo a medio hacer aparece a las personas actuales | Probarlo en test y publicar solo con tu orden |
| Un error en test altera datos reales | En test solo entran cuentas de prueba |
| La API de test es una segunda puerta a los datos reales | Las mismas protecciones que en producción |
| Las cuentas de prueba se mezclan con las reales y ensucian las cifras | Marcar como demostración las cuentas que creemos para probar |

Programar y correr las pruebas automáticas se sigue haciendo con una base local.

## Pendiente de la usuaria

| # | Decisión | Recomendación | Tarjeta |
|---|---|---|---|
| 1 | Qué cambia con el nuevo foco en la página de inicio y en la opción «Con mi coach» de la encuesta | Mantener «Con mi coach», porque los coaches actuales siguen | Nueva |
| 2 | Si, además de pasar por test, lo nuevo llega apagado a producción | Solo la encuesta y el plan, hasta publicar la política | CYC-333 |
| 3 | Cuándo se hace el benchmark, y con él el proveedor de IA y el presupuesto | | CYC-344 y CYC-329 |
| 4 | Política de privacidad y modelo de datos de la encuesta | Ver cada tarjeta | CYC-335 |
| 5 | Flujos 2 a 4 y sus «Por decidir» | Ver [Flujos](flujos.md) | CYC-328 |
| 6 | Cuándo se da la prueba por buena | Se decide con la prueba levantada | CYC-330 |
| 7 | La regla de `AGENTS.md` §10 sobre Resumen y la diferencia de estilo (radios, pastillas y peso de títulos) | Actualizar §10 para que coincida con lo que ya aprobaste en Inicio | CYC-328 |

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
- **CYC-333** ya puede empezar cuando este documento esté en `main`: test usa la misma base. La parte de la app es de App móvil y necesita su tarjeta.
- **CYC-340** pasa a la primera versión de la encuesta, junto a CYC-338 y 339.
- Las partes marcadas «Nueva» no tienen tarjeta. Se crean cuando se planifiquen.
