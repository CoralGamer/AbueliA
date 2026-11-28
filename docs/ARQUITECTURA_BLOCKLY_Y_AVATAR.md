# Arquitectura Tipo Blockly Adaptativa y Avatar Interactivo — AbueliA

> **Propósito para el agente implementador:** Este documento especifica el diseño visual, funcional y técnico de la interfaz **tipo Blockly accesible** y del **Avatar propio interactivo**, ambos gobernados por el perfil adaptativo (`age_cohort` + `schooling_level`) obtenido en [TEST_ESCOLARIDAD_Y_SEGMENTACION.md](TEST_ESCOLARIDAD_Y_SEGMENTACION.md).

---

## 1. Concepto: "Bloques AbueliA" (Blockly sin código, 100% cotidiano)

En lugar de usar bloques de programación tradicionales (`if`, `while`, `print`), AbueliA usa **bloques visuales grandes con forma de rompecabezas** (basados en Google Blockly o un motor ligero de bloques encajables en HTML/SVG) donde cada bloque representa una acción humana para **enseñar a una IA**:

```text
+-------------------------------------------------------------------+
|  [ 🧩 1. ELEGIR QUÉ APRENDE ]                                     |
|     "Quiero que mi aprendiz distinga:  [ 💊 Pastillas ] "         |
+-------------------------------------------------------------------+
          | (encaja abajo)
          v
+-------------------------------------------------------------------+
|  [ 📸 2. MOSTRAR EJEMPLOS (Grupo A y Grupo B) ]                   |
|     Grupo A: "Pastilla de la mañana"  (3 fotos / ejemplos)        |
|     Grupo B: "Pastilla de la noche"   (3 fotos / ejemplos)        |
+-------------------------------------------------------------------+
          | (encaja abajo)
          v
+-------------------------------------------------------------------+
|  [ 🧠 3. ENTRENAR AL APRENDIZ ]                                   |
|     "Aprende de los ejemplos que te mostré"  [ ▶ Entrenar ]       |
+-------------------------------------------------------------------+
          | (encaja abajo)
          v
+-------------------------------------------------------------------+
|  [ 🔎 4. PROBAR Y CORREGIR ]                                      |
|     "Muestra algo nuevo → El Avatar te dice qué cree que es"      |
|     Si se equivoca: [ ✏️ Corregir al aprendiz ]                   |
+-------------------------------------------------------------------+
```

### Catálogo de Bloques por Nivel Adaptativo

| Bloque | Color (Alto Contraste) | Qué hace | Visible en N1/N2 | Visible en N3/N4 |
| :--- | :--- | :--- | :---: | :---: |
| **`bloque_tema`** | Azul profundo (`#1D4ED8`) | Elige el tema cotidiano (Pastillas, Plantas, Estafas, Recetas, Libre). | ✅ | ✅ |
| **`bloque_ejemplos`** | Verde bosque (`#15803D`) | Captura fotos (cámara) o frases (voz/texto) para Grupo A y Grupo B. | ✅ | ✅ |
| **`bloque_entrenar`** | Ámbar oscuro (`#B45309`) | Ejecuta el entrenamiento del clasificador local en el navegador. | ✅ | ✅ |
| **`bloque_probar`** | Púrpura (`#6D28D9`) | Evalúa un ejemplo nuevo y muestra la respuesta con porcentaje amigable. | ✅ | ✅ |
| **`bloque_regla_si`** | Teal (`#0F766E`) | Regla condicional simple: *"Si estás poco seguro (< 70%), pregunta de nuevo"*. | ❌ (oculto) | ✅ |
| **`bloque_avatar_voz`** | Rosa/Coral (`#BE123C`) | Personaliza cómo responde el Avatar (tono, lectura en voz alta, consejo extra). | Opcional | ✅ |

### Modos de Interacción del Workspace Blockly

1. **Modo `tap_to_snap` (Obligatorio para cohorte `80-100` o `N1_ORAL`):**
   - No requiere arrastrar y soltar (*drag & drop*), porque el temblor o la fatiga táctil hacen difícil encajar piezas pequeñas.
   - El adulto mayor simplemente **toca un bloque grande** de la izquierda (o pulsa *"Siguiente paso"*) y el bloque se desliza y encaja automáticamente con un sonido suave y animación clara.
2. **Modo `guided_drag` (Para cohorte `60-80` con `N2_BASICO` / `N3_INTERMEDIO`):**
   - Permite arrastrar bloques con zona de imán (*snap radius*) muy amplia (`48px`), y también ofrece un botón alternativo **"Encajar aquí"** dentro de cada bloque para accesibilidad total.
3. **Modo `full_blocks` (Para cohorte `60-80` con `N4_AVANZADO`):**
   - Permite reordenar bloques, editar parámetros dentro del bloque (ej. umbral de confianza, agregar una tercera categoría o regla `SI / ENTONCES`).

---

## 2. Avatar Propio Interactivo

El Avatar no es una foto estática: es el **rostro del aprendiz de IA** que el adulto mayor está entrenando. Vive en un panel lateral fijo (en escritorio/tablet) o en la cabecera compacta (en móvil) y reacciona en tiempo real a cada bloque.

### Personalización del Avatar (Sentido de pertenencia)
Al iniciar o desde el bloque `bloque_avatar_voz`, el adulto mayor elige la apariencia y nombre de su aprendiz:
- **Personajes base (SVG accesibles de alto contraste):**
  1. *Don Pepe / Doña Clara* (Aprendiz amable con gafas y delantal)
  2. *Brote* (Jardinero curioso con sombrero de paja)
  3. *Búho Sabio* (Compañero lector y paciente)
- **Nombre propio:** El usuario puede dictar el nombre de su asistente (ej. *"Mi ayudante Lupita"*).

### Máquina de Estados del Avatar

```mermaid
stateDiagram-v2
    [*] --> Saludando: Inicia sesión / Completa test
    Saludando --> Escuchando: Usuario activa micrófono o toca bloque
    Escuchando --> Pensando: Usuario suelta foto/texto o pulsa Entrenar
    Pensando --> Celebrando: Modelo entrenado o acierto en prueba
    Pensando --> Dudando: Confianza baja (< 65%) o faltan ejemplos
    Dudando --> Aprendiendo: Usuario presiona "Corregir al aprendiz"
    Aprendiendo --> Celebrando: Re-entrenamiento exitoso
    Celebrando --> Escuchando: Listo para siguiente pregunta
```

### Comportamiento Multimodal del Avatar
- **Animación visual:** Expresiones faciales claras (cejas, sonrisa, ondas animadas alrededor del Avatar cuando habla o escucha).
- **Voz (Text-to-Speech — Web Speech API `speechSynthesis`):**
  - Se adapta automáticamente al `tts_rate` del perfil (`0.80x` para `80-100`, `0.95x` para `60-80`).
  - Botón gigante siempre visible: `[ 🔊 Repetir lo que dijo ]` y `[ 🔇 Silenciar voz ]`.
- **Escucha (Speech-to-Text — Web Speech API `SpeechRecognition`):**
  - Botón de micrófono grande (`64px × 64px`) con texto claro: **`🎙️ Toca para hablar`**.
  - Mientras escucha, el Avatar inclina la cabeza y muestra las palabras transcritas en letra grande en tiempo real.

---

## 3. Cómo se conecta Blockly + Avatar + IA (Flujo Técnico)

```mermaid
sequenceDiagram
    actor U as Adulto Mayor
    participant B as Workspace Blockly
    participant AV as Avatar (UI + Voz)
    participant ML as Motor IA Local (JS/TF.js)
    participant ADK as Agente Guía (Google ADK)

    U->>B: Toca bloque "Mostrar Ejemplos" y dicta/toma fotos
    B->>AV: Notifica ejemplos agregados (Grupo A: 3, Grupo B: 2)
    AV->>ADK: Consulta evaluación pedagógica con UserAdaptiveProfile
    ADK-->>AV: Responde consejo adaptado a edad y escolaridad
    AV->>U: Habla consejo en voz clara y muestra animación
    U->>B: Toca bloque "Entrenar al Aprendiz"
    B->>ML: Entrena clasificador en navegador
    ML-->>B: Modelo listo (precisión estimada)
    B->>AV: Cambia estado a "Celebrando"
    U->>B: Toca bloque "Probar" con nuevo ejemplo
    B->>ML: Ejecuta predicción
    ML-->>AV: Predicción + % confianza
    AV->>U: Dice resultado y pregunta "¿Acerté o me corriges?"
```
