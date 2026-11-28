import React, { useEffect, useState } from 'react';
import { Sparkles } from 'lucide-react';
import { PromptBuilderConfig } from '../../types/abuelia';

interface VisualPromptBuilderProps {
  config: PromptBuilderConfig;
  onBuilt: () => void;
}

export const VisualPromptBuilder: React.FC<VisualPromptBuilderProps> = ({
  config,
  onBuilt,
}) => {
  const [needId, setNeedId] = useState(config.needGroup.options[0].id);
  const [topicId, setTopicId] = useState(config.topicGroup.options[0].id);
  const [styleId, setStyleId] = useState(config.styleGroup.options[0].id);

  const needText = config.needGroup.options.find((o) => o.id === needId)?.text ?? '';
  const topicText = config.topicGroup.options.find((o) => o.id === topicId)?.text ?? '';
  const styleText = config.styleGroup.options.find((o) => o.id === styleId)?.text ?? '';

  const key = `${needId}|${topicId}|${styleId}`;
  const simulatedOutput =
    config.sampleOutputs[key] ??
    'Aquí aparecerá la explicación adaptada según tus tres elecciones.';

  useEffect(() => {
    onBuilt();
  }, [key, onBuilt]);

  return (
    <div className="stack-md">
      <div className="stack-sm">
        <strong>{config.needGroup.label}</strong>
        <div className="row-wrap">
          {config.needGroup.options.map((opt) => (
            <button
              key={opt.id}
              type="button"
              className={`btn ${needId === opt.id ? 'btn-primary' : ''}`}
              onClick={() => setNeedId(opt.id)}
              aria-pressed={needId === opt.id}
            >
              {opt.text}
            </button>
          ))}
        </div>
      </div>

      <div className="stack-sm">
        <strong>{config.topicGroup.label}</strong>
        <div className="row-wrap">
          {config.topicGroup.options.map((opt) => (
            <button
              key={opt.id}
              type="button"
              className={`btn ${topicId === opt.id ? 'btn-primary' : ''}`}
              onClick={() => setTopicId(opt.id)}
              aria-pressed={topicId === opt.id}
            >
              {opt.text}
            </button>
          ))}
        </div>
      </div>

      <div className="stack-sm">
        <strong>{config.styleGroup.label}</strong>
        <div className="row-wrap">
          {config.styleGroup.options.map((opt) => (
            <button
              key={opt.id}
              type="button"
              className={`btn ${styleId === opt.id ? 'btn-primary' : ''}`}
              onClick={() => setStyleId(opt.id)}
              aria-pressed={styleId === opt.id}
            >
              {opt.text}
            </button>
          ))}
        </div>
      </div>

      <div className="card card-accent stack-sm" role="region" aria-label="Petición armada">
        <strong>Así queda tu petición clara:</strong>
        <p style={{ margin: 0, fontStyle: 'italic' }}>
          “{needText} {topicText}, {styleText}.”
        </p>
      </div>

      <div className="card card-safe stack-sm" role="status" aria-live="polite">
        <div className="row-wrap">
          <Sparkles size={20} aria-hidden="true" />
          <strong>Respuesta simulada de AbueliA:</strong>
        </div>
        <p style={{ margin: 0, whiteSpace: 'pre-line' }}>{simulatedOutput}</p>
      </div>
    </div>
  );
};
