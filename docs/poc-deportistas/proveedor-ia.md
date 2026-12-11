# Proveedor de IA

Datos de partida para el benchmark (CYC-344) y la decisión (CYC-329). Precios y condiciones revisados en las páginas oficiales en diciembre de 2026.

La IA se usa para una sola cosa: armar el plan.

## Estado

**Sin decidir.** Primero se comparan varios modelos: «por ahora no lo haremos, primero tenemos que hacer un benchmark con diferentes modelos.», 10-12-2026. El benchmark todavía no se planifica: «no aun no .», ese mismo día.

## Costo por plan

Estimación, no medición. Supone 6.000 tokens de entrada y 5.000 de salida por plan, y 150 planes al mes.

| Modelo | Proveedor | Por millón de tokens (entrada / salida) | Por plan | Al mes |
|---|---|---|---|---|
| Claude Opus 5.5 | Anthropic | US$ 4 / 20 | US$ 0,12 | US$ 18,60 |
| Gemini 3.1 Pro (versión preliminar) | Google | US$ 2 / 12 | US$ 0,07 | US$ 10,80 |
| Claude Sonnet 5.5 | Anthropic | US$ 2 / 10 | US$ 0,06 | US$ 9,30 |
| Gemini 3.8 Flash (precio desde 2027) | Google | US$ 1,50 / 7,50 | US$ 0,05 | US$ 7,00 |
| GPT-6.1 Terra | OpenAI | US$ 1 / 5 | US$ 0,03 | US$ 4,65 |
| Claude Haiku 5.5 | Anthropic | US$ 0,10 / 0,50 | US$ 0,003 | US$ 0,47 |
| GPT-6 Luna | OpenAI | US$ 0,10 / 0,50 | US$ 0,003 | US$ 0,47 |

A este tamaño, la diferencia entre los modelos intermedios es de pocos dólares al mes. Lo que debería decidir es la calidad y el cuidado de los datos.

## Dónde quedan los datos

Se enviarían datos de salud, sin nombre ni correo.

| | Anthropic | OpenAI | Google (plan pagado) |
|---|---|---|---|
| ¿Entrena con lo que envías? | No, salvo permiso expreso | No, por defecto | No lo usa para mejorar sus productos |
| Cuánto los guarda | Hasta 30 días. Si un contenido se marca por infringir sus reglas, hasta 2 años | Registros contra abusos hasta 30 días | «Un período limitado», sin plazo |
| Dónde | Almacenamiento en Estados Unidos. Procesamiento global, o solo en Estados Unidos con 10 % de recargo | Permite elegir región hablando con ventas, con 10 % de recargo | Cualquier país donde tenga instalaciones |
| Sin guardar nada | Se puede pedir | Requiere aprobación | No lo revisé |

## Qué podría comparar el benchmark

No se ha ejecutado y la calidad de los planes no está medida. Propuesta:

1. Seis perfiles inventados, con deportes, niveles y molestias distintas.
2. Cada uno se genera con los modelos que se elijan. Con tres cuesta menos de US$ 2.
3. Revisas los planes sin saber qué modelo hizo cada uno.
4. Se cuenta además cuántos cumplen las [reglas de validación](perfil-y-datos.md#cómo-recibe-el-perfil-el-coach-de-ia) al primer intento, cuánto tardan y cuánto cuestan.

## Presupuesto

Sin decidir. Como referencia para cuando lo definas:

- Con 150 planes al mes, los modelos intermedios cuestan menos de US$ 11. Un tope de US$ 20 deja margen.
- Al alcanzar el tope no se crean planes nuevos. Los planes existentes y los ajustes por reglas siguen funcionando.
- Conviene limitar los planes por persona, por ejemplo a 5 al mes.

Las claves de cada proveedor las cargas tú. Nunca van en el chat, en Linear ni en el repositorio.

## Antes de usar datos de personas reales

- La política de privacidad debe nombrar al proveedor, qué se envía y a qué país. La persona lo acepta antes.
- Las reglas de Anthropic tratan como uso de alto riesgo el diagnóstico, el tratamiento y la interpretación de síntomas, y exigen que lo revise un profesional. El contenido de ejercicio y bienestar no entra ahí. El coach no debe diagnosticar, y hay que definir cuándo recomienda ver a un profesional, sobre todo con «volver de una lesión».
- Las condiciones de Google prohíben usar su API para dar consejo médico.
- En Chile, la ley 21.719 de datos personales iba a regir desde el 1 de diciembre de 2026. El Congreso aprobó aplazarla al 15 de octubre de 2027, pero no confirmé que ese cambio esté publicado. Necesita revisión legal.

## Fuentes

- Anthropic: [precios](https://platform.claude.com/docs/en/about-claude/pricing), [retención en la API](https://platform.claude.com/docs/en/manage-claude/api-and-data-retention), [plazo de almacenamiento](https://privacy.claude.com/en/articles/7996866-how-long-do-you-store-my-organization-s-data), [ubicación de los datos](https://platform.claude.com/docs/en/manage-claude/data-residency) y [política de uso](https://www.anthropic.com/legal/aup)
- OpenAI: [precios](https://developers.openai.com/api/docs/pricing), [tus datos](https://developers.openai.com/api/docs/guides/your-data) y [ubicación de los datos](https://developers.openai.com/api/docs/guides/data-residency)
- Google: [precios](https://aistudio.google.com/docs/pricing) y [condiciones](https://aistudio.google.com/docs/terms)
- Ley 21.719: [aplazamiento aprobado](https://www.bezal.cl/blog/congreso-despacha-postergacion-ley-21719) y [propuesta del gobierno](https://www.economia.gob.cl/2026/09/01/gobierno-propone-ampliar-plazo-para-implementar-nueva-ley-de-proteccion-de-datos-y-institucionalidad.htm)
