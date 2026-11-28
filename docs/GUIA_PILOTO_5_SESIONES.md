# Guía Operativa y Pedagógica del Piloto AbueliA (5 Sesiones)

> **Propósito:** Manual de campo listo para ejecutar el piloto **AbueliA** con personas mayores (`60–74` y `75+`), fiel al [Plan Maestro Unificado](../planes_de_implementacion/PLAN_MAESTRO_UNIFICADO.md). Elimina barreras técnicas, cuentas y fricciones para que cada participante **cree, audite y lleve en su bolsillo** su propia solución de Inteligencia Artificial en 5 semanas.

---

## 1. Principios Rectores y Política Cero Fricción

- **Público foco:** Personas mayores (`60–74` y `75+`) que ya usan WhatsApp o celular, con poca o nula experiencia en computador.
- **Formato del grupo:** `6 a 10` participantes por cohorte, en centro comunitario, biblioteca o Centro Día.
- **Duración:** `5 sesiones` semanales de `75 minutos` cada una (incluye **pausa activa de 10 minutos** en cada encuentro) + **Misiones #1 a #4** por WhatsApp entre sesiones.
- **Ratio de acompañamiento:** **1 facilitador cada 2–3 participantes** (puede apoyarse con estudiantes de **Servicio Social Estudiantil** previamente capacitados).
- **Política Cero Fricción:** **Cero cuentas, cero correos, cero contraseñas, cero instalaciones.** Todo corre en navegador web o archivos HTML locales (`plantillas/`).
- **Interacción estándar (`tap_to_snap`):** **Solo clic izquierdo simple.** Prohibido *drag & drop* (arrastrar y soltar), doble clic rápido o *mantener pulsado* para grabar. Para captura o dictado por voz se usa **clic único + cuenta regresiva visual de 3 segundos**.
- **Código de colores único en toda la experiencia:**
  - 🟦 **Azul = Ejemplos** (cargar, curar y organizar datos).
  - 🟨 **Amarillo = Entrenar** (entrenar modelo, calibrar umbral y hacer pruebas).
  - 🟩 **Verde = Probar / Usar** (conectar a voz/conocimiento y llevar al celular).

```text
[En Casa - Misión Semanal]        [En el Aula - Pantalla Grande]        [En su Bolsillo - Offline-First]
  Fotos o notas de voz en   ──►     Curan datos, entrenan modelo  ──►     Escanean Código QR con su celular
  WhatsApp (lo que ya dominan)      y prueban errores sin código          y usan su propia IA con voz en casa
```

---

## 2. Capacitación de Facilitadores (45 minutos — Fase 0)

Antes de iniciar la cohorte, todo el equipo facilitador (incluidos voluntarios o estudiantes de Servicio Social Estudiantil) debe completar este taller práctico de **45 minutos**:

### Agenda de Capacitación (45 min)

| Tiempo | Bloque | Qué se practica |
| :---: | :--- | :--- |
| **0–10 min** | **Política Cero Fricción y Código de Colores** | Repaso de las 3 reglas: cero logins, solo clic izquierdo (`tap_to_snap`), y mapa 🟦 Azul / 🟨 Amarillo / 🟩 Verde. |
| **10–25 min** | **Regla de las Manos Atrás (Simulación en parejas)** | Un facilitador actúa como participante (60+ o 75+) y otro guía. **Regla estricta:** el facilitador guía con preguntas y señala con el dedo a 10 cm de la pantalla, pero **NUNCA toma el mouse ni el teclado**. |
| **25–35 min** | **Modo Acompañante y Ritmo Emocional** | Cómo responder sin infantilizar, validar el error como hallazgo (*"¡Qué bueno que falló, ahora sabemos qué enseñarle!"*) y respetar la pausa activa y la fatiga visual/articular. |
| **35–45 min** | **Protocolo Offline, Seguridad y Bitácora** | Cómo abrir las plantillas desde la USB si falla internet, cómo aplicar la *Regla de la Cafetería*, la *Regla Ética de Salud* y cómo llenar la *Bitácora de Fricciones Semanal*. |

### Decálogo del Modo Acompañante
1. **Manos atrás:** Si tomas el mouse para "hacerlo rápido", rompes la autonomía (y el KPI de la Sesión 3).
2. **Pregunta antes de señalar:** *"¿De qué color es el botón que necesitamos ahora?"* antes de apuntar al botón.
3. **Un paso a la vez:** No expliques 4 pantallas juntas; celebra cada clic logrado.
4. **Cero jerga técnica:** Di *"ejemplos"* en vez de *dataset*, *"nivel de seguridad"* en vez de *umbral de confianza*, *"cuaderno"* en vez de *base de conocimiento*.
5. **Ritmo humano:** Si alguien se cansa o le duelen las manos, prioriza la voz o toma un descanso; nunca presiones por tiempo.

---

## 3. Checklist de Fase 0 y Contingencia Offline

### A. Preparación previa (Semanas 1–2 — Fase 0)
- [ ] **Capacitación completa:** Todo el equipo facilitador completó los `45 min` de *Regla de las Manos Atrás* y *Modo Acompañante*.
- [ ] **Prueba piloto previa:** Probar el flujo completo (Sesiones 1 a 4 en versión rápida) con **2 adultos mayores** antes de abrir el piloto comunitario.
- [ ] **Computadores listos (ratio 1:2–3):**
  - [ ] **Mouse ergonómico conectado** en cada equipo.
  - [ ] **Touchpad desactivado** (en configuración del sistema o tecla de función) para evitar clics accidentales con la palma.
  - [ ] Zoom del navegador verificado y audio/parlantes probados para lectura en voz alta.
- [ ] **Carpetas de trabajo en el escritorio** preparadas con código de color o nombre claro: `01_AZUL_Ejemplos`.

### B. Contingencia Offline (Obligatoria en el aula)
- [ ] **Memoria USB de respaldo** en el aula (una por cada 3 equipos o una maestra lista para copiar) con:
  - `plantillas/plantilla_puente_voz.html` (Vía A — IA Perceptual con Voz).
  - `plantillas/plantilla_guardian_memoria.html` (Vía B — Guardián de Conocimiento Propio).
  - `plantillas/kit_imprimible_abuelia.html` (para reimprimir de emergencia).
- [ ] **3 datasets de respaldo precargados** (incluidos en `plantilla_puente_voz.html` y en carpeta USB):
  1. **Plantas** (medicinales / jardín).
  2. **Especias** (cocina).
  3. **Gestos** (mano abierta, puño, saludo, etc.).
- [ ] **Modo sin internet:** Verificar que todas las plantillas abren haciendo doble clic local (`file:///...`) sin requerir Wi-Fi, cuentas ni API keys.

### C. Kit Impreso en el Aula (`plantillas/kit_imprimible_abuelia.html`)
- [ ] **Consentimientos Claros** (1 por participante, letra grande `>=18px–22px`).
- [ ] **Encuestas Pre-Taller** (Sesión 1) y **Post-Taller** (Sesión 5).
- [ ] **Hojas de Pruebas — Juego "Engaña a tu IA"** (Sesión 3).
- [ ] **Bitácora de Fricciones Semanal** (1 por sesión para el equipo facilitador).
- [ ] **Certificados "Creador/a de IA — AbueliA"** (listos para Sesión 5).
- [ ] **Tarjetas físicas** para la actividad sin pantallas de la Sesión 1 (ej. cocina vs. jardín o remedios vs. condimentos).

---

## 4. Desarrollo Minuto a Minuto: 5 Sesiones (75 min c/u) + Misiones

> **Nota operativa:** Todas las sesiones duran exactamente **75 minutos**, incluyendo una **pausa activa de 10 minutos** (estiramiento suave de manos, cuello y vista, hidratación y charla).

---

### Sesión 1: Desmitificar la IA y Configurar mi Entorno (75 min)

**Objetivo:** Romper el miedo inicial, ajustar la pantalla/voz a la ergonomía de cada persona, comprender qué es aprender con ejemplos y blindarse contra estafas digitales.

| Minutos | Bloque | Actividad y Guion del Facilitador |
| :---: | :--- | :--- |
| **00–10** | **Bienvenida, Consentimiento y Encuesta Pre** | Presentación cálida. Lectura en voz alta del **Consentimiento Claro** (1 página, letra grande): *no es obligatorio mostrar el rostro; sus ejemplos son suyos y pueden borrarlos cuando quieran*. Llenan la **Encuesta Pre-Taller** (escala 1–5 con caras grandes). |
| **10–15** | **Miniajuste de Accesibilidad (5 min)** | Cada participante elige su perfil ergonómico y prueba el mouse ergonómico (**touchpad desactivado**, solo clic izquierdo simple):<br>• **Cohorte 60–74:** letra `20px`, velocidad de voz `0.90x`.<br>• **Cohorte 75+:** letra `24px`, velocidad de voz `0.82x`. |
| **15–35** | **Actividad sin pantallas (20 min)** | **Juego de Tarjetas Físicas** (ej. *cocina vs. jardín* o *remedios vs. condimentos*):<br>1. Intentan inventar **3 reglas fijas** para clasificarlas (ej. *"si es verde es jardín"* → falla con el cilantro o la menta).<br>2. Luego actúan como máquina que aprende viendo **muchos ejemplos variados**. Conclusión clave: *"La IA no adivina por magia; aprende de los ejemplos que tú le muestras."* |
| **35–45** | **Pausa Activa (10 min)** | Estiramiento suave de dedos y muñecas, descanso visual mirando a lo lejos, agua/café. |
| **45–65** | **Primer Contacto, Privacidad y Anti-Estafas (20 min)** | • **Regla de la Cafetería (5 min):** *"La IA es como hablar en voz alta en una cafetería: sirve para recetas, plantas o historias, nunca para cédula, claves, direcciones ni cuentas bancarias."*<br>• **Escudo Anti-Estafas (10 min prácticos):** Simulacro de mensajes reales de WhatsApp con urgencia falsa o supuestas voces clonadas de un familiar pidiendo dinero. Regla de oro: **"Pausa, piensa y verifica por llamada directa."**<br>• **Demo guiada (5 min):** Probar una demo ya entrenada usando **solo clic único (`tap_to_snap`)**. |
| **65–75** | **Cierre y Misión #1** | Explicar la tarea de la semana y verificar que todos tengan el grupo/chat de WhatsApp del taller listo. |

#### 📱 Misión #1 (En casa, por WhatsApp)
> *"Elige un tema real de tu vida (plantas, especias, objetos de cocina, medicamentos por empaque, etc.) y envía al grupo **10 fotos** (5 de una categoría y 5 de otra) aplicando la **Regla de los 3 Cambios**: distinto ángulo, distinta distancia y distinta luz o fondo. Si harás un asistente hablado, envía **3 notas de voz** contando una receta o rutina."*

---

### Sesión 2: El Arte de los Datos — Curar, Limpiar y Evitar Trampas (75 min)

**Objetivo:** Pasar sus propios datos de WhatsApp al computador, aprender que la calidad importa más que la cantidad y enseñar a la IA cuándo guardar silencio.

| Minutos | Bloque | Actividad y Guion del Facilitador |
| :---: | :--- | :--- |
| **00–10** | **Revisión de Misión #1** | En ronda rápida, celebran las fotos y audios enviados por WhatsApp. Recuerdan la **Regla de la Cafetería** revisando que ninguna foto muestre direcciones, cédulas o rostros no deseados. |
| **10–30** | **Del Celular a la Carpeta 🟦 Azul (20 min)** | Con **Manos Atrás**, cada participante abre WhatsApp Web (o recibe sus fotos en la carpeta preparada si prefiere evitar escaneo) y guarda sus ejemplos en carpetas **🟦 Azul = Ejemplos**, separadas por categoría. |
| **30–40** | **Pausa Activa (10 min)** | Ejercicios de hombros y manos, hidratación. |
| **40–55** | **Auditoría de Calidad (15 min)** | Revisan sus fotos en pantalla grande (`20px`/`24px`). Eliminan fotos **borrosas, muy oscuras o repetidas**. Idea fuerza: *"Menos ejemplos buenos valen más que muchos malos."* |
| **55–68** | **Clase obligatoria: "Nada / Fondo" (13 min)** | Explican qué pasa si la cámara apunta a la mesa vacía o hay silencio: si no existe la clase **"Nada / Fondo"**, la IA inventa una respuesta. Toman o seleccionan 5 ejemplos de mesa/pared/fondo vacío y los guardan en la carpeta **"Nada / Fondo"**. |
| **68–75** | **Cierre y Misión #2** | Explican cómo poner a prueba su IA la próxima semana. |

#### 📱 Misión #2 (En casa, por WhatsApp)
> *"Trae o envía **5 ejemplos 'difíciles'** de tu tema (con poca luz, otro ángulo, medio tapados o con ruido de fondo) para intentar confundir y poner a prueba tu IA en la próxima sesión."*

---

### Sesión 3: Entrenar, Auditar y "Engañar" a mi IA (75 min)

**Objetivo:** Entrenar su propio modelo sin ayuda del facilitador tocando el mouse, descubrir sus fallos mediante pruebas adversariales y calibrarlo con datos.

| Minutos | Bloque | Actividad y Guion del Facilitador |
| :---: | :--- | :--- |
| **00–20** | **Cargar (🟦 Azul) y Entrenar (🟨 Amarillo) (20 min)** | Siguiendo la **Regla de las Manos Atrás**, cada participante carga sus carpetas **🟦 Azul** (incluyendo **"Nada / Fondo"**) en la plantilla local y hace clic único en **🟨 Amarillo = Entrenar** (sin login ni API keys). |
| **20–40** | **Juego "Engaña a tu IA" (20 min)** | Pruebas adversariales con los **5 ejemplos difíciles** de la Misión #2 y objetos en vivo. En su **Hoja de Pruebas** (letra grande), anotan:<br>• ¿Qué mostró?<br>• ¿Acertó o falló?<br>• **¿Qué datos faltaron?** |
| **40–50** | **Pausa Activa (10 min)** | Pausa activa, descanso visual y comentario grupal sobre los fallos más graciosos. |
| **50–68** | **Calibración: Umbral 85% + 5 Ejemplos Correctivos (18 min)** | • Ajustan el **umbral de confianza** (ej. subir a **`85%`**) para que la IA no responda si tiene dudas.<br>• Añaden **5 ejemplos correctivos** justo en las situaciones donde se confundió y reentrenan (**🟨 Amarillo**). |
| **68–75** | **Cierre y Misión #3** | Preparan la voz de su asistente para la Sesión 4. |

#### 📱 Misión #3 (En casa, por WhatsApp)
> *"Dicta en nota de voz o anota el **mensaje exacto en español** que quieres que tu IA **diga en voz alta** cuando reconozca cada categoría (por ejemplo: 'Esta es manzanilla, sirve para calmar el estómago')."*

---

### Sesión 4: Conectar la IA a una Solución Real + Código QR al Celular (75 min)

**Objetivo:** Convertir el modelo entrenado en una herramienta útil (**🟩 Verde = Probar/Usar**) y llevarla en su propio celular sin instalar apps.

| Minutos | Bloque | Actividad y Guion del Facilitador |
| :---: | :--- | :--- |
| **00–10** | **Elección de Vía y Regla Ética de Salud (10 min)** | Cada participante elige **una de dos vías 100% locales y sin API keys**:<br>• **Vía A — IA Perceptual con Voz (Visión / Audio / Gestos):** `plantillas/plantilla_puente_voz.html` (texto gigante + lectura automática por voz en español).<br>• **Vía B — Guardián de Conocimiento Propio (Salud, Recetas u Oficio):** `plantillas/plantilla_guardian_memoria.html` (carga por dictado de voz o texto simple; responde **solo** con su conocimiento — cero alucinaciones).<br><br>**Regla Ética de Salud (obligatoria si toca bienestar/medicamentos):** *"Nunca diagnostiques ni cambies dosis médicas; ante dolor fuerte o emergencia, indica llamar a un familiar o urgencias."* |
| **10–35** | **Configurar su Solución 🟩 Verde (25 min)** | • En **Vía A:** conectan categorías y escriben/pegan los mensajes en español de la Misión #3, probando la velocidad de voz (`0.90x` o `0.82x`).<br>• En **Vía B:** cargan por dictado (clic único + cuenta regresiva de 3 s) o texto simple sus recetas, rutinas o memorias, y verifican que **no invente** respuestas fuera de su cuaderno. |
| **35–45** | **Pausa Activa (10 min)** | Estiramiento y preparación de los celulares. |
| **45–68** | **Paso al Bolsillo: Código QR al Celular (23 min)** | Generan el **Código QR** dentro de la plantilla local, lo escanean con la cámara o WhatsApp de su celular y verifican que su proyecto abre y habla sin instalar aplicaciones. *(Si no hay red local en el aula, prueban en modo bolsillo desde la copia local/USB o enlace offline generado).* |
| **68–75** | **Cierre y Misión #4** | Invitación oficial para que traigan a un familiar o vecino a la Feria de la Sesión 5. |

#### 📱 Misión #4 (En casa, por WhatsApp)
> *"Muestra tu IA funcionando en tu celular a un familiar, amigo o vecino y envía una nota de voz o mensaje contando cuál fue su reacción para compartirla en la Feria."*

---

### Sesión 5: Feria de Creadores AbueliA (75 min — Abierta a Familias)

**Objetivo:** Celebrar la autonomía y el rol de **creadores/as** (no solo consumidores), evaluar el impacto del piloto y entregar certificados.

| Minutos | Bloque | Actividad y Guion del Facilitador |
| :---: | :--- | :--- |
| **00–10** | **Bienvenida a Familias y Preparación** | Recibimiento a familiares y vecinos. Breve encuadre: hoy las personas mayores muestran **la IA que ellas mismas enseñaron**. |
| **10–45** | **Demostraciones en Vivo (35 min)** | **3 minutos por participante** (en grupos de 6–10, ajustar turnos ágiles). Cada creador/a muestra su IA en pantalla o celular y responde **2 preguntas clave**:<br>1. *"¿Qué problema de tu vida resuelve tu IA?"*<br>2. *"¿Qué error cometía al principio y cómo lo corregiste con datos?"* |
| **45–55** | **Pausa Activa / Compartir Comunitario (10 min)** | Refrigerio ligero y prueba libre donde las familias interactúan con los proyectos. |
| **55–65** | **Encuesta Post-Taller (10 min)** | Cada participante llena la **Encuesta Post-Taller** (letra grande, escala 1–5 con caras, incluyendo *"Puedo enseñar a una máquina, no solo usarla"*). |
| **65–75** | **Entrega de Certificados y Cierre (10 min)** | Entrega del certificado **"Creador/a de IA — AbueliA"** con nombre y proyecto, foto grupal opcional (respetando Consentimiento Claro) y recordatorio de que pueden borrar sus datos si lo desean. |

---

## 5. Métricas de Éxito (KPIs) y Bitácora de Fricciones

### A. Tablero de KPIs del Piloto

| Indicador | Meta | Cómo y cuándo se mide |
| :--- | :---: | :--- |
| **Autonomía en el aula** | `≥ 80%` | Porcentaje de participantes que entrenan y prueban su modelo en **Sesión 3** sin que el facilitador toque el mouse ni el teclado. |
| **Pensamiento crítico** | `≥ 75%` | Porcentaje que identifica al menos **1 fallo** en su IA y explica **qué datos faltaron** en la *Hoja de Pruebas* (Sesión 3). |
| **IA en el bolsillo** | `≥ 75%` | Porcentaje que abre y demuestra su creación en su **propio celular vía QR** (Sesiones 4–5). |
| **Detección de estafas** | `≥ 85%` | Porcentaje que identifica correctamente señales de fraude por urgencia o voz falsa en el ejercicio práctico (Sesión 1). |
| **Cambio de percepción** | `+1.5 pts` | Diferencia promedio entre Encuesta Pre (Sesión 1) y Post (Sesión 5) en el ítem: *"Puedo enseñar a una máquina, no solo usarla"*. |

### B. Protocolo de Bitácora de Fricciones Semanal

Al finalizar **cada sesión**, el equipo facilitador dedica **10 minutos** a completar la **Bitácora de Fricciones Semanal** (incluida en `plantillas/kit_imprimible_abuelia.html`):

1. **Qué registrar:** Todo momento en que un participante se detuvo, dudó, se cansó o necesitó ayuda verbal extra.
2. **Categorías estándar de fricción:**
   - **Hardware / Mouse:** Touchpad accidental, dificultad con clic simple, tamaño de pantalla.
   - **Interfaz / Color:** Confusión entre 🟦 Azul, 🟨 Amarillo o 🟩 Verde; letra pequeña.
   - **Voz / Audio:** Velocidad `0.90x`/`0.82x` muy rápida, micrófono no escuchó tras los `3 s`.
   - **Pedagógica / Datos:** No entendió *"Nada / Fondo"*, Regla de los 3 Cambios o umbral `85%`.
   - **Seguridad / Emocional:** Miedo a romper algo, duda sobre privacidad o frustración.
3. **Regla de oro de registro:** Anotar honestamente si algún facilitador **rompió la Regla de las Manos Atrás** y por qué, para corregirlo antes de la siguiente sesión.
4. **Cierre de ciclo:** Cada fricción repetida (`>= 2` participantes) debe tener una **acción correctiva concreta** antes de la siguiente semana.
