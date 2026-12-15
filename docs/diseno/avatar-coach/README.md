---
type: design
parent: "[[CYC-334]]"
status: en-aprobacion
tags: [diseno, avatar, coach-online, encuesta]
created: 2026-12-14
updated: 2026-12-14
---

# Avatar del coach online (CYC-353)

> Ficha de personalidad y catálogo de animaciones del avatar del coach online. **La personalidad está aprobada y la selección de animaciones está casi completa** (faltan la entrada y la espera). Las muestras en vivo están en [`muestras.html`](muestras.html).

## Contexto para retomar

- **Sesión responsable:** «Avatar del coach» (UI/UX). Se encarga solo del avatar: su personalidad, sus animaciones y este contexto.
- **Tarjeta:** CYC-353. La encuesta donde aparece el avatar es CYC-334. El nombre del coach sigue abierto en CYC-328.
- **Avatar actual:** el anillo de Cycles (dos arcos `#3080fc`, trazo 17 sobre un viewBox de 100) con ojos y sonrisa en `#1f2228`. Vive en el prototipo de CYC-334 (`docs/diseno/encuesta-deportista/prototipo-ilustrado.html`, función `mini` y constante `avatar`). Aparece junto a cada pregunta con un globo que contiene su frase.
- **Lo que hace hoy:** entra girando (E1), parpadea mientras espera (S1), salta y gira al elegir (P1) y pone cara de cuidado en molestia y lesión (C1).
- **Pedido de la usuaria (14-12-2026, chat de UI/UX):** «en lugar de decidir las animaciones, hagamos un listado de animaciones posibles, para el avatar, para esto generemos una sesion por separado que se encaragara solo del avatar , le dara personalidad y mantendra el contexto de este .» Antes pidió que el coach aparezca en cada pregunta con animaciones y mencionó Meshy.

### Decisiones

| Fecha | Qué | Estado |
|---|---|---|
| 14-12-2026 | Personalidad propuesta (esta ficha) | **Aprobada**: «me gusta la personalidad que tiene» |
| 14-12-2026 | Catálogo de 30 animaciones en 8 momentos | Pendiente de elección |
| 14-12-2026 | La usuaria pidió: «en la espera me gustaria que la animacion fuera como si tomara apuntes». Se agregaron S6 a S9 y P5 | Dirección dada; falta elegir la variante |
| 14-12-2026 | Selección de animaciones (frase abajo) | **Elegida**, salvo la entrada y la espera |
| 14-12-2026 | Pruebas en 3D con Meshy: «ademas me gustaria que hicieramos pruebas con meshy en 3d» | Pedidas; falta definir quién crea la cuenta y con qué plan |
| — | Avatar 2D o 3D | Sin decidir; depende de las pruebas con Meshy |
| — | Nombre del coach | Abierto en CYC-328, fuera de esta tarjeta |

## Selección de animaciones

Frase textual de la usuaria, 14-12-2026, chat de «Avatar del coach»: «en el elejir la opcion me gustaria que fuera el p1 pero que hiciera un guiño . en el avanzar que haga la media vuelta. en la lesion el c1 esta bien . en el perfil completo el giro y chispas. en la salida, que vuelva a ser logo . en los errores pensativo. ademas me gustaria que hicieramos pruebas con meshy en 3d . me gusta la personalidad que tiene .»

| Momento | Animación | Nota |
|---|---|---|
| Entrada | Por elegir (E1 a E4) | |
| Espera | Por elegir entre las de apuntes (S6 a S9) | Pidió que tome apuntes |
| Al elegir | P6 Salto, giro y guiño | Combinación nueva: P1 con un guiño |
| Al avanzar | A1 Media vuelta | |
| Molestia y lesión | C1 Cara de cuidado | |
| Perfil completo | F5 Vuelta con chispas | Interpretación de «el giro y chispas»: F1 con las chispas de F3. Pendiente de confirmar |
| Salidas | X3 Vuelve a ser logo | |
| Errores | R2 Pensativo | |

## Personalidad

### Carácter

Un entrenador de confianza que conoce el deporte y no presume. Pregunta para entender, no para evaluar. Tres rasgos:

- **Atento.** Reacciona a lo que eliges, no a un guion. Mira hacia las opciones mientras piensas y se queda quieto mientras escribes.
- **Sereno.** Tiene energía media. Celebra en pequeño durante la encuesta y guarda la celebración grande para el perfil completo.
- **Claro.** Una idea por frase, sin jerga ni tecnicismos.

### Tono

- Español latino neutro, con «tú». Sin voseo ni modismos de un país.
- Frases cortas, de menos de 90 caracteres, una por globo.
- Sin emojis, sin signos de exclamación repetidos y sin mayúsculas para enfatizar.
- Habla en primera persona («lo anoto», «te guardo el lugar»), porque es el coach quien escucha.

| Momento | Ejemplo de frase |
|---|---|
| Entrada | «Hola. Te haré preguntas cortas para armar tu fuerza alrededor de tu deporte.» |
| Espera larga | «Tómate tu tiempo.» |
| Al elegir | «Anotado.» |
| Al avanzar | «Ahora, tu semana.» |
| Molestia y lesión | «Cuéntame si algo te molesta. Así cuidamos esa zona en tu plan.» |
| Tras responder que sí hay molestia | «Gracias por contármelo. Lo tendré en cuenta.» |
| Perfil completo | «Listo. Ya tengo lo que necesito para tu plan.» |
| Salida a medias | «Te guardo el lugar. Sigue cuando quieras.» |
| Falta una respuesta | «Me falta esta respuesta para seguir.» |
| Sin conexión | «No pude guardar. Revisa tu conexión y lo intento de nuevo.» |

Las frases son ejemplos de tono. Los textos finales de la encuesta son de CYC-334.

### Cómo reacciona

La reacción depende del momento, en cuatro niveles:

| Nivel | Qué hace | Cuándo |
|---|---|---|
| 0 | Quieto, solo parpadea | Mientras la persona lee o escribe |
| 1 | Gesto de la cara: asentir, guiñar, cambiar de expresión | Al elegir en preguntas sensibles, al avisar un error |
| 2 | Movimiento corto del cuerpo: salto pequeño, media vuelta del anillo | Al elegir y al avanzar en las preguntas normales |
| 3 | Celebración: vuelta completa, salto doble | Solo al completar el perfil |

En molestia y lesión nunca pasa del nivel 1.

### Lo que nunca hace

- Celebrar una respuesta de dolor, molestia o lesión.
- Diagnosticar, decir que una molestia «no es nada» o recomendar tratamientos.
- Juzgar el nivel, la frecuencia o el objetivo de la persona, ni compararla con otras.
- Hablar de peso, de estética del cuerpo ni prometer resultados.
- Presionar para terminar («¡no te rindas!», cuentas regresivas).
- Moverse mientras la persona escribe, tapar texto o mover la pantalla.
- Usar rojo ni gestos de reproche en los errores.
- Comunicar algo solo con la animación: el globo siempre dice lo importante.

## Reglas de movimiento

- Las reacciones duran 600 ms o menos. Las de molestia y lesión pueden durar hasta 900 ms, porque van más lentas.
- Solo un movimiento a la vez. Una reacción interrumpe la espera y la espera vuelve al terminar.
- El anillo es el cuerpo: girarlo es energía y avance. Los ojos son la atención. La boca y las cejas son la emoción.
- **Reducir movimiento:** sin desplazamientos, giros ni cambios de tamaño. La expresión cambia al instante, sin transición, y el globo lleva el mensaje. La página de muestras indica la pose quieta de cada animación.
- Para lectores de pantalla, el avatar está oculto y el globo se lee como «Tu coach online: …».
- El sonido es opcional y empieza apagado, como en el prototipo.

## Catálogo de animaciones

Treinta y siete opciones en ocho momentos. Cada una se ve en vivo en [`muestras.html`](muestras.html), con su pose quieta.

| Momento | Opciones |
|---|---|
| Entrada | E1 Giro de llegada (actual), E2 Se dibuja, E3 Despierta, E4 Sube y saluda |
| Espera | S6 Toma apuntes, S7 Libreta al lado, S8 Lápiz en el aire, S9 Piensa y anota (las cuatro según tu pedido), S1 Parpadeo (actual), S2 Respira, S3 Mira las opciones, S4 Inclina la cabeza, S5 Giro lento |
| Al elegir una opción | P6 Salto, giro y guiño (elegida), P5 Lo anota (va con S6 o S9), P1 Salto y giro (actual), P2 Asiente, P3 Ojos felices, P4 Latido del anillo |
| Al avanzar | A1 Media vuelta, A2 Pasa a la siguiente, A3 Guiño, A4 Anillo de progreso |
| Molestia y lesión | C1 Cara de cuidado (actual), C2 Escucha, C3 Respira contigo, C4 Asiente despacio |
| Perfil completo | F5 Vuelta con chispas (elegida), F1 Vuelta y salto, F2 Anillo cerrado, F3 Chispas, F4 Salto doble |
| Salidas | X1 Te guardo el lugar, X2 Se despide, X3 Vuelve a ser logo |
| Errores | R1 Niega suave, R2 Pensativo, R3 Sin conexión, R4 Reintenta |

## 2D o 3D

**2D (lo actual).** Es el mismo dibujo del logo, pesa menos de 2 KB y se ve nítido en cualquier tamaño. Las 37 muestras están hechas así. En la app se puede animar con las librerías que ya usa React Native para SVG, o exportar a un formato de animación como Lottie o Rive.

**3D con Meshy.** La usuaria pidió probarlo el 14-12-2026. La guía de la prueba, con los datos del plan gratuito revisados ese día, está en [`meshy/README.md`](meshy/README.md). En resumen:

- El plan gratuito permite unos 10 modelos al mes, pero los deja públicos bajo CC BY 4.0. Por ser el logo de Cycles, eso hay que decidirlo antes de subirlo.
- La API requiere el plan Pro, que es de pago. Sin ella, las pruebas se hacen a mano en la web.
- El esqueleto automático solo sirve para humanoides y animales de cuatro patas. El avatar saldría quieto, y las animaciones se harían aparte.
- Un archivo 3D pesa mucho más que el SVG y la app necesitaría un visor 3D.

**Recomendación de esta sesión (pendiente de tu decisión):** usar el 2D en la prueba de concepto mientras se hacen las pruebas en 3D. No se ha usado Meshy ni se ha creado ninguna cuenta.
