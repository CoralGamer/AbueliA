import React, { useState } from 'react';
import { LearningProvider, useLearning } from './context/LearningContext';
import { useVoiceNarrator } from './hooks/useVoiceNarrator';
import { AccessibilityBar } from './components/AccessibilityBar';
import { CompanionDrawer } from './components/CompanionDrawer';
import { AgeSelector } from './components/AgeSelector';
import { UniverseGrid } from './components/UniverseGrid';
import { LessonRunner } from './components/LessonRunner';

type Screen = 'age' | 'universes' | 'lesson';

const AbueliaWorkspace: React.FC = () => {
  const { ageProfile } = useLearning();
  const [screen, setScreen] = useState<Screen>('universes');
  const [activeUniverseId, setActiveUniverseId] = useState<string>('escudo-digital');
  const [audioScript, setAudioScript] = useState<string>(
    'Bienvenido a AbueliA, tu espacio para aprender Inteligencia Artificial sin miedo, pensado para Colombia.'
  );
  const [companionTip, setCompanionTip] = useState<string>(
    'Empiecen por el Universo 1 (Escudo Anti-Estafas) si es la primera vez que usan el celular para aprender IA.'
  );

  const { isSupported, isSpeaking, speak, stop } = useVoiceNarrator(
    ageProfile.ui.speechRate
  );

  const handleToggleSpeak = () => {
    if (isSpeaking) {
      stop();
    } else {
      speak(audioScript);
    }
  };

  const handleGoHome = () => {
    stop();
    setScreen('universes');
    setAudioScript(
      `Estás en el menú de universos de AbueliA, con perfil ${ageProfile.name}. Elige un tema para comenzar sin miedo.`
    );
  };

  return (
    <div className="app-shell">
      <AccessibilityBar
        onGoHome={handleGoHome}
        onOpenAgePicker={() => {
          stop();
          setScreen('age');
          setAudioScript('Elige el rango de edad para adaptar el tamaño de letra y las explicaciones.');
        }}
        onToggleSpeak={handleToggleSpeak}
        isSpeaking={isSpeaking}
        voiceSupported={isSupported}
      />

      <main className="container stack-lg">
        <CompanionDrawer tip={companionTip} />

        {screen === 'age' && (
          <AgeSelector
            onContinue={() => {
              setScreen('universes');
            }}
          />
        )}

        {screen === 'universes' && (
          <UniverseGrid
            onChangeAge={() => setScreen('age')}
            onSelectUniverse={(universeId) => {
              stop();
              setActiveUniverseId(universeId);
              setScreen('lesson');
            }}
          />
        )}

        {screen === 'lesson' && (
          <LessonRunner
            universeId={activeUniverseId}
            onExit={handleGoHome}
            onAudioScriptChange={setAudioScript}
            onCompanionTipChange={setCompanionTip}
          />
        )}
      </main>

      <footer className="footer-offline">
        AbueliA · Educación Multiversal en IA para Colombia · Modo Sin Miedo (Offline-First)
      </footer>
    </div>
  );
};

export function App() {
  return (
    <LearningProvider>
      <AbueliaWorkspace />
    </LearningProvider>
  );
}

export default App;
