# Test de Escolaridad y Segmentación Etaria — AbueliA

> **Propósito para el agente implementador:** Este documento define el **instrumento de evaluación inicial** (Test de Escolaridad y Perfil Cognitivo-Digital) y las **reglas de segmentación** entre adultos mayores de **60–80 años** y **80–100 años**. La aplicación debe ejecutar este flujo al inicio (o permitir que un familiar lo complete) para configurar automáticamente la interfaz tipo Blockly, el comportamiento del Avatar y el tono del Agente IA (Google ADK).

---

## 1. Por qué segmentar (60–80 vs. 80–100 años) y medir escolaridad

No existe un único perfil de "adulto mayor". Tratar igual a una persona de 65 años con secundaria completa que a una persona de 88 años con primaria incompleta genera frustración, fatiga visual o sensación de incapacidad.

```mermaid
flowchart TD
    A["Inicio en AbueliA"] --> B["Paso 1: Rango de Edad"]
    B -->|60 a 80 años| C["Cohorte A: Adulto Mayor Activo"]
    B -->|80 a 100 años| D["Cohorte B: Cuarta Edad / Longevo"]
    C --> E["Paso 2: Test Breve de Escolaridad (Voz + Visual)"]
    D --> E
    E --> F{"Nivel de Escolaridad Detectado"}
    F -->|Nivel 1: Sin escolaridad / Primaria inc.| G["Modo Guiado por Voz + 2 Bloques Gigantes"]
    F -->|Nivel 2: Primaria completa| H["Modo Visual Simple + 3-4 Bloques"]
    F -->|Nivel 3: Secundaria / Bachillerato| I["Modo Blockly Estándar + Personalización"]
    F -->|Nivel 4: Técnico / Universitario| J["Modo Blockly Completo + Lógica Condicional"]
```

### Diferencias clave por cohorte de edad

| Dimensión | Cohorte A: **60 a 80 años** | Cohorte B: **80 a 100 años** |
| :--- | :--- | :--- |
| **Motricidad fina** | Puede tocar botones medianos/grandes y arrastrar bloques con guía visual. | Posible temblor o rigidez articular; **prohibido exigir arrastre preciso** (usar toque único: *tocar bloque → se encaja solo*). |
| **Fatiga visual y auditiva** | Fuente base $\ge 18\text{px}$, contraste alto estándar. | Fuente base $\ge 22\text{px}$–$26\text{px}$, contraste máximo (WCAG AAA), lectura en voz alta **activada por defecto** a velocidad `0.85x`. |
| **Carga cognitiva por pantalla** | Hasta 3–4 bloques visibles en la bandeja a la vez. | Máximo **1 acción principal por pantalla** y 2 bloques grandes a la vez. |
| **Ritmo de sesión** | Bloques de 15–20 minutos. | Micro-retos de 5–8 minutos con pausas y refuerzo positivo constante del Avatar. |
| **Uso de voz vs. texto** | Mixto (dictado por voz + teclado grande opcional). | **Voz primero** (el Avatar pregunta y escucha; el teclado es opcional). |

---

## 2. Test de Grado de Escolaridad (Diseño Empático y Sin Estigma)

### Reglas de oro del test
1. **Nunca llamarlo "examen" ni "test de inteligencia":** Presentarlo como *"Ayúdanos a ajustar el tamaño de letra y la forma en que tu aprendiz te habla"*.
2. **Lectura en voz alta automática:** Cada pregunta tiene un botón grande de altavoz (`🔊 Escuchar pregunta`) que se reproduce automáticamente si el usuario no toca la pantalla en 4 segundos.
3. **Respuestas con iconos grandes y lenguaje cotidiano:** Ninguna pregunta requiere escribir texto largo.
4. **Duración máxima:** 6 preguntas (~90 segundos en total).

---

### Preguntas del Test (Para implementar en la pantalla de bienvenida)

#### Bloque A: Perfil Demográfico y Autonomía (No puntúa escolaridad, define cohorte y ergonomía)

- **P0. Edad aproximada:**
  - `[ 🌱 Entre 60 y 70 años ]` → `cohorte: "60-80"`
  - `[ 🌿 Entre 71 y 80 años ]` → `cohorte: "60-80"`
  - `[ 🌳 Entre 81 y 90 años ]` → `cohorte: "80-100"`
  - `[ 🌟 Más de 90 años ]` → `cohorte: "80-100"`

- **P0b. ¿Quién está usando la aplicación ahora?**
  - `[ 🙋 Estoy solo/a ]`
  - `[ 👨‍👩‍👧 Con un familiar o cuidador ]`

---

#### Bloque B: Medición Directa e Indirecta del Grado de Escolaridad (6 ítems)

> **Nota pedagógica:** Muchos adultos mayores no recuerdan o sienten pudor al decir cuántos años fueron a la escuela. Por eso combinamos **1 pregunta directa amable** con **5 micro-tareas funcionales cotidianas** (lectura, comprensión, cálculo simple, clasificación y abstracción).

##### Ítem 1 — Trayectoria educativa (Autoreporte amable)
**Pregunta:** *"Cuando eras joven, ¿hasta qué etapa pudiste estudiar? (Todos los caminos son valiosos)"*
- `[ A ]` No pude ir a la escuela o solo los primeros años (0 pts)
- `[ B ]` Terminé la primaria (1 pt)
- `[ C ]` Cursé parte o toda la secundaria / bachillerato (2 pts)
- `[ D ]` Hice estudios técnicos, normales o universitarios (3 pts)

##### Ítem 2 — Lectoescritura funcional cotidiana (Reconocimiento de cartel)
**Pregunta (con imagen de un letrero simple):** *"Imagina que vas al centro de salud y ves este letrero: **'FARMACIA — ABIERTO DE 8 AM A 2 PM'**. ¿Qué significa?"*
- `[ A ]` Prefiero que me lo lean en voz alta (0 pts)
- `[ B ]` Que allí venden medicinas hasta las 2 de la tarde (2 pts)
- `[ C ]` Que abre por la noche (0 pts)
- `[ D ]` Que es una tienda de ropa (0 pts)

##### Ítem 3 — Cálculo numérico práctico (Vuelto / Cambio en tienda)
**Pregunta:** *"Si compras un pan que cuesta **\$3** y pagas con un billete de **\$10**, ¿cuánto dinero te devuelven?"* *(Mostrar ilustraciones de monedas/billetes)*
- `[ A ]` \$5 (0 pts)
- `[ B ]` \$7 (2 pts)
- `[ C ]` \$13 (0 pts)
- `[ D ]` No estoy seguro/a (0 pts)

##### Ítem 4 — Comprensión de secuencia lógica (Receta / Instrucción)
**Pregunta:** *"Para preparar un té: 1) Calienta el agua, 2) Pon la bolsita en la taza, 3) Echa el agua caliente. ¿Qué pasa si pones la bolsita **después** de tomar el té?"*
- `[ A ]` El té sale más rápido (0 pts)
- `[ B ]` Solo tomaste agua caliente sin sabor (2 pts)
- `[ C ]` Es exactamente lo mismo (0 pts)

##### Ítem 5 — Clasificación por categoría (Base del pensamiento de modelos IA)
**Pregunta:** *"Tienes sobre la mesa: una **manzana**, un **banano** y un **zapato**. ¿Cuál NO pertenece al mismo grupo?"* *(Con dibujos grandes)*
- `[ A ]` La manzana (0 pts)
- `[ B ]` El zapato (2 pts)
- `[ C ]` El banano (0 pts)

##### Ítem 6 — Relación causa-efecto digital (Familiaridad con instrucciones)
**Pregunta:** *"Si le pides a un ayudante nuevo: 'Tráeme una camisa', pero hay camisas rojas y azules, ¿qué le faltó a tu instrucción?"*
- `[ A ]` Hablarle más fuerte (0 pts)
- `[ B ]` Decirle de qué color la quieres (2 pts)
- `[ C ]` No le faltó nada (0 pts)

---

## 3. Rúbrica de Puntuación y Clasificación

**Puntaje máximo posible:** `13 puntos` (Ítem 1: 0–3 pts; Ítems 2–6: 0 o 2 pts cada uno).

| Puntaje Total | Nivel de Escolaridad Funcional | Código de Perfil | Descripción |
| :---: | :--- | :---: | :--- |
| **0 – 3 pts** | **Nivel 1: Inicial / Oral** | `N1_ORAL` | Sin escolaridad formal o lectoescritura muy básica. Aprende mejor escuchando, mirando iconos y hablando. |
| **4 – 7 pts** | **Nivel 2: Primaria Funcional** | `N2_BASICO` | Lee frases cortas, maneja cuentas simples y sigue secuencias de 2–3 pasos. |
| **8 – 10 pts** | **Nivel 3: Secundaria / Intermedio** | `N3_INTERMEDIO` | Comprende relaciones lógicas, categorías y reglas condicionales simples (*"si pasa X, haz Y"*). |
| **11 – 13 pts** | **Nivel 4: Avanzado / Profesional** | `N4_AVANZADO` | Alta comprensión lectora y abstracción; puede combinar múltiples bloques y personalizar criterios de la IA. |

> [!IMPORTANT]
> **Regla de seguridad pedagógica:** Si el usuario selecciona en el Ítem 1 *"No pude ir a la escuela"* (0 pts) o elige *"Prefiero que me lo lean en voz alta"* en el Ítem 2, el sistema **activa inmediatamente el modo audio-primero** sin importar el resto de la puntuación, para evitar cualquier barrera lectora.

---

## 4. Matriz de Adaptación Automática (Edad × Escolaridad)

El resultado del test produce un objeto `UserAdaptiveProfile` que controla toda la experiencia:

| Cohorte × Nivel | Interfaz Visual (CSS/UI) | Mecánica Blockly | Rol del Avatar | Lenguaje del Agente ADK |
| :--- | :--- | :--- | :--- | :--- |
| **60–80 × N1/N2** | Fuente `20px`, alto contraste, texto mínimo + iconos grandes. | **3 bloques** pre-armados; clic para rellenar con voz o foto. | Guía paso a paso; lee todo en voz alta si el usuario toca el botón o duda >5s. | Frases cortas ($\le 15$ palabras), cero tecnicismos, analogías de cocina/casa. |
| **60–80 × N3/N4** | Fuente `18px`, paleta cálida clara, espacio de trabajo amplio. | **5–6 bloques** arrastrables (*Ejemplos*, *Regla*, *Entrenar*, *Probar*, *Corregir*). | Compañero interactivo que celebra aciertos y sugiere mejoras al modelo. | Explicaciones claras, puede introducir conceptos como *"confianza del aprendiz"*. |
| **80–100 × N1/N2** | Fuente `24px–26px`, contraste máximo (AAA), **1 botón por pantalla**. | **2 bloques gigantes** (*"Mostrar ejemplo"* → *"Probar"*); **sin arrastrar** (un toque encaja). | **Protagonista central:** conversa por voz, anima cada toque, velocidad `0.80x`. | Frases muy cortas ($\le 10$ palabras), tono cálido, repite con paciencia si hay error. |
| **80–100 × N3/N4** | Fuente `22px`, botones $\ge 56\text{px}$, poco texto por tarjeta. | **3–4 bloques grandes** con encaje por clic o arrastre asistido. | Conversador atento; resume resultados en voz alta y muestra porcentaje visual. | Respetuoso, intelectualmente adulto (nunca infantil), claro y pausado. |

---

## 5. Esquema JSON del Resultado del Test (Para el Agente Implementador)

La aplicación debe guardar este objeto en `localStorage` bajo `abuelia_user_profile` y enviarlo como contexto en cada llamada al agente Google ADK:

```json
{
  "profile_version": "1.0",
  "age_cohort": "80-100",
  "age_bracket_detail": "81-90",
  "accompanied": false,
  "schooling_test": {
    "raw_score": 5,
    "max_score": 13,
    "self_reported_education": "primaria",
    "prefers_audio_first": true,
    "items": {
      "q1_education": 1,
      "q2_reading": 2,
      "q3_math": 2,
      "q4_sequence": 0,
      "q5_category": 0,
      "q6_instruction": 0
    }
  },
  "adaptive_config": {
    "schooling_level": "N2_BASICO",
    "font_size_px": 24,
    "tts_auto": true,
    "tts_rate": 0.85,
    "blockly_interaction_mode": "tap_to_snap",
    "max_visible_blocks": 3,
    "agent_vocabulary_tier": "simple_analogies"
  }
}
```
