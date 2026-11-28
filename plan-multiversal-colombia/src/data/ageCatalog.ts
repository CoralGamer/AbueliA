import { AgeProfile, AgeProfileId } from '../types/abuelia';

export const AGE_CATALOG: AgeProfile[] = [
  {
    id: 'sabios',
    name: 'Sabios Digitales',
    ageRange: '60 – 79 años',
    badge: 'Foco Principal',
    tagline: 'Letra grande, explicaciones tranquilas y práctica sin miedo para la vida diaria.',
    pedagogyNote:
      'Prioriza autonomía en trámites, salud, WhatsApp seguro y lectura en voz alta sin tecnicismos en inglés.',
    ui: {
      fontScale: 1.18,
      minTapPx: 56,
      highContrastDefault: false,
      autoNarrationSuggested: true,
      speechRate: 0.9,
      maxChoicesPerStep: 3,
    },
  },
  {
    id: 'mayor-asistido',
    name: 'Mayor Asistido',
    ageRange: '80+ años',
    badge: 'Máxima Claridad',
    tagline: 'Botones extra grandes, alto contraste, voz pausada y guía paso a paso.',
    pedagogyNote:
      'Pensado para personas con baja visión, poca experiencia previa o acompañamiento junto a un familiar o tutor.',
    ui: {
      fontScale: 1.35,
      minTapPx: 64,
      highContrastDefault: true,
      autoNarrationSuggested: true,
      speechRate: 0.82,
      maxChoicesPerStep: 2,
    },
  },
  {
    id: 'adultos',
    name: 'Adultos Activos',
    ageRange: '25 – 59 años',
    badge: 'Práctico',
    tagline: 'Herramientas claras para el hogar, el negocio de barrio, el campo y el trabajo.',
    pedagogyNote:
      'Enfocado en ahorrar tiempo, proteger a la familia de estafas y mejorar ingresos o trámites cotidianos.',
    ui: {
      fontScale: 1.05,
      minTapPx: 48,
      highContrastDefault: false,
      autoNarrationSuggested: false,
      speechRate: 1.0,
      maxChoicesPerStep: 4,
    },
  },
  {
    id: 'jovenes',
    name: 'Jóvenes y Estudiantes',
    ageRange: '13 – 24 años',
    badge: 'Pensamiento Crítico',
    tagline: 'Aprende a estudiar, verificar fuentes y ayudar a tus abuelos con seguridad digital.',
    pedagogyNote:
      'Promueve uso ético sin plagio, detección de deepfakes y rol de tutor intergeneracional en casa.',
    ui: {
      fontScale: 1.0,
      minTapPx: 48,
      highContrastDefault: false,
      autoNarrationSuggested: false,
      speechRate: 1.05,
      maxChoicesPerStep: 4,
    },
  },
  {
    id: 'exploradores',
    name: 'Exploradores',
    ageRange: '8 – 12 años',
    badge: 'Curiosidad Segura',
    tagline: 'Descubre jugando cómo piensan las máquinas y cómo distinguir lo real de lo inventado.',
    pedagogyNote:
      'Usa ejemplos cotidianos, retos visuales y actividades creativas para compartir con abuelos y padres.',
    ui: {
      fontScale: 1.08,
      minTapPx: 52,
      highContrastDefault: false,
      autoNarrationSuggested: false,
      speechRate: 1.0,
      maxChoicesPerStep: 3,
    },
  },
];

export const DEFAULT_AGE_PROFILE_ID: AgeProfileId = 'sabios';

export function getAgeProfileById(id: AgeProfileId): AgeProfile {
  return AGE_CATALOG.find((profile) => profile.id === id) ?? AGE_CATALOG[0];
}
