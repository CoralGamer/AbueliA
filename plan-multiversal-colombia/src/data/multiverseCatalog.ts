import { MultiverseModule } from '../types/abuelia';

export const MULTIVERSE_CATALOG: MultiverseModule[] = [
  {
    id: 'escudo-digital',
    universeName: 'Universo 1: Escudo Anti-Estafas',
    shortDesc: 'Aprende a detectar mensajes falsos, audios clonados y trampas por WhatsApp.',
    colombianContext: 'Protección frente a fraudes por Nequi, Daviplata, falsos bonos y suplantación.',
    accentLabel: 'Seguridad Primero',
    steps: [
      {
        id: 'escudo-historia',
        title: '¿Cómo usan la IA los estafadores?',
        interactiveType: 'story',
        variantsByAge: {
          'mayor-asistido': {
            headline: 'Una máquina puede imitar una voz conocida',
            explanation:
              'Hoy existen programas que copian la voz de un hijo o nieto usando audios cortos de redes sociales. Si te llaman pidiendo plata urgente, respira tranquilo y cuelga.',
            audioScript:
              'Una máquina puede imitar la voz de un familiar. Si te llaman pidiendo plata urgente, respira tranquilo, cuelga y llama tú mismo al número de siempre de tu familiar.',
            localExample: 'Ejemplo en Colombia: "Abue, me chocaron el carro, mándame $300.000 por Nequi ya".',
            companionTip:
              'Acuerda con tu adulto mayor una "palabra clave familiar" que solo ustedes dos conozcan para emergencias reales.',
          },
          sabios: {
            headline: 'Desconfía de las urgencias con dinero, aunque suenen como tu familia',
            explanation:
              'La Inteligencia Artificial puede imitar voces y redactar mensajes muy convincentes por WhatsApp o llamada. El truco de los estafadores siempre es el afán para que no alcances a verificar.',
            audioScript:
              'La Inteligencia Artificial puede imitar voces y escribir mensajes muy convincentes. Si alguien te pide dinero con afán por WhatsApp o llamada, nunca envíes plata sin confirmar antes.',
            localExample: 'Caso frecuente: mensajes con enlaces falsos prometiendo bonos de Colombia Mayor o bancos.',
            companionTip:
              'Practica en voz alta qué responder sin pena: "Voy a colgar y te marco a tu número de siempre".',
          },
          adultos: {
            headline: 'Clonación de voz e ingeniería social asistida por IA',
            explanation:
              'Con pocos segundos de audio público, modelos de voz pueden simular a un familiar o jefe. Sumado a mensajes redactados sin errores de ortografía, el phishing se vuelve más difícil de notar.',
            audioScript:
              'Los modelos de voz pueden simular a un familiar con pocos segundos de audio. Verifica siempre por un canal alterno antes de transferir.',
            localExample: 'Mensajes falsos suplantando a DIAN, bancos o plataformas como Nequi y Bancolombia.',
            companionTip:
              'Configura verificación en dos pasos en el WhatsApp de tus padres o abuelos.',
          },
          jovenes: {
            headline: 'Deepfakes de audio y phishing automatizado',
            explanation:
              'La IA generativa redujo a cero los errores clásicos de ortografía en estafas. Además, los bots generan audios sintéticos para engañar principalmente a adultos mayores en casa.',
            audioScript:
              'Las estafas con IA ya no tienen errores de ortografía obvios. Ayuda en casa creando protocolos de verificación.',
            localExample: 'Cadenas virales falsas con enlaces acortados ofreciendo subsidios o premios.',
            companionTip:
              'Comparte este ejercicio con tus abuelos para que reconozcan señales de alerta sin sentir culpa.',
          },
          exploradores: {
            headline: '¡Cuidado con los disfraces digitales!',
            explanation:
              'Algunas personas usan computadoras inteligentes para disfrazar su voz o inventar premios falsos. Si un mensaje promete algo gigante o pide secretos, es una trampa.',
            audioScript:
              'Algunos usan computadoras para disfrazar su voz o inventar premios. Nunca des claves ni direcciones.',
            localExample: 'Mensajes diciendo que ganaste un celular gratis si das el número de tus papás.',
            companionTip:
              'Pregúntale al niño qué haría si un desconocido le escribe ofreciendo un regalo digital.',
          },
        },
      },
      {
        id: 'escudo-detector',
        title: 'Reto: ¿Mensaje real o trampa?',
        interactiveType: 'scam-check',
        variantsByAge: {
          'mayor-asistido': {
            headline: 'Lee este mensaje con calma y elige qué hacer',
            explanation: 'No hay afán. Toca el botón que creas más seguro.',
            audioScript: 'Lee este mensaje de WhatsApp con calma y elige cuál es la decisión más segura.',
            localExample: 'Situación real reportada en barrios y ciudades de Colombia.',
            companionTip: 'Deja que la persona mayor lea o escuche primero y elija su respuesta sin presionarla.',
          },
          sabios: {
            headline: 'Pon a prueba tu Escudo Anti-Estafas',
            explanation: 'Revisa las pistas del mensaje: número desconocido, urgencia y pedido de dinero.',
            audioScript: 'Pon a prueba tu escudo anti estafas. Revisa si hay número desconocido, afán y pedido de dinero.',
            localExample: 'Simulación de WhatsApp con solicitud urgente de transferencia.',
            companionTip: 'Refuerza la regla de oro: número nuevo + afán + plata = verificar llamando.',
          },
          adultos: {
            headline: 'Identifica señales de suplantación por IA',
            explanation: 'Analiza este mensaje típico de fraude colombiano y selecciona la respuesta correcta.',
            audioScript: 'Analiza este mensaje de suplantación y elige la acción correcta.',
            localExample: 'Fraude clásico de supuesto familiar varado pidiendo transferencia inmediata.',
            companionTip: 'Comenta este ejemplo en el grupo familiar de WhatsApp para prevenir a todos.',
          },
          jovenes: {
            headline: '¿Caerías en este ataque de ingeniería social?',
            explanation: 'Evalúa el contexto y detecta por qué este mensaje busca bloquear el pensamiento crítico.',
            audioScript: 'Evalúa las señales de ingeniería social en este mensaje simulado.',
            localExample: 'Uso de urgencia emocional y cambio de línea telefónica.',
            companionTip: 'Úsalo para entrenar a familiares mayores en casa.',
          },
          exploradores: {
            headline: '¡Encuentra la pista secreta del engaño!',
            explanation: 'Fíjate bien en quién escribe y qué está pidiendo.',
            audioScript: 'Mira bien quién escribe el mensaje y descubre si es real o una trampa.',
            localExample: 'Un mensaje misterioso pide dinero rápido por celular.',
            companionTip: 'Juega a buscar juntos 2 pistas sospechosas en la tarjeta.',
          },
        },
        scamScenario: {
          senderLabel: 'Número desconocido (+57 311 ••• ••90)',
          channel: 'WhatsApp',
          messageText:
            'Hola ma/abue soy yo, se me cayó el celular al agua y me prestaron este número. Necesito $280.000 por Nequi urgente para pagar una grúa, ¡por favor no le digas a nadie que me da pena, te los devuelvo ahorita!',
          question: '¿Qué deberías hacer en este caso?',
          options: [
            {
              id: 'enviar',
              label: 'Enviar la plata rápido para ayudar',
              isCorrect: false,
              feedback:
                '¡Cuidado! Es una trampa muy común en Colombia. Los estafadores crean afán y piden secreto para que no alcances a preguntar.',
            },
            {
              id: 'verificar',
              label: 'No enviar nada y llamar al número de siempre de mi familiar',
              isCorrect: true,
              feedback:
                '¡Excelente decisión! Siempre que pidan dinero desde un número nuevo o con afán, cuelga y llama directamente al número guardado de tu familiar.',
            },
            {
              id: 'datos',
              label: 'Responder pidiendo la clave para confirmar',
              isCorrect: false,
              feedback:
                'No conviene seguir la conversación con desconocidos; lo más seguro es cortar el chat y confirmar por el teléfono conocido.',
            },
          ],
        },
      },
      {
        id: 'escudo-chat',
        title: 'Practica preguntarle al asistente por seguridad',
        interactiveType: 'sandbox-chat',
        variantsByAge: {
          'mayor-asistido': {
            headline: 'Practica sin miedo: pregúntale a AbueliA si algo parece raro',
            explanation: 'Toca un botón azul para ver cómo un asistente puede ayudarte a revisar dudas.',
            audioScript: 'Toca uno de los botones para practicar cómo pedirle ayuda a un asistente de inteligencia artificial cuando tengas dudas de un mensaje.',
            localExample: 'Recuerda: nunca escribas tu número de cédula ni claves del banco.',
            companionTip: 'Muestra que aquí puede tocar cualquier botón sin miedo a dañar nada.',
          },
          sabios: {
            headline: 'Usa la IA como segundo par de ojos antes de hacer clic',
            explanation:
              'Si recibes un mensaje confuso de un supuesto banco o subsidio, puedes pedirle a una IA que te ayude a analizarlo (sin darle tus datos personales).',
            audioScript:
              'Puedes usar la inteligencia artificial como un segundo par de ojos para analizar mensajes sospechosos, siempre sin darle tus datos personales.',
            localExample: 'Prueba las preguntas rápidas sobre mensajes de texto o enlaces.',
            companionTip: 'Insiste en la regla: preguntar está bien, entregar claves o cédula nunca.',
          },
          adultos: {
            headline: 'Simulador seguro de verificación de mensajes',
            explanation: 'Prueba cómo consultar a un asistente para detectar banderas rojas en mensajes sospechosos.',
            audioScript: 'Prueba cómo pedirle a la IA que analice señales de fraude sin compartir información privada.',
            localExample: 'Verificación de enlaces falsos de EPS, bancos o entregas de paquetes.',
            companionTip: 'Recuerda enseñar a verificar siempre en la línea oficial de la entidad.',
          },
          jovenes: {
            headline: 'Sandbox de auditoría de mensajes sospechosos',
            explanation: 'Experimenta cómo redactar consultas de ciberseguridad sin exponer PII (datos personales).',
            audioScript: 'Practica consultas de seguridad sin exponer datos personales.',
            localExample: 'Análisis de SMS con dominios apócrifos imitando bancos colombianos.',
            companionTip: 'Enseña en casa a borrar datos sensibles antes de copiar cualquier texto.',
          },
          exploradores: {
            headline: 'Pregunta al robot guardián',
            explanation: 'Toca una pregunta para ver cómo responde el asistente guardián.',
            audioScript: 'Toca una pregunta para ver cómo te aconseja el asistente guardián.',
            localExample: 'Aprender a pedir consejo antes de abrir un enlace desconocido.',
            companionTip: 'Refuerza pedir ayuda a un adulto de confianza ante cualquier duda.',
          },
        },
        sandboxPresets: [
          {
            id: 'subsidio-falso',
            userPrompt: 'Me llegó un mensaje diciendo que gané un bono de $500.000 y trae un enlace corto. ¿Es seguro?',
            aiReply:
              '¡Alerta! Los programas oficiales en Colombia (como Prosperidad Social o tu banco) NO entregan bonos pidiendo datos por enlaces cortos enviados por WhatsApp o SMS. No abras el enlace y bórralo.',
            safetyReminder: 'Nunca escribas tu cédula, claves ni códigos de confirmación en enlaces recibidos por chat.',
          },
          {
            id: 'audio-familiar',
            userPrompt: 'Recibí un audio con la voz de mi nieto pidiendo plata urgente. ¿Cómo sé si es verdad?',
            aiReply:
              'Hoy la Inteligencia Artificial puede imitar voces. Antes de enviar cualquier dinero, corta la llamada y marca tú mismo al teléfono habitual de tu nieto o pregunta a otro familiar en casa.',
            safetyReminder: 'La urgencia y el secreto son las dos señales más claras de una estafa.',
          },
        ],
      },
    ],
  },
  {
    id: 'salud-tramites',
    universeName: 'Universo 2: Salud y Trámites Claros',
    shortDesc: 'Convierte cartas difíciles de EPS, fórmulas o pensiones en español sencillo.',
    colombianContext: 'Autorizaciones médicas, fórmulas, citas y trámites cotidianos en Colombia.',
    accentLabel: 'Vida Diaria',
    steps: [
      {
        id: 'salud-historia',
        title: 'La IA como traductor de palabras difíciles',
        interactiveType: 'story',
        variantsByAge: {
          'mayor-asistido': {
            headline: 'Que las cartas enredadas se vuelvan claras',
            explanation:
              'A veces las fórmulas médicas o cartas de la EPS traen palabras muy difíciles. Una IA puede explicártelas con palabras sencillas, aunque el único que decide sobre tu salud es tu médico.',
            audioScript:
              'Las cartas de la EPS o fórmulas médicas a veces usan palabras difíciles. La inteligencia artificial puede explicarte qué significan en palabras sencillas, pero siempre debes seguir las indicaciones de tu médico.',
            localExample: 'Ejemplo: entender qué significa "tomar en ayunas" o "posología cada 12 horas".',
            companionTip: 'Ayuda a tapar el nombre completo y la cédula si alguna vez toman foto de un documento.',
          },
          sabios: {
            headline: 'Entiende fórmulas y trámites sin enredos (y sin reemplazar al médico)',
            explanation:
              'La IA sirve muy bien para resumir textos largos en pasos fáciles. Puedes pedirle que te explique una palabra médica o qué documentos suelen pedir para un trámite, sin subir tu cédula.',
            audioScript:
              'La inteligencia artificial sirve muy bien para explicar palabras difíciles o resumir pasos de un trámite. Recuerda no subir tu cédula y consultar siempre con tu médico.',
            localExample: 'Aclarar qué es un examen de laboratorio antes de ir a la cita en tu EPS.',
            companionTip: 'Muéstrale cómo pedir respuestas cortas y en lista numerada.',
          },
          adultos: {
            headline: 'Asistente para trámites y comprensión de documentos',
            explanation:
              'Puedes usar la IA para redactar un derecho de petición respetuoso, entender términos de Colpensiones o preparar preguntas antes de una cita médica familiar.',
            audioScript:
              'Usa la IA para preparar preguntas médicas o estructurar solicitudes formales como un derecho de petición.',
            localExample: 'Organizar documentos para citas con especialista o reclamo de medicamentos.',
            companionTip: 'Anonimiza siempre nombres y documentos antes de usar herramientas en línea.',
          },
          jovenes: {
            headline: 'Alfabetización en salud y trámites con IA responsable',
            explanation:
              'Aprende la diferencia entre usar IA para entender terminología médica y caer en el error grave de pedirle diagnósticos médicos.',
            audioScript:
              'La IA ayuda a traducir jerga médica y administrativa, pero nunca sustituye el diagnóstico clínico profesional.',
            localExample: 'Explicar resultados generales para preparar mejores preguntas al doctor.',
            companionTip: 'Apoya a tus mayores preparando listas de preguntas antes de sus controles médicos.',
          },
          exploradores: {
            headline: 'Palabras difíciles vueltas fáciles',
            explanation:
              'Cuando un texto tiene palabras muy largas que parecen de otro planeta, la IA puede contarlas como si fuera un profe paciente.',
            audioScript: 'La inteligencia artificial puede explicar palabras largas como un profesor paciente.',
            localExample: 'Entender por qué un jarabe dice "agítese antes de usar".',
            companionTip: 'Pídele que invente una comparación fácil para explicar una palabra nueva.',
          },
        },
      },
      {
        id: 'salud-constructor',
        title: 'Arma tu petición clara en 3 toques',
        interactiveType: 'prompt-builder',
        variantsByAge: {
          'mayor-asistido': {
            headline: 'Toca 3 fichas para ver cómo pedir ayuda clara',
            explanation: 'No tienes que escribir nada complicado. Elige una opción en cada paso.',
            audioScript: 'Toca una ficha en cada grupo para construir una pregunta clara sin necesidad de escribir.',
            localExample: 'Así aprendes el secreto de hablarle claro a la IA sin usar palabras en inglés.',
            companionTip: 'Lee en voz alta la frase final que se arma al combinar las 3 fichas.',
          },
          sabios: {
            headline: 'Cómo pedirle ayuda a la IA sin hablar en inglés',
            explanation:
              'En internet muchos dicen "prompt", pero en realidad es solo decir tres cosas: qué necesitas, sobre qué tema y cómo quieres la respuesta.',
            audioScript:
              'No necesitas saber palabras en inglés. Solo dile a la IA qué necesitas, sobre qué tema y cómo prefieres la explicación.',
            localExample: 'Combina las fichas para ver el resultado inmediato.',
            companionTip: 'Esta estructura de 3 partes funciona en cualquier asistente gratuito.',
          },
          adultos: {
            headline: 'Constructor visual de instrucciones efectivas',
            explanation: 'Combina intención, contexto y formato para obtener respuestas útiles al instante.',
            audioScript: 'Combina qué necesitas, el tema y el formato para obtener mejores respuestas.',
            localExample: 'Aplicable a consultas de EPS, cartas laborales o resúmenes claros.',
            companionTip: 'Recuerda que pedir "paso a paso" reduce errores y respuestas largas.',
          },
          jovenes: {
            headline: 'Anatomía de un buen prompt en lenguaje natural',
            explanation: 'Observa cómo especificar objetivo + contexto + formato transforma la calidad de la salida.',
            audioScript: 'Combina objetivo, contexto y formato para optimizar la respuesta.',
            localExample: 'Estructura replicable para cualquier modelo conversacional.',
            companionTip: 'Usa esta misma regla cuando configures accesos directos para tus abuelos.',
          },
          exploradores: {
            headline: '¡Arma tu hechizo de preguntas!',
            explanation: 'Junta tres piezas de colores para que el asistente entienda exactamente qué quieres.',
            audioScript: 'Junta tres piezas para que el asistente te dé la mejor respuesta.',
            localExample: 'Pedir explicaciones cortas y con ejemplos fáciles.',
            companionTip: 'Jueguen a cambiar la tercera pieza para ver cómo cambia el tono.',
          },
        },
        promptBuilder: {
          needGroup: {
            label: '1. ¿Qué necesito?',
            options: [
              { id: 'explicar', text: 'Explícame con palabras sencillas' },
              { id: 'lista', text: 'Hazme una lista paso a paso' },
            ],
          },
          topicGroup: {
            label: '2. ¿Sobre qué tema?',
            options: [
              { id: 'formula', text: 'cómo tomar un medicamento cada 12 horas en ayunas' },
              { id: 'cita', text: 'qué llevar a una cita médica de control' },
            ],
          },
          styleGroup: {
            label: '3. ¿Cómo prefiero la respuesta?',
            options: [
              { id: 'corto', text: 'en 3 puntos cortos y letra clara' },
              { id: 'ejemplo', text: 'con un ejemplo del día a día en Colombia' },
            ],
          },
          sampleOutputs: {
            'explicar|formula|corto':
              '1) "En ayunas" significa con el estómago vacío, antes del desayuno.\n2) "Cada 12 horas" quiere decir dos veces al día (por ejemplo, 7:00 a. m. y 7:00 p. m.).\n3) Si te sientes mal o tienes dudas sobre cambiar el horario, llama primero a tu médico.',
            'explicar|formula|ejemplo':
              'Por ejemplo, si te levantas a las 6:30 a. m., te tomas la pastilla con un vaso de agua antes de comer arepa o tinto. Doce horas después, a las 6:30 p. m., tomas la siguiente. Confirma siempre la indicación exacta con tu médico.',
            'explicar|cita|corto':
              '1) Lleva tu cédula original y el carné o soporte de la EPS.\n2) Lleva anotados los medicamentos que tomas actualmente.\n3) Lleva tus exámenes recientes en una carpeta.',
            'explicar|cita|ejemplo':
              'Piensa en ir preparado como cuando sales de viaje: en una sola carpeta mete tu cédula, la orden impresa o en el celular, los frascos o lista de tus remedios y una hojita con dos preguntas para el doctor.',
            'lista|formula|corto':
              'Paso 1: Toma la dosis antes del primer alimento del día.\nPaso 2: Pon una alarma suave en el celular 12 horas después.\nPaso 3: Anota en un cuaderno que ya la tomaste.',
            'lista|formula|ejemplo':
              'Paso 1: Al despertar, agua y pastilla antes del desayuno.\nPaso 2: Espera el tiempo indicado por el doctor antes de desayunar.\nPaso 3: Repite a la misma hora de la tarde-noche.',
            'lista|cita|corto':
              'Paso 1: Revisa dirección y hora un día antes.\nPaso 2: Guarda cédula y orden médica.\nPaso 3: Llega 20 minutos antes.',
            'lista|cita|ejemplo':
              'Paso 1: La noche anterior deja lista tu carpeta en la mesa de la sala.\nPaso 2: Incluye tu cédula y lista de medicinas.\nPaso 3: Pide a un familiar que confirme contigo el transporte.',
          },
        },
      },
    ],
  },
  {
    id: 'hogar-familia',
    universeName: 'Universo 3: Hogar, Recetario y Jardinería',
    shortDesc: 'Pasa de consumidor a creador: entrena tu aprendiz de cocina o plantas con la Regla de la Cafetería.',
    colombianContext: 'Recetario de la abuela, cuidado de matas, mercado colombiano y seguridad práctica.',
    accentLabel: 'En Casa',
    steps: [
      {
        id: 'hogar-historia',
        title: 'Tú eres el maestro: entrena a tu aprendiz con la Regla de la Cafetería',
        interactiveType: 'story',
        variantsByAge: {
          'mayor-asistido': {
            headline: 'Tú pones la sabiduría de cocina o plantas; el aprendiz toma nota',
            explanation:
              'En AbueliA tú eres el experto que enseña sus trucos de cocina o jardinería a un aprendiz atento. Recuerda siempre la Regla de la Cafetería: hablar con la IA es como hablar en voz alta en una cafetería; sirve para recetas, matas o cuentos, nunca para cédula ni claves.',
            audioScript:
              'Tú eres el experto que enseña sus trucos de cocina o plantas al aprendiz digital. Recuerda la regla de la cafetería: sirve para recetas, plantas o cuentos, pero nunca le des tu cédula ni claves del banco.',
            localExample: 'Ejemplo: enseñarle tu secreto para que el arroz con pollo o el hogao queden en su punto.',
            companionTip: 'Usa las plantillas de Recetario o Jardinería del repositorio para que dicte sus propios trucos.',
          },
          sabios: {
            headline: 'De consumidor a creador: enseña tus trucos aplicando la Regla de la Cafetería',
            explanation:
              'No solo hagas preguntas sueltas: puedes enseñarle tus reglas de cocina o cuidado de plantas para que responda como tú. Eso sí, aplica siempre la Regla de la Cafetería: comparte recetas y pasatiempos, nunca contraseñas, cédula ni datos bancarios.',
            audioScript:
              'Puedes enseñarle tus secretos de cocina o jardinería al asistente. Aplica siempre la regla de la cafetería: comparte recetas y anécdotas, pero nunca contraseñas ni datos bancarios.',
            localExample: 'Crear "El Recetario de la Abuela" o "El Jardín del Abuelo" para compartir con la familia.',
            companionTip: 'Si le cuesta escribir rápido en teclado pequeño, enséñale el botón de micrófono del teclado.',
          },
          adultos: {
            headline: 'Asistentes familiares personalizados y presupuesto del hogar',
            explanation:
              'Organiza menús semanales para ahorrar en el mercado y ayuda a conservar los trucos de cocina y jardinería de tus padres aplicando la Regla de la Cafetería en privacidad.',
            audioScript: 'Planifica menús familiares y conserva el recetario tradicional de casa con seguridad.',
            localExample: 'Optimizar compras en plaza de mercado y documentar recetas familiares.',
            companionTip: 'Comparte el asistente o la lista generada por WhatsApp con el resto del hogar.',
          },
          jovenes: {
            headline: 'Invertir los roles: tus abuelos como entrenadores de IA',
            explanation:
              'Cuando ayudas a tus abuelos a entrenar un asistente con sus recetas o consejos de plantas, pasan de tenerle miedo a la tecnología a sentirse orgullosos creadores.',
            audioScript: 'Ayuda a tus abuelos a entrenar un asistente con sus propios saberes de cocina o plantas.',
            localExample: 'Usar las tarjetas de dictado para crear el asistente familiar en menos de una hora.',
            companionTip: 'Pídele a tus abuelos sus recetas de memoria y corrige junto a ellos al aprendiz digital.',
          },
          exploradores: {
            headline: '¡El aprendiz de recetas y maticas!',
            explanation:
              'La IA es como un ayudante curioso en una cafetería: le puedes enseñar cómo cuidar una planta o hacer un postre, ¡pero jamás decirle secretos ni claves!',
            audioScript: 'Puedes enseñarle recetas o cuidado de plantas, pero nunca secretos ni claves.',
            localExample: 'Inventar un desayuno divertido con plátano maduro y queso junto a tus abuelos.',
            companionTip: 'Cocinen o rieguen las plantas juntos probando los consejos del asistente.',
          },
        },
      },
      {
        id: 'hogar-chat',
        title: 'Prueba pedir una idea para el hogar',
        interactiveType: 'sandbox-chat',
        variantsByAge: {
          'mayor-asistido': {
            headline: 'Toca un botón y mira cómo responde AbueliA',
            explanation: 'Prueba cualquiera de estas dos ideas cotidianas.',
            audioScript: 'Toca un botón para probar cómo pedir ayuda para la cocina o para un saludo familiar.',
            localExample: 'Todo es de prueba, puedes repetir cuantas veces quieras.',
            companionTip: 'Lean juntos la respuesta y pregúntale qué cambiaría.',
          },
          sabios: {
            headline: 'Conversa sin miedo sobre temas de la casa',
            explanation: 'Observa cómo responde el asistente a peticiones reales de la vida diaria.',
            audioScript: 'Observa cómo responde el asistente a preguntas reales del hogar.',
            localExample: 'Recetas caseras y saludos familiares.',
            companionTip: 'Recuérdale que siempre puede pedir "dímelo más corto".',
          },
          adultos: {
            headline: 'Simulador práctico para tareas del hogar',
            explanation: 'Prueba ejemplos de cocina económica y comunicación cercana.',
            audioScript: 'Prueba ejemplos prácticos para el día a día en casa.',
            localExample: 'Menú rápido con ingredientes básicos colombianos.',
            companionTip: 'Ajusta siempre las porciones según cuántas personas viven en casa.',
          },
          jovenes: {
            headline: 'Ejemplos de asistencia cotidiana',
            explanation: 'Mira cómo pedir resultados concretos sin respuestas genéricas.',
            audioScript: 'Observa respuestas concretas para el día a día.',
            localExample: 'Aprovechamiento de ingredientes locales.',
            companionTip: 'Úsalo como ejemplo en vivo cuando expliques IA a tus mayores.',
          },
          exploradores: {
            headline: '¡Prueba al asistente en casa!',
            explanation: 'Elige una pregunta para ver qué propone.',
            audioScript: 'Elige una pregunta para ver qué responde el asistente.',
            localExample: 'Ideas de cocina y felicitaciones.',
            companionTip: 'Pídele que agregue una rima o chiste sano al saludo.',
          },
        },
        sandboxPresets: [
          {
            id: 'almuerzo-casa',
            userPrompt: 'Tengo arroz, huevo, tomate, cebolla y plátano maduro. ¿Qué almuerzo fácil preparo?',
            aiReply:
              '¡Tienes para un almuerzo delicioso! Puedes preparar arroz blanco con hogao de tomate y cebolla, huevo frito o revuelto encima y tajadas de plátano maduro asadas o doradas. Si prefieres, rinde muy bien y no toma más de 25 minutos.',
            safetyReminder: 'Siempre revisa los ingredientes que tienes frescos en casa.',
          },
          {
            id: 'saludo-nieto',
            userPrompt: 'Escríbeme un mensaje cortico y cariñoso de feliz cumpleaños para mi nieta.',
            aiReply:
              '¡Feliz cumpleaños, mi niña hermosa! Que Dios te bendiga hoy y siempre, te llene de salud, alegría y sueños cumplidos. Tu abuela/o que te quiere con todo el corazón.',
            safetyReminder: 'Puedes cambiar o agregar el nombre de tu nieta para hacerlo más tuyo.',
          },
        ],
      },
    ],
  },
  {
    id: 'campo-emprendimiento',
    universeName: 'Universo 4: Campo, Barrio y Emprendimiento',
    shortDesc: 'Apoyo para tiendas de barrio, ventas por WhatsApp, oficios y cuidado del dinero.',
    colombianContext: 'Emprendimientos locales, cultivos, ventas por barrio y prevención de estafas de inversión.',
    accentLabel: 'Trabajo y Oficio',
    steps: [
      {
        id: 'campo-historia',
        title: 'IA para vender mejor y organizar cuentas',
        interactiveType: 'story',
        variantsByAge: {
          'mayor-asistido': {
            headline: 'Un ayudante para tu oficio, tienda o huerta',
            explanation:
              'Muchas personas mayores tienen un talento: hacen tamales, tejen, cuidan una huerta o atienden una tienda. La IA ayuda a escribir avisos claros para ofrecer tus productos en el barrio.',
            audioScript:
              'Si tienes un oficio, una tienda o vendes algo en tu barrio, la inteligencia artificial te puede ayudar a escribir un aviso claro y bonito para enviar por WhatsApp.',
            localExample: 'Ejemplo: anunciar venta de empanadas, café o arreglos de ropa los fines de semana.',
            companionTip: 'Ayuda a guardar en el bloc de notas el mensaje ya listo para reenviar a vecinos.',
          },
          sabios: {
            headline: 'Impulsa tu oficio o pequeño negocio sin complicarte',
            explanation:
              'Puedes pedirle a una IA que redacte mensajes atractivos para tus clientes de WhatsApp, te ayude a calcular precios por unidad o te sugiera cuidados básicos según el clima.',
            audioScript:
              'Puedes usar la inteligencia artificial para redactar mensajes a tus clientes o hacer cuentas sencillas de tus productos.',
            localExample: 'Calcular cuánto cobrar por docena para cubrir ingredientes y ganancia justa.',
            companionTip: 'Siempre revisa manualmente las sumas importantes antes de fijar un precio.',
          },
          adultos: {
            headline: 'Productividad real para microempresas y economía popular',
            explanation:
              'Desde tiendas de barrio hasta productores rurales: la IA redacta catálogos, responde dudas frecuentes y organiza inventarios simples sin gastar en agencias.',
            audioScript: 'Aplica la IA para mejorar ventas, atención por WhatsApp y control básico de costos.',
            localExample: 'Mensajes de catálogo semanal para clientes de barrio o vereda.',
            companionTip: 'Nunca subas bases de datos completas de clientes con teléfonos privados.',
          },
          jovenes: {
            headline: 'Digitalización de negocios familiares',
            explanation:
              'Muchos negocios familiares en Colombia tienen grandes productos pero poca presencia digital. Puedes combinar tu manejo del celular con la experiencia de tus mayores.',
            audioScript: 'Combina herramientas digitales con la experiencia comercial de tu familia.',
            localExample: 'Crear descripciones claras para vender artesanías, postres o café local.',
            companionTip: 'Acompaña sin imponer: pregunta primero cómo prefiere atender a sus clientes.',
          },
          exploradores: {
            headline: 'Ideas para ayudar en la tienda o proyecto escolar',
            explanation:
              '¿Sabías que la IA puede ayudar a inventar nombres bonitos para un puesto de limonada o una huerta?',
            audioScript: 'La inteligencia artificial ayuda a inventar nombres e ideas claras para proyectos.',
            localExample: 'Crear un cartel claro para vender dulces o plantas en una feria del colegio.',
            companionTip: 'Anima a pensar primero 2 ideas propias antes de preguntarle a la máquina.',
          },
        },
      },
      {
        id: 'campo-estafa',
        title: 'Cuidado con falsas inversiones "con IA"',
        interactiveType: 'scam-check',
        variantsByAge: {
          'mayor-asistido': {
            headline: '¿Prometen multiplicar tus ahorros mágicamente?',
            explanation: 'Lee con calma esta oferta que circula mucho en redes y elige qué hacer.',
            audioScript: 'Si te prometen multiplicar tus ahorros o pensión en pocos días usando inteligencia artificial, detente y elige la opción segura.',
            localExample: 'Anuncios falsos usando fotos de periodistas o famosos colombianos.',
            companionTip: 'Recuerda: ningún robot legítimo garantiza ganancias rápidas sin riesgo.',
          },
          sabios: {
            headline: 'Detecta fraudes de supuestas inversiones con IA',
            explanation: 'Hoy circulan videos falsos con caras de presentadores famosos invitando a invertir la pensión.',
            audioScript: 'Detecta anuncios falsos que usan caras de famosos invitando a invertir tu pensión.',
            localExample: 'Ofertas que prometen duplicar plata en una semana.',
            companionTip: 'Verifica siempre en entidades vigiladas por la Superintendencia Financiera.',
          },
          adultos: {
            headline: 'Identifica estafas piramidales disfrazadas de IA',
            explanation: 'Los defraudadores usan palabras de moda como "bot de trading con IA" para captar ahorros.',
            audioScript: 'Identifica esquemas fraudulentos que usan la etiqueta de IA para prometer rentabilidad garantizada.',
            localExample: 'Anuncios pagados en Facebook o TikTok pidiendo consignación inicial.',
            companionTip: 'Advierte a familiares pensionados sobre videos manipulados de celebridades.',
          },
          jovenes: {
            headline: 'Deepfakes publicitarios y esquemas Ponzi',
            explanation: 'Reconoce cómo se usan rostros clonados en anuncios patrocinados para estafar.',
            audioScript: 'Reconoce deepfakes publicitarios en redes sociales.',
            localExample: 'Videos manipulados imitando noticieros colombianos.',
            companionTip: 'Reporta este tipo de anuncios cuando los veas en redes.',
          },
          exploradores: {
            headline: '¿Negocio real o promesa mágica?',
            explanation: 'Cuando alguien promete dinero mágico sin trabajo, hay trampa.',
            audioScript: 'Descubre si esta promesa de dinero rápido es real o un engaño.',
            localExample: 'Anuncio prometiendo multiplicar dinero en dos días.',
            companionTip: 'Explica que el dinero real se cuida y no crece por magia en internet.',
          },
        },
        scamScenario: {
          senderLabel: 'Anuncio en Red Social — "Inversión Segura IA"',
          channel: 'Red Social',
          messageText:
            '¡ATENCIÓN COLOMBIA! Invierte desde $400.000 de tu pensión o ahorros en nuestro robot de Inteligencia Artificial y recibe $2.000.000 garantizados en 7 días. ¡Cupos limitados hoy!',
          question: '¿Qué debes pensar de esta publicación?',
          options: [
            {
              id: 'invertir',
              label: 'Aprovechar rápido antes de que se acaben los cupos',
              isCorrect: false,
              feedback:
                '¡Peligro! Ninguna Inteligencia Artificial ni banco serio garantiza multiplicar el dinero así en 7 días. Es una estafa para quedarse con tus ahorros.',
            },
            {
              id: 'rechazar',
              label: 'Es un engaño: cerrar el anuncio y no entregar dinero ni datos',
              isCorrect: true,
              feedback:
                '¡Muy bien! Las promesas de ganancias rápidas y garantizadas "con IA" son una de las estafas más frecuentes hoy. Cuida tus ahorros.',
            },
          ],
        },
      },
    ],
  },
  {
    id: 'creatividad-memoria',
    universeName: 'Universo 5: Creatividad, Historia y Memoria',
    shortDesc: 'Guarda recuerdos de familia en cuentos y aprende a notar imágenes inventadas.',
    colombianContext: 'Tradición oral colombiana, historias de abuelos y lectura crítica de cadenas virales.',
    accentLabel: 'Memoria Viva',
    steps: [
      {
        id: 'memoria-historia',
        title: 'Tus recuerdos valen oro: la IA solo ayuda a escribirlos',
        interactiveType: 'story',
        variantsByAge: {
          'mayor-asistido': {
            headline: 'Convierte tus historias de vida en un recuerdo para tus nietos',
            explanation:
              'La máquina no vivió tu infancia ni conoce tu pueblo, pero tú sí. Si le cuentas un recuerdo tuyo, la IA puede ayudarte a ordenarlo bonito como un cuento para tu familia.',
            audioScript:
              'La máquina no vivió tu vida, tú eres quien guarda los recuerdos. Puedes contarle una historia de tu juventud para que te ayude a escribir un cuento bonito para tus nietos.',
            localExample: 'Ejemplo: contar cómo era viajar en flota o celebrar diciembre cuando eras joven.',
            companionTip: 'Graba o escribe lo que te cuente tu abuelo y organícenlo juntos sin cambiar su voz.',
          },
          sabios: {
            headline: 'Preserva la memoria familiar y distingue lo real de lo inventado',
            explanation:
              'La IA es una gran compañera para redactar crónicas familiares a partir de tus vivencias. Eso sí: recuerda que también puede inventar fotos o noticias falsas muy realistas.',
            audioScript:
              'La inteligencia artificial puede ayudarte a escribir recuerdos familiares, pero también sirve para recordar que no toda foto que circula en internet es real.',
            localExample: 'Crear un cuaderno digital de anécdotas familiares por regiones de Colombia.',
            companionTip: 'Combina una anécdota real del adulto mayor con una pregunta para ampliar el relato.',
          },
          adultos: {
            headline: 'Archivo de memoria intergeneracional y criterio visual',
            explanation:
              'Usa la IA como editor respetuoso para rescatar historias de padres y abuelos, mientras fortaleces el ojo crítico frente a imágenes virales manipuladas.',
            audioScript: 'Rescata historias familiares con ayuda editorial de la IA.',
            localExample: 'Recopilar recetas, dichos y anécdotas de los mayores de la familia.',
            companionTip: 'Verifica siempre fechas y datos reales porque la IA puede rellenar huecos inventando.',
          },
          jovenes: {
            headline: 'Alucinaciones e imágenes sintéticas vs. memoria real',
            explanation:
              'Las IA generativas "alucinan" (inventan datos con total seguridad) y crean fotos hiperrealistas. Por eso la memoria humana y la verificación siguen siendo irremplazables.',
            audioScript: 'Las IA pueden inventar datos con seguridad; verifica siempre y valora la memoria humana real.',
            localExample: 'Proyecto escolar o familiar entrevistando a adultos mayores del barrio.',
            companionTip: 'Usa el chat sandbox para transformar una entrevista breve en un relato corto.',
          },
          exploradores: {
            headline: '¡Historias reales con magia de abuelos!',
            explanation:
              'La IA inventa cosas de fantasía, pero las mejores historias son las reales de tus abuelos. Puedes juntar sus recuerdos con un final divertido.',
            audioScript: 'Junta las historias reales de tus abuelos para crear un cuento inolvidable.',
            localExample: 'Escribir un cuento sobre el primer perro o viaje de tu abuelo.',
            companionTip: 'Hazle 2 preguntas a tu abuelo o mamá sobre su infancia antes de jugar.',
          },
        },
      },
      {
        id: 'memoria-chat',
        title: 'Crea un mini recuerdo familiar seguro',
        interactiveType: 'sandbox-chat',
        variantsByAge: {
          'mayor-asistido': {
            headline: 'Mira cómo una anécdota se vuelve un cuento corto',
            explanation: 'Toca un botón para ver un ejemplo hecho con cariño.',
            audioScript: 'Toca un botón para ver cómo una anécdota sencilla se convierte en un cuento corto para compartir.',
            localExample: 'Inspirado en historias cotidianas de pueblos y ciudades de Colombia.',
            companionTip: 'Luego pídele que te cuente su propia anécdota real.',
          },
          sabios: {
            headline: 'Ejemplo de relato familiar y verificación',
            explanation: 'Prueba tanto crear un recuerdo bonito como revisar si una cadena viral parece inventada.',
            audioScript: 'Prueba cómo escribir un recuerdo familiar o revisar si una cadena viral parece inventada.',
            localExample: 'Anécdotas familiares vs. noticias falsas de WhatsApp.',
            companionTip: 'Recuerda compartir solo noticias confirmadas en fuentes confiables.',
          },
          adultos: {
            headline: 'Práctica creativa y verificación de cadenas virales',
            explanation: 'Explora ambos usos: crear memoria familiar y frenar desinformación.',
            audioScript: 'Explora cómo crear relatos familiares y verificar cadenas virales.',
            localExample: 'Rescate cultural y alfabetización mediática.',
            companionTip: 'Ideal para charlas de sobremesa en familia.',
          },
          jovenes: {
            headline: 'Uso creativo + chequeo de desinformación',
            explanation: 'Compara cómo la IA ayuda en narrativa y cómo detectar contenido viral fabricado.',
            audioScript: 'Compara narrativa asistida y detección de desinformación viral.',
            localExample: 'Verificación antes de reenviar cadenas en grupos familiares.',
            companionTip: 'Aplica este hábito en el chat familiar cuando circulen noticias alarmantes.',
          },
          exploradores: {
            headline: '¡Cuentos y detectives de noticias!',
            explanation: 'Prueba escribir una historia o descubrir si una noticia es exagerada.',
            audioScript: 'Prueba escribir un cuento o descubrir si una noticia viral es inventada.',
            localExample: 'Historias de abuelos y pistas de verdad.',
            companionTip: 'Comenta qué parte es real y qué parte es inventada.',
          },
        },
        sandboxPresets: [
          {
            id: 'cuento-abuelo',
            userPrompt: 'Ayúdame a escribir un relato cortito para mi nieto sobre cuando yo escuchaba radio por la noche.',
            aiReply:
              'Cuando era joven, no había pantallas por todas partes. Por la noche nos sentábamos alrededor del radio, escuchando radionovelas y música colombiana mientras tomábamos aguapanela calientita. Así imaginábamos mundos enteros solo con la voz.',
            safetyReminder: 'Tú eres el autor de la historia; la IA solo te ayuda a ponerla en palabras.',
          },
          {
            id: 'cadena-viral',
            userPrompt: 'Me mandaron una foto increíble en WhatsApp diciendo que mañana cierran todos los bancos del país. ¿La reenvío?',
            aiReply:
              '¡Mejor NO la reenvíes todavía! Hoy es muy fácil crear fotos y noticias falsas con IA para asustar a la gente. Revisa primero en un noticiero oficial o en la página directa de tu banco.',
            safetyReminder: 'Frenar una cadena falsa también protege a tu familia y vecinos.',
          },
        ],
      },
    ],
  },
];
