# AbueliA — Equipo DNS

> **Proyecto del Equipo DNS** | **De consumidores pasivos a creadores de IA:** una metodología práctica, plataforma web accesible y agente con Google ADK para que adultos mayores entrenen sus propios modelos de IA (visuales y de texto) usando su experiencia de vida, la voz y herramientas sin código.

---

## Filosofía central

La clave para enseñar inteligencia artificial a adultos mayores no es explicarles código ni teoría técnica, sino **invertir los roles**: posicionarlos como los **expertos** que enseñan y corrigen a un aprendiz digital atento.

Cuando ven resultados tangibles en menos de una hora y comparten su creación con su familia, la tecnología deja de intimidar y se convierte en un espacio de orgullo personal.

---

## Modalidades disponibles en este repositorio

El proyecto ofrece **tres rutas complementarias** según el nivel digital del grupo, el territorio y el alcance deseado:

| Ruta | Duración / Formato | Perfil recomendado | Enfoque |
| :--- | :---: | :--- | :--- |
| **Opción 1: Sesión Express** | 85 minutos | Principiantes totales o sesión 1 a 1 en familia | Voz, modelo visual (Teachable Machine) y primer asistente |
| **Opción 2: Programa Intensivo LATAM** | 4 semanas (8 sesiones) | Adultos mayores que ya usan computadora e internet (micro-grupo virtual de 5–10 personas) | Construcción de modelos de **IA Generativa** (*ChatGPT Free*, *Claude Free*, *NotebookLM*) para **vida cotidiana, salud/bienestar y trámites** |
| **Opción 3: Plan Multiversal Colombia (Catálogo de Edades + PWA)** *(Miguel Peralta)* | Autoguiado *Offline-First* + Comunitario | Centrado en **personas mayores (60+ y 80+)** e integrado con toda la familia (`8–12`, `13–24`, `25–59`) en Colombia | **5 Universos cotidianos**, simuladores interactivos sin miedo, escudo anti-estafas local y comparativa internacional (**China, Chile, México y EE.UU.**) |

---

## Progresión de la Sesión Express (85 minutos)

| # | Bloque | Duración | Herramienta sugerida | Resultado tangible |
| :-: | :--- | :---: | :--- | :--- |
| 1 | **Romper el hielo usando solo la voz** | 15 min | Gemini Live / ChatGPT Voice | Primera conversación natural sin teclado |
| 2 | **Entrenar un modelo visual con objetos reales** | 20 min | Google Teachable Machine | Modelo propio que distingue objetos de su mesa |
| 3 | **Crear su propio asistente especializado** | 25 min | Gems en Gemini / GPTs personalizados | Asistente entrenado con su oficio o recetas |
| 4 | **Darle identidad con imagen y lectura en voz alta** | 15 min | Generador de avatar + Voz | Asistente con cara y voz propia |
| 5 | **Compartir el enlace por WhatsApp con la familia** | 10 min | WhatsApp | Validación social inmediata con hijos y nietos |

---

## Tres ajustes pedagógicos clave

1. **Traducción de conceptos a oficio:** nada de *prompts*, *tokens* o *fine-tuning*. Se habla de *dar buenas instrucciones*, *mostrar ejemplos claros* y *corregir al aprendiz*.
2. **Ergonomía primero:** fuente del sistema al 125 %–150 %, dictado por voz activo y una sola ventana abierta sin distracciones.
3. **Seguridad práctica sin alarmismo:** una regla clara desde el minuto cero — *"la IA es como hablar en voz alta en una cafetería: sirve para recetas, cuentos o planes, nunca para contraseñas, cédula ni datos bancarios"*.

---

## Contenido del repositorio

### Opción 1 — Sesión Express (85 minutos)
- [PLAN_SESION.md](PLAN_SESION.md) — Guía minuto a minuto del facilitador para los 5 bloques (con notas para sesión individual 1 a 1 y taller grupal).
- [planes_de_implementacion/plan_de_implementacion_equipo_dns_blockly_adk.md](planes_de_implementacion/plan_de_implementacion_equipo_dns_blockly_adk.md) — Plan maestro de implementación (listo para agentes): IA en dos capas, interfaz tipo Blockly adaptativa, Avatar interactivo, segmentación por edad y Google ADK.
- [docs/AUTOCRITICA_Y_MEJORAS.md](docs/AUTOCRITICA_Y_MEJORAS.md) — Autocrítica pedagógica y técnica de los avances previos y documentación de las mejoras implementadas en `app/`.
- [app/index.html](app/index.html) — Prototipo web accesible de alto contraste estilo Jarvis con Avatar que habla (ElevenLabs / Web Speech) y mueve la boca, assessment guiado por voz, bloques adaptativos y visión por computadora con cámara para objetos cotidianos.
- [docs/TEST_ESCOLARIDAD_Y_SEGMENTACION.md](docs/TEST_ESCOLARIDAD_Y_SEGMENTACION.md) — Test empático para medir el grado de escolaridad, segmentación entre cohortes (60–80 vs. 80–100 años) y matriz de adaptación automática.
- [docs/ARQUITECTURA_BLOCKLY_Y_AVATAR.md](docs/ARQUITECTURA_BLOCKLY_Y_AVATAR.md) — Especificación de los bloques visuales accesibles ("Bloques AbueliA"), modos de interacción y máquina de estados del Avatar.
- [docs/AJUSTES_PEDAGOGICOS.md](docs/AJUSTES_PEDAGOGICOS.md) — Checklist de ergonomía, glosario sin tecnicismos y guía de seguridad práctica.
- [docs/PLAN_INVESTIGACION_REMOTA.md](docs/PLAN_INVESTIGACION_REMOTA.md) — Plan de investigación de usuarios 100% remota integrada en la app (Equipo DNS).
- [plantillas/TARJETAS_ASISTENTES.md](plantillas/TARJETAS_ASISTENTES.md) — Guiones de dictado guiado (*Recetario de la Abuela*, *Consejero de Jardinería*, plantilla libre) y mensaje de cierre para WhatsApp.
- [plantillas/SINTESIS_INVESTIGACION.md](plantillas/SINTESIS_INVESTIGACION.md) — Plantilla para sintetizar los resultados exportados (JSON/CSV) de la app.

### Opción 2 — Programa de 4 Semanas: Modelos de IA Generativa (LATAM)
- [programa-4-semanas/README.md](programa-4-semanas/README.md) — Visión general del programa de 4 semanas, perfil, reglas de privacidad y mapa curricular.
- [programa-4-semanas/GUIA_FACILITADOR.md](programa-4-semanas/GUIA_FACILITADOR.md) — Metodología para micro-grupo virtual (5–10 personas), pausas activas y solución de imprevistos.
- [programa-4-semanas/PROGRAMA_8_SESIONES.md](programa-4-semanas/PROGRAMA_8_SESIONES.md) — Guion minuto a minuto de las 8 sesiones de 90 minutos.
- [programa-4-semanas/CUADERNILLO_PARTICIPANTE.md](programa-4-semanas/CUADERNILLO_PARTICIPANTE.md) — Manual práctico con glosario, guías paso a paso y plantillas copiables.
- [programa-4-semanas/CASOS_DE_USO_LATAM.md](programa-4-semanas/CASOS_DE_USO_LATAM.md) — Textos de prueba anonimizados de trámites, bienestar y avisos comunitarios en Latinoamérica.
- [programa-4-semanas/EVALUACION_Y_PILOTO.md](programa-4-semanas/EVALUACION_Y_PILOTO.md) — Rúbrica formativa para la Feria de Modelos Plata, Ficha del Modelo y encuestas.

### Opción 3 — Plan Multiversal Colombia por Catálogo de Edades + PWA Interactiva *(sección de Miguel Ángel Peralta Cano)*
> Todo lo de esta opción vive **únicamente en la carpeta [plan-multiversal-colombia/](plan-multiversal-colombia/)** y no modifica los archivos de las Opciones 1 y 2 ni los planes del Equipo DNS y del Grupo 1A.

- [plan-multiversal-colombia/PLAN_INTEGRACION_COLOMBIA.md](plan-multiversal-colombia/PLAN_INTEGRACION_COLOMBIA.md) — Une las demás secciones del repositorio con esta en una sola ruta, con fases, métricas y decisiones pendientes.
- [planes_de_implementacion/plan_de_implementacion_multiversal_colombia.md](planes_de_implementacion/plan_de_implementacion_multiversal_colombia.md) — Plan nacional centrado en personas mayores, adaptable por catálogo de 5 edades, diseñado para barreras reales de Colombia (datos prepago, Android gama baja, accesibilidad visual/voz y prevención de estafas).
- [plan-multiversal-colombia/COMPARATIVA_INTERNACIONAL.md](plan-multiversal-colombia/COMPARATIVA_INTERNACIONAL.md) — Análisis comparativo de planes de implementación e inclusión de IA en **China, Chile, México y EE.UU.** aplicado a Colombia.
- [plan-multiversal-colombia/](plan-multiversal-colombia/) — Prototipo funcional **PWA Offline-First** en React + TypeScript con barra de accesibilidad, narrador de voz (`es-CO`), Modo Acompañante y 3 simuladores interactivos (*Escudo Anti-Estafas*, *Constructor Visual en 3 Toques* y *Caja de Arena Segura*).

### Planes de Implementación (`planes_de_implementacion/`)
- **[planes_de_implementacion/PLAN_MAESTRO_UNIFICADO.md](planes_de_implementacion/PLAN_MAESTRO_UNIFICADO.md)** — **Plan único acotado y autocriticado**: consolida lo mejor de los 4 planes eliminando sobreingeniería y cuentas/logins (5 sesiones, puente WhatsApp → aula → código QR en el celular, voz prioritaria, escudo anti-estafas y doble vía de creación local).
- [planes_de_implementacion/plan_de_implementacion_Jeefry.md](planes_de_implementacion/plan_de_implementacion_Jeefry.md) — Plan de 5 sesiones (60–75 min) para que adultos mayores creen su propia IA sin código ni cuentas: puente WhatsApp → aula → código QR en el celular, clasificadores perceptuales con voz y Guardián de Recetas/Historias local.
- [planes_de_implementacion/plan_de_implementacion_grupo1a_salud_voz_whatsapp.md](planes_de_implementacion/plan_de_implementacion_grupo1a_salud_voz_whatsapp.md) — Plan presencial Grupo 1A para adultos mayores sin conocimientos previos de ofimática: asistente de salud operado por notas de voz en WhatsApp.
- [planes_de_implementacion/plan_de_implementacion_equipo_dns_blockly_adk.md](planes_de_implementacion/plan_de_implementacion_equipo_dns_blockly_adk.md) — Plan maestro de arquitectura técnica (Blockly adaptativo, Avatar SVG y Google ADK).
- [planes_de_implementacion/plan_de_implementacion_multiversal_colombia.md](planes_de_implementacion/plan_de_implementacion_multiversal_colombia.md) — Plan nacional Multiversal Colombia por catálogo de edades.
