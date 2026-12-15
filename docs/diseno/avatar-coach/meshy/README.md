# Pruebas del avatar en 3D con Meshy (CYC-353)

> Guía para una prueba que se hace a mano en la web de Meshy. La pidió la usuaria el 14-12-2026: «ademas me gustaria que hicieramos pruebas con meshy en 3d». **No ha empezado:** falta que decida quién crea la cuenta, con qué plan y si acepta la licencia del plan gratuito.

## Lo que hay que saber antes (revisado el 14-12-2026)

Fuentes: meshy.ai/pricing, meshy.ai/terms-of-use y docs.meshy.ai.

- **Plan gratuito:** 100 créditos al mes, hasta 10 modelos y 10 descargas al mes. Incluye Image to 3D y Text to 3D. No incluye la versión que usa varias imágenes a la vez.
- **Licencia del plan gratuito:** los modelos quedan bajo CC BY 4.0. Cualquiera puede reutilizarlos dando crédito a Meshy. No hay opción privada, y Meshy puede usar el contenido para entrenar sus modelos salvo que se pida lo contrario por correo. **Como el avatar es el logo de Cycles, esto significa publicar una versión 3D del logo con licencia abierta.** Los planes de pago dejan los modelos privados y de propiedad del cliente.
- **API:** no está en el plan gratuito. Se necesita el plan Pro, que es de pago. Sin API, esta sesión no puede generar los modelos; los hace a mano quien tenga la cuenta.
- **Esqueleto y animación automática:** solo funcionan con personajes humanoides o animales de cuatro patas. El anillo con cara no califica, así que **Meshy daría un modelo 3D quieto.** Las animaciones elegidas (P6, A1, C1, F5, X3 y R2) habría que hacerlas aparte, en un programa 3D o con código.

## Qué probar

Dos imágenes de referencia, ambas en esta carpeta:

| Archivo | Qué es | Por qué |
|---|---|---|
| `avatar-frente.png` | El avatar tal como es hoy | Ver cómo interpreta Meshy la cara flotando dentro del anillo |
| `avatar-con-disco.png` | El mismo avatar con un disco celeste detrás de la cara | En 3D la cara necesita una superficie donde apoyarse; esta variante se la da |

Texto para Text to 3D, si se quiere comparar sin imagen:

> Cute minimal 3D mascot. A thick glossy blue (#3080fc) ring made of two separate curved arcs with rounded ends, forming an almost complete circle with two small gaps. Inside the ring, a light blue disc with a simple friendly face: two round black eyes and a small black smile. Soft matte plastic, flat colors, front view, white background.

## Pasos

1. Quien decida la usuaria crea la cuenta en meshy.ai con el plan elegido. Esta sesión no crea cuentas.
2. En Image to 3D, sube `avatar-frente.png` y genera. Repite con `avatar-con-disco.png`.
3. Si sobran créditos, prueba el texto de arriba en Text to 3D.
4. Descarga cada resultado en GLB (cuenta para el límite de 10 descargas).
5. Guarda los GLB y capturas de pantalla en `docs/diseno/avatar-coach/meshy/resultados/`, o entrégaselos a esta sesión.

## Cómo se evalúa

Esta sesión compara cada modelo con el avatar 2D en cuatro puntos:

- **Parecido con el logo:** los dos arcos, sus espacios y el azul `#3080fc`.
- **Lectura a 48 px**, el tamaño junto a la pregunta.
- **Peso del archivo GLB** comparado con los menos de 2 KB del SVG.
- **Si se pueden animar** las seis animaciones elegidas sin esqueleto.

Con eso se decide entre 2D y 3D. La decisión es de la usuaria.
