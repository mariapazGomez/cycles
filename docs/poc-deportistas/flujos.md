# Flujos de la prueba de concepto

Las maquetas son capturas del 3 de diciembre de 2026. Son ideas para discutir, no el diseño final, salvo donde diga **Aprobado**. Las notas en naranja marcan lo que faltaba decidir ese día.

Las personas y los datos que aparecen son ficticios.

**Todas las maquetas muestran la barra anterior.** Desde el 4 de diciembre la barra es Ciclos, Inicio y Logros: no hay pestaña Hoy, Calendario ni Asistente.

![Mapa de los cuatro flujos](capturas/flujo-0-mapa.png)

## 1. Crear cuenta en la app

**Estado: aprobado** el 3-12-2026, «el flujo 1 esta aprobado». Falta el diseño final (CYC-331).

Empieza cuando abre la app por primera vez. Termina con la cuenta confirmada y la política aceptada.

![Crear cuenta en cuatro pantallas](capturas/flujo-1-crear-cuenta.png)

Pendiente:

- Si el nombre se pide al crear la cuenta o en la encuesta.
- Confirmar con un código de 6 números en lugar del enlace por correo. La API hoy usa enlace.

El registro es abierto y se hace en la app: «si dejemoslo abierto para que puedan registrarse en la app.», 10-12-2026. Hoy la app todavía no crea cuentas. Ver [Registro abierto](registro-abierto.md).

## 2. Encuesta del deportista

**Estado: propuesto.** El diseño estaba en pausa y se retoma: «si.», 10-12-2026 (CYC-334). Todavía no está aprobado.

Empieza justo después de crear la cuenta. Termina cuando confirma su perfil, que el coach de IA usa como contexto.

![Encuesta del deportista](capturas/flujo-2-encuesta.png)

Qué cambió desde la maqueta:

| La maqueta muestra | Ahora | Estado |
|---|---|---|
| La encuesta se abre desde una tarjeta en Hoy | El orden es cuenta, términos, encuesta e Inicio | Aprobado, 4-12 |
| Cuatro pantallas con varias preguntas | Una pregunta por vista, con animaciones e íconos | Dirección aprobada. Diseño sin aprobar |
| «Partido o competencia importante» | «¿Tienes algún evento deportivo próximo?», con nombre y fecha de inicio. Puede ser un día, un torneo o una temporada | Pedido en UI/UX, 4-12 |
| No dice qué pasa si se cierra la app | La encuesta se retoma donde quedó | Aprobado, 10-12 |
| No dice cómo llega el deporte al calendario | Los días de su deporte pasan al calendario cuando los confirma | Aprobado, 10-12 |
| No tiene sonido ni vibración | Los tiene desde la primera versión | Aprobado, 10-12 |

Pendiente (CYC-328 y CYC-335):

- El nombre del coach de IA.
- Qué pasa con quien no practica un deporte.
- Qué respuestas sobre lesiones llevan a recomendar ver a un profesional.
- Si quienes entrenan con un coach humano también la hacen.
- Si se mantiene la opción «Con mi coach», ahora que no se crean cuentas de coach.

## 3. Plan con el coach de IA

**Estado: propuesto.**

Empieza cuando confirma su perfil. Termina cuando ve su semana, con su deporte y su fuerza, y empieza.

![Plan con el coach de IA](capturas/flujo-3-plan.png)

- La meta es armar el plan en menos de 20 segundos. No está medida.
- El plan explica por qué es así («Por qué este plan») y avisa que lo armó una IA.
- La semana de la maqueta, en «Calendario», pasa a vivir en Ciclos.
- Si la IA falla, la persona ve el error y puede reintentar. No queda un plan a medias.

Pendiente: que «Corregir mi perfil» reemplace al chat en esta etapa, y qué modelo de IA arma el plan, que se decide con un benchmark (CYC-344).

## 4. Antes y después de entrenar

**Estado: propuesto.**

Empieza cuando va a entrenar fuerza o su deporte. Termina cuando sus próximas sesiones quedan ajustadas a la carga que siente.

![Antes y después de entrenar](capturas/flujo-4-antes-despues.png)

La maqueta pone «Antes de empezar» y «Tu carga» en Hoy, que ya no existe. **Propuesta para UI/UX:** «Antes de empezar» va en la sesión del día, dentro de Ciclos, y «Tu carga» va en la sección «Carga y esfuerzo» de Inicio. Cambia el diseño aprobado de Inicio, así que necesita tu aprobación.

Pendiente:

- Las preguntas exactas de «¿Cómo llegas hoy?». La propuesta es sueño, energía, dolor muscular, estrés y dolor puntual.
- Si los ajustes pequeños se aplican solos y solo se avisan. Con dolor, siempre se pregunta.
- El cálculo de la carga. La propuesta está en [Perfil y modelo de datos](perfil-y-datos.md#carga-semanal).
