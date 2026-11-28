# Programa Detallado — 8 Sesiones (4 Semanas)

Cada sesión dura **90 minutos** (incluye **10 minutos de pausa activa** al minuto 45). Diseñado para micro-grupos de **5 a 10 personas** en Zoom o Google Meet.

---

## Semana 1: Fundamentos de IA Generativa, Comparativa y *Prompting*

### Sesión 1: Cómo funciona un modelo generativo + Privacidad en salud y trámites
* **Objetivo:** Comprender qué es un Modelo de Lenguaje (LLM), por qué a veces inventa respuestas (*alucinaciones*) y aplicar el protocolo de anonimización.
* **Minuto a minuto:**
  * `00–15 min` | Bienvenida, encuadre del taller y **Regla de Privacidad** (anonimizar cédula, nombres y datos médicos).
  * `15–30 min` | Explicación visual: cómo predice palabras un LLM (*tokens*, *ventana de contexto* y por qué suena seguro incluso cuando se equivoca).
  * `30–45 min` | **Laboratorio comparativo en vivo:** todos envían la misma consulta cotidiana a **ChatGPT Free** y **Claude Free** (ej. explicar pasos generales para renovar un documento o entender una indicación médica genérica) y comparan claridad y tono.
  * `45–55 min` | **Pausa activa** (descanso visual y estiramiento).
  * `55–80 min` | Práctica con pantalla compartida: cada participante anonimiza un texto breve y compara la respuesta en ambos modelos.
  * `80–90 min` | Cierre y micro-tarea: traer pensado un trámite o tema de bienestar cotidiano que quieran simplificar.

### Sesión 2: Ingeniería de instrucciones (*Prompting* estructurado)
* **Objetivo:** Pasar de preguntas sueltas a **instrucciones estructuradas de 5 piezas** que producen respuestas consistentes en español latinoamericano.
* **Minuto a minuto:**
  * `00–15 min` | Repaso rápido y muestra de resultados de la micro-tarea.
  * `15–35 min` | Anatomía de una buena instrucción: **1. Rol + 2. Contexto + 3. Tarea + 4. Límites + 5. Formato** (con ejemplos de *few-shot* o "mostrar un ejemplo").
  * `35–45 min` | Demostración en vivo: transformar un párrafo burocrático o médico confuso en una lista de pasos claros.
  * `45–55 min` | **Pausa activa.**
  * `55–80 min` | Práctica guiada en **Claude** o **ChatGPT**: cada participante construye su primera plantilla maestra reutilizable (usando el cuadernillo).
  * `80–90 min` | Cierre: guardar su plantilla favorita en un documento personal.

---

## Semana 2: Modelos Anclados en Documentos Propios (RAG sin Código)

### Sesión 3: Tu primer modelo basado en fuentes confiables (*Google NotebookLM*)
* **Objetivo:** Construir un modelo cerrado que **solo responda con base en documentos verificados** (evitando inventos de internet).
* **Minuto a minuto:**
  * `00–15 min` | Diferencia clave: *chat abierto* (busca en su memoria general) vs. *modelo con fuentes cerradas* (solo lee lo que tú le entregas).
  * `15–35 min` | Demostración en **NotebookLM**: crear un cuaderno nuevo, subir 2 PDFs de trámites públicos y hacer preguntas exigiendo la **cita numerada** de la página exacta.
  * `35–45 min` | Prueba de fuego en vivo: hacer una pregunta que **no está** en los documentos para comprobar que NotebookLM avisa que no tiene esa información.
  * `45–55 min` | **Pausa activa.**
  * `55–80 min` | Práctica guiada: cada participante crea su cuaderno **"Mi Guía de Trámites"** con los documentos de práctica (o uno propio público) y verifica 3 citas.
  * `80–90 min` | Cierre y micro-tarea: recopilar 2 o 3 documentos públicos o folletos de bienestar (anonimizados) para su proyecto personal.

### Sesión 4: Diseño de un modelo de bienestar y organización personal
* **Objetivo:** Combinar **NotebookLM** (fuentes confiables) con **ChatGPT/Claude** (redacción clara) para crear un asistente de organización diaria o bienestar.
* **Minuto a minuto:**
  * `00–15 min` | Revisión de fuentes traídas por los participantes (verificando que no tengan datos sensibles).
  * `15–35 min` | Demostración: cargar un folleto de alimentación o guía de ejercicio para mayores en NotebookLM y pedirle un plan semanal adaptado y una lista de preguntas para llevar al médico.
  * `35–45 min` | Definición del **Proyecto Personal del Curso** (cada alumno elige si hará un modelo de *Trámites*, *Bienestar/Salud* o *Vida Cotidiana*).
  * `45–55 min` | **Pausa activa.**
  * `55–80 min` | Trabajo práctico en sala: carga de fuentes y primeras 3 pruebas de consulta con retroalimentación del facilitador.
  * `80–90 min` | Cierre y acuerdos para la Semana 3.

---

## Semana 3: Asistentes Persistentes y Multimodalidad

### Sesión 5: Configuración de asistentes especializados (*Instrucciones Permanentes*)
* **Objetivo:** Construir un modelo/asistente con **reglas fijas permanentes** para no tener que repetir el contexto en cada conversación.
* **Minuto a minuto:**
  * `00–15 min` | Qué son las instrucciones permanentes (*System Prompt*): cómo dar identidad, tono, país de Latinoamérica y reglas de seguridad fijas.
  * `15–35 min` | Demostración en **Claude** (Proyectos / estilo de respuesta) y **ChatGPT** (*Instrucciones personalizadas*): configurar un asistente llamado *"Traductor de Trámites y Cartas"*.
  * `35–45 min` | Cómo probar si el asistente obedece las reglas cuando cambiamos el tema.
  * `45–55 min` | **Pausa activa.**
  * `55–80 min` | Práctica guiada: cada participante redacta e instala las instrucciones permanentes de su propio asistente y lo prueba con 3 casos reales.
  * `80–90 min` | Cierre: ajustar las reglas que no quedaron claras en la primera prueba.

### Sesión 6: Multimodalidad práctica (imágenes, documentos y voz)
* **Objetivo:** Utilizar entradas visuales (fotos de etiquetas, formularios en blanco) y dictado por voz para hacer los modelos más cómodos y útiles.
* **Minuto a minuto:**
  * `00–15 min` | Qué significa "multimodal": modelos que leen texto, ven imágenes y escuchan voz.
  * `15–35 min` | Demostración en vivo: subir la foto de una etiqueta nutricional o de un formulario en blanco (sin datos personales) a **ChatGPT/Claude** para que lo explique en letra clara o lo pase a tabla.
  * `35–45 min` | Uso del dictado por voz para conversar con el modelo sin cansarse escribiendo.
  * `45–55 min` | **Pausa activa.**
  * `55–80 min` | Práctica guiada: cada participante sube una imagen de práctica (etiqueta, recibo de ejemplo o folleto) o graba una nota de voz/dictado para integrarla a su flujo.
  * `80–90 min` | Cierre: preparar el proyecto para las pruebas de calidad de la Semana 4.

---

## Semana 4: Evaluación, Refinamiento y Feria de Modelos Plata

### Sesión 7: Pruebas de estrés, detección de alucinaciones y Ficha del Modelo
* **Objetivo:** Auditar la confiabilidad del modelo construido y documentar sus capacidades y límites en una **Ficha del Modelo**.
* **Minuto a minuto:**
  * `00–15 min` | Qué es una "prueba de estrés": hacer preguntas ambiguas, pedir datos que no existen o intentar que el modelo dé un diagnóstico médico para ver si respeta sus límites.
  * `15–35 min` | Demostración de auditoría: cómo corregir una instrucción cuando el modelo falla una prueba.
  * `35–45 min` | Presentación de la **Ficha del Modelo** (plantilla en [EVALUACION_Y_PILOTO.md](EVALUACION_Y_PILOTO.md)).
  * `45–55 min` | **Pausa activa.**
  * `55–80 min` | **Prueba cruzada entre compañeros:** por turnos de pantalla compartida, un participante prueba el modelo de otro compañero intentando encontrar mejoras constructivas.
  * `80–90 min` | Cierre: últimos ajustes para la presentación final.

### Sesión 8: Feria de Modelos de la Generación de Plata
* **Objetivo:** Presentar en vivo el modelo generativo construido ante el micro-grupo, celebrar logros y consolidar la autonomía.
* **Minuto a minuto:**
  * `00–10 min` | Bienvenida a la Feria Plata y reglas de presentación (5 minutos por persona).
  * `10–45 min` | **Bloque 1 de presentaciones** (primeros 4–5 participantes muestran su modelo en vivo y su Ficha del Modelo).
  * `45–55 min` | **Pausa activa.**
  * `55–80 min` | **Bloque 2 de presentaciones** (participantes restantes + preguntas y aplausos del grupo).
  * `80–90 min` | Cierre: encuesta final de confianza, entrega de constancias digitales y creación del grupo de práctica continua.
