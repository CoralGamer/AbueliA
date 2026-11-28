# Plan Maestro Unificado de Implementación — AbueliA

> **Propósito:** Consolidar y acotar en **un solo plan ejecutable** lo mejor de los cuatro planes del repositorio (`Jeefry`, `Equipo DNS Blockly/ADK`, `Grupo 1A Salud por Voz` y `Multiversal Colombia`), eliminando la sobreingeniería, las cuentas/registros y las barreras técnicas para lograr que **personas mayores (60+ y 75+) creen sus propios sistemas de IA** en 5 semanas.

---

## 1. Autocrítica y Acotamiento: Qué se conserva y qué se recorta

Cada plan previo aportaba piezas valiosas, pero intentarlos todos a la vez (o ejecutar cualquiera por separado sin recortes) rompía el piloto en campo. Este plan **acota el alcance** con reglas estrictas:

| Plan de origen | Qué se DESCARTA (por exceso de fricción o alcance) | Qué se CONSERVA e INTEGRA en este Plan Único |
| :--- | :--- | :--- |
| **`equipo_dns_blockly_adk`** | ❌ Backend Python con Google ADK, API keys y motor Blockly completo antes de validar con usuarios reales. | ✅ **Adaptación ergonómica en 60 s** por cohorte (`60–74` vs `75+`): fuente (`20px` vs `24px`), velocidad de voz (`0.90x` vs `0.82x`) y **clic único (`tap_to_snap`)**. |
| **`grupo1a_salud_voz_whatsapp`** | ❌ 12 sesiones (6 semanas) y flujos complejos en Make/n8n/Botpress + API de WhatsApp. | ✅ **Voz como interfaz prioritaria** (dictado y lectura en voz alta para evitar fatiga/artritis) y **Regla Ética Médica** (*nunca diagnosticar ni cambiar dosis*). |
| **`multiversal_colombia`** | ❌ Cubrir 5 rangos de edad (`8–75+`) simultáneamente y limitar el aprendizaje solo a simuladores de uso. | ✅ **Offline-First**, **Regla de la Cafetería** (privacidad), **Escudo Anti-Estafas** (clonación de voz / WhatsApp), **Modo Acompañante** y alianza con **Servicio Social Estudiantil**. |
| **`plan_de_implementacion_Jeefry`** | ❌ Empezar sin filtro previo de accesibilidad/voz ni módulo anti-estafas. | ✅ **Columna vertebral operativa:** 5 sesiones de 60–75 min, **cero cuentas/logins**, puente **WhatsApp → Aula (PC+mouse) → Bolsillo (QR)**, *Regla de las Manos Atrás*, *Regla de los 3 Cambios* y *Juego "Engaña a tu IA"*. |

---

## 2. Arquitectura Operativa Unificada

- **Público foco:** Personas mayores (`60–74` y `75+`) que usan WhatsApp/celular, con poca o nula experiencia en computador.
- **Formato:** Grupo pequeño en centro comunitario o aula (**6–10 personas**), **5 sesiones semanales de 60–75 minutos** (con pausa activa de 10 min en cada encuentro).
- **Ratio:** 1 facilitador cada 2–3 participantes (aplicando la **Regla de las Manos Atrás**: el facilitador guía con preguntas y señala, pero **nunca** toma el mouse ni el teclado).
- **Política Cero Fricción:** **Cero cuentas, cero correos, cero contraseñas, cero instalaciones.** Todo corre en navegador web o archivos HTML locales.

```text
[En Casa - Misión Semanal]           [En el Aula - Pantalla Grande]           [En su Bolsillo - Offline-First]
  Fotos o notas de voz en     ──►      Curan datos, entrenan modelo     ──►     Escanean Código QR con su celular
  WhatsApp (lo que ya dominan)         y prueban errores sin código             y usan su propia IA con voz en casa
```

---

## 3. Reglas de Seguridad y Ética (Obligatorias desde la Sesión 1)

1. **Regla de la Cafetería (Privacidad):** *"La IA es como hablar en voz alta en una cafetería: sirve para recetas, plantas o historias, nunca para cédula, claves, direcciones ni cuentas bancarias."*
2. **Consentimiento Claro (1 página, letra grande):** No es obligatorio mostrar el rostro (pueden usar objetos, manos o tarjetas); sus ejemplos son suyos y pueden borrarlos al finalizar.
3. **Regla Ética de Salud:** Si crean un asistente sobre bienestar o medicamentos, incluye por defecto: *"Nunca diagnostiques ni cambies dosis médicas; ante dolor fuerte o emergencia, indica llamar a un familiar o urgencias."*
4. **Escudo Anti-Estafas (10 min prácticos):** Reconocer urgencias falsas por WhatsApp o supuestas voces clonadas pidiendo dinero (*"Pausa, piensa y verifica por llamada directa"*).

---

## 4. Ruta Curricular Única: 5 Sesiones + Misiones de Campo

### Sesión 1: Desmitificar la IA y Configurar mi Entorno (75 min)
- **Miniajuste de accesibilidad (5 min):** Elegir tamaño de letra (`20px` o `24px`) y velocidad de voz (`0.90x` o `0.82x`). Mouse ergonómico conectado (*touchpad* desactivado).
- **Actividad sin pantallas (20 min):** Tarjetas físicas (cocina vs. jardín o remedios vs. condimentos). Intentan crear 3 reglas fijas y ven cómo fallan; luego actúan como máquina que aprende de ejemplos.
- **Primer contacto (20 min):** Regla de la Cafetería + Escudo Anti-Estafas rápido + probar una demo ya entrenada usando **solo clic único**.
- **Misión #1 (en casa, con WhatsApp):** Elegir un tema real de su vida y tomar **10 fotos** (2 categorías) aplicando la **Regla de los 3 Cambios** (distinto ángulo, distancia y luz/fondo) o grabar 3 notas de voz si harán asistente hablado.

### Sesión 2: El Arte de los Datos — Curar, Limpiar y Evitar Trampas (75 min)
- **En el aula:** Descargar sus fotos/audios desde WhatsApp Web a carpetas con código de color (**Azul = Ejemplos**).
- **Auditoría de calidad:** Eliminar fotos borrosas, oscuras o repetidas (*menos ejemplos buenos valen más que muchos malos*) y crear la clase obligatoria **"Nada / Fondo"** para que la IA sepa cuándo callar.
- **Misión #2:** Traer **5 ejemplos "difíciles"** (poca luz, otro ángulo o ruido) para poner a prueba su IA la semana siguiente.

### Sesión 3: Entrenar, Auditar y "Engañar" a mi IA (75 min)
- **En el aula:** Cargar sus ejemplos (**Azul**) y entrenar su modelo en navegador (**Amarillo**, sin login).
- **Juego "Engaña a tu IA" (Pruebas Adversariales):** Probar los 5 ejemplos difíciles y objetos en vivo. Anotar en la **Hoja de Pruebas** (letra grande) cuándo acierta y cuándo falla.
- **Calibración:** Ajustar el **umbral de confianza** (ej. subir a `85%`) y añadir 5 ejemplos correctivos donde se confundió.
- **Misión #3:** Dictar o anotar el mensaje exacto en español que quieren que su IA **diga en voz alta** al reconocer cada categoría.

### Sesión 4: Conectar la IA a una Solución Real + Código QR al Celular (75 min)
Cada participante elige **una de dos vías 100% locales y sin API keys** (**Verde = Usar mi creación**):
- **Vía A — IA Perceptual con Voz (Visión / Audio / Gestos):** Conectar su modelo a la plantilla local `plantilla_puente_voz.html` (texto gigante + lectura automática por voz en español).
- **Vía B — Guardián de Conocimiento Propio (Salud, Recetas u Oficio):** Cargar por dictado de voz o texto simple sus propias recetas, rutinas de bienestar o memorias en `plantilla_guardian_memoria.html`, verificando que responda **solo** con su conocimiento (cero alucinaciones).
- **Paso al bolsillo:** Generar un **Código QR** para abrir su proyecto en su propio celular sin instalar aplicaciones.
- **Misión #4:** Mostrar su IA en su celular a un familiar o vecino y traer su reacción a la feria.

### Sesión 5: Feria de Creadores AbueliA (75 min, abierta a familias)
- Demostración en vivo de 3 minutos por participante respondiendo:
  1. *¿Qué problema de tu vida resuelve tu IA?*
  2. *¿Qué error cometía al principio y cómo lo corregiste con datos?*
- Encuesta Post-Taller y entrega de certificado **"Creador/a de IA — AbueliA"**.

---

## 5. Estándar Técnico y de Accesibilidad (Sin Excepciones)

- **Interacción:** Solo clic izquierdo simple (`tap_to_snap`). Prohibido *drag & drop*, doble clic rápido o *mantener pulsado* para grabar (usar clic único + cuenta regresiva de 3 s).
- **Código de colores único:** 🟦 Azul = Ejemplos | 🟨 Amarillo = Entrenar | 🟩 Verde = Probar/Usar.
- **Contingencia Offline:** Memoria USB en el aula con las plantillas HTML locales, 3 datasets de respaldo (plantas, especias, gestos) y modo sin internet.

---

## 6. Roadmap de Ejecución y Métricas (KPIs)

### Fases
1. **Fase 0 — Preparación y Sesión Cero (Semanas 1–2):** Capacitar facilitadores (45 min en *Regla de las Manos Atrás* y *Modo Acompañante*), crear las 2 plantillas HTML locales en `plantillas/`, y probar el flujo completo con **2 adultos mayores** antes de abrir el piloto.
2. **Fase 1 — Piloto Comunitario (Semanas 3–7):** Cohorte de 6–10 participantes, Encuesta Pre/Post (escala 1–5 con caras/números grandes) y **Bitácora de Fricciones** semanal.
3. **Fase 2 — Empaquetado y Escala (Semana 8+):** Documentar 3 casos reales en `docs/casos/` y replicar mediante **Servicio Social Estudiantil** en Centros Día y bibliotecas.

### Métricas de Éxito (KPIs)
| Indicador | Meta | Medición |
| :--- | :---: | :--- |
| **Autonomía en el aula** | ≥ 80% | Entrena y prueba su modelo sin que el facilitador toque el mouse (Sesión 3) |
| **Pensamiento crítico** | ≥ 75% | Identifica 1 fallo en su IA y explica qué datos faltaron (Hoja de Pruebas) |
| **IA en el bolsillo** | ≥ 75% | Abre y demuestra su creación en su propio celular vía QR (Sesión 4–5) |
| **Detección de estafas** | ≥ 85% | Identifica señales de fraude por urgencia o voz falsa (Sesión 1) |
| **Cambio de percepción** | +1.5 pts | Encuesta Pre/Post en *"Puedo enseñar a una máquina, no solo usarla"* |
