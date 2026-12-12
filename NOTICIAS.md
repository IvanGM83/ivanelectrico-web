# Noticia diaria de ivanelectrico.com — procedimiento

Cada ejecución publica **una** noticia: la más viral del momento sobre **Tesla o movilidad eléctrica**, con portada propia. Español de España.

## 1. Elegir la noticia

1. Lee los títulos ya publicados en `src/content/noticias/` y `src/content/publicaciones/`: no se repite un tema salvo que haya un hecho nuevo (se cita como actualización).
2. Busca lo publicado en las **últimas 24 h** (si no hay nada sólido, hasta 48 h) sobre: Tesla (producto, FSD/Assisted Driving en Europa, software, precios, ventas, Supercharger), coche eléctrico en España y Europa (ayudas, matriculaciones, recarga, normativa, nuevos modelos), conducción autónoma (Waymo, robotaxis, DGT, UE) y nuevas tecnologías (baterías, carga).
3. **Viralidad**, en este orden: número de medios distintos que la cubren en 24 h · conversación en X, Reddit (r/teslamotors, r/electricvehicles, r/SpainEV) y YouTube · presencia en Google News España. A igualdad, gana la que más afecta a un conductor en España.
4. Descarta rumores sin fuente primaria o con un solo medio, contenido de pago y notas de prensa sin hecho noticioso.
5. **Variedad:** la web no es solo de Tesla. Mira las categorías de las 3 últimas noticias: si dos o más son de Tesla, prioriza movilidad eléctrica general (Mercado, Ayudas, Recarga, Conducción autónoma, Tecnología) siempre que haya una candidata con viralidad comparable.
6. Si nada pasa el filtro, **no se publica** y se informa del motivo. No hay calendario que cumplir.

## 2. Verificar

- Mínimo **dos fuentes independientes**, y la primaria siempre que exista (BOE, ministerio, DGT, UE, RDW, Tesla, ANFAC, comunicado oficial).
- Cada cifra, fecha y precio en el texto debe aparecer en una fuente enlazada. Lo calculado se marca `[estimación]`.
- Ayudas, impuestos, normativa y seguros: se informa y se cita; no se aconseja. Termina con la indicación de confirmar en la fuente oficial (ya la añade la plantilla).

## 3. Redactar

Archivo `src/content/noticias/AAAA-MM-DD-slug-corto.md` (slug en minúsculas, sin tildes, guiones):

```markdown
---
titulo: "Titular claro con la palabra clave al principio (≤ 75 caracteres)"
resumen: "Dos frases: qué ha pasado y por qué importa en España."
fecha: AAAA-MM-DD
categoria: Tesla | Ayudas | Mercado | Conducción autónoma | Recarga | Tecnología
imagen: /img/noticias/AAAA-MM-DD-slug-corto.jpg
imagenAlt: "<titular>. <escena de la foto> (imagen generada con IA)"
video: ID_YOUTUBE   # solo si hay un vídeo del canal sobre el tema (src/data/videos.json o el feed)
claves:
  - "3 a 5 claves con los datos principales"
fuentes:
  - { nombre: "Medio u organismo: título (DD/MM/AAAA)", url: "https://..." }
---

Cuerpo de 250 a 450 palabras con subtítulos `##`:
qué ha pasado · contexto · qué cambia para un conductor en España · qué falta por saber.
```

- Todo con palabras propias: nada de copiar párrafos; como mucho una cita textual de menos de 15 palabras por fuente.
- Tono informativo y directo. No atribuir opiniones a Iván. Si hay valoración, que sea del medio o de PULSE y quede claro.
- Sin fotos de prensa ni imágenes de terceros: la única imagen es la portada, con fondo generado con IA (sección 4).
- Enlaza, si existe, una publicación relacionada de `/publicaciones/`.

## 4. Portada (obligatoria)

Cada portada lleva una **foto de fondo realista y relacionada con la noticia**, generada con el conector Magnific. PULSE ya no sale en las portadas nuevas.

1. **Fondo.** Llama a `magnific_start` y después a `images_generate` con `aspectRatio: "16:9"` y un prompt en español así:
   «Fotografía realista de <escena concreta de la noticia>. <Luz y lugar>. Encuadre panorámico con el motivo principal en el tercio derecho y el lado izquierdo despejado y más oscuro. Sin texto, sin logotipos legibles, sin personas reconocibles.»
   - La escena tiene que ver con la noticia: el modelo o vehículo del que se habla, un Supercharger, una fábrica, una carretera española, un salpicadero con la pantalla, un robotaxi en una ciudad…
   - Varía escena, luz y lugar respecto a las últimas portadas (mira `public/img/noticias/`). Que no se repita el mismo coche en la misma carretera.
   - Nunca personas reales (Musk, políticos…), ni escenas que parezcan una foto real de un hecho concreto (un accidente, una reunión, un acto). Es una imagen ilustrativa.
   - Espera con `creations_wait`, descarga la `url` con `curl -s -o /tmp/fondo.png "<url>"` y ábrela para comprobar que es realista, encaja y no tiene texto raro ni coches deformes. Si no vale, genera otra (máximo 2 intentos).
2. **Portada:**

```bash
pip install pillow numpy --break-system-packages -q 2>/dev/null
python3 scripts/portada/portada.py --titulo "Titular corto, 4-9 palabras" --categoria "<categoría>" \
  [--dato "+49,9 %"] --fondo /tmp/fondo.png --salida public/img/noticias/AAAA-MM-DD-slug-corto.jpg
```

3. En el frontmatter, `imagenAlt` describe la escena y termina en «(imagen generada con IA)».
4. Si Magnific falla o no quedan usos gratis del día, genera la portada sin `--fondo` (sale con PULSE) y dilo en el mensaje final.
5. No cambies las portadas de noticias ya publicadas.

`--dato` solo con una cifra verificada de la noticia (≤ 10 caracteres). Abre la imagen y comprueba que el texto se lee entero y que el motivo de la foto no queda tapado por el titular.

## 5. Publicar

```bash
npm ci && npm run build          # debe terminar sin errores
git add -A && git commit -m "Noticia: <titular>" && git push origin main
```

Cloudflare Pages publica solo en 1-3 minutos. Comprueba que `https://ivanelectrico.com/noticias/<slug>/` responde 200 y muestra la portada.

Después avisa a los buscadores (Bing y los asistentes que tiran de Bing):

```bash
scripts/indexnow.sh https://ivanelectrico.com/noticias/<slug>/ https://ivanelectrico.com/noticias/ https://ivanelectrico.com/
```

## SEO y GEO de cada noticia

- Titular con la entidad y la palabra clave al principio, como lo escribiría alguien en Google o le preguntaría a una IA.
- La primera frase del cuerpo responde sola a la pregunta principal (qué, quién, cuándo, cifra clave): es la frase que citan los asistentes.
- `claves` con 3-5 datos autocontenidos, cada uno con su cifra y fecha.
- Subtítulos `##` en forma de pregunta cuando encaje («¿Qué cambia para ti?»).
- Enlaza al menos una pieza relacionada de la web y cita la fuente primaria.

## 6. Guías vivas (`src/content/guias/`)

Las guías son páginas de referencia que deben estar siempre al día: `fsd-espana`, `actualizaciones-tesla`, `cuanto-cuesta-cargar-coche-electrico`, `ayudas-coche-electrico`. Además, `/guias/superchargers-espana/` se genera sola con los datos de supercharge.info en cada publicación.

- Si la noticia del día cambia algo de una guía (votación del FSD, nuevas ayudas o su prórroga, cambios de precio de la luz o de la carga…), **actualiza esa guía en el mismo commit**: `claves`, el cuerpo afectado, `actualizado:` con la fecha de hoy, una línea nueva en `cambios:` y las fuentes.
- **Actualizaciones de Tesla (cada día):** consulta **las dos fuentes**: Not a Tesla App (https://www.notateslaapp.com/software-updates/), para las notas oficiales de cada versión, y TeslaFi (https://www.teslafi.com/firmware.php), para detectar versiones nuevas y su porcentaje de despliegue en la flota. Contrasta una con otra: una versión solo se da por publicada si aparece en al menos una de las dos, y si solo está en una se indica así. Si una de las dos no carga, usa la otra y déjalo anotado en el commit. Si las hay: añade una fila al principio del «Historial de versiones», actualiza la tabla de estado, las `claves` y los apartados «Lo nuevo que sí llega a España» / «Lo que no llega», `actualizado:` y `cambios:`. Distingue siempre qué funciones son mundiales (llegan a España) y cuáles dependen del FSD o son solo de Norteamérica. Las previsiones se etiquetan como tales; nada de rumores como hechos. Cuando salga la actualización de Navidad, sustituye la sección de previsiones por las notas oficiales y considera la noticia del día.
- Una vez al mes, revisa el precio medio del PVPC del mes anterior y actualiza la guía de coste de carga.
- **Aunque no publiques noticia**, haz un commit vacío para que la web se regenere y se refresquen los vídeos y los datos de Superchargers:
  `git commit --allow-empty -m "Actualización diaria de datos" && git push origin main`

## 7. Informe final

Titular, enlace publicado, por qué se eligió (señales de viralidad) y fuentes. Si no se publicó, el motivo.
