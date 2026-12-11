# Perfil del deportista y modelo de datos

**Estado: propuesta.** Aprobar este documento no aprueba ningún cambio en la base de datos. Cada migración necesita su propio «apruebo» y su «mezcla».

## El perfil del deportista

Se arma con la encuesta. Las preguntas son las de CYC-334; su diseño sigue en pausa.

| Dato | Respuestas | Campo | ¿Llega a la IA? |
|---|---|---|---|
| Deporte | Una lista, con «Otro» | `sport`, `sportOther` | Sí |
| Nivel | Recreativo, competitivo amateur o profesional | `level` | Sí |
| Veces por semana | De 1 a 6 o más | `timesPerWeek` | Sí |
| Qué días | Días de la semana | `practiceDays` | Sí |
| Objetivo | Rendir más en mi deporte, prevenir lesiones o volver de una lesión | `goal` | Sí |
| Próximo evento | Nombre, fecha de inicio y tipo: un día, torneo o temporada. Fecha de término opcional | `eventName`, `eventType`, `eventStartDate`, `eventEndDate` | Solo el tipo y cuántas semanas faltan |
| Días de fuerza | De 1 a 4 | `strengthDays` | Sí |
| Minutos por sesión | 30, 45, 60 o 90 | `sessionMinutes` | Sí |
| Dónde entrena | Gimnasio o casa con poco equipo | `place` | Sí |
| Molestias actuales | Zonas del cuerpo y un detalle | tabla `AthleteHealthNote` | Sí |
| Lesión en el último año | Sí o no, y un detalle | tabla `AthleteHealthNote` | Sí |

El nombre y el correo son de la cuenta, no del perfil, y no llegan a la IA.

Los datos de salud van en una tabla aparte para controlar quién los lee.

**Zonas del cuerpo.** El mapa corporal de la app tiene 7 grupos musculares y no permite marcar un tobillo ni una rodilla. Se propone una lista propia que sume cuello, hombro, codo, muñeca, zona lumbar, cadera, rodilla, tobillo y pie, con el lado cuando corresponde.

## Cómo lo ve la persona

Al terminar la encuesta ve «Tu perfil de deportista», con una fila por tema. Ejemplo ficticio:

| Fila | Texto |
|---|---|
| Deporte | Fútbol, competitivo amateur |
| Practicas | Martes, jueves y sábado |
| Tu meta | Rendir más. Tu torneo empieza en 14 semanas |
| Fuerza | 2 días de 45 minutos en gimnasio |
| Cuidamos | Tobillo izquierdo |

Debajo: «Tu coach lo usa para planificar cada semana. Lo cambias cuando quieras desde tu avatar.», y los botones **Crear mi plan** y **Corregir algo**.

Si cierra la app a la mitad, la encuesta se retoma donde quedó. Los días de su deporte pasan al calendario cuando los confirma.

Después encuentra su perfil en el menú del avatar, junto a «Mi cuenta» (pendiente de aprobar). Cambiar el perfil no modifica el plan en curso: la app ofrece crear uno nuevo.

## El coach de IA es un usuario especial

Existe una sola cuenta, el «coach de Cycles». Su nombre está pendiente.

Quien elige «Con el coach de Cycles» queda con una relación activa con esa cuenta, igual que con un coach humano. Así se reutiliza lo que ya funciona: permisos, Ciclos, Inicio y el registro. Cada deportista sigue teniendo un solo coach.

Como esa cuenta se relaciona con muchas personas, **nadie puede entrar con ella**:

- No tiene contraseña ni acceso con Apple o Google.
- Se bloquean el inicio de sesión, la recuperación de contraseña y la vinculación de cuentas, con pruebas para cada caso.
- No recibe correos ni notificaciones y no cuenta en las métricas.
- Solo la API actúa en su nombre.

## Cómo recibe el perfil el coach de IA

La API arma un resumen sin nombre, correo, identificadores ni nombre del evento. Los textos que escribió la persona viajan marcados como datos, no como instrucciones.

```json
{
  "perfil": {
    "deporte": "futbol",
    "nivel": "competitivo_amateur",
    "diasDeporte": ["martes", "jueves", "sabado"],
    "objetivo": "rendir_en_su_deporte",
    "evento": { "tipo": "torneo", "semanasParaEmpezar": 14 },
    "fuerza": { "diasPorSemana": 2, "minutos": 45, "lugar": "gimnasio" }
  },
  "salud": {
    "molestiaActual": { "zonas": ["tobillo_izquierdo"], "detalle": "Leve, al cambiar de dirección." },
    "lesionUltimoAno": "Esguince de tobillo."
  },
  "historial": { "cargaUltimas4Semanas": [], "sesionesRecientes": [] }
}
```

Junto con eso recibe la lista de ejercicios que sirven para el lugar donde entrena.

**La IA propone y las reglas validan.** Antes de guardar, la API comprueba que:

- Todos los ejercicios existen en el catálogo.
- Los días de fuerza son los que pidió la persona.
- Ninguna sesión pesada de piernas cae el día antes de competir.
- La sesión cabe en los minutos disponibles.
- Las series y repeticiones están dentro de rangos razonables.

Si algo falla, reintenta una vez. Si vuelve a fallar, no guarda nada y muestra el error.

El coach avisa que es una inteligencia artificial y no entrega diagnósticos ni tratamientos. Antes de enviar los datos, la persona acepta una política que nombra al proveedor.

**Antes de esto hay que completar el catálogo.** Los ejercicios que trae el código tienen nombre y grupo muscular, pero no implementos, y casi no hay saltos ni estabilidad. No se revisó el catálogo de producción.

## Antes y después de entrenar

**Antes:** sueño, energía, dolor muscular y estrés, de 1 a 5, y si hay un dolor puntual. Debe tomar menos de 30 segundos.

Reglas de ajuste propuestas, que conviene revisar con un profesional del entrenamiento:

| Si | Entonces |
|---|---|
| Hay dolor puntual | Siempre se pregunta qué hacer |
| Sueño o energía en 2 o menos, o dolor muscular en 4 o más | Se propone una serie menos y cerca de 10 % menos de peso |
| La carga de la semana supera en más de 15 % su promedio | Lo mismo en las próximas sesiones |

La persona puede aceptar el ajuste o mantener la sesión.

**Después:** esfuerzo de 0 a 10 y minutos. Tras la fuerza usa el cierre que ya existe. Tras su deporte usa un registro nuevo.

## Carga semanal

- La carga de cada actividad es **esfuerzo × minutos**.
- La semana suma fuerza y deporte, de lunes a domingo.
- Se compara con el promedio de las 4 semanas anteriores.
- Con menos de 2 semanas anteriores registradas no se compara. En la prueba, la comparación aparece desde la tercera semana.

Se calcula cuando se pide. No necesita una tabla ni usa IA.

## Modelo de datos

Las tablas marcadas como NUEVA no existen. De las demás se muestran solo los campos que importan aquí.

```mermaid
erDiagram
  User ||--o| AthleteProfile : "tiene"
  User ||--o| AthleteHealthNote : "tiene"
  User ||--o{ CoachAthlete : "participa"
  User ||--o{ AiPlanRun : "pide"
  User ||--o{ PreSessionCheckin : "responde"
  User ||--o{ ActivityFeedback : "registra"
  TrainingCycle |o--o| AiPlanRun : "nace de"
  TrainingCycle ||--o{ TrainingSession : "contiene"
  TrainingSession ||--o{ SessionExercise : "contiene"
  TrainingSession ||--o{ SessionFeedback : "se cierra con"
  TrainingSession |o--o{ PreSessionCheckin : "antes de"
  TrainingSession ||--o{ SessionAdjustment : "recibe"
  AthleteEvent |o--o{ PreSessionCheckin : "antes de"
  AthleteEvent ||--o{ ActivityFeedback : "despues de"
  PreSessionCheckin |o--o| SessionAdjustment : "origina"

  User {
    string id PK
    string role
    boolean isAiCoach "COLUMNA NUEVA"
  }
  CoachAthlete {
    string coachId FK
    string athleteId FK
    string status
  }
  AthleteProfile["AthleteProfile (NUEVA)"] {
    string userId PK, FK
    string sport
    string sportOther
    string level
    int timesPerWeek
    int[] practiceDays
    string goal
    string eventName
    string eventType
    date eventStartDate
    date eventEndDate
    int strengthDays
    int sessionMinutes
    string place
    datetime aiConsentAt
    string aiConsentVersion
    string lastStep
    datetime completedAt
    string origin
  }
  AthleteHealthNote["AthleteHealthNote (NUEVA)"] {
    string userId PK, FK
    boolean hasDiscomfort
    string[] discomfortZones
    string discomfortDetail
    boolean hadInjuryLastYear
    string injuryDetail
    datetime updatedAt
  }
  AiPlanRun["AiPlanRun (NUEVA)"] {
    string id PK
    string athleteId FK
    string cycleId FK "opcional"
    string status
    string provider
    string model
    string promptVersion
    int inputTokens
    int outputTokens
    decimal costUsd
    string rationale "por que este plan"
    datetime createdAt
  }
  TrainingCycle {
    string id PK
    string coachId FK
    string athleteId FK
  }
  TrainingSession {
    string id PK
    string cycleId FK
    date scheduledDate "opcional"
    string status
  }
  SessionExercise {
    string id PK
    string sessionId FK
    int targetSets
    decimal targetWeight
    datetime skippedAt "COLUMNA NUEVA"
  }
  SessionFeedback {
    string id PK
    string sessionId FK
    int srpe
    int durationMinutes
  }
  AthleteEvent {
    string id PK
    string athleteId FK
    string type
    string sport
  }
  PreSessionCheckin["PreSessionCheckin (NUEVA)"] {
    string id PK
    string athleteId FK
    string sessionId FK "opcional"
    string eventId FK "opcional"
    date date
    int sleep
    int energy
    int soreness
    int stress
    boolean pain
    string[] painZones
    string painNotes
    string supersedesId
    datetime createdAt
  }
  ActivityFeedback["ActivityFeedback (NUEVA)"] {
    string id PK
    string athleteId FK
    string eventId FK
    date date
    int durationMinutes
    int srpe
    boolean pain
    string painNotes
    string supersedesId
    datetime createdAt
  }
  SessionAdjustment["SessionAdjustment (NUEVA)"] {
    string id PK
    string sessionId FK
    string checkinId FK "opcional"
    string reason
    json changes "antes y despues"
    string status
    datetime createdAt
    datetime decidedAt
  }
```

## Quién puede ver qué

| Dato | La persona | Coach de Cycles (la API) | Coach humano | Administración |
|---|---|---|---|---|
| Perfil deportivo | Ve y cambia | Lo usa para planificar | No, en esta etapa | No |
| Salud | Ve y cambia | La usa para planificar | No | No |
| Antes y después | Registra y ve | Las reglas lo usan para ajustar. No va a la IA | No | No |
| Generación de planes | Ve «Por qué este plan» | La escribe | No | Solo el gasto total |

Las tablas nuevas entran en el borrado de la cuenta y en la descarga de datos. Los registros de antes y después no se editan: una corrección crea uno nuevo, como ya pasa con el cierre de sesión.

## Migraciones

Una a la vez. Las tres solo agregan: no quitan ni cambian nada, así que la app instalada sigue funcionando. La prueba usa la base de datos actual, y mezclar a `main` aplica la migración en producción. Ver los [riesgos](README.md#riesgos-de-usar-la-base-de-producción).

| Orden | Qué agrega | Tarjeta |
|---|---|---|
| 1 | `AthleteProfile` y `AthleteHealthNote` | CYC-337 |
| 2 | `User.isAiCoach` y `AiPlanRun` | Nueva: coach de IA y plan |
| 3 | `PreSessionCheckin`, `ActivityFeedback`, `SessionAdjustment` y `SessionExercise.skippedAt` | Nueva: antes y después |
