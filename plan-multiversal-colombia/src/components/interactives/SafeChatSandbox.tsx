import React, { useState } from 'react';
import { MessageCircle, ShieldCheck } from 'lucide-react';
import { SandboxPreset } from '../../types/abuelia';

interface SafeChatSandboxProps {
  presets: SandboxPreset[];
  onInteracted: () => void;
}

export const SafeChatSandbox: React.FC<SafeChatSandboxProps> = ({
  presets,
  onInteracted,
}) => {
  const [activePreset, setActivePreset] = useState<SandboxPreset | null>(null);

  const handleChoose = (preset: SandboxPreset) => {
    setActivePreset(preset);
    onInteracted();
  };

  return (
    <div className="stack-md">
      <div className="card card-warm row-wrap">
        <ShieldCheck size={22} aria-hidden="true" />
        <span>
          <strong>Caja de Arena Segura:</strong> aquí puedes practicar sin gastar datos extra y sin compartir tu cédula o claves.
        </span>
      </div>

      <div className="stack-sm">
        <strong>Elige una pregunta de prueba:</strong>
        {presets.map((preset) => (
          <button
            key={preset.id}
            type="button"
            className={`btn btn-full ${activePreset?.id === preset.id ? 'btn-primary' : ''}`}
            style={{ justifyContent: 'flex-start', textAlign: 'left' }}
            onClick={() => handleChoose(preset)}
          >
            <MessageCircle size={20} aria-hidden="true" />
            <span>{preset.userPrompt}</span>
          </button>
        ))}
      </div>

      {activePreset && (
        <div className="card card-accent stack-sm" role="status" aria-live="polite">
          <strong>Respuesta de AbueliA:</strong>
          <p style={{ margin: 0 }}>{activePreset.aiReply}</p>
          <p className="muted" style={{ margin: 0 }}>
            <strong>Consejo clave:</strong> {activePreset.safetyReminder}
          </p>
        </div>
      )}
    </div>
  );
};
