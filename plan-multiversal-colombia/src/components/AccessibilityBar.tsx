import React from 'react';
import { Contrast, Home, Type, Users, Volume2, VolumeX } from 'lucide-react';
import { useLearning } from '../context/LearningContext';

interface AccessibilityBarProps {
  onGoHome: () => void;
  onOpenAgePicker: () => void;
  onToggleSpeak: () => void;
  isSpeaking: boolean;
  voiceSupported: boolean;
}

export const AccessibilityBar: React.FC<AccessibilityBarProps> = ({
  onGoHome,
  onOpenAgePicker,
  onToggleSpeak,
  isSpeaking,
  voiceSupported,
}) => {
  const {
    ageProfile,
    highContrast,
    fontBoost,
    companionModeOpen,
    toggleHighContrast,
    cycleFontBoost,
    toggleCompanionMode,
  } = useLearning();

  return (
    <header className="a11y-bar" aria-label="Controles de accesibilidad y navegación">
      <div className="a11y-bar-inner">
        <button
          type="button"
          className="brand-button"
          onClick={onGoHome}
          aria-label="AbueliA, volver al inicio"
        >
          <Home size={24} aria-hidden="true" />
          <span>AbueliA</span>
        </button>

        <div className="a11y-actions">
          <button
            type="button"
            className="btn"
            onClick={onOpenAgePicker}
            aria-label={`Cambiar edad, perfil actual ${ageProfile.name}`}
          >
            <span>Edad: {ageProfile.ageRange}</span>
          </button>

          <button
            type="button"
            className={`btn ${fontBoost > 0 ? 'btn-active' : ''}`}
            onClick={cycleFontBoost}
            aria-pressed={fontBoost > 0}
          >
            <Type size={20} aria-hidden="true" />
            <span>{fontBoost === 0 ? 'Letra +' : fontBoost === 0.15 ? 'Letra ++' : 'Letra normal'}</span>
          </button>

          <button
            type="button"
            className={`btn ${highContrast ? 'btn-active' : ''}`}
            onClick={toggleHighContrast}
            aria-pressed={highContrast}
          >
            <Contrast size={20} aria-hidden="true" />
            <span>Contraste</span>
          </button>

          {voiceSupported && (
            <button
              type="button"
              className={`btn ${isSpeaking ? 'btn-warm' : 'btn-primary'}`}
              onClick={onToggleSpeak}
              aria-pressed={isSpeaking}
            >
              {isSpeaking ? <VolumeX size={20} aria-hidden="true" /> : <Volume2 size={20} aria-hidden="true" />}
              <span>{isSpeaking ? 'Detener voz' : 'Escuchar'}</span>
            </button>
          )}

          <button
            type="button"
            className={`btn ${companionModeOpen ? 'btn-active' : ''}`}
            onClick={toggleCompanionMode}
            aria-pressed={companionModeOpen}
          >
            <Users size={20} aria-hidden="true" />
            <span>Acompañante</span>
          </button>
        </div>
      </div>
    </header>
  );
};
