---
type: design
status: aprobado
tags: [diseno, registro, cuenta, deportista, ios]
created: 2026-12-14
updated: 2026-12-16
---

# Crear cuenta en la app (CYC-331)

> **Aprobado el 16-12-2026** por la usuaria en el chat de UI/UX: «apruebo del diseño inicial.» Respondió a «¿Apruebas Crear cuenta así?», después de ver la maqueta y el tablero de 8 vistas. Se construye como se mostró, sin ilustraciones adicionales.

- [Maqueta para tocar](prototipo.html). El selector bajo el teléfono simula los errores.
- [Tablero con las 8 vistas](tablero.html)

## Decisiones de la usuaria

| Fecha | Decisión | Frase textual |
|---|---|---|
| 14-12-2026 | Cuatro pantallas, nombre en el paso 3 y código de 6 dígitos | «Para crear cuenta: apruebo las cuatro pantallas como base, el nombre se pide en el paso 3 y el correo se verifica con un código de 6 dígitos.» |
| 16-12-2026 | Diseño final | «apruebo del diseño inicial.» |

## Pantallas

1. **Bienvenida:** «Crear cuenta» es la acción principal. «Ya tengo cuenta» abre el inicio de sesión existente.
2. **Crea tu cuenta:** Apple, Google o correo.
3. **Tus datos:** nombre, correo, contraseña y aceptación de edad, términos y privacidad.
4. **Revisa tu correo:** código de 6 dígitos, sin salir de la app. Se puede pegar o autocompletar. Al confirmar, comienza la encuesta (CYC-334).

## Cómo se comporta

- **Volver** conserva lo que la persona escribió.
- **En proceso:** el botón se desactiva y dice «Conectando…», «Creando cuenta…», «Verificando…» o «Enviando…».
- **Reenviar código** borra el código escrito.
- **Estilo:** fondo blanco, azul `#1865d6` en la acción principal, esquinas de 6 px, sin pastillas y con peso 600 como máximo.

| Caso | Mensaje |
|---|---|
| Sin conexión | No pudimos conectarnos. Inténtalo de nuevo. |
| Código incorrecto | El código es incorrecto. Revísalo e inténtalo de nuevo. |
| Código vencido | El código venció. Toca Reenviar código para recibir otro. |
| Código reenviado | Enviamos un código nuevo. Revisa tu correo. |

Los errores van en `#92311e` y los avisos de éxito en `#1e6b32`.

## Por definir

La maqueta no cubre estos casos. Hay que resolverlos antes de programarlos:

- Con Apple o Google no se pasa por «Tus datos». Falta decidir dónde se aceptan la edad, los términos y la privacidad, y qué pasa si el proveedor no entrega el nombre.
- Mensajes para un correo que ya tiene cuenta y para una contraseña que no cumple los requisitos.
- Cuánto dura el código, y cuántos intentos y reenvíos se permiten.

## Ficha de novedad propuesta

La usuaria todavía no la ha visto. Se publica en el mismo PR que las pantallas de la app. Nombre para el historial: «Crear cuenta en la app».

| Lámina | Título | Texto | Animación |
|---|---|---|---|
| 1 | Crea tu cuenta desde la app | Ya no necesitas salir de Cycles para registrarte. | Aparece la bienvenida y luego el botón «Crear cuenta» |
| 2 | Elige cómo entrar | Regístrate con Apple, Google o tu correo. | Los tres métodos aparecen en orden |
| 3 | Confirma con un código | Escribe los 6 dígitos que enviamos a tu correo. | Los dígitos aparecen en orden y se muestra la confirmación |

Con «Reducir movimiento», cada lámina muestra su estado final.
