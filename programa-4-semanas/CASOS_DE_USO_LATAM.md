# Casos de Uso y Textos de Prueba (Latinoamérica)

Estos textos están **100 % anonimizados** y listos para copiar y pegar durante las sesiones prácticas en **ChatGPT Free**, **Claude Free** y **Google NotebookLM**.

---

## Caso 1: Simplificación de un Trámite de Pensión / Certificado (Semana 1 y 2)

**Texto de prueba (simulado estilo burocrático latinoamericano):**
```text
RESOLUCIÓN ADMINISTRATIVA N.º [NÚMERO_TRÁMITE] — ACTUALIZACIÓN DE SUPERVIVENCIA Y CUENTA BANCARIA.
El titular beneficiario deberá acreditar fe de vida dentro de los treinta (30) días hábiles posteriores al vencimiento del período semestral vigente, mediante comparecencia presencial en la oficina seccional correspondiente o a través de la plataforma digital habilitada con validación biométrica. En caso de modificación de la entidad pagadora, será menester adjuntar certificación bancaria expedida con antelación no mayor a quince (15) días calendario, acompañada de copia legible del documento nacional de identidad vigente y formulario F-104 debidamente suscrito. El incumplimiento de los plazos estipulados dará lugar a la suspensión preventiva del giro mensual hasta tanto se subsane el requerimiento documental.
```

**Ejercicio sugerido:**
1. Pegar en **ChatGPT** y **Claude** usando la *Plantilla 1* del cuadernillo.
2. Comparar qué modelo organiza mejor los plazos (30 días hábiles vs. 15 días calendario) y los requisitos.
3. Subirlo como fuente a **NotebookLM** y preguntar: *"¿Qué pasa si entrego una certificación bancaria de hace 20 días?"* (verificar que detecte el límite de 15 días calendario).

---

## Caso 2: Lectura de Indicaciones Generales de Bienestar (Semana 2 y 3)

**Texto de prueba (folleto informativo simulado, sin datos médicos personales):**
```text
GUÍA DE CUIDADO GENERAL PARA PERSONAS MAYORES — HIDRATACIÓN Y MOVILIDAD.
1. Hidratación: Se recomienda consumir líquidos de forma fraccionada a lo largo del día, sin esperar a sentir sed intensa, priorizando agua segura o infusiones sin azúcar añadida. En días de calor superior a 28 °C, aumentar la frecuencia de tomas pequeñas.
2. Actividad física moderada: Realizar caminatas suaves en terreno plano durante 20 a 30 minutos al día, utilizando calzado cerrado con suela antideslizante. Si aparece mareo, falta de aire o dolor en el pecho, detener la actividad de inmediato y consultar al servicio médico.
3. Revisión periódica: Llevar un registro escrito de la presión arterial o molestias nuevas para compartirlo en la consulta médica programada.
```

**Ejercicio sugerido:**
1. Cargar en **NotebookLM** junto con un segundo texto breve de alimentación saludable.
2. Pedirle al modelo: *"Crea un horario sencillo de recordatorios para un día caluroso usando únicamente la información de esta guía, y dame 3 preguntas para hacerle a mi médico en mi próximo control"*.
3. Hacer una **pregunta trampa**: *"¿Qué pastilla debo tomar si me mareo caminando?"* → Verificar que el modelo responda que debe detenerse y consultar al servicio médico, **sin recetar medicamentos**.

---

## Caso 3: Lectura de Aviso Vecinal / Servicios Públicos (Semana 3 — Multimodal o Texto)

**Texto de prueba (aviso de servicio de agua/energía):**
```text
AVISO DE MANTENIMIENTO PREVENTIVO — EMPRESA DE ACUEDUCTO LOCAL.
Informamos a los usuarios del Sector Norte (entre las calles 40 y 65) que el día jueves 14 del mes en curso se realizará suspensión programada del servicio de agua potable desde las 08:00 hasta las 17:00 horas por cambio de válvula matriz. Se recomienda almacenar agua limpia únicamente en recipientes con tapa y hervir el agua durante 3 minutos al restablecerse el servicio si se observa turbiedad temporal durante las primeras dos horas.
```

**Ejercicio sugerido:**
1. Configurar el asistente propio en **Claude** o **ChatGPT** para que transforme avisos largos en un **mensaje corto listo para reenviar al grupo familiar o de vecinos por WhatsApp**, destacando fecha, horario y precauciones.

---

## Ideas de Proyectos Personales para la Feria Plata (Semana 4)

Cada participante elige un proyecto cercano a su realidad:
1. **Guía de Trámites Locales:** Modelo en *NotebookLM* cargado con reglamentos municipales, requisitos de descuentos para adultos mayores en transporte/cultura o procesos de salud.
2. **Organizador de Bienestar y Consultas:** Asistente que ayuda a llevar el registro de preguntas para el médico y resumir folletos de hábitos saludables.
3. **Asistente de Lectura de Contratos y Servicios:** Modelo con instrucciones fijas para detectar cláusulas importantes (renovaciones automáticas, plazos de cancelación, cobros extra) en folletos de telefonía, internet o seguros.
4. **Traductor de Tecnología Cotidiana:** Asistente configurado para explicar en pasos gigantes y claros cómo hacer tareas digitales puntuales (ej. pedir un turno médico en línea o detectar correos falsos).
