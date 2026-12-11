# Entorno de test y paso a producción

CYC-333. Pedido el 10-12-2026: «me gustaria que generemos un entorno de test antes de asar a prod .»

**Estado: propuesta.**

## Hoy

Mezclar en `main` publica la web y la API de inmediato, aplica los cambios a la base de datos e inicia una compilación de iOS. No hay dónde probar antes.

## Cómo sería

Todo se sigue mezclando en `main`. Lo que cambia: `main` publica en **test**, y producción publica desde una rama nueva, `produccion`, que solo avanza con tu orden.

```mermaid
flowchart TD
  A["Una sesión de código abre un PR"] --> B["El Revisor lo mezcla en main"]
  B --> C["Test se actualiza solo"]
  C --> D{"Lo pruebas en test"}
  D -- "Algo falla" --> A
  D -- "Escribes «pasa a producción»" --> E["El Revisor respalda la base"]
  E --> F["El Revisor avanza la rama produccion"]
  F --> G["Producción se actualiza y el Revisor la comprueba"]
```

| | Test | Producción |
|---|---|---|
| Se actualiza | Con cada mezcla en `main` | Solo con tu orden |
| Base de datos | Propia, con datos inventados (por decidir) | La actual |
| Correos e invitaciones | No envía nada real | Reales |
| App en tu iPhone | «Cycles Test», se instala al lado de la otra | Cycles |

## La base de datos de test

**Por decidir.** Antes pediste «usemos la misma base de datos».

**Recomendación:** que test tenga su propia base con datos inventados, y que producción siga con la actual. Con una sola base, un cambio en la base probado en test ya estaría en producción, y las pruebas tocarían datos de personas reales. Test no cumpliría su función.

## Quién hace qué

**Para armarlo, una vez**

| Parte | Responsable |
|---|---|
| Un modo de test en la API, porque hoy no arranca en la nube sin la clave de correo. Segundo servicio, web de test, datos inventados y la guía | Web y API (CYC-333) |
| La app «Cycles Test», apuntando a test | App móvil (tarjeta nueva) |
| Cambiar producción para que publique desde `produccion` | Revisor, con tu orden |

**En cada cambio**

1. La sesión de código entrega un PR.
2. El Revisor lo mezcla y comprueba que test funciona.
3. Tú lo pruebas.
4. Con tu orden, el Revisor respalda la base, publica y comprueba producción.

## Lo que haces tú a mano

**Una vez**

1. Crear la base de datos de test en Supabase.
2. Crear en Render el servicio de test y pegar allí la dirección de esa base y las claves.
3. Crear en Vercel la web de test.
4. Crear en App Store Connect la app «Cycles Test».
5. Dar al Revisor la orden de cambiar producción.

**En cada cambio:** probar en test y, si te sirve, escribir «pasa a producción» en el chat del Revisor.

La guía paso a paso se entrega con CYC-333. Las direcciones y claves se pegan en cada servicio, nunca en un chat.

## Para tener en cuenta

- Lo que está en `main` sube junto. Si algo no está listo, se espera o llega apagado.
- Un arreglo urgente se puede publicar solo, sin llevar lo demás.
- Los cambios en la base llegan primero a test. El respaldo se hace justo antes de publicar en producción.
- Las reglas de `AGENTS.md` §6 tendrán que actualizarse: mezclar ya no publicará en producción.
- No revisé si un segundo entorno cabe en los planes gratuitos de Supabase, Render y Vercel. Las compilaciones de iOS tienen un cupo de 25 horas al mes, y habrá dos apps.
