# Plan de Implementación: Sistema AbueliA (Enseñanza de Creación de IA para Adultos Mayores)

## Descripción del Objetivo

Diseñar y construir **AbueliA**, un sistema integral de enseñanza para que personas mayores **creen su propia inteligencia artificial** ("micro-IA con propósito") a partir de su autoridad biográfica y saber de dominio (cocina tradicional, plantas medicinales, oficios, memoria barrial, relatos de vida), invirtiendo el modelo tradicional basado en código o teoría abstracta.

El sistema combina dos pilares inseparables:
1. **Un Taller Piloto Estructurado en 4 Sesiones** (guía de facilitación, actividades concretas, metáforas cotidianas, dinámicas entre pares e intergeneracionales y pausas activas).
2. **Una Plataforma Web Interactiva Accesible por Diseño** (en `/datos/TalleresGoogle/AbueliA`), sin fricción de terminal, con entrenamiento real 100% local en el navegador (privacidad garantizada), baja carga cognitiva y flujo guiado en los 4 movimientos del método.

---

## Revisión Requerida y Preguntas Abiertas

> [!IMPORTANT]
> Antes de iniciar la construcción en `/datos/TalleresGoogle/AbueliA`, por favor confirma las siguientes decisiones de diseño y alcance:

1. **Ubicación del proyecto**: ¿Confirmas que desarrollamos la aplicación web y los materiales del taller dentro del repositorio `/datos/TalleresGoogle/AbueliA`?
2. **Modalidades de IA para el piloto (v1)**:
   - **Propuesta recomendada**: Incluir **Clasificación de Imágenes** (cámara web o subir fotos: plantas, recetas, herramientas, objetos) y **Clasificación de Texto** (frases, recetas escritas, anécdotas, modismos regionales), ambos ejecutándose 100% local en el navegador.
   - *Pregunta*: ¿Deseas incluir también **Clasificación de Audio/Voz** en esta primera versión (por ejemplo, sonidos del entorno o tonos), o prefieres mantener Imágenes + Texto para minimizar la complejidad técnica en la primera prueba piloto?
3. **Idioma y tono**: Toda la interfaz, metáforas y guía del taller estarán en **español** cálido, respetuoso (sin infantilizar ni usar anglicismos innecesarios) y con soporte para ejemplos culturales locales.

---

## Arquitectura Pedagógica: Taller Piloto de 4 Sesiones

Cada sesión dura **90 minutos** (dos bloques de 40 minutos + 10 minutos de pausa activa a mitad de sesión), con **un solo objetivo visible por bloque** y un resultado tangible al terminar el día.

```mermaid
flowchart LR
    S1["Sesión 1: El Archivo Vivo\n(Curaduría de datos propios)"] --> S2["Sesión 2: El Aprendiz\n(Entrenamiento visual y tangible)"]
    S2 --> S3["Sesión 3: Cazar el Error\n(Auditoría en parejas y límites)"]
    S3 --> S4["Sesión 4: El Legado\n(Devolución comunitaria)"]
```

### Sesión 1: "El Archivo Vivo" (Curaduría de datos propios)
* **Metáfora guía**: *Organizar el recetario familiar o las cajas del taller*. Si las fotos están borrosas o mal guardadas, quien aprende después se confunde.
* **Actividad concreta**:
  1. **Círculo de autoridad (20 min)**: Cada participante elige un tema que domina (ej. *hierbas de mi jardín*, *herramientas de carpintería*, *dichos de mi región*, *platos de fiesta vs. diario*).
  2. **Recolección y etiquetado (45 min)**: En la plataforma, crean 2 o 3 categorías propias y cargan o toman al menos 6 ejemplos claros por categoría.
  3. **Cierre tangible (15 min)**: Revisión en voz alta: *"¿Qué pasaría si metemos una foto oscura o una receta ambigua aquí?"*. Comprenden que la calidad de la IA nace del criterio humano.

### Sesión 2: "El Aprendiz en el Taller" (Entrenamiento visual y tangible)
* **Metáfora guía**: *Enseñar un oficio a un aprendiz observando ejemplos*, no memorizando fórmulas.
* **Actividad concreta**:
  1. **Un botón, un resultado (20 min)**: Presionan **"Enseñar al modelo"** y observan en tiempo real cómo el sistema agrupa sus ejemplos en segundos.
  2. **Prueba en vivo y corrección (45 min)**: Muestran un objeto nuevo a la cámara (o escriben una frase nueva). Ven la respuesta en lenguaje natural (*"Creo que es Romero — Confianza alta: 88%"*) junto a los ejemplos de su propio archivo que más se parecen (explicabilidad).
  3. **Iteración inmediata (15 min)**: Si el modelo falla, agregan 2 ejemplos más del caso difícil y vuelven a probar para ver la mejora inmediata.

### Sesión 3: "Cazar el Error" (Auditoría de sesgos y confianza calibrada)
* **Metáfora guía**: *La prueba de calidad antes de entregar un trabajo*. Buscar dónde se equivoca la máquina para no creerle a ciegas ni tenerle miedo.
* **Actividad concreta**:
  1. **Dinámica en parejas (40 min)**: Intercambian puestos con un compañero. El reto es **intentar confundir amistosamente** al modelo del compañero usando: luz tenue, fondo distinto, objetos parecidos o modismos regionales.
  2. **Bitácora de hallazgos (25 min)**: Registran en la app qué casos engañaron al modelo y qué porcentaje de confianza mostró cuando se equivocó (descubriendo que una IA puede equivocarse con "mucha seguridad").
  3. **Regla de oro de seguridad (15 min)**: Conversación práctica sobre privacidad (sus fotos no salieron de la computadora) y cómo detectar cuándo desconfiar de sistemas externos opacos.

### Sesión 4: "Legado y Devolución Comunitaria"
* **Metáfora guía**: *Publicar el cuaderno de saberes para la familia y el barrio*.
* **Actividad concreta**:
  1. **Firma de autoría (25 min)**: Completan la ficha de su micro-IA: título, nombre del autor/a, historia de por qué ese saber importa y consejos de uso.
  2. **Exportación para compartir (25 min)**: Generan una versión limpia ("Modo Uso Familiar") descargable como página web autónoma (`.html`) o ficha imprimible.
  3. **Feria de saberes (40 min)**: Presentación breve ante familiares, vecinos o el grupo. Cada participante demuestra su herramienta funcionando y recibe reconocimiento como **creador/a de tecnología**.

---

## Cambios Propuestos en el Software (`/datos/TalleresGoogle/AbueliA`)

### 1. Sistema de Diseño y Accesibilidad Gerontotecnológica
* **Stack**: React + TypeScript + Vite.
* **Principios visuales (baja carga cognitiva)**:
  * Tipografía base grande (`20px` cuerpo, `28px–36px` encabezados), fuente sans-serif de alta legibilidad.
  * Contraste WCAG AAA (`>= 7:1`) con paleta cálida (papel crema `#FAF7F2`, tinta carbón `#1C1917`, acento terracota/ámbar `#B45309`, verde salvia `#15803D` para aciertos, azul pizarra `#1D4ED8` para acciones primarias).
  * Botones amplios (`min-height: 56px`, bordes claros, texto + ícono descriptivo, nunca íconos solos).
  * Navegación lineal de 4 pasos grandes en la parte superior (**1. Mi Archivo → 2. Entrenar → 3. Cazar el Error → 4. Mi Legado**). Sin menús ocultos, sin hamburguesas, sin dependencia de atajos de teclado.
  * **Diccionario de Metáforas**: Botón fijo "¿Qué significa esto?" que traduce términos (*Dataset* = Mi Archivo de Ejemplos, *Entrenar* = Mostrar ejemplos al aprendiz, *Confianza* = Qué tan seguro está).

---

### 2. Motor de IA Local en Navegador (`src/ml/`)

#### [NEW] [imageClassifier.ts](file:///datos/TalleresGoogle/AbueliA/src/ml/imageClassifier.ts)
* Basado en `@tensorflow/tfjs`, `@tensorflow-models/mobilenet` y `@tensorflow-models/knn-classifier`.
* Extrae embeddings visuales localmente en el navegador y clasifica mediante vecinos más cercanos (KNN).
* Ventajas clave para el taller:
  * **Entrenamiento instantáneo** (sin esperas largas ni errores de convergencia).
  * **Explicabilidad nativa**: puede devolver no solo la clase predicha y su porcentaje de confianza, sino también **los 3 ejemplos exactos del archivo del participante** que más se parecen a la nueva foto.
  * **Privacidad total**: ninguna foto sale del equipo del participante.

#### [NEW] [textClassifier.ts](file:///datos/TalleresGoogle/AbueliA/src/ml/textClassifier.ts)
* Clasificador local ligero basado en vectorización TF-IDF con normalización de acentos y n-gramas de palabras en español + similitud coseno.
* Permite entrenar al instante con 5–10 frases por categoría (recetas, remedios, modismos, relatos) y devolver las palabras clave que más influyeron en la decisión para explicar el resultado.

---

### 3. Flujo Interactivo en 4 Movimientos (`src/components/stages/`)

#### [NEW] [Stage1Archive.tsx](file:///datos/TalleresGoogle/AbueliA/src/components/stages/Stage1Archive.tsx)
* Selector de punto de partida con plantillas inspiradoras (*Plantas Medicinales*, *Recetario Familiar*, *Oficios y Herramientas*, *Memoria del Barrio*, o *Tema Propio*).
* Gestión visual de categorías (ej. 2 a 4 tarjetas grandes) con carga de imágenes desde archivo o cámara web, o ingreso de textos/relatos.
* Indicador claro de salud del archivo (ej. *"Tienes 6 ejemplos. ¡Buen comienzo!"* o *"Agrega al menos 3 ejemplos más para que aprenda mejor"*).

#### [NEW] [Stage2Train.tsx](file:///datos/TalleresGoogle/AbueliA/src/components/stages/Stage2Train.tsx)
* Botón único prominente **"Enseñar con mi archivo"** y estado visual claro cuando el modelo está listo.
* Área de prueba inmediata (foto nueva / cámara / frase nueva) que muestra:
  1. Predicción en lenguaje humano + barra visual de seguridad (Baja / Media / Alta).
  2. Bloque **"¿Por qué pensó esto?"** mostrando las fotos o palabras clave del propio participante que guiaron la respuesta.
  3. Botón rápido **"Corregir: en realidad esto es..."** para re-etiquetar y mejorar el modelo al instante.

#### [NEW] [Stage3Audit.tsx](file:///datos/TalleresGoogle/AbueliA/src/components/stages/Stage3Audit.tsx)
* Modo **"Cazar el Error (Reto en Parejas)"**.
* Tarjetas de misiones guiadas (ej. *Prueba con poca luz*, *Prueba un caso intermedio*, *Usa un sinónimo o modismo*).
* Registro simple de hallazgos: el usuario marca si la IA acertó o se equivocó, guardando automáticamente una lista de "Límites descubiertos" que luego se muestra como advertencia honesta en el Legado.

#### [NEW] [Stage4Legacy.tsx](file:///datos/TalleresGoogle/AbueliA/src/components/stages/Stage4Legacy.tsx)
* Formulario simple de autoría (Nombre del creador/a, Título de la herramienta, Historia o dedicatoria).
* **Vista "Modo Uso Familiar"**: interfaz ultra limpia donde solo aparece la herramienta lista para que la usen hijos, nietos o vecinos, incluyendo la nota de límites descubiertos en la Sesión 3.
* **Exportación**: Descarga de archivo JSON de respaldo (para reabrir el proyecto en el taller) y generación de una ficha/reporte imprimible del proyecto.

---

### 4. Guía y Herramientas para el Facilitador (`src/components/facilitator/` y `docs/`)

#### [NEW] [FacilitatorDrawer.tsx](file:///datos/TalleresGoogle/AbueliA/src/components/facilitator/FacilitatorDrawer.tsx)
* Panel discreto accesible desde un enlace pequeño en el pie de página ("Modo Facilitador"), para no distraer a los participantes.
* Incluye: cronómetro de bloque (40 min) con recordatorio de **Pausa Activa**, guía rápida de las 4 sesiones y tarjetas de metáforas para responder dudas frecuentes.

#### [NEW] [GUIA_TALLER_4_SESIONES.md](file:///datos/TalleresGoogle/AbueliA/docs/GUIA_TALLER_4_SESIONES.md)
* Documento completo y listo para imprimir con la planificación minuto a minuto de las 4 sesiones, recomendaciones de emparejamiento (pares + apoyo intergeneracional), lista de materiales físicos de respaldo y rúbrica de confianza calibrada.

---

## Plan de Verificación

### Pruebas Automatizadas
1. **Pruebas unitarias (`vitest`)**:
   - Verificar `textClassifier.ts`: entrenamiento con ejemplos en español, manejo de tildes/mayúsculas, cálculo de confianza y devolución de términos explicativos.
   - Verificar serialización/deserialización de proyectos (exportar e importar archivo JSON del participante sin pérdida de datos).
2. **Compilación y tipos**:
   - Ejecutar `npm run build` y `npx tsc --noEmit` en `/datos/TalleresGoogle/AbueliA` para confirmar cero errores de TypeScript o empaquetado.

### Verificación Manual en Navegador
1. Levantar el servidor local (`npm run dev`) y abrir la aplicación en navegador.
2. Recorrer el flujo completo de las 4 etapas con un proyecto de prueba (ej. clasificación de texto de remedios/recetas y clasificación de imágenes de prueba).
3. Auditar visualmente la accesibilidad: tamaño de fuente legible (`>= 20px`), contraste alto en botones y etiquetas, ausencia de menús ocultos y claridad de los mensajes de error o baja confianza.
