/**
 * Assessment Pedagógico conducido por el Avatar Jarvis
 * - Segmenta edad: 60-80 vs 80-100 años
 * - Evalúa grado de escolaridad (0..13 puntos) sin que se sienta como examen
 * - El Avatar lee cada pregunta en voz alta y acepta respuesta por toque o por voz
 */

export const ASSESSMENT_STEPS = [
  {
    id: 'age_cohort',
    avatarPrompt:
      '¡Hola! Soy tu aprendiz digital. Antes de empezar, cuéntame en qué grupo de edad estás para ajustar el tamaño de la letra y mi velocidad al hablar.',
    title: '¿En qué etapa de la vida estás?',
    options: [
      { label: '🌱 Entre 60 y 70 años', value: '60-80', detail: '60-70' },
      { label: '🌿 Entre 71 y 80 años', value: '60-80', detail: '71-80' },
      { label: '🌳 Entre 81 y 90 años', value: '80-100', detail: '81-90' },
      { label: '🌟 Más de 90 años', value: '80-100', detail: '90+' },
    ],
  },
  {
    id: 'q1_education',
    avatarPrompt:
      'Gracias. Cuando eras joven, ¿hasta qué etapa pudiste estudiar? Todos los caminos de vida son igual de valiosos.',
    title: 'Tu camino de estudio',
    options: [
      { label: 'No fui a la escuela o primeros años', points: 0, tag: 'inicial', audioFirst: true },
      { label: 'Terminé la primaria', points: 1, tag: 'primaria', audioFirst: false },
      { label: 'Secundaria o bachillerato', points: 2, tag: 'secundaria', audioFirst: false },
      { label: 'Técnico o universitario', points: 3, tag: 'superior', audioFirst: false },
    ],
  },
  {
    id: 'q2_reading',
    avatarPrompt:
      'Imagina que ves un letrero que dice: FARMACIA, ABIERTO DE 8 DE LA MAÑANA A 2 DE LA TARDE. ¿Qué significa?',
    title: 'Lectura cotidiana: "FARMACIA — ABIERTO DE 8 AM A 2 PM"',
    options: [
      { label: '🔊 Prefiero que me lo lean en voz alta', points: 0, audioFirst: true },
      { label: '💊 Venden medicinas hasta las 2 de la tarde', points: 2 },
      { label: '🌙 Abre solo por la noche', points: 0 },
    ],
  },
  {
    id: 'q3_math',
    avatarPrompt:
      'Si compras un pan que cuesta 3 pesos y pagas con un billete de 10, ¿cuánto dinero te devuelven?',
    title: 'Cuenta en la tienda: pan de $3, pagas con $10',
    options: [
      { label: '💵 $5', points: 0 },
      { label: '💵 $7', points: 2 },
      { label: '💵 $13', points: 0 },
      { label: '🤔 No estoy seguro/a', points: 0 },
    ],
  },
  {
    id: 'q4_sequence',
    avatarPrompt:
      'Para hacer un té: primero calientas agua, luego pones la bolsita y echas el agua. ¿Qué pasa si pones la bolsita después de tomarlo?',
    title: 'Orden de pasos al preparar un té',
    options: [
      { label: '🍵 Solo tomaste agua caliente sin sabor', points: 2 },
      { label: '⚡ El té sale más rápido', points: 0 },
    ],
  },
  {
    id: 'q5_category',
    avatarPrompt:
      'Tienes sobre la mesa una manzana, un banano y un zapato. ¿Cuál NO pertenece al mismo grupo?',
    title: '¿Cuál objeto es diferente?',
    options: [
      { label: '🍎 La manzana', points: 0 },
      { label: '👞 El zapato', points: 2 },
      { label: '🍌 El banano', points: 0 },
    ],
  },
  {
    id: 'q6_instruction',
    avatarPrompt:
      'Última pregunta: si le pides a un ayudante "tráeme una camisa", pero hay rojas y azules, ¿qué le faltó a tu instrucción?',
    title: 'Dar una instrucción clara',
    options: [
      { label: '🎨 Decirle de qué color la quieres', points: 2 },
      { label: '📢 Hablarle más fuerte', points: 0 },
    ],
  },
];

export function computeAdaptiveProfile(answers) {
  const ageCohort = answers.age_cohort?.value || '60-80';
  const rawScore =
    (answers.q1_education?.points || 0) +
    (answers.q2_reading?.points || 0) +
    (answers.q3_math?.points || 0) +
    (answers.q4_sequence?.points || 0) +
    (answers.q5_category?.points || 0) +
    (answers.q6_instruction?.points || 0);

  const prefersAudioFirst =
    Boolean(answers.q1_education?.audioFirst) ||
    Boolean(answers.q2_reading?.audioFirst) ||
    ageCohort === '80-100';

  let schoolingLevel = 'N1_ORAL';
  if (rawScore >= 11) schoolingLevel = 'N4_AVANZADO';
  else if (rawScore >= 8) schoolingLevel = 'N3_INTERMEDIO';
  else if (rawScore >= 4) schoolingLevel = 'N2_BASICO';

  const isLongevo = ageCohort === '80-100';
  const fontSizePx = isLongevo ? (schoolingLevel === 'N1_ORAL' ? 25 : 23) : schoolingLevel === 'N1_ORAL' ? 21 : 19;
  const ttsRate = isLongevo ? 0.82 : 0.94;
  const blocklyMode = isLongevo || schoolingLevel === 'N1_ORAL' ? 'tap_to_snap' : 'guided_drag';

  return {
    profile_version: '1.0',
    age_cohort: ageCohort,
    age_bracket_detail: answers.age_cohort?.detail || ageCohort,
    schooling_test: {
      raw_score: rawScore,
      max_score: 13,
      self_reported_education: answers.q1_education?.tag || 'desconocido',
      prefers_audio_first: prefersAudioFirst,
    },
    adaptive_config: {
      schooling_level: schoolingLevel,
      font_size_px: fontSizePx,
      tts_auto: true,
      tts_rate: ttsRate,
      blockly_interaction_mode: blocklyMode,
      max_visible_blocks: isLongevo ? 2 : 4,
    },
  };
}
