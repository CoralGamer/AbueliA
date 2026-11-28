# Plan de Investigación de Usuarios Remota — AbueliA (Equipo DNS)

**Equipo:** DNS  
**Proyecto:** AbueliA — Plataforma web accesible para que adultos mayores creen sus propios modelos de IA  
**Modalidad:** 100% remota a través de la aplicación web (`app/`)

---

## 1. Objetivos de Investigación

1. **Comprender el modelo mental de "crear un modelo":** Evaluar si los adultos mayores comprenden la relación entre *dar ejemplos propios → entrenar al aprendiz → probar con algo nuevo → corregir si se equivoca* sin usar jerga técnica.
2. **Validar modalidades (Visual vs. Texto):** Medir qué tipo de modelo les resulta más intuitivo y útil en su vida cotidiana (reconocer objetos/pastillas/plantas con fotos vs. clasificar mensajes/recetas/posibles estafas en texto).
3. **Evaluar autonomía vs. acompañamiento:** Comparar la tasa de éxito y fricción entre adultos mayores que usan la app solos y quienes la usan acompañados por un familiar o cuidador.
4. **Identificar el dispositivo real en casa:** Registrar si acceden principalmente desde celular, tablet o computadora para optimizar la ergonomía definitiva.
5. **Medir el impacto del Agente Guía (Google ADK):** Validar si un guía paso a paso en lenguaje cálido reduce el miedo al error y mejora la calidad de los ejemplos que ingresan.

---

## 2. Hipótesis Principales

- **H1:** Usar analogías cotidianas (*"enseñar a un aprendiz con ejemplos"*) en lugar de términos técnicos (*"dataset"*, *"training"*, *"inference"*) permite que >75% de los participantes completen la creación de su primer modelo sin abandonar.
- **H2:** Los modelos visuales con ejemplos de su entorno cercano (pastillas, plantas, recibos) generan mayor conexión emocional inicial, mientras que los modelos de texto (detectar estafas o clasificar notas) muestran mayor utilidad percibida recurrente.
- **H3:** El dictado por voz y botones grandes ($\ge 48\text{px}$) reducen los reintentos en dispositivos móviles frente a la escritura manual.

---

## 3. Diseño del Estudio (100% Remoto en la App)

Toda la captura de datos ocurre directamente dentro de [app/index.html](file:///Users/danielleal/Desktop/Personal/GDG/AbueliA/app/index.html), distribuida mediante enlace a través de familiares, grupos de WhatsApp y comunidades:

| Etapa en la App | Qué se mide | Propósito |
| :--- | :--- | :--- |
| **Micro-encuesta inicial** | Uso solo vs. acompañado, dispositivo usado, tema de interés | Segmentar resultados sin formularios largos |
| **Telemetría de flujo** | Tiempo por paso, tipo de modelo (visual/texto), uso de ejemplos propios vs. muestra, reintentos, correcciones | Detectar puntos exactos de abandono o confusión |
| **Prueba del modelo y agente** | Si prueban con un ejemplo nuevo y si usan el chat/voz con el modelo creado | Validar comprensión de la predicción y corrección |
| **Micro-encuesta de cierre** | Facilidad percibida (1–5), comprensión ("¿qué hiciste hoy?"), utilidad y comentario libre (voz o texto) | Capturar voz del usuario y NPS cualitativo |

### Tamaño de Muestra Objetivo
- **Piloto inicial:** 5–10 sesiones remotas (enviando el enlace a familiares cercanos para validar claridad y exportación).
- **Estudio cuantitativo/cualitativo:** 30–100+ sesiones completadas en la app.

---

## 4. Ética, Privacidad y Accesibilidad

- **Cero datos sensibles:** Se recuerda desde la bienvenida no subir fotos de cédulas, tarjetas bancarias ni contraseñas.
- **Almacenamiento local y exportación controlada:** Los datos de investigación se guardan de forma anónima en el navegador (`localStorage`) y pueden exportarse en **JSON** o **CSV** desde el pie de página para análisis del Equipo DNS.
- **Ergonomía:** Tipografía base $\ge 18\text{px}$, alto contraste, una sola decisión principal por pantalla y lectura opcional en voz alta.
