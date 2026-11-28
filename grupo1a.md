# Plan de Enseñanza e Implementación — Grupo 1A (AbueliA: Salud por Voz en WhatsApp)

> **Propósito:** Formar de manera **presencial** a personas de edad avanzada —sin conocimientos previos de ofimática ni computación— en el uso básico del computador y en la **creación de un asistente de Inteligencia Artificial enfocado en salud**, operado mediante **notas de voz en WhatsApp** y herramientas de IA con **reconocimiento de voz** adaptadas a limitaciones físicas propias de la edad.

---

## 1. Enfoque Pedagógico y Accesibilidad (Gerontagogía)

Alineado con la filosofía de **AbueliA**, este programa evita la enseñanza teórica o basada en código y posiciona a las personas mayores como **creadoras y protagonistas de su propio autocuidado**.

### Principios clave
1. **Cero supuestos de ofimática:** No se asume experiencia previa con teclado, mouse, archivos ni procesadores de texto. El computador se introduce de forma progresiva y siempre con un objetivo práctico.
2. **La voz como interfaz principal:** Para reducir barreras físicas (artritis, temblor fino, fatiga visual o dificultad para teclear), el **reconocimiento de voz (dictado)** y la **lectura en voz alta** son el canal prioritario en todas las sesiones.
3. **Aprendizaje basado en proyectos con sentido:** El eje temático es la **salud y el bienestar cotidiano**, un tema de alto interés personal que motiva la constancia y facilita la transferencia a la vida diaria.
4. **Lenguaje cotidiano sin tecnicismos:**
   - En lugar de *prompt* → **instrucción hablada**.
   - En lugar de *bot / flujo* → **asistente de WhatsApp**.
   - En lugar de *Speech-to-Text / TTS* → **escuchar y responder con voz**.
5. **Ritmo pausado y ergonomía:**
   - Sesiones con pausas activas de 10 minutos cada 45–50 minutos.
   - Tamaño de fuente del sistema al **150 %**, alto contraste, puntero del mouse ampliado y una sola ventana abierta a la vez.

---

## 2. Infraestructura y Herramientas de IA por Voz

### Requisitos del aula presencial
- **Ratio de acompañamiento:** 1 facilitador principal + 1 monitor de apoyo por cada **5 a 6 participantes**.
- **Estaciones de trabajo:** Computadores de escritorio o portátiles con pantalla amplia, mouse ergonómico, audífonos con micrófono (diadema cómoda) o micrófono de mesa con buena captación.
- **Conectividad:** Wi-Fi estable y acceso a la cuenta de WhatsApp de cada participante (en su celular y vinculada a WhatsApp Web cuando se practique en computador).

### Ecosistema de herramientas con reconocimiento de voz
| Uso en el taller | Herramientas sugeridas | Por qué ayuda a adultos mayores |
| :--- | :--- | :--- |
| **Dictado en el computador** | Dictado nativo (Windows `Win + H` / macOS Dictado) | Permite escribir en cualquier campo hablando, sin usar el teclado. |
| **Práctica conversacional con IA** | Gemini Live / ChatGPT Voice | Conversación natural por voz, sin menús complejos ni lectura extensa. |
| **Creación guiada del asistente** | Gems en Gemini / GPTs personalizados (con dictado por voz) | Permite definir reglas y personalidad del asistente de salud hablando. |
| **Bot de WhatsApp por audios** | Plantilla *no-code* preconfigurada por el equipo docente (ej. Make / n8n / Botpress + WhatsApp + transcripción de voz + LLM + respuesta en audio) | El participante diseña las instrucciones y pruebas del bot sin programar código. |

---

## 3. Arquitectura del Proyecto: Bot de Salud por Audios en WhatsApp

Durante el curso, cada participante (o pareja) construye y personaliza su propio asistente de salud que funciona dentro de un chat de WhatsApp mediante **notas de voz**.

```mermaid
flowchart LR
    A["Adulto mayor envía<br/>nota de voz por WhatsApp"] --> B["Reconocimiento de voz<br/>(Audio a texto)"]
    B --> C["Asistente de IA de Salud<br/>(Instrucciones creadas en taller)"]
    C --> D["Conversión a voz clara<br/>(Texto a audio)"]
    D --> E["Respuesta en WhatsApp<br/>(Audio + texto en letra grande)"]
```

### Catálogo de proyectos de salud sugeridos
Cada participante elige un proyecto según sus intereses de autocuidado:
1. **Recordatorio amigable de rutinas y medicamentos:** El usuario envía un audio (*"Ya me tomé la pastilla de la mañana"*) y el bot confirma, registra el hábito y recuerda la siguiente toma.
2. **Diario hablado de bienestar y síntomas:** El usuario cuenta cómo durmió o si sintió algún malestar; el asistente organiza un resumen sencillo para llevar a la próxima cita médica.
3. **Compañero de hidratación y pausas activas:** Envía sugerencias suaves de estiramientos, caminatas cortas y consumo de agua adaptadas a la movilidad de la persona.
4. **Traductor sencillo de hábitos saludables:** Explica en lenguaje claro y con voz pausada recomendaciones generales de alimentación, sueño o manejo del estrés.

> [!CAUTION]
> **Regla ética y de seguridad médica obligatoria:** Desde la sesión 1, todos los asistentes incluyen una instrucción fija: *"Nunca diagnostiques enfermedades ni cambies dosis de medicamentos. Si el usuario menciona dolor fuerte, mareo intenso o emergencia, indícale llamar de inmediato a un familiar o a los servicios de emergencia."*

---

## 4. Plan Curricular y Talleres Presenciales

- **Duración total:** 6 semanas (**12 sesiones presenciales**, 2 sesiones por semana de **2 horas** cada una, con descanso de 15 minutos).
- **Modalidad:** 100 % presencial, práctica y guiada paso a paso.

### Módulo 1: Primeros pasos en el computador sin miedo (Semanas 1)
- **Sesión 1 — Conociendo el computador y la accesibilidad:**
  - Encender y apagar correctamente, sostener el mouse sin tensión, ampliar el tamaño de la letra y activar el micrófono.
  - *Taller práctico:* "Mi primera frase dictada con la voz" (sin tocar el teclado).
- **Sesión 2 — Navegación básica y WhatsApp Web:**
  - Abrir el navegador, reconocer íconos clave (atrás, cerrar, micrófono) y vincular WhatsApp Web para ver mensajes en pantalla grande.
  - *Taller práctico:* Enviar y escuchar notas de voz desde WhatsApp Web.

### Módulo 2: Hablando con la Inteligencia Artificial (Semana 2)
- **Sesión 3 — ¿Qué es la IA? Conociendo a mi aprendiz digital:**
  - Explicación con analogías cotidianas. Primera conversación libre usando IA con reconocimiento de voz (Gemini Live / ChatGPT Voice).
  - *Taller práctico:* Hacer 3 preguntas habladas sobre bienestar cotidiano (ej. recetas bajas en sal, ejercicios suaves en silla).
- **Sesión 4 — Cómo dar buenas instrucciones con la voz:**
  - Aprender la fórmula simple: **Quién eres + Qué necesito + Cómo quiero que me respondas** (breve, amable y en palabras sencillas).
  - *Taller práctico:* Corregir al asistente cuando responde demasiado largo o con palabras difíciles.

### Módulo 3: Definiendo mi Proyecto de Salud (Semana 3)
- **Sesión 5 — Lluvia de ideas de autocuidado:**
  - Selección del proyecto personal o en parejas del catálogo de salud. Identificación de necesidades reales del día a día.
  - *Taller práctico:* Completar de forma hablada la **Ficha del Proyecto de Salud** (nombre del bot, objetivo, tono de voz y horario de uso).
- **Sesión 6 — Reglas de seguridad y privacidad en salud:**
  - Qué información sí se puede compartir y qué datos nunca deben dictarse (números de documento, cuentas bancarias, claves). Definición de los límites médicos del asistente.
  - *Taller práctico:* Dictar las "3 reglas de oro" que su asistente siempre deberá respetar.

### Módulo 4: Creando el Bot de WhatsApp por Audios (Semanas 4 y 5)
- **Sesión 7 — Construyendo el cerebro del asistente:**
  - Uso de dictado por voz para cargar las instrucciones y ejemplos del proyecto en el asistente personalizado.
  - *Taller práctico:* Probar 5 preguntas habladas y ajustar el tono hasta que suene cercano y claro.
- **Sesión 8 — Conectando el asistente al flujo de WhatsApp:**
  - Con apoyo directo de los monitores sobre la plantilla *no-code* preconfigurada, cada participante vincula su asistente al canal de pruebas de WhatsApp.
  - *Taller práctico:* Enviar el primer audio real por WhatsApp y escuchar la respuesta generada por su propia IA.
- **Sesión 9 — Afinando la comprensión de voz y respuestas:**
  - Pruebas hablando despacio, con ruido ambiental o con expresiones locales. Ajuste de la extensión de los audios de respuesta (máximo 30–40 segundos para evitar fatiga).
  - *Taller práctico:* Lista de chequeo de claridad de audio.
- **Sesión 10 — Integración en la rutina diaria:**
  - Simulación de un día completo usando el bot (mañana, tarde y noche) y resolución de dudas frecuentes (qué hacer si no entiende un audio o si se corta el internet).

### Módulo 5: Validación y Feria de Proyectos (Semana 6)
- **Sesión 11 — Pruebas entre compañeros:**
  - Intercambio de pruebas: cada participante envía audios al bot de un compañero para dar retroalimentación amable y aplicar mejoras finales.
- **Sesión 12 — Demo Day con familiares y cierre:**
  - Presentación presencial donde cada participante demuestra su bot de salud en WhatsApp enviando una nota de voz en vivo ante familiares o la comunidad.
  - Entrega de certificado de participación y guía impresa en letra grande para uso en casa.

---

## 5. Rúbricas de Evaluación

La evaluación es **formativa, motivadora y centrada en el progreso individual** (sin notas numéricas punitivas). Se aplica en dos momentos: diagnóstico intermedio (Sesión 6) y cierre (Sesión 12).

### Rúbrica 1: Autonomía Básica en el Computador y Accesibilidad
| Criterio | En inicio | En progreso | Logrado | Destacado |
| :--- | :--- | :--- | :--- | :--- |
| **Uso del computador y accesibilidad** | Requiere apoyo constante para encender el equipo y ubicar el cursor. | Realiza acciones básicas (abrir navegador, ajustar volumen) con guía verbal. | Opera de forma autónoma el mouse/micrófono y abre WhatsApp Web o la herramienta de IA. | Además de operar con autonomía, ajusta el zoom o volumen según su comodidad y apoya a compañeros. |
| **Uso del reconocimiento de voz** | Siente inseguridad al hablarle al micrófono y necesita que el monitor lo active. | Activa el dictado con recordatorio y logra enviar mensajes cortos. | Activa el micrófono por sí mismo, habla con claridad y revisa lo que el sistema entendió. | Utiliza el dictado por voz con naturalidad para corregir errores y redactar instrucciones completas. |

### Rúbrica 2: Creación y Diseño del Asistente de IA de Salud (Bot en WhatsApp)
| Criterio | En inicio | En progreso | Logrado | Destacado |
| :--- | :--- | :--- | :--- | :--- |
| **Definición del proyecto de salud** | Tiene una idea general de salud pero aún no define para qué usará el bot. | Define el tema de salud y al menos una tarea útil con ayuda del facilitador. | Define claramente el propósito, público (uso propio/familiar) y tono amable del asistente. | Diseña un proyecto muy bien estructurado que resuelve una necesidad real de su rutina diaria. |
| **Instrucciones y pruebas por audio en WhatsApp** | Envía un audio de prueba solo con asistencia paso a paso. | Envía audios al bot e identifica si la respuesta fue útil o confusa. | Envía audios por WhatsApp, evalúa las respuestas de voz y mejora las instrucciones de su bot. | Itera activamente su bot, logra respuestas claras/breves y lo demuestra con confianza ante otros. |
| **Seguridad, privacidad y ética médica** | No distingue aún qué datos son privados o espera diagnósticos médicos de la IA. | Recuerda las reglas de privacidad cuando se le pregunta. | Aplica las reglas de privacidad y reconoce que el bot es apoyo, nunca reemplazo del médico. | Incorpora mensajes de seguridad en su bot y explica a otros cómo usar la IA de forma responsable. |

---

## 6. Plan de Implementación Operativa y Contingencias

### Cronograma de implementación
1. **Fase 1 — Preparación (2 semanas antes):**
   - Adecuación del aula (sillas ergonómicas, buena iluminación sin reflejos, pruebas de micrófonos y Wi-Fi).
   - Configuración previa de las cuentas de prueba y de la plantilla *no-code* del bot de WhatsApp para evitar fricción técnica en clase.
   - Impresión de guías visuales en letra tamaño 16–18 pt.
2. **Fase 2 — Ejecución (6 semanas):**
   - Desarrollo de las 12 sesiones presenciales con registro breve de asistencia y bienestar al inicio de cada encuentro.
   - Bitácora de facilitadores para detectar quién necesita apoyo adicional 1 a 1.
3. **Fase 3 — Seguimiento (2 semanas después del cierre):**
   - Encuesta oral o por nota de voz en el grupo de WhatsApp del taller para medir si siguen usando su asistente de salud y resolver dudas puntuales.

### Plan de contingencia técnica
- **Falla de internet en el aula:** Tener actividades offline preparadas (tarjetas impresas para diseñar conversaciones del bot en papel y practicar en voz alta por parejas).
- **Dificultad con el micrófono del computador:** Usar el teléfono celular del participante directamente con WhatsApp y dictado móvil, manteniendo el mismo objetivo pedagógico.
- **Fatiga visual o auditiva:** Reducir el tiempo frente a pantalla, aumentar pausas activas y trabajar en formato conversacional grupal.
