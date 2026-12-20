# Ciclos en iOS

Diseño aprobado el 20 de diciembre de 2026.

[Prototipo interactivo](prototipo.html) · [Calendario](calendario.png) · [Detalle del día](detalle-dia.png)

## Dirección confirmada

La usuaria pidió un calendario simple tomando como referencia Calendario de Apple. Tras revisar la segunda propuesta, escribió «si , esto se acerca mas, me gustaria que agreguemos que si hay un evento, un partido o algo ese dia si aparezca el icono del evento en lugar de la linea. ademas genera el diseño real que ira en la app siguendo los lineamientos que estan en la vista del inicio .»

La aprobación final de la usuaria en el chat de UI/UX fue «perfecto», el 20 de diciembre de 2026.

La usuaria vio la maqueta interactiva final, con las barras de los entrenamientos realizados, los íconos de eventos y partidos, el detalle del día y el lenguaje de Inicio. El mensaje de entrega señaló los días 18 y 27 como ejemplos para explorar. La aprobación corresponde al diseño presentado en esta ficha.

## Calendario

- El mes es el contenido principal. Se navega con las flechas y se vuelve a la fecha actual con Hoy.
- Cada entrenamiento completado aparece como una barra horizontal en su fecha. El color representa su ciclo. Los entrenamientos pendientes no generan barras.
- Los eventos programados aparecen con su ícono propio, incluidos los futuros. Se reutilizan los glifos existentes de la app y sus categorías de eventos.
- La práctica deportiva se distingue por deporte. El partido usa la copa, como el tipo de partido existente. Un viaje usa el equipaje.
- Un día con evento y entrenamiento completado muestra ambos, con el ícono arriba y las barras debajo. El 18 de diciembre muestra una práctica de fútbol y dos sesiones completadas.
- Los íconos usan las familias existentes en Inicio. Deporte tiene fondo naranja claro y pictograma oscuro, partido fondo oscuro y pictograma blanco, y viaje fondo gris.
- Se muestran hasta dos íconos y tres barras por celda. Si hay más, aparece la cantidad adicional. La hoja del día lista todos los elementos. Las etiquetas accesibles de cada fecha también nombran las actividades.
- Hoy tiene borde azul cuando otra fecha está seleccionada. La fecha elegida tiene fondo azul.

## Detalle del día

Tocar una fecha abre una hoja inferior con el nombre de cada entrenamiento realizado y cada evento, su estado u hora, y su marca correspondiente.

Tocar un elemento abre una representación de su detalle. Las fechas, nombres, colores, duración y esfuerzo de la maqueta son datos ficticios. La navegación a las pantallas reales de sesión, edición de eventos y creación de actividades queda para la implementación.

En una cuenta sin ciclo, los eventos personales siguen apareciendo. El estado sin actividades muestra el mes sin marcas. Carga y error tienen su mensaje y el error permite reintentar.

## Lenguaje de Inicio

Se tomó como fuente docs/diseno/inicio/prototipo.html de origin/main, consultado el 20 de diciembre.

Se reutilizan el fondo #eef3fc, azul #1a66dd, paneles blancos con radio de 16 px y sombra leve, tipografía del sistema, título de 27 px y navegación flotante con Ciclos, Inicio y Logros. Las fechas seleccionadas conservan el tratamiento azul de Inicio.

Esta adaptación sigue la indicación expresa de mantener el lenguaje de Inicio para esta vista.

## Novedades

El 20 de diciembre, la usuaria indicó «por ahora no inlcuyamos las novedades, ya que aun no tenemos usuarios activos .» Esta entrega sigue esa decisión.

## Validación

Se revisó el renderizado sin errores de consola y se verificaron las marcas de entrenamientos realizados, los íconos, el día combinado, un partido futuro, la cuenta sin ciclo, el cambio de mes, Hoy y la recuperación del error. También se comprobó el ancho en 375 y 390 px.

Queda pendiente la validación en iPhone físico con VoiceOver y tamaño de texto ampliado durante la implementación.
