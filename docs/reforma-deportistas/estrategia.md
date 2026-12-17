# Reforma de Cycles: para deportistas que pueden sumar entrenadores

CYC-355. **Estrategia validada el 17 de diciembre de 2026** en el chat del Agente de diseño: «apruebo la estrategia». Vio la propuesta en ese chat, con este documento enlazado.

Validarla no autoriza cambios en la base de datos, en producción ni mezclas. Cada uno necesita su propia aprobación.

> «haremos una reforma , en la app en general. ya no sera una app para entrenadores, sera una app para deportistas que pueden complementar con entrenadores .», 17-12-2026
>
> «si, podran fincionar a la par , el deportista ya no depende del coach , pero si quieren trabajar en conjunto pueden unirse para que el coach vea la actividad del deportista.», 17-12-2026

Ambas frases se escribieron en el chat de Organización. Dan la dirección: el deportista usa Cycles sin entrenador, y unirse es opcional y le da al entrenador visibilidad de su actividad.

Respuestas en el mismo chat, el 17-12-2026, según Organización:

| Pregunta | Respuesta |
|---|---|
| ¿El deportista puede deshacer la unión cuando quiera? | «si» |
| ¿El entrenador solo mira, o también planifica? | «tambien pude planificar entrenamientos si el deportista lo acepta como entrenador.» |
| ¿El entrenador ve molestias y lesiones? | «por ahora no.» |
| ¿La reforma incluye la web y la página de inicio? | «si ya que debemos reformar la landing page .» |
| ¿Quién inicia la unión? | «cualquiera de los dos». La recomendación que vio agregaba que siempre decide el deportista |
| ¿Qué pasa con los entrenadores y atletas actuales? | «sigo tu recomendacion .»: sus uniones siguen activas y cada atleta puede deshacerlas |

Respuestas en el chat del Agente de diseño, el 17-12-2026, después de ver la propuesta completa:

| Se propuso | Respuesta |
|---|---|
| Un entrenador sin cuenta la crea solo si un deportista lo invita | «no. los entrenadores actuan por su lado independientes de los deportistas, si quieren trabajar juntos en algun momento pueden hacerlo .» |
| El entrenador ve el dolor anotado al cerrar una sesión solo en las que él planificó | «si .» |
| El deportista sin entrenador entrena con el plan de la IA, se planifica ya la comparación de modelos y no se publica antes | «si» |
| Un entrenador puede crear su cuenta desde ya, eligiendo al crearla, con deportista primero | «si, seguiran teniendo la misma funcionalidad de siempre. pero por ahora ya no añadiremos mejoras para ellos.» |

## Qué es Cycles después de la reforma

Una app para personas que hacen deporte. La cuenta, el perfil, el calendario y el historial son del deportista. El entrenador es opcional: al unirse ve la actividad del deportista, y deja de verla si se separan.

El propósito aprobado no cambia y encaja mejor: «Que cualquier atleta que entrene en serio tenga la comprensión que hoy solo tiene la élite».

## Qué se mantiene, qué cambia y qué se retira

| Área | Se mantiene | Cambia | Se retira |
|---|---|---|---|
| App iOS | Barra Ciclos, Inicio y Logros. Registro de entrenamientos. Crear cuenta (CYC-331), encuesta (CYC-334) e Inicio (CYC-342) aprobados | Estar sin entrenador es lo normal. Se puede unir con uno y deshacer la unión | Nada |
| Web | La herramienta del entrenador, que funciona por su lado. Las vistas del deportista | Textos que dan por hecho que el deportista tiene entrenador | Las mejoras para entrenadores, por ahora |
| Página de inicio | La marca y el formulario de contacto | Le habla primero al deportista | El enfoque en el entrenador |
| Roles y permisos | Deportista, entrenador y administración. El entrenador ve solo con relación activa | El deportista decide quién lo entrena | Nada |
| Modelo de datos | Todo lo registrado | Perfil de deportista y coach de IA (ya propuestos). Quién inició la relación | Nada |
| Visión, PRD y marca | El principio de consentimiento y el historial | El deportista pasa a ser el usuario principal | El enfoque «primero el entrenador» de octubre |

Retirar es dejar de ofrecer. No se borra código, datos ni cuentas.

Las construcciones de la vista de entrenador en la app y de los ejercicios por tiempo ya estaban canceladas. La encuesta para entrenadores sigue apagada y así se queda.

## El deportista y su entrenador

- Cualquiera de los dos puede invitar y el otro acepta. Siempre decide el deportista: sin su sí no hay unión. Aceptar es aceptarlo como entrenador, que ve la actividad y puede planificar.
- Las uniones actuales siguen activas y cada deportista puede deshacerlas.
- El plan del entrenador y el del coach de IA pueden funcionar a la par, y el deportista decide si sigue con el de la IA.
- Un entrenador humano a la vez, además del coach de IA.
- El entrenador crea su cuenta y usa Cycles por su lado, sin depender de que un deportista lo invite. Conserva las funciones de siempre y por ahora no recibe mejoras.
- Al crear la cuenta se elige deportista o entrenador, con deportista primero.

| Actividad del deportista | Qué ve el entrenador |
|---|---|
| Lo que entrena desde que se unen, con cualquier plan | Sí |
| Dolor anotado al cerrar una sesión | Solo en las sesiones que él planificó |
| Lo entrenado antes de unirse | No |
| Calendario deportivo | Sí, sin las notas |
| Deporte, días, objetivo y próximo evento | Sí |
| Molestias y lesiones | No, por ahora |

Antes de unirse, el deportista ve esta lista.

Hoy el entrenador solo ve los ciclos que él creó. Mostrarle los demás cambia los permisos y se prueba con los casos prohibidos.

Al deshacer la unión, el entrenador deja de ver de inmediato. El deportista conserva su historial.

Hoy no existe forma de terminar la relación, salvo borrar la cuenta. Construirla incluye decidir qué pasa con los equipos, los ciclos de equipo y las invitaciones pendientes. La respuesta al invitar no debe revelar si un correo tiene cuenta.

**Modelo:** el coach de IA sigue siendo la cuenta especial de la prueba de concepto. La regla «un entrenador activo» pasa a contar solo a los humanos. Falta guardar quién inició la relación: es una migración pequeña, con su diagrama y su «apruebo».

## Orden, responsables y validación

| Etapa | Qué incluye | Responsable | Se valida cuando |
|---|---|---|---|
| 0. Documentos | Visión, PRD general, PRD de invitación y marca | Agente de diseño. Mezcla el Revisor | Están en `main` |
| 1. Hablarle primero al deportista | Las dos opciones al crear la cuenta, textos de la web y página de inicio provisional con el formulario como lista de espera | UI/UX la página. Web y API | La página de inicio le habla al deportista y la web no le exige entrenador |
| 2. El deportista entra solo | CYC-347, 351, 343, 335, 337, 338, 339, 340, 341 y la política para datos de salud | Web y API, App móvil, Revisor prueba | Crea su cuenta en la app, responde la encuesta y llega a Inicio |
| 3. Tiene un plan | CYC-344, 329 y 328, coach de IA y diseño del plan | Agente de diseño, tú, UI/UX, Web y API, App móvil | Una cuenta sin entrenador llega a su primera sesión |
| 4. Publicar | CYC-350, términos y página de inicio completa | App móvil, UI/UX, Web y API, Revisor | Se descarga desde la App Store |
| 5. Unirse con un entrenador | Diseño, API, web del entrenador y app | UI/UX, Web y API, App móvil | Se unen, el entrenador ve la actividad y el deportista deshace la unión. Se prueban los casos prohibidos |
| 6. Después | Antes y después de entrenar, Logros, plan de pago | Por definir | Por definir |

Los PRD y la marca se actualizan en la etapa 0. Los textos publicados de privacidad y términos, cuando cambie lo que hacen.

## Página de inicio

Hoy le habla al entrenador de principio a fin. Se reforma en dos pasos.

| Paso | Objetivo | Qué muestra | Cuándo |
|---|---|---|---|
| Provisional | Hablarle al deportista y juntar interesados | Página corta: portada para el deportista, el registro de series y el cierre de sesión, y el formulario como lista de espera | Etapa 1 |
| Completa | Que el deportista descargue la app | Portada con la App Store, Inicio, la encuesta, la sesión y cómo unirse con un entrenador, con lo que este ve y lo que no | Etapa 4 |

| Parte actual | Qué pasa |
|---|---|
| Palabra que gira entre tipos de entrenador | Se retira |
| Portada, los tres beneficios, el anillo del ciclo y «una semana normal» | Se escriben desde el deportista. La provisional deja solo la portada |
| «Queremos poner la ciencia del deporte al alcance de cada coach» | Cambia de destinatario. Es un texto que aprobaste, así que lo ves antes |
| Pantallas del teléfono | Pasan a ser lo principal. Solo las que existen en la app: se retiran «Hoy» y «Cuéntale a tu coach» |
| Capturas de la web del entrenador | Se retiran |
| «Cada ciclo deja memoria» | Se mantiene en la completa, escrito para el deportista |
| Formulario | Lista de espera de deportistas |
| Título de la pestaña y vista previa al compartir | Cambian con la provisional |
| «Ya tengo una cuenta», privacidad y términos | Se mantienen |

**Quién:** UI/UX diseña y te pide aprobación, Web y API la construye y el Revisor la mezcla. La guía de textos (`docs/brand/landing.md`) se actualiza con el diseño.

**Se valida:** le habla al deportista, sus maquetas copian la interfaz real, el formulario llega y quien ya tiene cuenta entra igual.

Si la página completa nombra la inteligencia artificial es una decisión de marca que se toma al diseñarla.

## Tarjetas abiertas

| Tarjeta | Ajuste |
|---|---|
| CYC-343, 347, 351, 337 a 341, 349, 350 | Siguen |
| CYC-348 | Ajustar el PR #313: hoy deja el registro solo para deportistas. Debe permitir también entrenadores, con las mismas protecciones y sus preguntas de registro |
| CYC-331 | El diseño está en `main` y la tarjeta sigue en In Progress. Conviene revisarla |
| CYC-328 | Sigue para los flujos 3 y 4. El flujo 2 quedó resuelto con CYC-334 |
| CYC-335 | Cerrar lo ya decidido |
| CYC-329 y 344 | Pasan a ser lo siguiente |
| CYC-333, 345 y 346 | Siguen pausadas |
| Nuevas | Textos de la web, página de inicio provisional y completa, unirse con un entrenador (diseño, API, web y app), política y términos |

## Riesgos

| Riesgo | Cómo se reduce |
|---|---|
| Sin coach de IA, un deportista solo no tiene qué entrenar | No publicar en la App Store antes de la etapa 3 |
| Sin entorno de test, cada mezcla llega a producción | Respaldo antes de cada migración. Retomar el entorno de test queda sin decidir |
| La app instalada espera un solo entrenador | Web y API revisa cada lugar que lo supone antes de cambiar la regla |
