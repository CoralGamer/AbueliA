# Plan de Implementación — AbueliA Multiversal Colombia (Catálogo de Edades)

> **Propuesta individual de Miguel Ángel Peralta Cano** (no es el plan del Equipo DNS de la raíz del repositorio)  
> Mejora de la educación en Inteligencia Artificial en Colombia: centrada en las **personas mayores**, con arquitectura **multiversal** adaptable mediante un **Catálogo de Edades** e interacción práctica *offline-first* sin miedo.

---

## 1. Resumen Ejecutivo: ¿Por qué esta propuesta gana en el contexto colombiano?

En Colombia, enseñar Inteligencia Artificial falla cuando se copian cursos pensados para jóvenes universitarios con fibra óptica, computador propio y dominio del inglés. Las personas mayores —y gran parte de los hogares en barrios populares, municipios intermedios y zonas rurales— enfrentan **cinco barreras reales**:
1. **Conectividad limitada y datos prepago** ("recargas" donde un video pesado consume el saldo de la semana).
2. **Celulares Android de gama de entrada** con pantallas pequeñas y poca memoria.
3. **Barreras visuales, auditivas y motrices** (presbicia, temblor fino al teclear, fatiga visual).
4. **Miedo a "dañar el celular"** sumado a jerga intimidante en inglés (*prompt*, *LLM*, *tokens*, *deepfake*).
5. **Alta exposición a estafas digitales locales** (suplantación de hijos/nietos por WhatsApp pidiendo Nequi o Daviplata, falsos bonos de subsidios, clonación de voz e inversiones milagrosas).

**AbueliA Multiversal Colombia** resuelve estas cinco barreras simultáneamente:
- Mantiene en el centro a las **personas mayores (60–79 y 80+)** invirtiendo los roles (*el adulto mayor como experto de vida que entrena y corrige a su aprendiz digital*, bajo la **Regla de la Cafetería**).
- Introduce un **Catálogo de Edades (`8–12`, `13–24`, `25–59`, `60–79`, `80+`)** que transforma en tiempo real tanto la **ergonomía visual y sonora** como los **ejemplos pedagógicos**, permitiendo que nietos, hijos y abuelos aprendan juntos en un mismo ecosistema.
- Organiza el aprendizaje en **5 Universos Cotidianos Colombianos** mediante simuladores táctiles que funcionan **100 % sin conexión (*Offline-First PWA*)**, sin exigir cuentas, correos ni tarjetas.

```mermaid
flowchart TD
    U["Hogar / Comunidad en Colombia"] --> C["Catálogo de Edades AbueliA"]
    C --> E1["Exploradores (8-12): Curiosidad y Cuentos"]
    C --> E2["Jóvenes (13-24): Pensamiento Crítico y Tutoría"]
    C --> E3["Adultos (25-59): Tienda, Campo y Productividad"]
    C --> E4["Sabios Digitales (60-79): Foco Principal - Autonomía"]
    C --> E5["Mayor Asistido (80+): Alto Contraste + Voz Pausada"]

    E1 & E2 & E3 & E4 & E5 --> M["Motor Adaptativo (UI + Velocidad de Voz + Lenguaje)"]

    M --> W1["Universo 1: Escudo Anti-Estafas (Nequi / WhatsApp / Voz)"]
    M --> W2["Universo 2: Salud y Trámites Claros (EPS / Fórmulas)"]
    M --> W3["Universo 3: Hogar, Recetario y Jardinería (Regla Cafetería)"]
    M --> W4["Universo 4: Campo, Barrio y Emprendimiento"]
    M --> W5["Universo 5: Creatividad, Historia y Memoria Viva"]
```

---

## 2. Síntesis del Análisis Internacional (China, Chile, México y EE.UU.)

El plan incorpora aprendizajes verificados de cuatro referentes internacionales (detalle completo en [COMPARATIVA_INTERNACIONAL.md](./COMPARATIVA_INTERNACIONAL.md)):

| País | Estrategia / Referente | Qué toma AbueliA | Cómo lo adapta y mejora para Colombia |
| :--- | :--- | :--- | :--- |
| **China** | Opiniones del Consejo de Estado sobre **"IA+"** (ago. 2025) y guías de educación en IA del Ministerio de Educación (may. 2025) | Educación continua en todas las edades (*lifelong learning*), micro-módulos cotidianos y reducción de la ansiedad tecnológica (*democracia tecnológica*). | No depende de centros urbanos de alta tecnología ni hardware nuevo: corre como PWA ligera en el celular Android que la persona ya tiene. |
| **Chile** | **Política Nacional de IA** (2021, actualizada en 2024) y el Programa de Empoderamiento Digital de **Conecta Mayor UC** | Enfoque de **gerontología educativa** y derechos: tratar al mayor como ciudadano digital activo y creador, nunca como receptor pasivo. | Diseña para datos móviles prepago y ruralidad dispersa, funcionando sin internet tras la primera carga. |
| **México** | **ANIA** (alianza multiactor, no gubernamental) y su propuesta de Agenda Nacional de IA 2024–2030 | Prioridad urgente en **ciberseguridad contra fraudes/extorsiones** y articulación comunitaria-familiar. | Empaqueta el taller presencial en simuladores interactivos autoguiados + un **Modo Acompañante** para hijos, nietos o líderes comunales. |
| **EE.UU.** | **Orden Ejecutiva 14277** (IA en educación juvenil, abr. 2025) y, desde el sector no gubernamental, **OATS / Senior Planet (AARP)** con la alianza de talleres de OpenAI Academy | Lenguaje llano (*plain language*), detección de voces clonadas y regla práctica **"Pausa, piensa y pregunta"**. | Elimina la dependencia de videollamadas por Zoom en banda ancha y adapta todos los casos al español y contexto colombiano. |

> [!WARNING]
> La columna "Qué toma AbueliA" y las frases sobre aprendizaje continuo, democracia tecnológica o marcos como "Pausa, piensa y pregunta" **no están respaldadas** en fuentes verificadas. Solo los nombres de políticas de la columna anterior pasaron una verificación parcial. Ver el estado de cada dato en [COMPARATIVA_INTERNACIONAL.md](./COMPARATIVA_INTERNACIONAL.md#0-estado-de-verificación-léelo-primero).

---

## 3. Arquitectura Pedagógica: Catálogo de Edades × Multiverso

### 3.1 El Catálogo de Edades (Adaptación Ergonomía + Contenido)

Seleccionar una edad no es un filtro cosmético: modifica variables CSS (`--font-scale`, `--tap-min`), activa o sugiere alto contraste, regula la velocidad del sintetizador de voz (`es-CO`) y cambia la complejidad y cantidad de opciones por pantalla:

| Perfil | Rango | Botón Mínimo / Escala | Ritmo de Voz | Propósito en el Ecosistema Colombiano |
| :--- | :---: | :---: | :---: | :--- |
| **Sabios Digitales** *(Eje Central)* | `60–79 años` | `56 px` / `118 %` | `0.90x` | Ganar independencia en salud, trámites, WhatsApp seguro y entrenar asistentes con su oficio. |
| **Mayor Asistido** | `80+ años` | `64 px` / `135 %` + Alto Contraste | `0.82x` | Máxima simplicidad visual (2–3 opciones máx.), lectura por voz y práctica tranquila junto a un cuidador o nieto. |
| **Adultos Activos** | `25–59 años` | `48 px` / `105 %` | `1.00x` | Aplicar IA en tiendas de barrio, cultivos, oficios independientes, presupuesto familiar y prevención de estafas. |
| **Jóvenes y Estudiantes** | `13–24 años` | `48 px` / `100 %` | `1.05x` | Pensamiento crítico, estudio ético sin plagio, verificación de *deepfakes* y servicio social como tutores sénior. |
| **Exploradores** | `8–12 años` | `52 px` / `108 %` | `1.00x` | Aprender jugando qué es real vs. inventado y co-crear cuentos con la memoria oral de sus abuelos. |

### 3.2 Los 3 Motores Interactivos ("Aprender Haciendo Sin Miedo")

1. **Detector "¿Real o Trampa?" (`ScamDetectorCard`):** Simula burbujas reales de WhatsApp, SMS y anuncios de redes sociales en Colombia (ej. supuesto familiar desde número nuevo pidiendo Nequi urgente, o falsa inversión con IA para multiplicar la pensión). Retroalimenta con calma y sin culpar al usuario.
2. **Constructor Visual en 3 Toques (`VisualPromptBuilder`):** Enseña a dar instrucciones efectivas sin teclear ni usar la palabra *prompt*: el usuario toca tres fichas (**¿Qué necesito?** + **¿Sobre qué tema?** + **¿Cómo prefiero la respuesta?**) y ve al instante cómo mejora el resultado.
3. **Caja de Arena Segura (`SafeChatSandbox`) + Modo Acompañante (`CompanionDrawer`):** Permite experimentar conversaciones cotidianas con recordatorios constantes de la **Regla de la Cafetería** (*jamás compartir cédula, claves ni datos bancarios*) y consejos de 1 minuto para que el familiar acompañe sin quitarle el celular de las manos al adulto mayor.

---

## 4. Plan de Despliegue Territorial en Colombia (Fases y Sostenibilidad)

| Fase | Horizonte | Acciones Concretas en Territorio | Aliados Naturales |
| :--- | :---: | :--- | :--- |
| **Fase 1: Prototipo Funcional y Validación** | Mes 1 *(Listo en este repo)* | Despliegue de la PWA *offline-first* interactiva, pruebas automatizadas y validación remota/presencial con familias. | Equipo DNS, familias piloto y comunidades universitarias. |
| **Fase 2: Piloto Comunitario Intergeneracional** | Meses 2 – 4 | Integración con el **Servicio Social Estudiantil** (grados 10° y 11°) donde jóvenes usan el *Modo Acompañante* en Centros Día y bibliotecas. | Alcaldías, Centros Día del Adulto Mayor, Red Nacional de Bibliotecas Públicas, SENA. |
| **Fase 3: Escala Rural y Multicanal** | Meses 5 – 8 | Precarga offline en tabletas comunitarias, kits impresos de apoyo y cápsulas sonoras basadas en los guiones de voz de AbueliA. | Juntas de Acción Comunal (JAC), Puntos Digitales / MinTIC, emisoras comunitarias. |

---

## 5. Indicadores de Evaluación de Impacto (KPIs)

1. **Tasa de Detección de Fraude Digital ($\ge 85\%$):** Porcentaje de adultos mayores capaces de identificar señales de urgencia, número desconocido y clonación de voz en el simulador anti-estafas.
2. **Autonomía sin Fricción ($\ge 80\%$):** Participantes 60+ que completan un universo entero en móvil (`360px`) usando botones táctiles y lectura en voz alta sin abandono por frustración.
3. **Índice de Puente Intergeneracional:** Sesiones realizadas en dupla (nieto/hijo + persona mayor) utilizando el *Modo Acompañante* y compartiendo creaciones familiares por WhatsApp.

---

## 6. Cómo Probar el Prototipo Interactivo Incluido

Dentro de esta misma carpeta (`plan-multiversal-colombia/`) se encuentra la aplicación web progresiva completa:

```bash
cd plan-multiversal-colombia
npm install
npm run dev      # Abre el entorno interactivo local
npm test         # Ejecuta las pruebas automatizadas (Vitest + Testing Library)
npm run build    # Genera el paquete PWA offline-first con Service Worker
```
