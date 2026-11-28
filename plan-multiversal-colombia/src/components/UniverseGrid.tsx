import React from 'react';
import { ArrowRight, CheckCircle2, Compass } from 'lucide-react';
import { MULTIVERSE_CATALOG } from '../data/multiverseCatalog';
import { useLearning } from '../context/LearningContext';

interface UniverseGridProps {
  onSelectUniverse: (universeId: string) => void;
  onChangeAge: () => void;
}

export const UniverseGrid: React.FC<UniverseGridProps> = ({
  onSelectUniverse,
  onChangeAge,
}) => {
  const { ageProfile, completedStepIds } = useLearning();

  const totalSteps = MULTIVERSE_CATALOG.reduce((sum, u) => sum + u.steps.length, 0);
  const completedCount = completedStepIds.length;
  const percent = totalSteps > 0 ? Math.round((completedCount / totalSteps) * 100) : 0;

  return (
    <section className="stack-lg" aria-labelledby="multiverse-title">
      <div className="hero-box stack-md">
        <div className="row-wrap" style={{ justifyContent: 'space-between' }}>
          <span className="badge badge-primary">
            Perfil: {ageProfile.name} ({ageProfile.ageRange})
          </span>
          <button type="button" className="btn" onClick={onChangeAge}>
            Cambiar edad
          </button>
        </div>

        <h1 id="multiverse-title">Multiverso AbueliA: Elige un tema</h1>
        <p style={{ margin: 0 }}>
          Cada universo tiene pasos cortos, botones claros y ejemplos reales de Colombia. Avanza sin afán y sin miedo.
        </p>

        <div className="stack-sm">
          <div className="row-wrap" style={{ justifyContent: 'space-between' }}>
            <strong>Tu avance guardado en este dispositivo</strong>
            <span>
              {completedCount} de {totalSteps} pasos ({percent}%)
            </span>
          </div>
          <div className="progress-track" aria-label={`Avance ${percent} por ciento`}>
            <div className="progress-fill" style={{ width: `${percent}%` }} />
          </div>
        </div>
      </div>

      <div className="grid-cards">
        {MULTIVERSE_CATALOG.map((universe) => {
          const doneInUniverse = universe.steps.filter((s) =>
            completedStepIds.includes(s.id)
          ).length;
          const allDone = doneInUniverse === universe.steps.length;

          return (
            <article key={universe.id} className="card stack-md">
              <div className="row-wrap" style={{ justifyContent: 'space-between' }}>
                <span className="badge badge-warm">{universe.accentLabel}</span>
                {allDone && (
                  <span className="badge badge-safe">
                    <CheckCircle2 size={16} aria-hidden="true" /> Completado
                  </span>
                )}
              </div>

              <div className="stack-sm">
                <h2 style={{ margin: 0, fontSize: '1.25rem' }}>{universe.universeName}</h2>
                <p style={{ margin: 0 }}>{universe.shortDesc}</p>
                <p className="muted" style={{ margin: 0, fontSize: '0.92rem' }}>
                  {universe.colombianContext}
                </p>
              </div>

              <button
                type="button"
                className="btn btn-primary btn-full"
                onClick={() => onSelectUniverse(universe.id)}
              >
                <Compass size={20} aria-hidden="true" />
                <span>
                  Explorar ({doneInUniverse}/{universe.steps.length})
                </span>
                <ArrowRight size={20} aria-hidden="true" />
              </button>
            </article>
          );
        })}
      </div>
    </section>
  );
};
