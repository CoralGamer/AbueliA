# Plan de Implementación (v3): Cerrando la Brecha para que las Personas Mayores Creen Inteligencia Artificial

> **Propósito:** Pasar de enseñar a las personas mayores (abuelos y abuelas) a *usar* herramientas de IA, a capacitarlas para **diseñar, curar datos, entrenar, auditar y llevarse en su propio celular** sus propios sistemas de Inteligencia Artificial, sin código, sin cuentas y sin barreras técnicas.

---

## 1. Definición Operativa del Piloto (Decisiones Alineadas)

Este plan está diseñado específicamente para las condiciones reales del primer piloto de **AbueliA**:

| Dimensión | Decisión de Diseño | Impacto en la Implementación |
| :--- | :--- | :--- |
| **Entorno** | Grupo pequeño en centro comunitario / aula (6–10 personas) | Ratio máximo 1 facilitador cada 2–3 participantes; aprendizaje social entre pares. |
| **Perfil digital** | Usan WhatsApp y cámara del celular, pero casi no usan computador | Se aprovecha el celular como herramienta familiar de recolección y uso final; en el aula se usa computador con mouse estándar (sin *touchpad*). |
| **Cuentas y registros** | **Cero cuentas, cero logins, cero contraseñas** | Todo corre en navegador sin registro o mediante archivos HTML locales. Ninguna sesión se pierde creando correos o recuperando claves. |
| **Formato y tiempo** | **5 sesiones semanales de 60–75 minutos** | Ritmo constante con pausa activa de 10 min por sesión y misiones breves entre semanas. |
| **Arquitectura híbrida** | **Aula (PC) + Misión en casa (WhatsApp) + Bolsillo (QR)** | Entrenan en pantalla grande en el aula, recolectan datos reales en casa con su celular y se llevan su IA funcionando en el teléfono mediante un **código QR**. |
| **Alcance de creación** | **IA Perceptual (Visión/Audio)** + **Guardián de Recetas/Historias** | Dos rutas 100% locales en navegador sin API keys: clasificadores visuales/sonoros y asistentes de conocimiento propio con salida por voz. |

---

## 2. El Puente Pedagógico: De lo que ya saben a lo que van a crear

El mayor error al enseñar tecnología a adultos mayores es empezar desde cero ignorando lo que ya dominan. La mayoría ya sabe **tomar fotos y enviar notas de voz por WhatsApp**. AbueliA convierte esa habilidad en el motor de creación de IA:

```text
[En Casa - Lo que ya dominan]         [En el Aula - Pantalla Grande]         [En su Bolsillo - Sin instalar nada]
  Toman 10-15 fotos reales    ──►     Curan datos, entrenan modelo     ──►    Escanean Código QR con su celular
  con su celular / WhatsApp           y prueban errores sin código            y usan su propia IA con voz en casa
```

### Principios Pedagógicos ("Enfoque AbueliA")
1. **Regla de las Manos Atrás (Facilitadores):** El facilitador guía con preguntas y señala en pantalla, pero **nunca** toma el mouse ni el teclado del participante (salvo fallo técnico del sistema). Quien etiqueta, entrena y decide es el adulto mayor.
2. **Metáforas cotidianas:**
   - *Dataset* = Álbum curado o recetario probado.
   - *Entrenar* = Enseñar a un aprendiz con ejemplos buenos y variados.
   - *Sobreajuste (Overfitting)* = "Aprenderse la mesa o la luz de memoria en lugar del objeto".
   - *Umbral de confianza* = "¿Qué tan seguro debe estar tu asistente antes de hablar?" (ej. 85%).
3. **El error es diagnóstico, no torpeza:** Si la IA falla, se celebra el hallazgo (*"¡Descubrimos qué le falta aprender!"*) y se corrige añadiendo mejores ejemplos.

---

## 3. Ruta Curricular Detallada: 5 Sesiones + Misiones de Campo

Cada sesión presencial (75 min) sigue una estructura predecible:
- **00–10 min:** Bienvenida y revisión de la misión de la semana.
- **10–35 min:** Bloque práctico 1 (concepto + manos en la herramienta).
- **35–45 min:** Pausa activa sin pantallas (café, estiramiento, conversación).
- **45–65 min:** Bloque práctico 2 (prueba, error y mejora).
- **65–75 min:** Cierre, logro del día y explicación de la misión semanal.

### Sesión 1: Desmitificar la IA — *"Reglas fijas vs. Aprender con ejemplos"*
- **En el aula (sin computador al inicio):**
  - Dinámica con tarjetas físicas (objetos de cocina vs. jardín, o remedios vs. condimentos).
  - Intentan escribir 3 reglas fijas y comprueban cómo fallan ante excepciones. Luego actúan como "máquina que aprende por ejemplos".
  - Primer contacto con el computador del aula usando **solo clic simple** (sin doble clic ni arrastrar): abrir el navegador y probar una demo ya entrenada.
- **Misión de Campo #1 (en casa, con su celular):**
  - Elegir un tema real de su vida (sus plantas, sus frascos de especias/pastillas, sus herramientas o sus recetas favoritas).
  - Tomar **10 fotos reales** de 2 categorías distintas siguiendo la **Regla de los 3 Cambios** (distinto ángulo, distinta distancia, distinta luz/fondo) y enviarlas al grupo de WhatsApp del taller (o traerlas en el celular).

### Sesión 2: El Arte de los Datos — *"Curar, Limpiar y Evitar Trampas"*
- **En el aula:**
  - Descargar sus propias fotos de WhatsApp Web (con apoyo del facilitador solo en la primera descarga) a una carpeta con código de colores.
  - Revisar en grupo qué fotos salieron borrosas, oscuras o repetidas y **eliminarlas** (aprender que *menos fotos buenas valen más que muchas fotos malas*).
  - Crear la categoría obligatoria **"Nada / Fondo"** para enseñar a la IA cuándo debe quedarse en silencio.
- **Misión de Campo #2:**
  - Traer **5 fotos "difíciles"** adicionales (con poca luz o desde otro lado) para poner a prueba su IA la próxima semana, **o** anotar en papel 5 preguntas frecuentes sobre una receta/historia familiar si eligen la Vía de Conocimiento Propio.

### Sesión 3: Entrenar, Auditar y "Engañar" a mi IA
- **En el aula:**
  - Cargar sus carpetas de ejemplos y pulsar **"Entrenar"** (sin login, en navegador).
  - **Juego "Engaña a tu IA" (Pruebas Adversariales):** Usar las 5 fotos difíciles de la Misión #2 y objetos en vivo frente a la webcam. Anotar en la **Hoja de Pruebas** (letra grande) cuándo acierta y cuándo se confunde.
  - Ajustar el **umbral de confianza** (ej. subir de 50% a 85%) y agregar ejemplos correctivos donde falló.
- **Misión de Campo #3:**
  - Escribir en una nota de WhatsApp o en papel el **mensaje exacto** que quieren que su IA diga en voz alta cuando reconozca cada categoría (ej. *"Esta es la albahaca, necesita sol de mañana"*).

### Sesión 4: Conectar la IA a la Vida Real — *"De Modelo a Solución en tu Bolsillo"*
- **En el aula (2 vías disponibles, ambas sin login ni API keys):**
  - **Vía A — IA Perceptual con Voz (Visión / Audio / Gestos):** Conectar su modelo entrenado a la **Plantilla Puente (`plantilla_puente_voz.html`)**, configurar sus mensajes personalizados de voz en español y probarla en vivo.
  - **Vía B — Guardián de Recetas e Historias (Conocimiento Propio 100% local):** Usar la plantilla local **`plantilla_guardian_memoria.html`** para cargar sus propias recetas, remedios o anécdotas familiares con palabras clave y preguntas ejemplo. Comprobar que el asistente responde **solo** con su conocimiento verificado y lee la respuesta en voz alta.
- **El momento mágico (QR al celular):**
  - Generar un **código QR** que apunta a su proyecto (alojado en el repositorio/GitHub Pages o red local del taller) para que lo escaneen con la cámara de su celular y lo prueben en su propia mano.
- **Misión de Campo #4:**
  - Mostrar su IA en su celular a al menos un familiar o vecino durante la semana y anotar qué reacción tuvo o qué mejora sugirió.

### Sesión 5: Feria de Creadores AbueliA
- **En el aula (abierta a familiares):**
  - Cada participante tiene 3 minutos para demostrar su IA desde el computador o su celular y responder:
    1. *¿Qué problema de tu vida diaria resuelve tu IA?*
    2. *¿En qué se equivocaba al principio y cómo la entrenaste para corregirlo?*
  - Encuesta Post-Taller y entrega de certificado **"Creador/a de IA — AbueliA"**.

---

## 4. Estándar de Accesibilidad y Diseño Técnico (Cero Fricción)

### 4.1 Accesibilidad Motora, Visual y Cognitiva
- **Mouse estándar obligatorio:** En los portátiles del aula, conectar mouse externo y desactivar/cubrir el *touchpad* si genera clics accidentales.
- **Interacciones permitidas:** Únicamente **clic izquierdo simple**. Prohibido exigir *drag & drop* (arrastrar archivos), doble clic rápido o *mantener pulsado* un botón para grabar.
- **Captura asistida:** Botones grandes con cuenta regresiva visual de 3 segundos (*"Prepárate... 3, 2, 1, ¡Listo!"*).
- **Código de colores consistente en aula, guías impresas y plantillas:**
  - 🟦 **Azul:** Reunir / Cargar ejemplos.
  - 🟨 **Amarillo:** Entrenar / Enseñar a la máquina.
  - 🟩 **Verde:** Probar y usar mi creación.
- **Tipografía:** Mínimo 18 px en pantalla y 16–18 pt en guías impresas, alto contraste, modo claro limpio, 100% en español.

### 4.2 Dos Plantillas Locales sin Login (Entregables para `plantillas/`)
1. **`plantilla_puente_voz.html` (Vía Perceptual):**
   - Archivo HTML único, sin servidor ni registro.
   - Carga el modelo exportado, muestra cámara grande, etiqueta detectada en letra gigante, barra de confianza y lectura automática en voz alta (`speechSynthesis` en español).
   - Incluye un formulario simple donde el participante escribe qué debe decir la IA para cada clase.
2. **`plantilla_guardian_memoria.html` (Vía Conocimiento Propio):**
   - Archivo HTML único que funciona 100% offline en navegador (y exportable/compartible como archivo o vía QR).
   - Permite al adulto mayor crear tarjetas de conocimiento (*Título, Palabras clave, Respuesta/Historia/Receta*) y probarlas con preguntas escritas o dictado por voz, garantizando cero alucinaciones porque solo responde desde sus propias tarjetas.

### 4.3 Contingencia Técnica y Privacidad
- **Checklist Pre-Sesión (15 min antes):** Verificar Wi-Fi, permisos de cámara/micrófono en el navegador, volumen de altavoces y tener abierta la sesión de WhatsApp Web del taller (o carpeta compartida).
- **Kit Offline de Respaldo:** Memoria USB con las plantillas HTML, 3 datasets de respaldo (plantas, especias, gestos) y versión local de pruebas por si cae internet.
- **Consentimiento en Lenguaje Claro (1 página):** Garantiza que sus fotos/audios son suyos, no es obligatorio mostrar su rostro, y pueden borrar todo al finalizar.

---

## 5. Roadmap de Implementación y Métricas

### Fases
- **Fase 0 — Preparación (Semanas 1–2):**
  - Capacitar facilitadores (45 min) en la *Regla de las Manos Atrás*.
  - Construir en este repo las plantillas faltantes (`plantilla_puente_voz.html`, `plantilla_guardian_memoria.html`, `plantilla_pruebas_ia.md`, consentimiento y glosario ilustrado).
  - Realizar **Sesión Cero** con 2 adultos mayores de prueba para pulir textos y botones.
- **Fase 1 — Piloto Controlado (Semanas 3–7):**
  - Ejecutar las 5 sesiones semanales con 6–10 participantes y llevar **Bitácora de Fricciones** tras cada sesión.
- **Fase 2 — Iteración y Documentación (Semana 8):**
  - Comparar Encuesta Pre vs. Post, documentar 3 casos de estudio reales en `docs/casos/` y publicar el kit estable.
- **Fase 3 — Escalamiento (Mes 3+):**
  - Replicar en nuevos centros comunitarios, bibliotecas y programas intergeneracionales con colegios.

### Métricas de Éxito (KPIs)
| Indicador | Meta del Piloto | Cómo se mide |
| :--- | :--- | :--- |
| **Autonomía en el aula** | ≥ 80% entrena y prueba su modelo usando el mouse por sí mismo | Observación en Sesión 3 |
| **Pensamiento crítico** | ≥ 75% identifica 1 error en su modelo y lo corrige con nuevos datos | Hoja de pruebas (Sesión 3) |
| **IA en el bolsillo** | ≥ 75% abre y demuestra su creación en su propio celular vía QR | Demostración en Sesión 4–5 |
| **Cambio de percepción** | Aumento ≥ 1.5 puntos en escala 1–5 en *"puedo enseñar a una máquina"* | Encuesta Pre/Post |

---

## 6. Próximos Pasos Inmediatos

1. Construir en `plantillas/` las dos plantillas HTML sin login (`plantilla_puente_voz.html` y `plantilla_guardian_memoria.html`) y la hoja imprimible `plantilla_pruebas_ia.md`.
2. Alinear `PLAN_SESION.md` con este flujo de 5 sesiones + misiones de WhatsApp.
3. Agendar la **Sesión Cero** con 2 participantes antes de lanzar el grupo piloto.
