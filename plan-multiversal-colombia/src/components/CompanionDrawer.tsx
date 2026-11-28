import React from 'react';
import { HeartHandshake, X } from 'lucide-react';
import { useLearning } from '../context/LearningContext';

interface CompanionDrawerProps {
  tip?: string;
}

export const CompanionDrawer: React.FC<CompanionDrawerProps> = ({ tip }) => {
  const { companionModeOpen, toggleCompanionMode, ageProfile } = useLearning();

  if (!companionModeOpen) return null;

  return (
    <aside className="card card-warm stack-sm" aria-label="Guía para acompañante o familiar">
      <div className="row-wrap" style={{ justifyContent: 'space-between' }}>
        <div className="row-wrap">
          <HeartHandshake size={22} aria-hidden="true" />
          <strong>Modo Acompañante (Hijo, Nieto o Tutor)</strong>
        </div>
        <button type="button" className="btn" onClick={toggleCompanionMode} aria-label="Cerrar guía">
          <X size={18} aria-hidden="true" />
          <span>Cerrar</span>
        </button>
      </div>

      <p style={{ margin: 0 }}>
        <strong>Perfil activo:</strong> {ageProfile.name} ({ageProfile.ageRange}). {ageProfile.pedagogyNote}
      </p>

      {tip && (
        <p style={{ margin: 0 }}>
          <strong>Consejo para este paso:</strong> {tip}
        </p>
      )}

      <p className="muted" style={{ margin: 0 }}>
        Regla de oro al enseñar: deja que la persona toque la pantalla por sí misma y nunca la apures ni tomes el celular por ella.
      </p>
    </aside>
  );
};
