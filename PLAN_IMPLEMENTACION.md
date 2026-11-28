# Plan de Implementación — AbueliA (Equipo DNS)

> **Documento guía para agentes de desarrollo e implementadores.**  
> **Objetivo:** Construir una plataforma web accesible **tipo Blockly adaptativa**, con un **Avatar propio interactivo** y un **Agente Guía con Google ADK**, diseñada para que adultos mayores aprendan a crear y entrenar sus propios modelos de IA (visuales y de texto), adaptándose automáticamente a su **cohorte de edad (`60–80` vs. `80–100` años)** y a su **grado de escolaridad**.

---

## 1. Visión General y Arquitectura del Sistema

El sistema combina **cuatro pilares** que un agente implementador debe construir de forma integrada:

1. **Test Inicial de Escolaridad y Segmentación Etaria:** Mide en ~90 segundos la cohorte (`60–80` vs. `80–100`) y el nivel funcional de escolaridad (`N1_ORAL`, `N2_BASICO`, `N3_INTERMEDIO`, `N4_AVANZADO`) sin estigmatizar. Ver [docs/TEST_ESCOLARIDAD_Y_SEGMENTACION.md](docs/TEST_ESCOLARIDAD_Y_SEGMENTACION.md).
2. **Interfaz Tipo Blockly Adaptativa ("Bloques AbueliA"):** Bloques visuales de alto contraste que representan acciones cotidianas (*Elegir tema*, *Mostrar ejemplos*, *Entrenar*, *Probar/Corregir*, *Regla SI/ENTONCES*). Cambia entre modo `tap_to_snap` (un toque, para 80–100 o N1) y `guided_drag` / `full_blocks` (para 60–80). Ver [docs/ARQUITECTURA_BLOCKLY_Y_AVATAR.md](docs/ARQUITECTURA_BLOCKLY_Y_AVATAR.md).
3. **Avatar Propio Interactivo:** Personaje SVG animado con estados emocionales (`Saludando`, `Escuchando`, `Pensando`, `Celebrando`, `Dudando`, `Aprendiendo`), lectura en voz alta (`speechSynthesis`) y dictado por voz (`SpeechRecognition`).
4. **IA en Dos Capas:**
   - **Capa 1 — Modelo del Usuario (Local en Navegador):** Clasificador visual (MobileNet/KNN o histograma RGB+textura en JS puro) y clasificador de texto (TF-IDF / Naive Bayes en JS puro) entrenados en vivo con los ejemplos del adulto mayor.
   - **Capa 2 — Agente Guía Adaptativo (`adk-agent/`):** Agente `senior_model_coach` construido con **Google ADK (Gemini)** que recibe el `UserAdaptiveProfile` y adapta su vocabulario, longitud de respuesta y consejos pedagógicos.

```mermaid
flowchart LR
    subgraph Cliente["Navegador (app/)"]
        T["1. Test Escolaridad + Edad"] --> P["Perfil Adaptativo JSON"]
        P --> UI["2. Workspace Blockly Adaptativo"]
        P --> AV["3. Avatar Interactivo (SVG + Voz)"]
        UI <--> ML["4. Motor IA Local (Visual / Texto)"]
        UI <--> AV
    end

    subgraph Backend["Agente Google ADK (adk-agent/)"]
        ADK["senior_model_coach (Gemini)"]
        TOOLS["Herramientas ADK:\n- evaluar_perfil_y_adaptar\n- sugerir_grupos_modelo\n- evaluar_ejemplos\n- usar_modelo_personal"]
        ADK --- TOOLS
    end

    AV <-->|Perfil + Estado + Voz/Texto| ADK
    UI -->|Exportar Telemetría| EXP["JSON / CSV Investigación"]
```

---

## 2. Segmentación Poblacional y Reglas de Adaptación

Para que el agente implementador entienda qué debe cambiar según el usuario, toda la UI y los prompts del agente ADK deben leer `UserAdaptiveProfile`:

| Segmento | Tamaño de Fuente | Modo Blockly | Voz del Avatar | Complejidad del Agente ADK |
| :--- | :---: | :--- | :--- | :--- |
| **60–80 años · N1/N2** | `20px` | 3 bloques, clic o arrastre guiado | Opcional / botón visible (`0.95x`) | Frases cortas ($\le 15$ palabras), analogías de cocina/hogar. |
| **60–80 años · N3/N4** | `18px` | 5–6 bloques + bloque `SI/ENTONCES` | Bajo demanda (`1.0x`) | Explicaciones claras, introduce concepto de *confianza (%)*. |
| **80–100 años · N1/N2** | `24px–26px` | **2 bloques gigantes**, `tap_to_snap` (sin arrastrar) | **Automática por defecto** (`0.80x`) | Frases muy cortas ($\le 10$ palabras), 1 instrucción por turno. |
| **80–100 años · N3/N4** | `22px` | 3–4 bloques grandes, `tap_to_snap` o clic asistido | Activada por defecto (`0.85x`) | Tono respetuoso (adulto, nunca infantil), pausado y claro. |

---

## 3. Boceto Visual de la Interfaz (Blockly + Avatar)

```text
+-----------------------------------------------------------------------------------+
|  AbueliA  |  Perfil: 80-100 · Nivel 2  |  [🔊 Voz: ON]  [A+ Letra]  [❓ Ayuda]    |
+-----------------------------------------+-----------------------------------------+
|                                         |                                         |
|   🧩 TUS BLOQUES PARA ENSEÑAR           |   🤖 TU APRENDIZ: "Don Pepe"            |
|                                         |                                         |
|   +---------------------------------+   |        .-------.                        |
|   | 1. 💊 Tema: Pastillas           |   |       /  o   o  \   (Celebrando ✨)     |
|   +---------------------------------+   |      |     ‿     |                      |
|                  |                      |       \  `---´  /                       |
|   +---------------------------------+   |        `-------´                        |
|   | 2. 📸 Mostrar ejemplos          |   |                                         |
|   |   Mañana (3)  |  Noche (3)      |   |   "¡Muy bien! Ya vi 3 fotos de cada    |
|   +---------------------------------+   |    pastilla. Toca el botón naranja      |
|                  |                      |    para que las aprenda."               |
|   +---------------------------------+   |                                         |
|   | 3. 🧠 [ ▶ Entrenar aprendiz ]   |   |   [ 🔊 Escuchar ]   [ 🎙️ Hablar ]       |
|   +---------------------------------+   |                                         |
+-----------------------------------------+-----------------------------------------+
```

---

## 4. Plan de Desarrollo de la IA (Especificación para el Agente)

### 4.1. Estructura de Archivos Objetivo

```text
AbueliA/
├── app/
│   ├── index.html                  # Contenedor principal accesible (WCAG AA/AAA)
│   ├── styles/
│   │   └── adaptive.css            # Variables CSS dinámicas por cohorte y escolaridad
│   ├── js/
│   │   ├── schooling-test.js       # Lógica del Test de Escolaridad + generación de UserAdaptiveProfile
│   │   ├── blockly-engine.js       # Motor de bloques adaptativos (tap_to_snap / guided_drag / full_blocks)
│   │   ├── avatar-controller.js    # SVG animado, máquina de estados, TTS y STT (Web Speech API)
│   │   ├── ml-classifier.js        # Clasificador local en navegador (Visual: KNN/RGB + Texto: TF-IDF/Naive Bayes)
│   │   └── telemetry.js            # Registro anónimo en localStorage y exportación JSON/CSV
├── adk-agent/
│   ├── agent.py                    # Definición del agente Google ADK (senior_model_coach)
│   ├── tools.py                    # Herramientas tipadas para adaptar lenguaje, sugerir y evaluar
│   ├── prompts.py                  # System instructions parametrizadas por age_cohort y schooling_level
│   └── requirements.txt            # google-adk, pydantic, fastapi/uvicorn (si se expone API)
├── docs/
│   ├── AJUSTES_PEDAGOGICOS.md
│   ├── PLAN_INVESTIGACION_REMOTA.md
│   ├── TEST_ESCOLARIDAD_Y_SEGMENTACION.md
│   └── ARQUITECTURA_BLOCKLY_Y_AVATAR.md
├── plantillas/
│   ├── SINTESIS_INVESTIGACION.md
│   └── TARJETAS_ASISTENTES.md
└── tests/
    ├── test_schooling_rubric.js    # Pruebas unitarias de puntuación y reglas de adaptación
    └── test_adk_agent.py           # Pruebas de herramientas y adaptación de tono del agente ADK
```

### 4.2. Contrato del Agente Google ADK (`adk-agent/`)

El agente `senior_model_coach` debe recibir en el contexto de sesión el objeto `UserAdaptiveProfile` y exponer las siguientes herramientas:

1. `adaptar_guia_por_perfil(age_cohort: str, schooling_level: str) -> dict`
   - Devuelve las reglas activas de comunicación: máximo de palabras por frase, analogía recomendada y estado inicial del Avatar.
2. `sugerir_grupos_modelo(tipo_modelo: str, tema: str, schooling_level: str) -> dict`
   - Propone 2 grupos concretos y ejemplos cotidianos (ej. para `"pastillas"` → `"Pastilla de la mañana"` vs `"Pastilla de la noche"`).
3. `evaluar_ejemplos(grupo_1_cantidad: int, grupo_2_cantidad: int, tipo_modelo: str) -> dict`
   - Valida si hay suficientes ejemplos (mínimo 3 por grupo) y si están balanceados; devuelve el estado sugerido del Avatar (`Celebrando` o `Dudando`) y un mensaje empático.
4. `usar_modelo_personal(grupo_predicho: str, confianza_porcentaje: float, pregunta_usuario: str) -> dict`
   - Traduce la predicción numérica del clasificador local a una respuesta conversacional cálida del Avatar, invitando a corregir si la confianza es $< 70\%$.

---

## 5. Fases de Implementación (Checklist para el Agente)

- [ ] **Fase 1 — Perfilado y Accesibilidad Base:** Implementar `app/styles/adaptive.css` y `app/js/schooling-test.js` siguiendo exactamente los 6 ítems, la rúbrica de 0–13 pts y el esquema JSON de `docs/TEST_ESCOLARIDAD_Y_SEGMENTACION.md`.
- [ ] **Fase 2 — Motor Blockly Adaptativo:** Implementar `app/js/blockly-engine.js` con soporte obligatorio para `tap_to_snap` (80–100 / N1) y `guided_drag` / `full_blocks` (60–80 / N3-N4).
- [ ] **Fase 3 — Avatar Interactivo Multimodal:** Implementar `app/js/avatar-controller.js` con los 3 personajes SVG, máquina de estados (`Saludando`, `Escuchando`, `Pensando`, `Celebrando`, `Dudando`, `Aprendiendo`), Web Speech API (`TTS` y `STT`).
- [ ] **Fase 4 — Motor IA Local + Agente Google ADK:** Implementar `app/js/ml-classifier.js` (clasificador visual y de texto sin dependencias pesadas) y `adk-agent/` con `google-adk`.
- [ ] **Fase 5 — Telemetría e Investigación Remota:** Conectar `app/js/telemetry.js` para registrar cohorte, puntaje de escolaridad, tiempo por bloque, correcciones y exportación JSON/CSV.

---

## 6. Plan de Verificación

1. **Verificación de lógica y sintaxis:**
   - `python -m py_compile adk-agent/*.py` y `pytest tests/test_adk_agent.py`.
   - `node --check app/js/*.js` y ejecución de `tests/test_schooling_rubric.js` validando los 4 niveles (`N1_ORAL` a `N4_AVANZADO`) y ambas cohortes (`60-80`, `80-100`).
2. **Verificación de accesibilidad y modos adaptativos:**
   - Probar en navegador el flujo completo simulando un usuario de `80-100` con `N1_ORAL` (verificando fuente $\ge 24\text{px}$, voz automática y encaje por un toque) y un usuario de `60-80` con `N4_AVANZADO`.
3. **Piloto remoto:**
   - Validar con 2 adultos mayores reales (uno de cada cohorte si es posible) y verificar la exportación de datos JSON/CSV hacia [plantillas/SINTESIS_INVESTIGACION.md](plantillas/SINTESIS_INVESTIGACION.md).
