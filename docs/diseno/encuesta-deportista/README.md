---
type: design
status: aprobado
tags: [diseno, encuesta, deportista, coach-online, ios]
created: 2026-12-04
updated: 2026-12-15
---

# Encuesta del deportista (CYC-334)

> **Aprobada el 15-12-2026** por la usuaria en el chat de UI/UX: «si apruebo». Vio el prototipo y el tablero de 26 vistas, con las cinco propuestas que se listan abajo.

- [Prototipo para tocar](prototipo-ilustrado.html)
- [Tablero con las 26 vistas](tablero-ilustrado.html) y su [imagen](tablero-ilustrado.png)
- [Personalidad y animaciones del coach](../avatar-coach/README.md) (CYC-353)

## Decisiones de la usuaria

| Fecha | Decisión | Frase textual |
|---|---|---|
| 4-12-2026 | Una pregunta por vista, con animaciones e íconos | «incluiremos animaciones e incluiremos iconos para las opciones cuando sea necesario» |
| 14-12-2026 | Seis deportes: fútbol, running, triatlón, ciclismo, vóleibol y básquetbol, más «Otro deporte» | «me gustaria que aparezcan 6 no 4, agrega voleiball y basketball. y cambia el tenis por triatlon» |
| 14-12-2026 | Se mantiene la pregunta de cuántas veces practica por semana | «no , es util saber eso» |
| 14-12-2026 | El coach aparece en cada pregunta, animado | «me gustaria que apareciera y que tuviera animaciones» |
| 14-12-2026 | Se mantiene «Con mi coach» | «si» |
| 15-12-2026 | «Otro deporte» pide el nombre | «otro deporte queda con pedir el nombre» |
| 15-12-2026 | La persona puede ponerle nombre a su coach | «abramos que se pueda nombrar el coach» |
| 15-12-2026 | Se usa el estilo del prototipo, no el de la app actual | «conservermos el del prototipo» |

Con el «si apruebo» del 15-12-2026 quedaron aprobadas también estas propuestas:

1. En molestia y lesión, el coach anota sin inclinarse.
2. Con molestia actual o lesión en el último año aparece un aviso para consultar a un profesional. No bloquea la encuesta.
3. Quien entrena con un coach humano hace la encuesta completa. Su coach no ve las respuestas sobre molestias y lesiones.
4. Quien no practica un deporte puede unirse a una lista de espera.
5. El perfil se encuentra en el menú de la foto, junto a «Mi cuenta».

## Cómo se comporta

- **Orden:** inicio, nombre del coach, deporte, evento, objetivo, fuerza, molestia, lesión, aviso si corresponde y perfil.
- **Continuar** se activa al responder. Ninguna opción avanza sola.
- **Nombre del coach:** opcional, hasta 20 caracteres. Aparece en sus globos y se cambia desde «Corregir algo». Sin nombre, se presenta como «tu coach».
- **Retomar:** al volver, la encuesta sigue en la misma pregunta.
- **Corregir:** si el cambio abre una pregunta nueva, se pide antes de volver al perfil. Si agrega una molestia o lesión, vuelve a aparecer el aviso.
- **Confirmar** agrega los días de práctica al calendario.
- **Estilo:** fondo blanco, azul `#1a66dd` para acciones y selección, esquinas de 6 px, sin pastillas y con peso 600 como máximo.
- **Animaciones del coach:** la selección de CYC-353. Mientras la persona escribe, el coach se queda quieto. En molestia y lesión tampoco hace la media vuelta.
- **Reducir movimiento:** todo aparece en su estado final, sin desplazamientos.
- **Sonido:** empieza apagado. La app respeta el interruptor de silencio y acompaña la selección con una vibración leve.

## Diferencias con el catálogo de CYC-336

`packages/shared/src/athlete-survey.ts` entró a `main` antes de esta aprobación. Hay que resolver esto antes de programar las pantallas:

| Tema | Diseño aprobado | Catálogo en `main` |
|---|---|---|
| Deportes | Los seis de arriba y «Otro deporte» | Fútbol, básquetbol, tenis, running y otro |
| Evento | Nombre y fecha de inicio | Además, tipo de evento y fecha de término |
| Orden | El evento va antes del objetivo | El objetivo va antes del evento |
| Zona de la molestia | Una zona entre siete, sin lado | Varias zonas entre dieciséis, con lado |
| Textos libres | Hasta 40 (nombres) y 180 caracteres (detalles) | Hasta 60 caracteres |
| Frases del coach y textos | Los del prototipo | Otros textos |
| Nombre del coach | Opcional, hasta 20 caracteres | No existe |

## Por definir

- Pantallas de error. La animación aprobada para ellas es «Pensativo» (R2 de CYC-353).
- Con un coach humano, algunas frases todavía hablan de adaptar el plan, como «Así adapto la exigencia de tu fuerza». Falta revisarlas.

## Ficha de novedad propuesta

Se publica en el mismo PR que las pantallas de la app. Nombre para el historial: «Encuesta del deportista».

| Lámina | Título | Texto | Animación |
|---|---|---|---|
| 1 | Conoce a tu coach | Ponle un nombre y responde una pregunta a la vez. Si sales, sigues donde quedaste. | El anillo gira, aparece la cara y se escribe un nombre |
| 2 | Cuéntale cómo es tu semana | Elige tu deporte y marca los días que practicas. Se agregan a tu calendario. | Se elige un deporte y se encienden tres días |
| 3 | Tu perfil, siempre a mano | Encuéntralo en el menú de tu foto, junto a «Mi cuenta». | Se abre el menú y se marca el perfil |

Con «Reducir movimiento», cada lámina muestra su estado final.
