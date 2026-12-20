# Registro abierto en la app

Decidido el 10-12-2026: «si dejemoslo abierto para que puedan registrarse en la app.»

La decisión no activa nada todavía. Abrirlo en producción necesita tu orden.

## Hoy

- El registro está cerrado.
- La app no crea cuentas: envía a la web. La API rechaza crear una cuenta nueva desde la app con Apple o Google.
- La app llega por una invitación de TestFlight que se envía después de registrarse en la web.

## Lo que falta construir

| Parte | Responsable |
|---|---|
| Diseño de crear cuenta (CYC-331) | UI/UX |
| Crear la cuenta desde la app, con Apple, Google o correo | Web y API |
| Las pantallas | App móvil |

## Publicar en la App Store

Para registrarse en la app, la persona tiene que poder descargarla antes. Decidido el 10-12-2026: «la publicaremos en la appstore.»

Apple revisa la app antes de publicarla. Hay que preparar:

- La ficha de la tienda, con textos y capturas.
- La declaración de los datos que recoge, incluidos los de salud, y la política de privacidad.
- Una cuenta de prueba para quien la revisa.
- Eliminar la cuenta desde la app, que ya existe.

Conviene enviarla cuando estén la encuesta y el plan: a una app sin contenido para una cuenta nueva la pueden rechazar. El plazo de la revisión no depende de nosotros.

## Protecciones

**Ya existen**

- Un máximo de 5 registros por hora desde una misma conexión.
- Para entrar hay que confirmar el correo.
- Límite de intentos al iniciar sesión.
- Aceptar la política y declarar 18 años o más.
- Eliminar la cuenta desde la app, que Apple exige.

**Faltan, antes de abrirlo**

| Protección | Por qué | Responsable |
|---|---|---|
| Política de privacidad con los datos de salud y el proveedor de IA | Cualquier persona podrá dejar datos reales | Web y API redacta, tú apruebas |
| Un tope diario de cuentas nuevas, con aviso | El límite actual es por conexión. Con muchas conexiones se pueden crear miles de cuentas y enviar correos a terceros | Web y API |
| Una API que no se duerma. **Aprobado** el 10-12: «si.» | En el plan gratis se duerme a los 15 minutos, los límites vuelven a cero y la primera visita tarda cerca de 50 segundos. El plan pagado cuesta US$ 7 al mes, según la guía de publicación | Tú lo contratas en Render |
| Que se creen solo cuentas de deportista. **Aprobado** el 10-12: «si. ya no crearemos cuentas de coach por ahora.» | Hoy se pueden crear cuentas de coach en el registro web, con las invitaciones y con el código del piloto | Web y API |
| No revelar si un correo ya tiene cuenta | Hoy el registro responde «Ya existe una cuenta con este email.» | Web y API |
| Borrar las cuentas que nunca confirman su correo | Se acumulan datos de personas que no entraron | Web y API |
| Respaldo diario de la base | Hoy es semanal | Revisor |

**Antes de generar planes con IA:** un máximo de planes por persona y un tope de gasto al mes, porque cada cuenta nueva tiene un costo.

No revisé cuántos correos al día permite el plan actual de envío.

## Cuándo abrirlo

**Recomendación:** probarlo en test desde la etapa 1, y abrirlo en producción cuando estén la encuesta y el plan, justo antes de enviar la app a Apple. Las cuentas creadas antes de que exista la encuesta no la harían, y llegarían a una app sin plan.

## Datos de las protecciones

```mermaid
erDiagram
  RegistrationDay {
    date localDate PK
    int registrations
    datetime alertSentAt "Opcional"
  }
  User {
    string id PK
    datetime emailVerifiedAt "Existente"
    datetime unconfirmedExpiresAt "Opcional"
  }
```
