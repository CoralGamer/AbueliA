import React from 'react';
import { Check, UserCheck } from 'lucide-react';
import { AGE_CATALOG } from '../data/ageCatalog';
import { useLearning } from '../context/LearningContext';

interface AgeSelectorProps {
  onContinue: () => void;
}

export const AgeSelector: React.FC<AgeSelectorProps> = ({ onContinue }) => {
  const { ageProfileId, setAgeProfileId } = useLearning();

  return (
    <section className="stack-lg" aria-labelledby="age-catalog-title">
      <div className="hero-box stack-sm">
        <h1 id="age-catalog-title">Catálogo de Edades — Aprende a tu ritmo</h1>
        <p style={{ margin: 0 }}>
          Elige el grupo de edad para adaptar el tamaño de letra, la velocidad de la voz y los ejemplos cotidianos para Colombia.
        </p>
      </div>

      <div className="grid-cards">
        {AGE_CATALOG.map((profile) => {
          const isSelected = profile.id === ageProfileId;
          return (
            <button
              key={profile.id}
              type="button"
              className={`card stack-sm ${isSelected ? 'card-accent' : ''}`}
              style={{ textAlign: 'left', cursor: 'pointer' }}
              onClick={() => setAgeProfileId(profile.id)}
              aria-pressed={isSelected}
            >
              <div className="row-wrap" style={{ justifyContent: 'space-between', width: '100%' }}>
                <span className="badge badge-primary">{profile.ageRange}</span>
                <span className="badge badge-warm">{profile.badge}</span>
              </div>

              <strong style={{ fontSize: '1.2rem' }}>{profile.name}</strong>
              <p style={{ margin: 0 }}>{profile.tagline}</p>

              {isSelected && (
                <span className="badge badge-safe">
                  <Check size={16} aria-hidden="true" /> Seleccionado
                </span>
              )}
            </button>
          );
        })}
      </div>

      <button type="button" className="btn btn-primary btn-full" onClick={onContinue}>
        <UserCheck size={22} aria-hidden="true" />
        <span>Entrar a los Universos de Aprendizaje</span>
      </button>
    </section>
  );
};
