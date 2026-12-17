---
type: prd
level: general
status: draft
created: 2026-09-16
updated: 2026-12-17
tags: [prd, general]
---

# PRD — Cycles: Plataforma de Ciclos de Entrenamiento

> Este es el **PRD padre del producto Cycles**. Cycles es, a su vez, el primer producto de una visión de compañía más amplia — ver [[VISION]]. Cada funcionalidad de Cycles se documenta en su propio PRD hijo dentro de `docs/prds/features/`, enlazado desde aquí. Ver [[README|convención de PRDs]] para cómo crear uno nuevo.

> **Reforma del 17-12-2026 (CYC-355, CYC-356).** El deportista pasa a ser el usuario principal y el entrenador es opcional. Este documento describe hacia dónde va el producto; lo que aún no está construido se marca como **por construir**. El detalle y el orden están en la [estrategia de la reforma](../reforma-deportistas/estrategia.md).

## 0. PRDs hijos / Funcionalidades

| Funcionalidad | Fase | Estado | PRD |
|---|---|---|---|
| Autenticación (manual + Google, verificación de email) | Fase 1 | complete | [[PRD-Autenticacion]] |
| Unión entre deportista y entrenador (antes, invitación de atletas) | Fase 2 y reforma | in-progress | [[PRD-InvitacionAtletas]] |
| Catálogo de ejercicios (incluye ejercicios propios e implementos) | Fase 2 | in-progress | [[PRD-CatalogoEjercicios]] |
| CRUD de ciclos de entrenamiento | Fase 2 | superseded-parcial | [[PRD-CRUDCiclos]] |
| CRUD de sesiones y ejercicios de sesión | Fase 2 | superseded-parcial | [[PRD-CRUDSesiones]] |
| Frontend de planificación (ciclos/sesiones/ejercicios) | Fase 2 | complete | [[PRD-FrontendPlanificacion]] |
| Rutinas y programación en grid | Fase 2 | complete | [[PRD-RutinasYProgramacion]] |
| Ejecución y seguimiento (registro del atleta + seguimiento del coach) | Fase 3 | complete (v1) | [[PRD-EjecucionYSeguimiento]] |
| App móvil del atleta (iOS; Android en preparación) | Fase 3.5 | in-progress | [[PRD-AppMovilAtleta]] |
| Landing y formulario de contacto | Fase 3.5 | complete | [[PRD-LandingContacto]] |
| Política de privacidad, términos de uso y derechos sobre los datos (eliminar, exportar, retirar el consentimiento) | Fase 3.5 | in-progress | [[PRD-PrivacidadYTerminos]] |

> Esta tabla se actualiza a mano cada vez que se crea un PRD hijo nuevo (ver plantilla en `_templates/PRD-Feature-Template.md`). Además, como cada PRD hijo enlaza de vuelta a `[[PRD-General]]` en su frontmatter, el panel de **Linked mentions / Backlinks** de Obsidian en esta nota mostrará automáticamente todos los hijos, aunque se te olvide actualizar la tabla.

## 1. Resumen

Cycles es una app para personas que hacen deporte. El deportista arma su perfil, recibe un plan, registra lo que entrena y conserva su historial. Puede unirse con un entrenador para que vea su actividad y le planifique, sin depender de ello. El entrenador usa la web por su lado.

Es, además, el primer producto de una compañía enfocada en correlacionar datos deportivos y de salud para impulsar el rendimiento atlético (ver [[VISION]]), por lo que la calidad y consistencia de los datos que captura importan más allá del propio producto.

**Hoy:** el plan solo lo crea un entrenador, en la web, y el deportista lo ejecuta en la app iOS o en la web. **Por construir:** crear la cuenta en la app, la encuesta del deportista, el plan del coach de IA y la unión que inicia o deshace el deportista.

## 2. Problema

Quien practica un deporte y quiere entrenar mejor tiene su plan, sus sensaciones y su calendario repartidos, y para tener un plan de fuerza que respete su deporte suele depender de que alguien se lo arme. Quien sí tiene entrenador coordina con él por hojas de cálculo y mensajes, y lo que pasa en cada sesión se pierde.

## 3. Objetivos

- Permitir a un deportista crear su cuenta en la app y contar quién es, qué deporte practica y cuándo.
- Darle un plan de fuerza armado alrededor de su deporte, sin necesidad de un entrenador (coach de IA, **por construir**).
- Permitirle registrar lo realmente ejecutado (series, repeticiones, peso, percepción de esfuerzo) y ver su avance.
- Permitirle unirse con un entrenador y deshacer esa unión cuando quiera.
- Mantener lo que el entrenador ya puede hacer: crear ciclos, asignarlos y seguir la adherencia y el progreso. Por ahora no recibe mejoras.
- Capturar los datos de ejecución con la consistencia suficiente (unidades normalizadas, timestamps UTC, sin pérdida de detalle) para que puedan alimentar, más adelante, el motor de correlación descrito en [[VISION]].

### No objetivos (fuera del MVP)

- Pagos/suscripciones dentro de la plataforma (se retoma cuando exista tracción real, ver [[VISION]]).
- Nutrición y seguimiento de dieta.
- Chat en tiempo real entre coach y atleta (tampoco comentarios asíncronos por sesión en el MVP — se reevalúa en Fase 3). Tampoco chat con el coach de IA.
- Multi-tenant por gimnasio/organización (se documenta como evolución futura, no se implementa en el MVP).
- Integraciones con wearables (Garmin, Polar, Google Fit, Strava): son parte de la visión de compañía, pero no se modelan ni implementan hasta que exista una integración real que las valide (ver [[VISION]], sección 3).
- Internacionalización: el MVP se construye solo en español; no se agrega capa de i18n todavía.

## 4. Usuarios y roles

| Rol | Descripción |
|---|---|
| **Deportista** (rol `athlete`) | Usuario principal. Practica un deporte. Usa Cycles solo o unido a un entrenador. |
| **Entrenador** (rol `coach`) | Crea su cuenta y usa Cycles por su lado. Planifica a los deportistas unidos con él y ve su actividad. |
| **Admin** | Rol interno de plataforma para soporte y moderación (gestión de usuarios, catálogo global de ejercicios). |

Roles excluyentes: un usuario es coach **o** atleta, nunca ambos con la misma cuenta (si un coach quiere entrenar con otro coach, usa una segunda cuenta). Al crear la cuenta se elige el rol, con deportista primero.

El **coach de IA** (por construir) arma el plan del deportista. Es una cuenta especial con la que nadie puede entrar. No reemplaza al entrenador humano: pueden funcionar a la par.

### La unión entre deportista y entrenador

Las reglas completas, con lo que ve el entrenador, están en [[PRD-InvitacionAtletas]].

- **Alta:** cualquiera de los dos invita y el otro acepta. Sin el sí del deportista no hay unión. **Hoy** solo invita el entrenador.
- **Cardinalidad:** un deportista tiene como máximo un entrenador humano activo a la vez, además del coach de IA.
- **Fin:** el deportista puede deshacerla cuando quiera (**por construir**). El entrenador deja de ver de inmediato y el deportista conserva todo su historial. El dato no se borra: sigue sujeto al consentimiento del deportista (ver [[VISION]] y sección 8).
- **Sin entrenador** es un estado normal, no una cuenta a medias.

## 5. Historias de usuario clave (MVP)

### Del deportista, con la reforma

- Quiero crear mi cuenta desde la app, para empezar sin que nadie me invite.
- Quiero contar mi deporte, mis días y mi objetivo, para recibir un plan que los respete.
- Quiero entrenar y registrar sin tener entrenador.
- Quiero unirme con un entrenador para que vea lo que entreno y me planifique.
- Quiero deshacer la unión cuando yo decida.

### Del MVP original

1. Como **coach**, quiero registrarme e iniciar sesión con Google o email/contraseña, para acceder a la plataforma con el método que prefiera. → detalle en [[PRD-Autenticacion]]
2. Como **coach**, quiero invitar a un atleta por email, para vincularlo a mi cuenta. → detalle en [[PRD-InvitacionAtletas]]
3. Como **coach**, quiero crear un ciclo de entrenamiento con nombre, objetivo, fechas de inicio/fin y sesiones, para planificar el trabajo de un atleta. → detalle en [[PRD-CRUDCiclos]]
4. Como **coach**, quiero agregar ejercicios a cada sesión con series/repeticiones/peso objetivo, para dejar instrucciones claras. → detalle en [[PRD-CRUDSesiones]]
5. Como **atleta**, quiero ver mi ciclo activo y las sesiones de la semana, para saber qué entrenar. → [[PRD-RutinasYProgramacion]] (web) y [[PRD-AppMovilAtleta]] (app iOS)
6. Como **atleta**, quiero registrar lo que realmente hice en cada ejercicio (series, reps, peso, RIR), para dejar constancia de mi progreso. → detalle en [[PRD-EjecucionYSeguimiento]]
7. Como **coach**, quiero ver el historial de registros de un atleta por ciclo, para ajustar la planificación futura. → detalle en [[PRD-EjecucionYSeguimiento]]
8. Como **usuario**, quiero recuperar mi contraseña si me registré manualmente, para no perder acceso a mi cuenta. → detalle en [[PRD-Autenticacion]]

> Historias que se sumaron durante el piloto: el atleta quiere **eliminar su cuenta, descargar sus datos y retirar el consentimiento** sin escribir a nadie → [[PRD-PrivacidadYTerminos]] §8; el coach quiere **crear ejercicios propios** → [[PRD-CatalogoEjercicios]]; ambos quieren **avisos** de cambios del plan y de sesiones registradas → `docs/diseno/notificaciones`.

## 6. Modelo de datos (alto nivel)

> Actualizado el 2026-11-01: el diagrama se generó a partir de `apps/api/prisma/schema.prisma` y muestra los 20 modelos actuales (con `ActivityDigest` y `ContactRequest`, que no tienen relaciones, al final). Si el esquema cambia, se vuelve a generar; la fuente de verdad es el `schema.prisma`.

```mermaid
erDiagram
    USER ||--o{ REFRESH_TOKEN : user
    USER ||--o{ PASSWORD_RESET_TOKEN : user
    USER ||--o{ OAUTH_EXCHANGE_CODE : user
    USER ||--o{ EMAIL_VERIFICATION_TOKEN : user
    USER ||--o{ COACH_ATHLETE : "coach en"
    USER ||--o{ COACH_ATHLETE : "atleta en"
    COACH_ATHLETE ||--o{ ATHLETE_INVITATION_TOKEN : coachAthlete
    USER ||--o{ TRAINING_CYCLE : "coach crea"
    USER |o--o{ TRAINING_CYCLE : "atleta asignado"
    TRAINING_CYCLE |o--o{ TRAINING_CYCLE : "plantilla → copias"
    TRAINING_CYCLE |o--o{ TRAINING_CYCLE : "macrociclo → planes"
    USER ||--o{ ROUTINE : coach
    ROUTINE ||--o{ ROUTINE_EXERCISE : routine
    EXERCISE ||--o{ ROUTINE_EXERCISE : exercise
    TRAINING_CYCLE ||--o{ TRAINING_SESSION : cycle
    ROUTINE |o--o{ TRAINING_SESSION : routine
    USER |o--o{ EXERCISE : "coach crea (propio)"
    TRAINING_SESSION ||--o{ SESSION_EXERCISE : session
    EXERCISE ||--o{ SESSION_EXERCISE : exercise
    SESSION_EXERCISE ||--o{ EXERCISE_LOG : sessionExercise
    USER ||--o{ EXERCISE_LOG : athlete
    EXERCISE_LOG |o--o{ EXERCISE_LOG : "corrección (supersedes)"
    TRAINING_SESSION ||--o{ SESSION_FEEDBACK : session
    USER ||--o{ SESSION_FEEDBACK : athlete
    SESSION_FEEDBACK |o--o{ SESSION_FEEDBACK : "corrección (supersedes)"
    USER ||--o{ LOAD_ADJUSTMENT : coach
    TRAINING_CYCLE ||--o{ LOAD_ADJUSTMENT : cycle
    EXERCISE ||--o{ LOAD_ADJUSTMENT : exercise
    USER ||--o{ NOTIFICATION : user
    USER ||--o{ POLICY_ACCEPTANCE : user

    USER {
        string id PK
        string email UK
        string name
        string passwordHash "nullable"
        enum role "nullable"
        enum authProvider
        enum weightUnit
        datetime emailVerifiedAt "nullable"
        datetime dataConsentAt "nullable"
        string dataConsentVersion "nullable"
        boolean isDemo
        datetime createdAt
        datetime updatedAt
    }
    REFRESH_TOKEN {
        string id PK
        string userId FK
        string tokenHash UK
        datetime expiresAt
        datetime revokedAt "nullable"
        datetime createdAt
    }
    PASSWORD_RESET_TOKEN {
        string id PK
        string userId FK
        string tokenHash UK
        datetime expiresAt
        datetime usedAt "nullable"
        datetime createdAt
    }
    OAUTH_EXCHANGE_CODE {
        string id PK
        string userId FK
        string codeHash UK
        datetime expiresAt
        datetime usedAt "nullable"
        datetime createdAt
    }
    EMAIL_VERIFICATION_TOKEN {
        string id PK
        string userId FK
        string tokenHash UK
        datetime expiresAt
        datetime createdAt
    }
    COACH_ATHLETE {
        string id PK
        string coachId FK
        string athleteId FK
        enum status
        datetime createdAt
    }
    ATHLETE_INVITATION_TOKEN {
        string id PK
        string coachAthleteId FK,UK
        string tokenHash UK
        datetime expiresAt
        datetime usedAt "nullable"
        datetime createdAt
    }
    TRAINING_CYCLE {
        string id PK
        string coachId FK
        string athleteId FK "nullable"
        string name
        string objective "nullable"
        datetime startDate
        datetime endDate
        enum status
        boolean isTemplate
        string templateId FK "nullable"
        int templateWeeks "nullable"
        enum cycleType
        int sessionsPerWeek "nullable"
        string parentCycleId FK "nullable"
        datetime createdAt
        datetime updatedAt
    }
    ROUTINE {
        string id PK
        string coachId FK
        string name
        datetime createdAt
    }
    ROUTINE_EXERCISE {
        string id PK
        string routineId FK
        string exerciseId FK
        int orderIndex
        int defaultSets
        int defaultReps
        float defaultWeight "nullable"
        int defaultRestSeconds "nullable"
        int defaultRir "nullable"
        string note "nullable"
    }
    TRAINING_SESSION {
        string id PK
        string cycleId FK
        string name
        int weekNumber
        int slotNumber
        datetime scheduledDate "nullable"
        enum status
        string routineId FK "nullable"
        datetime startedAt "nullable"
        datetime deletedAt "nullable"
    }
    EXERCISE {
        string id PK
        string name
        enum muscleGroup "nullable"
        string description "nullable"
        string videoUrl "nullable"
        enum equipment
        string createdBy FK "nullable"
        boolean isActive
        datetime createdAt
    }
    SESSION_EXERCISE {
        string id PK
        string sessionId FK
        string exerciseId FK
        int orderIndex
        int targetSets
        int targetReps
        float targetWeight "nullable"
        int targetRestSeconds "nullable"
        int targetRir "nullable"
        string note "nullable"
    }
    EXERCISE_LOG {
        string id PK
        string sessionExerciseId FK
        string athleteId FK
        int setNumber
        int actualReps
        float actualWeight "nullable"
        int rir "nullable"
        string supersedesId FK,UK "nullable"
        int active
        datetime loggedAt
    }
    SESSION_FEEDBACK {
        string id PK
        string sessionId FK
        string athleteId FK
        enum outcome
        int srpe "nullable"
        int durationMinutes "nullable"
        boolean pain
        string painNotes "nullable"
        string notes "nullable"
        string supersedesId FK,UK "nullable"
        int active
        datetime submittedAt
    }
    LOAD_ADJUSTMENT {
        string id PK
        string coachId FK
        string cycleId FK
        string exerciseId FK
        int fromWeek
        float percentChange
        string reason
        int affectedCount
        datetime createdAt
    }
    ACTIVITY_DIGEST {
        string day PK
        datetime sentAt
    }
    CONTACT_REQUEST {
        string id PK
        string email
        string message
        datetime createdAt
        datetime slackSentAt "nullable"
    }
    NOTIFICATION {
        string id PK
        string userId FK
        enum type
        string groupKey
        string planId "nullable"
        string sessionId "nullable"
        int count
        json payload
        datetime readAt "nullable"
        datetime visibleAt
        datetime createdAt
        datetime updatedAt
    }
    POLICY_ACCEPTANCE {
        string id PK
        string userId FK
        string version
        enum source
        datetime acceptedAt
    }
```

Los tipos de columna de las enumeraciones están en el esquema (`UserRole`, `CycleType`, `CycleStatus`, `SessionStatus`, `MuscleGroup`, `Equipment`, etc.). Ver el esquema completo (Prisma) en `apps/api/prisma/schema.prisma`. El modelo de datos completo es propiedad de este PRD general; los PRDs hijos solo documentan **deltas** (campos o tablas nuevas) cuando aplica, no lo repiten — el detalle de por qué existe cada tabla nueva vive en su PRD hijo ([[PRD-Autenticacion]] para las de token, [[PRD-InvitacionAtletas]] para `AthleteInvitationToken`, [[PRD-CatalogoEjercicios]] para `MuscleGroup`/`isActive`).

Notas sobre campos agregados tras la definición de [[VISION]]:

- `User.weightUnit` (`kg` | `lb`, default `kg`): preferencia de visualización del usuario. Todo se **almacena internamente en kg**; la conversión ocurre en la capa de presentación.
- `User.emailVerifiedAt`: nulo hasta que el usuario confirma su email (obligatorio para login manual; no aplica a login con Google).
- `User.dataConsentAt` / `dataConsentVersion`: consentimiento explícito y **opcional** para el uso de los datos en analítica agregada/futura (ver [[VISION]], principio de consentimiento). Se captura en el registro y se puede retirar desde «Mi cuenta». Es distinto de la aceptación obligatoria de los Términos y la Política (`PolicyAcceptance`).
- `TrainingCycle.isTemplate` / `templateId` / `templateWeeks`: una **plantilla** es un ciclo sin atleta y con fechas de referencia fijas (`template-dates.ts`); el coach la guarda en su Biblioteca y la asigna a un atleta, lo que crea una copia con fechas reales (`templateId` apunta a la plantilla). No lleva rutinas dentro.
- `TrainingCycle.cycleType` (`microcycle` | `mesocycle` | `macrocycle`), `sessionsPerWeek` y `parentCycleId`: un macrociclo es solo un contenedor de planes; el resto define las filas del grid ([[PRD-RutinasYProgramacion]]).
- `TrainingSession.weekNumber` / `slotNumber` / `deletedAt`: la celda del grid y el borrado lógico («Quitar» y «Deshacer» de la pizarra); solo se destruye una sesión sin series ni cierre.
- `ExerciseLog` y `SessionFeedback` (append-only): una corrección es una fila nueva con `supersedesId`; `active` marca el dato vigente. Reemplazan el `ExerciseLog` de una sola fila del primer diseño. Ver [[PRD-EjecucionYSeguimiento]].
- `Routine` / `RoutineExercise`: la biblioteca de rutinas del coach; al asignar una rutina a una celda se copian como `SessionExercise` editables.
- `Exercise.equipment`: lista cerrada de implementos (`Equipment`); vacía en el catálogo global hasta que se revise.
- `RoutineExercise.note` / `SessionExercise.note`: nota del coach para el atleta, una por ejercicio (máx. 500 caracteres), copiada de la rutina a la sesión al asignarla y editable por sesión. Puede mencionar salud: nunca va en los avisos ([[SEGURIDAD]], R7).
- `Notification` (avisos de la campana) y `PolicyAcceptance` (aceptación versionada de Términos y Política): ver `docs/diseno/notificaciones` y [[PRD-PrivacidadYTerminos]].
- `User.isDemo`: cuentas ficticias de demostración, excluidas de métricas y resúmenes.
- `OAuthExchangeCode`: código de un solo uso del login con Google ([[PRD-Autenticacion]]). `ActivityDigest` y `ContactRequest`: resumen diario a Slack y mensajes del formulario de la landing ([[PRD-LandingContacto]]).
- `Exercise.createdBy`: nulo para el catálogo global (seed inicial), o el `id` del coach cuando es un ejercicio propio suyo (no visible para otros coaches).

## 7. Arquitectura técnica

Ver detalle completo en [`docs/ARCHITECTURE.md`](../ARCHITECTURE.md). Resumen:

- **Frontend web:** React 18 + TypeScript + Vite, con hojas de estilo CSS por área (`apps/web/src/styles`) y los tokens del Design System.
- **App móvil del atleta:** React Native 0.87 (CLI, iOS y Android) en `apps/mobile`; ver [[PRD-AppMovilAtleta]].
- **Backend:** Node.js + TypeScript + NestJS, arquitectura modular por dominio.
- **Base de datos:** PostgreSQL (relacional) + Prisma ORM.
- **Autenticación:** JWT (access + refresh token), OAuth 2.0 con Google (Apple pospuesto, ver [[PRD-Autenticacion]]), registro/login manual con email + contraseña (hash con bcrypt) y verificación de email obligatoria.
- **API:** REST. La referencia de rutas, guards y roles está en `docs/enlaces.md` y en la revisión de endpoints de `docs/SEGURIDAD.md` §3.5 (no hay Swagger).
- **Estructura:** Monorepo (npm workspaces) con `apps/web`, `apps/api`, `apps/mobile` y `packages/shared` (tipos y contratos compartidos).
- **Producción:** web en Vercel (`app.getcycles.app`), API en Render (`api.getcycles.app`), base en Supabase, correo con Resend, avisos a Slack, analítica de la web con PostHog (UE) y DNS en Cloudflare. Ver [[PLAN-Deploy]].

## 8. Requisitos no funcionales

- **Seguridad:** contraseñas hasheadas (bcrypt), tokens JWT de corta duración + refresh rotativo, validación de entrada en cada endpoint, protección CSRF/XSS estándar, rate limiting en endpoints de auth.
- **Privacidad:** los datos de entrenamiento y progreso físico son datos personales; un atleta solo es visible para los coaches con relación activa.
- **Responsive / mobile-first:** los atletas registrarán su progreso mayoritariamente desde el celular durante el entrenamiento.
- **Accesibilidad:** cumplir contraste y navegación por teclado (WCAG AA) como línea base.
- **Escalabilidad:** el modelo de datos y la API deben soportar, sin rediseño, que un coach tenga cientos de atletas.
- **Disponibilidad de datos:** exportable (al menos el catálogo de ejercicios y ciclos) para no generar lock-in.
- **Integridad para uso futuro en analítica:** los registros de ejecución (`ExerciseLog`) son append-only — no se editan destructivamente ni se resumen sin conservar el dato crudo; todos los timestamps se almacenan en UTC. Ver [[VISION]], sección 3.
- **Gobernanza de datos:** ningún dato de un atleta se usa para análisis agregado o cruzado entre atletas sin `dataConsentAt` registrado.

Estos son los NFR de plataforma. Un PRD hijo solo debe listar NFR **adicionales o más estrictos** que apliquen específicamente a su funcionalidad.

### 8.1 Reglas de seguridad (obligatorias para todo el proyecto)

Convenciones que ya sigue el código y que todo cambio (código, infraestructura, documentación, PRDs hijos) debe respetar. El detalle, los archivos sensibles y la auditoría viven en [`docs/SEGURIDAD.md`](../SEGURIDAD.md); si un cambio necesita romper una regla, primero se actualiza ese documento.

1. **Secretos (R1):** nunca en el repo, issues, PRs ni conversaciones; distintos por entorno y entre sí (JWT access ≠ refresh, ≥64 caracteres); API keys con permiso mínimo; nada secreto en variables `VITE_*`.
2. **Autenticación (R2):** bcrypt costo 12; access token de 15 min; refresh de 30 días rotativo, hasheado y con detección de reuso; tokens de un solo uso aleatorios, hasheados (SHA-256) y con vencimiento; cambiar la contraseña revoca las sesiones; login manual solo con email verificado.
3. **No revelar si una cuenta existe (R3)** en recuperación de contraseña y reenvío de verificación.
4. **Roles (R4):** coach o atleta, nunca ambos; el atleta no accede a datos de nadie hasta aceptar una invitación; cada endpoint declara su rol.
5. **Propiedad de los datos (R5):** además del rol, cada servicio verifica que el dato sea del usuario; el coach accede a un atleta solo con la relación activa; el atleta siempre a lo suyo.
6. **Validación (R6):** DTO con `class-validator` en todo endpoint; texto del usuario escapado antes de ir a HTML.
7. **Integridad y privacidad (R7):** registros de ejecución append-only, UTC, y sin análisis entre atletas sin consentimiento.
8. **Logs (R8):** nunca contraseñas, tokens ni enlaces con token en producción.
9. **Fallas externas (R9):** una falla de un servicio externo no revela información ni deja datos a medias.
10. **Frontend (R10):** sin `dangerouslySetInnerHTML` ni HTML armado con texto del usuario.
11. **Dependencias (R11):** `npm audit --omit=dev` antes de cada deploy; sin vulnerabilidades altas o críticas en producción sin una razón escrita.
12. **Proceso (R12):** todo entra por PR; los cambios que tocan autenticación, roles o propiedad dicen qué se probó para los casos prohibidos.

## 9. Métricas de éxito (MVP)

**Con la reforma** el foco pasa al deportista. Las candidatas son: cuántos terminan la encuesta, cuántos llegan a su primera sesión, cuántas sesiones planeadas hacen y cuántos siguen registrando en la cuarta semana. **El criterio de éxito todavía no está definido**: se decide con la prueba levantada.

Las del MVP original se conservan como referencia del uso con entrenador:


- % de sesiones planificadas que quedan con registro de ejecución (adherencia).
- Nº de ciclos creados por coach activo.
- Tiempo desde registro hasta la creación del primer ciclo (activación).
- Retención de atletas a 4 semanas.

## 10. Roadmap por fases

| Fase | Alcance | PRDs |
|---|---|---|
| **Fase 0 — Fundacional** | PRD, arquitectura, scaffolding del monorepo, modelo de datos base. | — |
| **Fase 1 — Auth & onboarding** | Registro/login manual + Google, verificación de email, invitación coach→atleta. | [[PRD-Autenticacion]] |
| **Fase 2 — Planificación** | Invitación de atletas; catálogo de ejercicios; rutinas y programación en grid (ciclos/sesiones). | [[PRD-InvitacionAtletas]], [[PRD-CatalogoEjercicios]], [[PRD-RutinasYProgramacion]] |
| **Fase 3 — Ejecución y seguimiento** | Registro de ejecución real (`ExerciseLog`, `SessionFeedback`), vista de progreso/adherencia para el coach. Hecha (v1). | [[PRD-EjecucionYSeguimiento]] |
| **Fase 3.5 — Piloto (actual)** | Deploy completo (dominio `getcycles.app`, Resend, Supabase, Render, Vercel, Google OAuth), **tanda 1 de seguridad**, **avisos de actividad del piloto** en Slack, landing, privacidad y términos, app iOS del atleta y herramientas para el coach (biblioteca, ejercicios propios, pizarra por ciclo). Termina con 2–3 coaches reales usando la app. | `docs/deploy/PLAN-Deploy.md`, `docs/PLAN-Seguridad.md` (tanda 1), [[PRD-AppMovilAtleta]], [[PRD-PrivacidadYTerminos]] |
| **Fase 4 — Evolución** | Multi-tenant (gimnasios/academias), métricas avanzadas, notificaciones push y Android publicado (la app iOS y los avisos dentro de la app ya existen). **Requisito para empezarla:** tanda 2 de seguridad (refresh token en cookie `httpOnly`, tests de autorización y CI). Los tokens de la app móvil en el Keychain ya están hechos. | *(pendiente)*, `docs/PLAN-Seguridad.md` (tanda 2) |

**Estado de la Fase 3.5 al 2026-11-01** (detalle en `docs/deploy/PLAN-Deploy.md`, `docs/PLAN-Seguridad.md`, `docs/PRUEBAS-PENDIENTES.md` y el control de tareas en Linear, proyecto Cyclesapp, donde cada épica tiene su prioridad):

- **En producción:** dominio, Resend, Supabase, API en Render, web en Vercel (`app.getcycles.app`, con cabeceras de seguridad), landing en `app.getcycles.app/` para quien no tiene sesión (la raíz `getcycles.app` y `www.` redirigen allí), avisos de actividad y resumen diario, y la **tanda 1 de seguridad completa** (1A a 1E, más S-13). Las páginas `/privacidad` y `/terminos` están publicadas (estáticas, en `apps/web/public`), con aceptación versionada.
- **Construido durante el piloto** (no estaba en el plan original): biblioteca de rutinas y plantillas de ciclo, ejercicios propios con implementos, pizarra del ciclo con ciclos plegables, calendario y vista semanal, avisos dentro de la app, onboarding documentado, correos rediseñados, y la **app iOS del atleta** ([[PRD-AppMovilAtleta]]).
- **Seguridad hecha desde el 2026-10-01:** Keychain en la app móvil (S-09), revisión de endpoints nuevos (`docs/SEGURIDAD.md` §3.5) y eliminar cuenta, exportar datos y retirar el consentimiento (CYC-107).
- **Pendiente para abrir el piloto:** el ensayo general con un coach de prueba y la apertura con el código del piloto (paso 7 del deploy), el monitor de `/health`, la decisión sobre publicar la app de Google, el buzón `privacidad@`, la prueba de la app en TestFlight y los compromisos de privacidad que dependen de personas ([[PRD-PrivacidadYTerminos]] §4).

### Reforma: deportistas que pueden sumar entrenadores

| Etapa | Alcance |
|---|---|
| 0. Documentos | Visión, PRD y marca |
| 1. Hablarle primero al deportista | Las dos opciones al crear la cuenta, textos de la web y página de inicio provisional |
| 2. El deportista entra solo | Cuenta en la app, encuesta e Inicio |
| 3. Tiene un plan | Comparación de modelos, coach de IA y plan |
| 4. Publicar | App Store, términos y página de inicio completa |
| 5. Unirse con un entrenador | Invitar en ambos sentidos, deshacer la unión y ver la actividad |
| 6. Después | Antes y después de entrenar, Logros y plan de pago |

La **tanda 3** de `docs/PLAN-Seguridad.md` (tiempos del login y append-only en la base) son mejoras sin fase fija: se hacen cuando haya espacio, antes de que crezca el volumen de datos.

### 10.1 Checklist de cierre de cada fase

Una fase (o un PR grande dentro de ella) no se da por terminada hasta verificar esta lista. Es la forma de no depender de la memoria: se revisa **siempre**, aunque la fase parezca no tocar el tema.

**Seguridad**
- [ ] El cambio respeta las reglas de §8.1.
- [ ] Cada endpoint nuevo tiene DTO, rol declarado y chequeo de propiedad, y se probaron los casos prohibidos: sin sesión, otro rol, otro dueño, relación inactiva.
- [ ] `npm audit --omit=dev` sin vulnerabilidades altas ni críticas; cada excepción se explica en el PR.
- [ ] Ningún secreto nuevo en el repo; las variables nuevas están en el `.env.example` que corresponda y en la lista de validación al arrancar.

**Producto y datos**
- [ ] Si cambió el modelo de datos: migración nueva (nunca editar una aplicada) y diagrama del modelo de datos actualizado.
- [ ] Si la funcionalidad cambia algo que la persona nota, trae su **ficha de novedad** en `packages/shared/src/novelties.ts` (popup de novedades, ver `docs/diseno/guia-novedades-bloques`) en el mismo PR; una mejora de una novedad ya publicada sube su `version`. Si no hay efecto visible, el PR dice «Sin novedad» y el motivo. También se copia la clave en `apps/api/src/common/novelties.ts` (una prueba las compara).

**Diseño y textos**
- [ ] Textos en español latino con "tú", sin voseo.
- [ ] Sin subtítulos grises bajo los títulos; colores y tipografía del Design System.

**Calidad y proceso**
- [ ] Typecheck y build de los workspaces tocados, sin errores.
- [ ] Probado a mano de punta a punta (y con tests automáticos cuando existan: tanda 2 de seguridad). Lo que quede sin probar se declara en el PR.
- [ ] Todo entra a `main` por PR, con una descripción de qué se probó y qué no.

## 11. Decisiones abiertas

Decisiones resueltas el 2026-12-17 (CYC-355):

- Cycles es para deportistas, que pueden sumar un entrenador sin depender de él.
- El entrenador conserva sus funciones y por ahora no recibe mejoras.
- La reforma incluye la web y la página de inicio.
- El entrenador no ve las molestias ni las lesiones de la encuesta. El dolor anotado al cerrar una sesión lo ve solo en las que él planificó.
- El deportista sin entrenador entrena con el plan de la IA. No se publica en la App Store sin él.

Pendientes de la reforma: el proveedor de IA y su presupuesto, el criterio de éxito, el plan de pago y los textos de marca para el deportista (ver [[esencia]]).


Decisiones resueltas el 2026-09-19:

- **Hosting/infraestructura:** **Supabase** (Postgres administrado). Se usa su base de datos administrada; el resto de servicios de auth/storage de Supabase no se usan porque ya hay auth propio implementado.
- **Proveedor de email transaccional:** **Resend**. Reemplaza el `MailService` de desarrollo (que solo loguea el link) en `apps/api/src/mail/mail.service.ts`.
- **Gestión de estado en frontend:** **React Query** (estado de servidor) + **Context** (estado de UI simple). No se suma Zustand por ahora.
- **Cumplimiento normativo específico:** mercado objetivo inicial **LATAM / España**; no se asume GDPR pleno de entrada. El consentimiento explícito (`dataConsentAt`) ya implementado es la base mínima suficiente para este alcance. Se reevalúa si se expande a UE/EE.UU.
- **Presupuesto de infraestructura:** tier gratuito / **<$25 USD/mes** para el MVP (cubierto por el free tier de Supabase + Resend).
- **Naming:** **"Cycles"** e **"InProgress Co."** quedan confirmados como nombres definitivos (se asume el riesgo de marca sin búsqueda previa).

Decisiones resueltas el 2026-09-22:

- **Hosting de la aplicación** (distinto de Supabase, que solo aloja la base de datos): **Vercel** para el frontend (`apps/web`, build de Vite servido como estático) y **Render** para la API (`apps/api`, proceso NestJS de larga duración). Falta configurar ambos servicios y las variables de entorno de producción (secrets de JWT, `DATABASE_URL` de Supabase, `RESEND_API_KEY`, credenciales de Google OAuth, CORS restringido al dominio de Vercel).

Pendiente:

- **Estrategia de versión de API:** por definir cuando exista consumo externo (móvil nativo, integraciones). Se deja deliberadamente sin decidir hasta que sea necesario.
