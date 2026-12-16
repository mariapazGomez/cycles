# Entorno de test y paso a producción

CYC-333. Pedido el 10-12-2026: «me gustaria que generemos un entorno de test antes de asar a prod .»

**Test usa la misma base de datos que producción:** «no, es la misma que la original.», 10-12-2026.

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
  D -- "Escribes «pasa a producción»" --> E["El Revisor avanza la rama produccion"]
  E --> F["Producción se actualiza y el Revisor la comprueba"]
```

| | Test | Producción |
|---|---|---|
| Se actualiza | Con cada mezcla en `main` | Solo con tu orden |
| Base de datos | La misma | La misma |
| Quién entra (propuesta) | Solo cuentas de prueba | Todas |
| Correos e invitaciones | No envía nada | Reales |
| App en tu iPhone | «Cycles Test», se instala al lado de la otra | Cycles |

## Qué protege test y qué no

Con una sola base:

- **La app, la web y la API sí se prueban antes.** Un error en una pantalla o en una regla se ve en test sin llegar a la app que usan las personas.
- **Los cambios a la base no.** Al mezclar en `main`, el cambio se aplica a la base real, antes de que lo pruebes.
- **Lo que haga test queda en los datos reales.** Un error ahí puede alterarlos.

Por eso, medidas propuestas:

1. Un cambio en la base sigue las reglas de hoy **antes de mezclar**: diagrama, tu «apruebo», respaldo y tu «mezcla».
2. Solo se agregan tablas y columnas, para que producción siga funcionando con la versión anterior.
3. En test solo pueden registrarse y entrar cuentas de prueba, marcadas como demostración. Es una segunda puerta a los datos reales y necesita las mismas protecciones que producción.
4. Test no envía correos, avisos ni invitaciones, y no ejecuta tareas automáticas.
5. Respaldo diario.

## Quién hace qué

**Para armarlo, una vez**

| Parte | Responsable |
|---|---|
| Un modo de test en la API, porque hoy no arranca en la nube sin la clave de correo. Segundo servicio, web de test, cuentas de prueba y la guía | Web y API (CYC-333) |
| La app «Cycles Test», apuntando a test | App móvil (tarjeta nueva) |
| Cambiar producción para que publique desde `produccion` | Revisor, con tu orden |

**En cada cambio**

1. La sesión de código entrega un PR.
2. El Revisor lo mezcla y comprueba que test funciona.
3. Tú lo pruebas.
4. Con tu orden, el Revisor publica y comprueba producción.

## Lo que haces tú a mano

**Una vez**

1. Crear en Render el servicio de test y pegar allí las claves y la dirección de la base.
2. Crear en Vercel la web de test.
3. Crear en App Store Connect la app «Cycles Test».
4. Dar al Revisor la orden de cambiar producción.

**En cada cambio:** probar en test y, si te sirve, escribir «pasa a producción» en el chat del Revisor.

La guía paso a paso se entrega con CYC-333. Las direcciones y claves se pegan en cada servicio, nunca en un chat.

## Para tener en cuenta

- Lo que está en `main` sube junto. Si algo no está listo, se espera o llega apagado.
- Un arreglo urgente se puede publicar solo, sin llevar lo demás.
- Las reglas de `AGENTS.md` §6 tendrán que actualizarse: mezclar ya no publicará la web ni la API en producción, pero un cambio en la base sí llegará a ella.
- No revisé si un segundo servicio cabe en los planes gratuitos de Render y Vercel. Las compilaciones de iOS tienen un cupo de 25 horas al mes, y habrá dos apps.

## Configurar la API y la web de prueba

1. En Render crea un Blueprint independiente del mismo repositorio con la ruta `render.test.yaml`. Pega la conexión de la base compartida en el servicio nuevo. Genera dos secretos JWT nuevos, distintos entre sí y exclusivos de test, de al menos 64 caracteres cada uno. El servicio compila desde `main` sin ejecutar migraciones.
2. Agrega el dominio personalizado `api-test.getcycles.app` al servicio nuevo. Completa en DNS los registros que indique Render y espera el certificado.
3. En Vercel importa el repositorio como **proyecto nuevo**, con raíz `deploy/web-test`, acceso a los archivos fuera de esa raíz y rama `main`. Agrega `test.getcycles.app` y completa sus registros DNS. La compilación usa la API de prueba y ambos dominios permiten la cookie de sesión del navegador.
4. Abre la web de prueba e ingresa con las credenciales privadas de una cuenta de demostración existente, verificada y vinculada solo a otras cuentas ficticias. Si falta una cuenta de esas características, solicita su preparación al Revisor antes de probar. El registro público está cerrado.
5. Comprueba la renovación de la sesión al recargar la página. Para probar un cambio antes de publicarlo, espera a que el Revisor confirme el cambio de rama de producción de CYC-346.
