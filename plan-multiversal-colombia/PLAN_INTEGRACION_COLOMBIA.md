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

## 2. Decisiones tomadas

| # | Decisión | Qué implica |
| :-: | :--- | :--- |
| 1 | **Segmentación de mayores: 60–80.** Se adopta la banda del Equipo DNS. En la PWA los perfiles quedan en `60–79` (Sabios Digitales) y `80+` (Mayor Asistido). | Se actualizó el catálogo, las pruebas y los documentos de esta carpeta. El respaldo demográfico (México y Chile) está en la [comparativa](./COMPARATIVA_INTERNACIONAL.md), todavía con cifras parciales. |
| 2 | **Producto propio e independiente.** La PWA se mantiene como producto de esta sección y **no se fusiona** con la `app/` del Equipo DNS. | Se integra con el resto por **enlaces, vocabulario común y un formato de datos compartido**, no por código compartido. |
| 3 | **Identidad de código propia.** Como hay varios participantes, la PWA no depende del código DNS y usa nombres propios. | Paquete `abuelia-colombia-pwa` y clave de almacenamiento local `abuelia_colombia_pwa_v1`, para no chocar si se alojan en el mismo dominio. |
| 4 | **Comparativa contrastada con fuentes.** | Se reescribió con un estado de verificación por dato. Solo una cifra está verificada en fuente primaria; el resto sigue parcial. |

### Por qué recomiendo mantener la PWA separada (decisión 2)

- Evita que el trabajo de una persona dependa de que otra termine su parte.
- Cada sección se puede evaluar por sí sola.
- La integración real ocurre donde sí hay valor: el **test de escolaridad** del plan DNS puede decidir el perfil inicial, y el **mismo vocabulario** ("dar buenas instrucciones", Regla de la Cafetería) se usa en todo.
- **Riesgo:** dos productos pueden parecer duplicados. Se mitiga dejando claro en el `README.md` raíz que cada uno cubre un problema distinto.

---

## 3. Ruta propuesta (de menor a mayor autonomía)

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
| Mayor sin experiencia (`80+`) | PWA con acompañante → Sesión Express 1 a 1. |
| Mayor con uso básico de celular (`60–79`) | PWA → Sesión Express → crear su asistente con las tarjetas. |
| Mayor que ya usa computador e internet | PWA (Universo 1) → Programa de 4 semanas. |
| Grupo presencial con interés en salud | Taller del Grupo 1A, apoyado en el Universo 2 de la PWA. |
| Hijos, nietos y jóvenes | PWA en modo acompañante, con servicio social o voluntariado. |

---

## 4. Puntos de encaje entre secciones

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

## 5. Fases

| Fase | Objetivo | Estado |
| :--- | :--- | :--- |
| **0. Base** | Metodología y guías presenciales. | Hecho |
| **1. Programas y planes de equipo** | Programa 4 semanas, plan DNS, Grupo 1A. | Hecho en documentos |
| **2. PWA Colombia** | Prototipo por edades, offline y anti-estafas. | Hecho |
| **3. Integración** | Un solo vocabulario, una sola ruta y enlaces cruzados. | Este documento |
| **4. Piloto** | Validar con 5–10 sesiones. | Pendiente |
| **5. Ajuste y escala** | Corregir según datos y ampliar territorio. | Pendiente |

---

## 6. Métricas (reutilizando las del equipo)

- **Finalización del piloto:** ≥ 85 % presenta su modelo funcionando (Programa 4 semanas).
- **Impacto percibido:** +1.5 puntos entre la semana 1 y la 4.
- **Primer modelo sin abandonar:** > 75 % (hipótesis H1 del plan de investigación).
- **Anti-estafas (propuesta de esta sección):** ≥ 85 % de aciertos en el simulador del Universo 1.

> [!NOTE]
> La PWA solo guarda el progreso en `localStorage`. **No tiene telemetría ni exportación JSON/CSV**, que el plan de investigación sí contempla.

---

## 7. Pendientes

1. **Confirmar las fuentes de la comparativa** con los documentos originales (lista en la [sección 0 de la comparativa](./COMPARATIVA_INTERNACIONAL.md)).
2. **Acordar con el Equipo DNS** el formato de datos compartido y si el test de escolaridad se reutiliza en la PWA.
3. **Validar con personas mayores colombianas** los textos por edad y los casos de estafa, que hoy son propuestas.
4. **Definir privacidad y consentimiento** antes de añadir telemetría.
5. Llevar a la PWA los casos de Salud y Trámites del programa LATAM y enlazar las tarjetas de asistentes.
6. Ejecutar el piloto de 5–10 sesiones.
