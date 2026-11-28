# Plan de Implementación — AbueliA (Equipo DNS)

**Equipo:** DNS  
**Objetivo:** Construir una plataforma web accesible y un sistema de investigación **100% remoto integrado en la propia app** para validar cómo adultos mayores —solos o acompañados por un familiar o cuidador— aprenden a **crear y entrenar sus propios modelos de IA (visuales y de texto)** para su vida cotidiana, acompañados por un agente construido con **Google ADK (Agent Development Kit)**.

---

## Decisiones Acordadas

- **Producto objetivo:** Plataforma web simplificada para crear modelos de IA propios.
- **Qué significa "crear IA":** Crear y entrenar **modelos visuales** (fotos/cámara) y **modelos de texto** (mensajes/notas/recetas) con ejemplos propios, sin código.
- **Rol de Google ADK:** Agente guía que acompaña paso a paso al adulto mayor mientras entrena su modelo y luego le permite usarlo por voz o chat.
- **Perfil de usuarios:** Mixto (adultos mayores con uso básico de celular y principiantes asistidos por familiar/cuidador).
- **Dispositivo:** Multi-dispositivo (*responsive* móvil, tablet y escritorio), capturando en la investigación qué dispositivo usan realmente en casa.
- **Modalidad de investigación:** **100% remota a través de la app** — micro-encuestas integradas (inicio y cierre), telemetría anónima de usabilidad y exportación en JSON/CSV para síntesis.

---

## Arquitectura Planificada

### 1. Investigación de Usuarios Remota (`docs/` y `plantillas/`)
- [docs/PLAN_INVESTIGACION_REMOTA.md](docs/PLAN_INVESTIGACION_REMOTA.md): Objetivos, hipótesis, métricas cuantitativas/cualitativas de la investigación en la app y protocolo de privacidad.
- [plantillas/SINTESIS_INVESTIGACION.md](plantillas/SINTESIS_INVESTIGACION.md): Plantilla para sintetizar los archivos JSON/CSV exportados mediante *Affinity Mapping*, *Jobs to be Done (JTBD)*, *Journey Map* y *Matriz Impacto / Esfuerzo*.

### 2. Aplicación Web Accesible + Investigación Integrada (`app/`)
Flujo lineal de 5 pantallas con tipografía grande ($\ge 18\text{px}$), alto contraste, botones táctiles amplios ($\ge 48\text{px}$), lectura opcional en voz alta y dictado por voz:
1. **Micro-encuesta inicial:** Contexto de uso (solo vs. con familiar), dispositivo usado y necesidad cotidiana.
2. **Paso 1 — Elegir tipo y tema:** Modelos visuales (pastillas, plantas, tema libre) o modelos de texto (detectar estafas, clasificar recetas, tema libre).
3. **Paso 2 — Enseñar con ejemplos:** Dos grupos grandes con carga de fotos/cámara o escritura/dictado, más ejemplos de prueba con 1 clic y consejos del Guía ADK.
4. **Paso 3 — Entrenar y Probar:** Clasificador real en el navegador (JavaScript puro, sin dependencias) con prueba en vivo y botón para corregir si el modelo se equivoca.
5. **Paso 4 — Usar por chat/voz + Micro-encuesta de cierre:** Conversación con el modelo creado y 3 preguntas de cierre + exportación de datos en **JSON** y **CSV**.

### 3. Agente Guía y Ejecutor con Google ADK (`adk-agent/`)
Agente `senior_model_coach` en Python con `google-adk` (Gemini) y herramientas para:
- `sugerir_grupos_modelo(tipo_modelo, tema)`
- `evaluar_ejemplos(grupo_1_cantidad, grupo_2_cantidad, tipo_modelo)`
- `usar_modelo_personal(grupo_predicho, confianza_porcentaje)`

---

## Plan de Verificación

1. **Verificación técnica:** Validar sintaxis Python (`py_compile`), sintaxis JavaScript (`node --check`), prueba del clasificador y flujo completo en servidor local.
2. **Piloto remoto:** Compartir el enlace con 1–2 familiares/adultos mayores y verificar la correcta exportación de respuestas y métricas en JSON/CSV.
