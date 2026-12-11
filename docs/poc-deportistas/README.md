# Prueba de concepto: deportistas

CYC-330. Estrategia al 10 de diciembre de 2026.

Es la fuente común para UI/UX, Web y API y App móvil. Solo está aprobado lo que aparece en la sección [Aprobado](#aprobado). Todo lo demás es **propuesta** y sigue pendiente.

| Documento | Qué contiene |
|---|---|
| Este | Objetivo, alcance, validación, decisiones pendientes y plan de sprints |
| [Flujos](flujos.md) | Los 4 flujos con sus maquetas y lo que cambió desde que se dibujaron |
| [Perfil y modelo de datos](perfil-y-datos.md) | El perfil del deportista, el coach de IA y el diagrama |
| [Proveedor de IA](proveedor-ia.md) | Comparación para decidir CYC-329 |

## Objetivo

Validar Cycles con deportistas. La app móvil les permite crear su cuenta, contar quiénes son y entrenar fuerza con un coach de inteligencia artificial que planifica alrededor de su deporte.

La pregunta que la prueba debe responder: **¿una persona que ya practica un deporte sigue durante varias semanas un plan de fuerza que armó una IA a partir de su perfil?**

## Para quién

Deportistas: personas que hoy practican un deporte. Mayores de 18 años, como pide la casilla del flujo 1.

Qué pasa con quien no practica un deporte está pendiente.

## Alcance

**Dentro**

1. Crear la cuenta en la app.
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

## Cómo se valida (propuesta)

Entre 5 y 10 deportistas usan la app durante 4 semanas. Las cifras salen de la base de datos, sin herramientas nuevas, y se cierran con una conversación de 15 minutos con cada persona.

| Qué se mide | Se considera que funciona si |
|---|---|
| Personas que crean su cuenta y terminan la encuesta | 8 de cada 10 |
| Planes que se generan sin error | 95 % |
| Sesiones de fuerza hechas sobre las planeadas, semanas 1 y 2 | 60 % o más |
| Personas que siguen registrando en la semana 4 | La mitad o más |
| Sesiones con «¿Cómo llegas hoy?» respondido | La mitad o más |
| «¿El plan respetó tu deporte?», en la conversación final | La mayoría dice que sí |

Antes de invitar a la primera persona se necesita:

- La política de privacidad actualizada, porque se guardan datos de salud y se envían a un proveedor de IA.
- El proveedor de IA y el tope de gasto decididos.
- Una forma de entrar. Hoy el registro está cerrado salvo que se abra o se use un código de acceso.
- La app probada en un iPhone físico.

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

## Pendiente de la usuaria

Las dos primeras son nuevas: aparecieron al preparar esta estrategia.

| # | Decisión | Recomendación | Tarjeta |
|---|---|---|---|
| 1 | **Dónde se construye la prueba.** CYC-333 pide una rama aparte que no llega a `main`. CYC-337 a CYC-343 parten de `main` y hablan de publicar. | En `main`, con las funciones nuevas apagadas por defecto y una base de datos de prueba aparte. Evita que dos versiones se separen. | CYC-333 |
| 2 | **Si los datos de la encuesta avanzan mientras su diseño está en pausa.** Hoy CYC-336 a CYC-341 están detenidas. | Avanzar CYC-336 (solo preguntas y claves, sin animaciones) y CYC-337. El diseño sigue en pausa hasta que tú lo retomes. | CYC-336, CYC-337 |
| 3 | Proveedor de IA y tope mensual | Claude Sonnet 5.5 con un tope de US$ 20 | CYC-329 |
| 4 | Flujos 2 a 4 y sus «Por decidir» | Ver [Flujos](flujos.md) | CYC-328 |
| 5 | Política de privacidad, retomar la encuesta, sonidos, días del deporte en el calendario y modelo de datos | Ver cada tarjeta | CYC-335 |
| 6 | Cómo entran los deportistas de la prueba | Con código de acceso, sin abrir el registro a todo el mundo | Nueva |
| 7 | Cómo se valida la prueba | La tabla de arriba | CYC-330 |
| 8 | La regla de `AGENTS.md` §10 sobre Resumen y la diferencia de estilo (radios, pastillas y peso de títulos) | Actualizar §10 para que coincida con lo que ya aprobaste en Inicio | CYC-328 |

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

## Plan: partes, responsables y orden

Una parte no empieza hasta tener lo que dice «Antes necesita». «Nueva» significa que Organización tiene que crear la tarjeta cuando llegue su sprint.

### Sprint 1, hasta el 13 de diciembre

| Parte | Responsable | Tarjeta | Antes necesita | Se valida con |
|---|---|---|---|---|
| La app abre en iOS 27 | App móvil | CYC-332 | Nada | La app abre en el simulador |
| Decisiones 1 a 6 | Usuaria | CYC-328, 329, 335 | Nada | Frase y fecha en la tarjeta |
| Entorno de prueba | Web y API | CYC-333 | Decisión 1 | La API arranca contra la base de prueba y no envía correos |
| Diseño final de crear cuenta | UI/UX | CYC-331 | Nada | Tu aprobación |

### Sprint 2, del 14 al 20 de diciembre

| Parte | Responsable | Tarjeta | Antes necesita | Se valida con |
|---|---|---|---|---|
| Inicio y barra nueva | App móvil | CYC-343 | CYC-332 | Simulador y ficha de novedad |
| Preguntas de la encuesta | Web y API | CYC-336 | Decisión 2 | Pruebas del catálogo |
| Perfil: datos y API (migración 1) | Web y API | CYC-337 | CYC-336 y tu «apruebo» del diagrama | Casos prohibidos: sin sesión, otro rol, otro dueño |
| Retomar el diseño de la encuesta | UI/UX | CYC-334 | Que tú lo retomes | Tu aprobación |
| Diseño del plan y de antes y después | UI/UX | Nueva | Flujos 3 y 4 aprobados | Tu aprobación |
| Confirmar la cuenta con un código | Web y API | Nueva | CYC-331 | Pruebas de código correcto, vencido y repetido |

### Sprint 3, del 21 al 27 de diciembre

| Parte | Responsable | Tarjeta | Antes necesita | Se valida con |
|---|---|---|---|---|
| Crear cuenta en la app | App móvil | Nueva | CYC-331 y el código por correo | Cuenta creada en el simulador |
| Encuesta en la app | App móvil | CYC-338, 339, 340 | Diseño aprobado y CYC-337 | Recorrido completo en video |
| Ejercicios: implementos y los que faltan | Web y API | Nueva | Nada | Tu revisión de la lista |
| Coach de IA y generación del plan (migración 2) | Web y API | Nueva | CYC-329, ejercicios y tu «apruebo» | Perfiles ficticios que cumplen todas las reglas |

### Sprint 4, del 28 de diciembre al 3 de enero

| Parte | Responsable | Tarjeta | Antes necesita | Se valida con |
|---|---|---|---|---|
| Pantallas del plan | App móvil | Nueva | Diseño y coach de IA | De la encuesta a la semana completa |
| Antes y después, y carga semanal (migración 3) | Web y API | Nueva | Flujo 4 aprobado y tu «apruebo» | Pruebas del cálculo y casos prohibidos |

### Sprint 5, del 4 al 10 de enero

| Parte | Responsable | Tarjeta | Antes necesita | Se valida con |
|---|---|---|---|---|
| Antes y después en la app | App móvil | Nueva | La API del sprint 4 | Recorrido completo en video |
| Política de privacidad publicada | Web y API | Nueva | Tu orden | Publicada y visible |
| Recorrido completo en un iPhone | Revisor | CYC-341 y nueva | Todo lo anterior | Informe con videos |

Después empiezan las 4 semanas de prueba con deportistas.

Las fechas suponen que las decisiones llegan en el sprint 1. Si la encuesta sigue en pausa, se corren los sprints 3 a 5.

## Tarjetas que conviene ajustar

Para Organización:

- **CYC-338, 339 y 341** dicen «Hoy». Con la barra nueva, la encuesta termina en Inicio.
- **CYC-336** pide reutilizar las zonas del mapa corporal. Son 7 grupos musculares y no incluyen tobillo ni rodilla. La encuesta necesita su propia lista, con articulaciones.
- **CYC-343** ya tiene respuesta sobre los datos: no necesita tarjeta de API.
