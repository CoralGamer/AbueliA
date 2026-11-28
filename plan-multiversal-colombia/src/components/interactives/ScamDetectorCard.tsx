import React, { useState } from 'react';
import { AlertTriangle, CheckCircle2, ShieldAlert } from 'lucide-react';
import { ScamScenario } from '../../types/abuelia';

interface ScamDetectorCardProps {
  scenario: ScamScenario;
  maxOptions?: number;
  onSolved: () => void;
}

export const ScamDetectorCard: React.FC<ScamDetectorCardProps> = ({
  scenario,
  maxOptions,
  onSolved,
}) => {
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const visibleOptions = maxOptions
    ? scenario.options.slice(0, maxOptions)
    : scenario.options;

  const selectedOption = visibleOptions.find((opt) => opt.id === selectedId);

  const handleSelect = (optionId: string, isCorrect: boolean) => {
    setSelectedId(optionId);
    if (isCorrect) {
      onSolved();
    }
  };

  return (
    <div className="stack-md">
      <div className="whatsapp-bubble stack-sm" role="region" aria-label="Mensaje simulado">
        <div className="row-wrap" style={{ justifyContent: 'space-between' }}>
          <strong>{scenario.senderLabel}</strong>
          <span className="badge">{scenario.channel}</span>
        </div>
        <p style={{ margin: 0 }}>{scenario.messageText}</p>
      </div>

      <p style={{ margin: 0, fontWeight: 700 }}>{scenario.question}</p>

      <div className="stack-sm">
        {visibleOptions.map((option) => {
          const isChosen = selectedId === option.id;
          let extraClass = '';
          if (isChosen) {
            extraClass = option.isCorrect ? 'btn-safe' : 'btn-danger';
          }
          return (
            <button
              key={option.id}
              type="button"
              className={`btn btn-full ${extraClass}`}
              style={{ justifyContent: 'flex-start', textAlign: 'left' }}
              onClick={() => handleSelect(option.id, option.isCorrect)}
            >
              {isChosen && option.isCorrect && <CheckCircle2 size={20} aria-hidden="true" />}
              {isChosen && !option.isCorrect && <ShieldAlert size={20} aria-hidden="true" />}
              <span>{option.label}</span>
            </button>
          );
        })}
      </div>

      {selectedOption && (
        <div
          className={`card ${selectedOption.isCorrect ? 'card-safe' : 'card-danger'}`}
          role="status"
          aria-live="polite"
        >
          <div className="row-wrap">
            {selectedOption.isCorrect ? (
              <CheckCircle2 size={22} aria-hidden="true" />
            ) : (
              <AlertTriangle size={22} aria-hidden="true" />
            )}
            <strong>
              {selectedOption.isCorrect ? '¡Bien pensado!' : '¡Ojo, revisemos de nuevo!'}
            </strong>
          </div>
          <p style={{ margin: '0.5rem 0 0 0' }}>{selectedOption.feedback}</p>
        </div>
      )}
    </div>
  );
};
