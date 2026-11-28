# Plan de Integración — AbueliA Colombia

> **Sección de Miguel Ángel Peralta Cano.** Une en una sola ruta lo que hoy existe en el repositorio: la **Sesión Express (85 min)**, el **Programa de 4 semanas (LATAM)**, el **plan del Equipo DNS** (Blockly + Avatar + Google ADK + investigación remota + test de escolaridad), el **plan del Grupo 1A** (bot de salud por voz en WhatsApp) y el **Plan Multiversal Colombia + PWA por edades**.
>
> Este documento **no reemplaza ni modifica** los de los demás: los referencia y propone cómo encajan. No confundir con el [PLAN_IMPLEMENTACION.md](../PLAN_IMPLEMENTACION.md) de la raíz, que es del Equipo DNS.

---

## 1. Qué aporta cada pieza

| Pieza | Qué resuelve | Dónde está |
| :--- | :--- | :--- |
| **Sesión Express (85 min)** | Primer contacto sin miedo, con voz y un asistente propio. | [PLAN_SESION.md](../PLAN_SESION.md) |
| **Programa 4 semanas** | Profundización para quien ya usa computador e internet. | [programa-4-semanas/](../programa-4-semanas/README.md) |
| **Plan DNS** | Interfaz tipo Blockly adaptativa, Avatar, agente Google ADK y verificación. | [PLAN_IMPLEMENTACION.md](../PLAN_IMPLEMENTACION.md), [ARQUITECTURA_BLOCKLY_Y_AVATAR.md](../docs/ARQUITECTURA_BLOCKLY_Y_AVATAR.md) |
| **Test de escolaridad y segmentación (DNS)** | Medir escolaridad sin estigma y adaptar por cohorte (60–80 vs. 80–100 años). | [TEST_ESCOLARIDAD_Y_SEGMENTACION.md](../docs/TEST_ESCOLARIDAD_Y_SEGMENTACION.md) |
| **Investigación remota (DNS)** | Medir dentro de la app si el aprendizaje funciona. | [PLAN_INVESTIGACION_REMOTA.md](../docs/PLAN_INVESTIGACION_REMOTA.md) |
| **Grupo 1A** | Taller presencial de 6 semanas: bot de salud por audios en WhatsApp. | [grupo1a.md](../grupo1a.md) |
| **Plan Multiversal Colombia (esta carpeta)** | Catálogo de edades, funcionamiento offline y entrenamiento anti-estafas local. | [PLAN_IMPLEMENTACION_COLOMBIA.md](./PLAN_IMPLEMENTACION_COLOMBIA.md), [COMPARATIVA_INTERNACIONAL.md](./COMPARATIVA_INTERNACIONAL.md) |

Principio común: **invertir los roles**. La persona mayor es la experta que enseña y corrige a un aprendiz digital.

---

## 2. Ruta propuesta (de menor a mayor autonomía)

```mermaid
flowchart LR
    A["Entrada: PWA offline<br/>Catálogo de Edades"] --> B["Escudo Anti-Estafas<br/>Universo 1"]
    B --> C["Sesión Express 85 min<br/>(presencial o acompañada)"]
    C --> D["Crear su asistente<br/>(tarjetas + Blockly/Avatar del plan DNS)"]
    D --> E["Programa 4 semanas<br/>o taller Grupo 1A"]
    E --> F["Feria de proyectos<br/>y compartir con la familia"]
```

| Perfil de entrada | Ruta recomendada |
| :--- | :--- |
| Mayor sin experiencia (`75+`) | PWA con acompañante → Sesión Express 1 a 1. |
| Mayor con uso básico de celular (`60–74`) | PWA → Sesión Express → crear su asistente con las tarjetas. |
| Mayor que ya usa computador e internet | PWA (Universo 1) → Programa de 4 semanas. |
| Grupo presencial con interés en salud | Taller del Grupo 1A, apoyado en el Universo 2 de la PWA. |
| Hijos, nietos y jóvenes | PWA en modo acompañante, con servicio social o voluntariado. |

---

## 3. Puntos de encaje entre secciones

| Elemento existente | Integración propuesta |
| :--- | :--- |
| **Regla de la Cafetería** | Ya aplicada en el Universo 3 de la PWA; debe aparecer en la bienvenida de cualquier ruta. |
| **Glosario "a oficio"** | Vocabulario único para PWA, sesiones y cuadernillo. |
| **Tarjetas Recetario / Jardinería** | Se enlazan desde el Universo 3 como siguiente paso "crea el tuyo". |
| **Casos de uso LATAM** (pensión, bienestar, aviso de agua) | Candidatos a nuevos pasos del Universo 2 (Salud y Trámites). |
| **Bot de salud por audios (Grupo 1A)** | Continuación natural del Universo 2 para quien quiera crear algo propio. |
| **Test de escolaridad (DNS)** | Podría decidir el perfil inicial en la PWA en lugar de pedir solo la edad. |
| **Ficha del Modelo y rúbricas** | Cierre común para toda ruta que termine creando un asistente. |

---

## 4. Fases

| Fase | Objetivo | Estado |
| :--- | :--- | :--- |
| **0. Base** | Metodología y guías presenciales. | Hecho |
| **1. Programas y planes de equipo** | Programa 4 semanas, plan DNS, Grupo 1A. | Hecho en documentos |
| **2. PWA Colombia** | Prototipo por edades, offline y anti-estafas (3 pruebas aprobadas, build con service worker). | Hecho |
| **3. Integración** | Un solo vocabulario, una sola ruta y enlaces cruzados. | Este documento |
| **4. Piloto** | Validar con 5–10 sesiones. | Pendiente |
| **5. Ajuste y escala** | Corregir según datos y ampliar territorio. | Pendiente |

---

## 5. Métricas (reutilizando las del equipo)

- **Finalización del piloto:** ≥ 85 % presenta su modelo funcionando (Programa 4 semanas).
- **Impacto percibido:** +1.5 puntos entre la semana 1 y la 4.
- **Primer modelo sin abandonar:** > 75 % (hipótesis H1 del plan de investigación).
- **Anti-estafas (propuesta de esta sección):** ≥ 85 % de aciertos en el simulador del Universo 1.

> [!NOTE]
> La PWA solo guarda el progreso en `localStorage`. **No tiene telemetría ni exportación JSON/CSV**, que el plan de investigación sí contempla.

---

## 6. Vacíos y decisiones pendientes

1. **Segmentación distinta.** La PWA usa 5 perfiles (`8–12`, `13–24`, `25–59`, `60–74`, `75+`). El plan DNS segmenta a los mayores en `60–80` y `80–100` y añade escolaridad. Hay que acordar una sola.
2. **Una o dos aplicaciones.** Está por decidir si la PWA y la interfaz Blockly + Avatar del plan DNS serán un solo producto.
3. **Código de DNS por verificar.** El plan DNS describe `app/` y `adk-agent/` como estructura objetivo; no he comprobado que ya existan en el repositorio.
4. **Comparativa internacional.** Salió de búsquedas web resumidas; hay que contrastarla con fuentes oficiales antes de presentarla.
5. **Contenido sin validar con usuarios.** Los textos por edad y los casos de estafa son propuestas; falta probarlos con personas mayores colombianas.
6. **Privacidad.** Si se añade telemetría, definir consentimiento y anonimización.

---

## 7. Próximos pasos

1. Acordar con el equipo los puntos 1 y 2 de la sección 6.
2. Llevar a la PWA los casos de Salud y Trámites del programa LATAM.
3. Enlazar desde la PWA las tarjetas de asistentes.
4. Añadir telemetría mínima y exportación.
5. Verificar las fuentes de la comparativa.
6. Ejecutar el piloto de 5–10 sesiones.
