---
type: prd
level: feature
parent: "[[PRD-General]]"
status: in-progress
phase: "Fase 2 — Planificación"
created: 2026-09-20
updated: 2026-12-17
tags: [prd, feature/invitacion-atletas]
related: ["[[PRD-Autenticacion]]"]
---

# PRD — Unión entre deportista y entrenador (invitación de atletas)

> Hijo de [[PRD-General]]. Fase: Fase 2 — Planificación.

> **Reforma del 17-12-2026 (CYC-355, CYC-356).** La invitación pasa a ser una unión opcional que cualquiera de los dos inicia. Las secciones 1 a 11 describen **lo que funciona hoy**, donde solo invita el entrenador. La sección 12 describe **lo que se va a construir**.

## 1. Resumen

Permite a un coach invitar a un atleta por email para vincularlo a su cuenta. El atleta completa su cuenta (nombre ya cargado por el coach + contraseña) a partir del link de invitación. El atleta también puede registrarse solo (CYC-187) y queda sin entrenador (ver [[PRD-General]], sección 4).

## 2. Problema / motivación

Sin relación coach-atleta no hay a quién asignarle ciclos de entrenamiento (Fase 2 depende de esto). Cubre la historia 2 del [[PRD-General]].

## 3. Alcance

### Dentro de alcance

- `POST /athletes/invite` (coach): crea la cuenta del atleta en estado incompleto (`role: athlete`, sin contraseña) + una relación `CoachAthlete` en `status: pending` + un token de invitación de un solo uso.
- `POST /athletes/invitations/accept` (público): el atleta define su contraseña con el token recibido; al aceptar, la cuenta queda verificada, la relación pasa a `status: active`, y se le devuelven tokens de sesión (queda logueado).
- `GET /athletes` (coach): lista los atletas del coach autenticado (todas las relaciones, con su `status`).
- Si el email invitado ya pertenece a un **atleta sin coach activo** (se registró solo, CYC-187), se crea la relación `pending` y el atleta acepta con el link del correo, sin cambiar su contraseña ni abrirle sesión (`POST /athletes/invitations/preview` dice si ya tiene cuenta). Si pertenece a un coach, un admin o un atleta con coach activo, la invitación se rechaza con un mensaje claro (409); la reasignación de coach sigue fuera de alcance (decisión del 2026-09-20).
- Envío del email de invitación reutiliza el `MailService` de desarrollo (loguea el link) — mismo approach que verificación de email / reset de contraseña, hasta que se implemente Resend (ver [[PRD-General]], sección 11).

### Fuera de alcance

- Terminar la relación coach-atleta (marcarla `inactive`) — funcionalidad separada, no bloquea esta pieza.
- Aceptar la invitación vinculando una cuenta de Google — requiere pasar el token de invitación a través del `state` del flujo OAuth; se pospone junto con la configuración real de credenciales de Google (ver [[PRD-Autenticacion]]). Por ahora la aceptación es solo manual (contraseña).
- Reenviar el link de invitación si expira o se pierde (análogo a `verify-email/resend`) — se agrega si hay demanda.
- Editar el nombre del atleta después de la invitación, o que el atleta lo edite al aceptar.
- Un atleta con más de una invitación `pending` simultánea de distintos coaches: no se previene ni se resuelve explícitamente; ambas conviven hasta que una se acepta (la otra queda huérfana, sin impacto funcional porque no se puede aceptar dos veces con el mismo usuario ya con contraseña).

## 4. Historias de usuario

1. Como **coach**, quiero invitar a un atleta por email, para vincularlo a mi cuenta. (Historia 2 del PRD general)
2. Como **atleta invitado**, quiero definir mi contraseña a partir del link de invitación, para activar mi cuenta y empezar a usarla.
3. Como **coach**, quiero ver la lista de mis atletas y el estado de cada relación (`pending`/`active`), para saber quién ya aceptó.

## 5. Modelo de datos (delta)

Nueva tabla (los enums `UserRole` y `CoachAthleteStatus` ya existían desde el scaffold inicial — `pending` ya anticipaba este flujo):

```prisma
model AthleteInvitationToken {
  id             String    @id @default(uuid())
  coachAthleteId String    @unique
  tokenHash      String    @unique
  expiresAt      DateTime
  usedAt         DateTime?
  createdAt      DateTime  @default(now())

  coachAthlete CoachAthlete @relation(fields: [coachAthleteId], references: [id])
}
```

`coachAthleteId` es `@unique`: una sola invitación activa por relación (re-invitar borra la anterior, igual que `EmailVerificationToken`).

## 6. Diseño de API (delta) — implementado en `apps/api/src/athletes`

- `POST /athletes/invite` (protegido, rol `coach`) — body `{ email, name }`. 409 si el email ya existe como cualquier usuario.
- `POST /athletes/invitations/accept` (público) — body `{ token, password }`. Devuelve `AuthTokens` (login automático). 401 si el token es inválido/expiró/ya se usó.
- `GET /athletes` (protegido, rol `coach`) — devuelve las relaciones del coach autenticado con datos básicos del atleta (`id`, `name`, `email`, `status` de la relación).

## 7. UI/UX

- En la Home del coach (`apps/web`, hoy un placeholder): formulario simple "Invitar atleta" (nombre + email) y una lista de atletas invitados con su estado.
- Pantalla pública `/accept-invitation?token=...`: formulario de una sola contraseña (+ confirmación) para activar la cuenta; al enviar, loguea automáticamente y redirige a la home del atleta (que hoy también es el mismo placeholder genérico).

## 8. Requisitos no funcionales específicos

- El token de invitación se guarda hasheado (igual que los demás tokens de un solo uso) y expira (7 días — más largo que la verificación de email porque depende de que un tercero, no el propio usuario, actúe).
- `POST /athletes/invite` debe validar que quien invita tiene `role: coach` (vía `RolesGuard`, ya scaffoldeado sin usar hasta ahora).

## 9. Dependencias

- Depende de: [[PRD-Autenticacion]] (login, JWT, `RolesGuard`).
- Relacionado con: futuros PRDs de ciclos/sesiones, que van a requerir una relación `CoachAthlete` con `status: active` para poder asignar un `TrainingCycle`.

## 10. Métricas de éxito

- % de invitaciones enviadas que terminan aceptadas.
- Tiempo entre invitación enviada y aceptación.

## 10.1 Invitación a TestFlight desde el registro (CYC-194, 2026-11-02)

El atleta que se **registra solo** (no el que acepta la invitación de un coach ni el que entra con Google) elige «¿Qué teléfono usas?». Con iPhone, la API lo agrega al grupo externo «Piloto» de TestFlight con el correo de su Apple ID (precargado con el de la cuenta, editable); con Android recibe un correo con el acceso web. Se invita **al verificar el correo de la cuenta**, nunca antes. Un fallo de Apple no bloquea el registro: queda `failed` y se reintenta con `POST /internal/testflight/retry`. Modelo: `User.phonePlatform` y tabla `BetaInvite` (correo único, estado, intentos). Operación, variables y creación de la llave: `docs/deploy/TESTFLIGHT-AUTOMATICO.md`. La política de privacidad sube a la versión 1.2.

## 11. Estado y decisiones abiertas

- Aceptación vía Google pospuesta (ver sección 3) — se retoma cuando se configuren credenciales reales de Google OAuth.
- Terminar la relación coach–atleta como acción del coach: pendiente, funcionalidad separada. Hoy la relación pasa a `inactive` solo cuando el coach elimina su cuenta ([[PRD-PrivacidadYTerminos]] §8).
- Reenvío de invitación expirada: pendiente, se agrega si hay demanda.

## 12. La unión con la reforma (por construir)

Validada el 17-12-2026. Se construye en la etapa 5 de la [estrategia de la reforma](../../reforma-deportistas/estrategia.md).

### Reglas

- El deportista usa Cycles sin entrenador. La unión es opcional.
- El entrenador crea su cuenta y usa Cycles por su lado.
- Cualquiera de los dos invita y el otro acepta. Sin el sí del deportista no hay unión.
- Aceptar es aceptarlo como entrenador: ve la actividad y puede planificar.
- El deportista puede deshacer la unión cuando quiera. El entrenador deja de ver de inmediato y el deportista conserva su historial.
- Un entrenador humano a la vez, además del coach de IA. Su plan y el de la IA pueden funcionar a la par, y el deportista decide si sigue con el de la IA.
- Las uniones que ya existen siguen activas.

### Qué ve el entrenador

| Actividad del deportista | La ve |
|---|---|
| Lo que entrena desde que se unen, con cualquier plan | Sí |
| Dolor anotado al cerrar una sesión | Solo en las sesiones que él planificó |
| Lo entrenado antes de unirse | No |
| Calendario deportivo | Sí, sin las notas |
| Deporte, días, objetivo y próximo evento | Sí |
| Molestias y lesiones de la encuesta | No, por ahora |

El deportista ve esta lista antes de unirse.

### Lo que cambia respecto de hoy

- Invitar desde la app del deportista. Hoy solo invita el entrenador.
- Terminar la relación. Hoy solo ocurre si el entrenador elimina su cuenta.
- Mostrar al entrenador la actividad de planes que no creó. Hoy ve solo sus ciclos.
- Guardar quién inició la unión. Es un cambio de base de datos: lleva su diagrama y su aprobación.

### Seguridad

- La respuesta al invitar no revela si un correo tiene cuenta.
- Se prueban los casos prohibidos: sin sesión, otro rol, otro dueño, unión pendiente y unión deshecha.

### Por resolver antes de construir

- Qué pasa al deshacer la unión con los equipos, los ciclos de equipo, los ciclos que planeó el entrenador y las invitaciones pendientes.
- Qué ve un entrenador que vuelve a unirse con alguien con quien ya estuvo.
