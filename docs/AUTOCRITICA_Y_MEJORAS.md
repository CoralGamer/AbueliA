# Autocrítica Pedagógica y Plan de Mejora — AbueliA

> **Enfoque:** Evaluación crítica desde la **gerontagogía** (educación para adultos mayores) y la **accesibilidad técnica** sobre lo que ya existía en el repositorio antes de este commit, y cómo la nueva implementación web (`app/`) resuelve esas brechas.

---

## 1. Autocrítica de lo que ya estaba en el repositorio

Al revisar los aportes previos (`plan-multiversal-colombia/`, `grupo1a.md`, `programa-4-semanas/` y los planes iniciales en `docs/`), identificamos **5 brechas críticas** desde la perspectiva de un educador experto en adultos mayores:

1. **Demasiado texto, poca acción inmediata con periféricos reales:**
   - *Problema:* Gran parte del repositorio era documentación teórica o tarjetas de texto. Un adulto mayor (especialmente de **80–100 años** o con **escolaridad básica/inicial**) se abruma leyendo pantallas largas.
   - *Mejora:* En `app/`, el aprendizaje ocurre **haciendo desde el segundo 10** con sus periféricos reales: **cámara** (visión por computadora con objetos cotidianos como llaves, gafas, tazas o pastillas) y **micrófono** (voz natural).

2. **El Test de Escolaridad no puede parecer un "examen escolar":**
   - *Problema:* Un formulario escrito frío genera ansiedad, vergüenza ("¿y si respondo mal?") y deserción en personas con primaria incompleta o sin escolaridad formal.
   - *Mejora:* **El Avatar estilo Jarvis conduce el assessment hablando en voz alta** con tono cálido, respetuoso y pedagógico, leyendo cada pregunta automáticamente y permitiendo responder con **un toque grande o con la voz**.

3. **Falta de presencia viva del Avatar (boca inmóvil y voz robótica plana):**
   - *Problema:* Un ícono estático no genera vínculo ni claridad comunicativa. Además, la voz del navegador por defecto suele ser muy rápida o fría.
   - *Mejora:* Avatar **tipo Jarvis de alto contraste** con **anillo de audio reactivo y movimiento de boca sincronizado (lip-sync)** al hablar, más motor de voz compatible con **ElevenLabs** (calidad humana cálida) y respaldo automático en **Web Speech API (`es-CO`/`es-ES`)** a velocidad adaptada (`0.80x` para 80–100 años, `0.95x` para 60–80 años).

4. **Interacción motriz no adaptada entre 60–80 y 80–100 años:**
   - *Problema:* Asumir que todos pueden arrastrar bloques Blockly con precisión excluye a personas con temblor, artritis o baja visión.
   - *Mejora:* Bloques tipo Blockly en **alto contraste** con modo **`tap_to_snap` (un solo toque para encajar)** activado automáticamente para `80–100` años o escolaridad inicial (`N1_ORAL`), y modo `guided_drag` / `full_blocks` para `60–80` años.

5. **Falta de contraste visual extremo:**
   - *Problema:* Interfaces claras estándar o con colores pastel cansan la vista con cataratas o presbicia.
   - *Mejora:* Interfaz **Jarvis Alto Contraste** (fondo negro profundo `#050811`, texto blanco puro `#FFFFFF`, acentos ámbar `#FBBF24` y cian `#38BDF8` con ratio WCAG AAA $\ge 10:1$, más selector de tema).

---

## 2. Qué hace este commit (Resumen técnico y pedagógico)

- **`app/index.html` + `app/styles/jarvis-contrast.css`:** Aplicación web accesible de alto contraste inspirada en Jarvis, sin dependencias externas, lista para abrir o servir en cualquier navegador moderno.
- **`app/js/voice-elevenlabs.js`:** Motor de voz dual (**ElevenLabs API** opcional con clave del usuario + **Web Speech API** como respaldo inmediato offline/gratis) y reconocimiento de voz (**SpeechRecognition**) para hablar sin teclado.
- **`app/js/avatar-jarvis.js`:** Avatar SVG interactivo estilo Jarvis con anillo holográfico, parpadeo, expresiones por estado y **movimiento real de boca (lip-sync)** sincronizado con la amplitud del audio (ElevenLabs) o cadencia de habla (Web Speech).
- **`app/js/assessment.js`:** Assessment conducido por el Avatar que segmenta **60–80 vs. 80–100 años** y evalúa el **grado de escolaridad** (6 ítems cotidianos sin estigma) para adaptar en vivo la tipografía, la velocidad de voz y los bloques.
- **`app/js/vision-everyday.js`:** Módulo de **Visión por Computadora** con cámara web (`getUserMedia`) y objetos cotidianos (*Llaves vs. Gafas*, *Taza vs. Cuchara*, *Pastilla mañana vs. noche*, o *Libre*), usando un clasificador KNN visual en JS puro en tiempo real (con modo de prueba sin cámara si el dispositivo no tiene una).
- **`app/js/blockly-adaptive.js`:** Workspace visual **tipo Blockly** con bloques encajables de alto contraste que orquestan el flujo completo (*Elegir objeto cotidiano → Mostrar con cámara/voz → Entrenar al aprendiz → Probar y corregir*).
