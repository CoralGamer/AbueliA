import React, { useCallback, useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2, Home } from 'lucide-react';
import { MULTIVERSE_CATALOG } from '../data/multiverseCatalog';
import { useLearning } from '../context/LearningContext';
import { ScamDetectorCard } from './interactives/ScamDetectorCard';
import { VisualPromptBuilder } from './interactives/VisualPromptBuilder';
import { SafeChatSandbox } from './interactives/SafeChatSandbox';

interface LessonRunnerProps {
  universeId: string;
  onExit: () => void;
  onAudioScriptChange: (script: string) => void;
  onCompanionTipChange: (tip: string) => void;
}

export const LessonRunner: React.FC<LessonRunnerProps> = ({
  universeId,
  onExit,
  onAudioScriptChange,
  onCompanionTipChange,
}) => {
  const { ageProfile, ageProfileId, completedStepIds, markStepCompleted } = useLearning();
  const [stepIndex, setStepIndex] = useState(0);

  const universe = MULTIVERSE_CATALOG.find((u) => u.id === universeId) ?? MULTIVERSE_CATALOG[0];
  const step = universe.steps[stepIndex] ?? universe.steps[0];
  const variant = step.variantsByAge[ageProfileId];
  const isCompleted = completedStepIds.includes(step.id);

  useEffect(() => {
    onAudioScriptChange(`${variant.headline}. ${variant.audioScript}`);
    onCompanionTipChange(variant.companionTip);
  }, [variant, onAudioScriptChange, onCompanionTipChange]);

  const handleMarkDone = useCallback(() => {
    markStepCompleted(step.id);
  }, [markStepCompleted, step.id]);

  const handleNext = () => {
    markStepCompleted(step.id);
    if (stepIndex < universe.steps.length - 1) {
      setStepIndex((i) => i + 1);
    } else {
      onExit();
    }
  };

  return (
    <section className="stack-lg" aria-labelledby="lesson-step-title">
      <div className="row-wrap" style={{ justifyContent: 'space-between' }}>
        <button type="button" className="btn" onClick={onExit}>
          <Home size={20} aria-hidden="true" />
          <span>Volver a los universos</span>
        </button>
        <span className="badge badge-primary">
          Paso {stepIndex + 1} de {universe.steps.length}
        </span>
      </div>

      <article className="card stack-md">
        <div className="row-wrap" style={{ justifyContent: 'space-between' }}>
          <span className="badge badge-warm">{universe.universeName}</span>
          {isCompleted && (
            <span className="badge badge-safe">
              <CheckCircle2 size={16} aria-hidden="true" /> Aprendido
            </span>
          )}
        </div>

        <h1 id="lesson-step-title" style={{ margin: 0, fontSize: '1.45rem' }}>
          {variant.headline}
        </h1>

        <p style={{ margin: 0 }}>{variant.explanation}</p>

        <div className="card card-accent">
          <strong>En la vida real de Colombia:</strong> {variant.localExample}
        </div>

        {step.interactiveType === 'scam-check' && step.scamScenario && (
          <ScamDetectorCard
            scenario={step.scamScenario}
            maxOptions={ageProfile.ui.maxChoicesPerStep}
            onSolved={handleMarkDone}
          />
        )}

        {step.interactiveType === 'prompt-builder' && step.promptBuilder && (
          <VisualPromptBuilder config={step.promptBuilder} onBuilt={handleMarkDone} />
        )}

        {step.interactiveType === 'sandbox-chat' && step.sandboxPresets && (
          <SafeChatSandbox presets={step.sandboxPresets} onInteracted={handleMarkDone} />
        )}
      </article>

      <div className="row-wrap" style={{ justifyContent: 'space-between' }}>
        <button
          type="button"
          className="btn"
          disabled={stepIndex === 0}
          onClick={() => setStepIndex((i) => Math.max(0, i - 1))}
        >
          <ArrowLeft size={20} aria-hidden="true" />
          <span>Paso anterior</span>
        </button>

        <button type="button" className="btn btn-primary" onClick={handleNext}>
          <span>
            {stepIndex < universe.steps.length - 1 ? 'Siguiente paso' : 'Terminar universo'}
          </span>
          <ArrowRight size={20} aria-hidden="true" />
        </button>
      </div>
    </section>
  );
};
