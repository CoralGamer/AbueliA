import { JarvisVoiceEngine } from './voice-elevenlabs.js';
import { JarvisAvatarController } from './avatar-jarvis.js';
import { ASSESSMENT_STEPS, computeAdaptiveProfile } from './assessment.js';
import { EverydayVisionClassifier } from './vision-everyday.js';
import { EVERYDAY_TOPICS, renderBlocklyWorkspace } from './blockly-adaptive.js';

const voice = new JarvisVoiceEngine();
const avatar = new JarvisAvatarController(document.getElementById('avatarContainer'));
const vision = new EverydayVisionClassifier();

const state = {
  stepIndex: 0,
  answers: {},
  profile: null,
  topic: EVERYDAY_TOPICS[0],
  trained: false,
  lastPrediction: null,
  lastSpoken: '',
  cameraStream: null,
  fontScaleOffset: 0,
  corrections: 0,
};

const speechBox = document.getElementById('avatarSpeechText');
const profileSummary = document.getElementById('profileSummary');
const welcomeStage = document.getElementById('welcomeStage');
const assessmentStage = document.getElementById('assessmentStage');
const blocklyStage = document.getElementById('blocklyStage');

voice.onMouthLevel = (level) => avatar.setMouthLevel(level);
voice.onStateChange = (newState) => {
  if (newState === 'speaking' || newState === 'listening' || newState === 'idle') {
    avatar.setState(newState);
  }
};

async function jarvisSay(text, avatarState = 'speaking') {
  state.lastSpoken = text;
  speechBox.textContent = text;
  avatar.setState(avatarState);
  await voice.speak(text);
}

function applyAdaptiveStyles(profile) {
  const size = profile.adaptive_config.font_size_px + state.fontScaleOffset;
  document.documentElement.style.setProperty('--base-font-size', `${size}px`);
  voice.setConfig({ rate: profile.adaptive_config.tts_rate });
  profileSummary.textContent = `Edad: ${profile.age_cohort} · Escolaridad: ${profile.adaptive_config.schooling_level} · Modo: ${profile.adaptive_config.blockly_interaction_mode}`;
}

function renderAssessmentStep() {
  const step = ASSESSMENT_STEPS[state.stepIndex];
  if (!step) {
    finishAssessment();
    return;
  }

  assessmentStage.innerHTML = `
    <p style="color:var(--accent-cyan);font-weight:700;margin-top:0;">
      Pregunta ${state.stepIndex + 1} de ${ASSESSMENT_STEPS.length}
    </p>
    <h2 style="margin-top:4px;">${step.title}</h2>
    <div class="options-grid">
      ${step.options
        .map(
          (opt, idx) => `
        <button class="btn btn-outline" data-opt="${idx}" style="text-align:left;justify-content:flex-start;">
          ${opt.label}
        </button>`
        )
        .join('')}
    </div>
  `;

  assessmentStage.querySelectorAll('[data-opt]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.getAttribute('data-opt'));
      state.answers[step.id] = step.options[idx];
      state.stepIndex += 1;
      renderAssessmentStep();
    });
  });

  jarvisSay(step.avatarPrompt);
}

function finishAssessment() {
  state.profile = computeAdaptiveProfile(state.answers);
  localStorage.setItem('abuelia_user_profile', JSON.stringify(state.profile));
  applyAdaptiveStyles(state.profile);

  assessmentStage.classList.add('hidden');
  blocklyStage.classList.remove('hidden');
  avatar.setState('celebrating', '¡Perfil adaptado para ti!');

  const intro =
    state.profile.age_cohort === '80-100'
      ? '¡Perfecto! Ajusté la letra grande y mi voz pausada. Ahora toca el bloque verde para encender tu cámara y mostrarme un objeto de tu mesa.'
      : '¡Excelente! Ya adapté los bloques y la letra para ti. Elige qué objetos cotidianos me vas a enseñar hoy.';

  renderWorkspace();
  jarvisSay(intro, 'celebrating');
}

async function startCamera() {
  const videoEl = document.getElementById('cameraVideo');
  if (!videoEl) return;
  try {
    if (!state.cameraStream) {
      state.cameraStream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'environment' },
        audio: false,
      });
    }
    videoEl.srcObject = state.cameraStream;
    await jarvisSay('Cámara encendida. Pon el objeto frente a la cámara y toca el botón para tomar la foto.');
  } catch {
    await jarvisSay('No pude abrir la cámara. No te preocupes, puedes usar el botón de ejemplos de prueba o tu voz.', 'doubting');
  }
}

function reattachVideoIfActive() {
  const videoEl = document.getElementById('cameraVideo');
  if (videoEl && state.cameraStream) {
    videoEl.srcObject = state.cameraStream;
  }
}

function renderWorkspace() {
  renderBlocklyWorkspace({
    container: blocklyStage,
    profile: state.profile,
    topic: state.topic,
    counts: vision.getCounts(),
    trained: state.trained,
    lastPrediction: state.lastPrediction,
    onSelectTopic: (topicId) => {
      state.topic = EVERYDAY_TOPICS.find((t) => t.id === topicId) || EVERYDAY_TOPICS[0];
      vision.reset();
      state.trained = false;
      state.lastPrediction = null;
      renderWorkspace();
      reattachVideoIfActive();
      jarvisSay(`Elegiste enseñar ${state.topic.groupA} y ${state.topic.groupB}. Muéstrame ejemplos de cada uno.`);
    },
    onStartCamera: startCamera,
    onCapture: (label) => {
      const videoEl = document.getElementById('cameraVideo');
      if (!videoEl || !state.cameraStream) {
        vision.addSimulatedSample(label);
        renderWorkspace();
        jarvisSay('Tomé un ejemplo de práctica porque la cámara está apagada.');
        return;
      }
      const counts = vision.addSampleFromVideo(videoEl, label);
      renderWorkspace();
      reattachVideoIfActive();
      const name = label === 'A' ? state.topic.groupA : state.topic.groupB;
      jarvisSay(`Guardé ejemplo de ${name}. Llevas ${counts.a} y ${counts.b}.`);
    },
    onSimCapture: () => {
      vision.addSimulatedSample('A');
      vision.addSimulatedSample('A');
      vision.addSimulatedSample('B');
      vision.addSimulatedSample('B');
      renderWorkspace();
      reattachVideoIfActive();
      jarvisSay('Cargué ejemplos de prueba listos. Ahora toca el botón naranja para entrenarme.');
    },
    onTrain: () => {
      try {
        vision.train();
        state.trained = true;
        renderWorkspace();
        reattachVideoIfActive();
        jarvisSay('¡Aprendiz entrenado! Ya puedes probar con la cámara o con un ejemplo nuevo.', 'celebrating');
      } catch (err) {
        jarvisSay(err.message, 'doubting');
      }
    },
    onTest: (useCamera) => {
      try {
        const videoEl = document.getElementById('cameraVideo');
        let res;
        if (useCamera && videoEl && state.cameraStream) {
          res = vision.predictFromVideo(videoEl);
        } else {
          const fakeLabel = Math.random() > 0.5 ? 'A' : 'B';
          const temp = new EverydayVisionClassifier();
          temp.addSimulatedSample(fakeLabel);
          res = vision.predictFromVector(temp.samples[0].vector);
        }
        const labelName = res.predicted === 'A' ? state.topic.groupA : state.topic.groupB;
        state.lastPrediction = { ...res, labelName };
        renderWorkspace();
        reattachVideoIfActive();
        const mood = res.confidence < 70 ? 'doubting' : 'celebrating';
        jarvisSay(`Creo que es ${labelName}, estoy ${res.confidence} por ciento seguro. ¿Acerté o me corriges?`, mood);
      } catch (err) {
        jarvisSay(err.message, 'doubting');
      }
    },
    onCorrect: () => {
      if (!state.lastPrediction) return;
      const correctedLabel = state.lastPrediction.predicted === 'A' ? 'B' : 'A';
      const videoEl = document.getElementById('cameraVideo');
      if (videoEl && state.cameraStream) {
        vision.addSampleFromVideo(videoEl, correctedLabel);
      } else {
        vision.addSimulatedSample(correctedLabel);
      }
      vision.train();
      state.corrections += 1;
      const rightName = correctedLabel === 'A' ? state.topic.groupA : state.topic.groupB;
      state.lastPrediction = null;
      renderWorkspace();
      reattachVideoIfActive();
      jarvisSay(`¡Gracias por enseñarme! Ya corregí que eso es ${rightName} y volví a entrenar.`, 'learning');
    },
    onVoiceCommand: handleVoiceInteraction,
  });
}

async function handleVoiceInteraction() {
  if (!voice.isRecognitionSupported()) {
    jarvisSay('Tu navegador no tiene micrófono compatible, pero puedes usar los botones grandes.');
    return;
  }
  try {
    speechBox.textContent = '🎙️ Escuchando... habla claro y despacio.';
    const spoken = await voice.listenOnce({
      onInterim: (txt) => {
        speechBox.textContent = `🎙️ Escuché: "${txt}"`;
      },
    });
    if (!spoken) {
      jarvisSay('No alcancé a escuchar palabras. Toca el botón verde e inténtalo de nuevo.', 'doubting');
      return;
    }
    const lower = spoken.toLowerCase();
    if (!assessmentStage.classList.contains('hidden')) {
      const step = ASSESSMENT_STEPS[state.stepIndex];
      const match = step?.options.find((o) =>
        lower.includes('voz') ? o.audioFirst : o.label.toLowerCase().split(' ').some((w) => w.length > 3 && lower.includes(w))
      );
      if (match) {
        state.answers[step.id] = match;
        state.stepIndex += 1;
        renderAssessmentStep();
        return;
      }
    }
    if (lower.includes('entrenar')) {
      document.getElementById('btnTrainModel')?.click();
      return;
    }
    if (lower.includes('probar') || lower.includes('qué ves')) {
      document.getElementById('btnTestCamera')?.click();
      return;
    }
    await jarvisSay(`Escuché: "${spoken}". Toca el botón del paso que quieras hacer.`);
  } catch (err) {
    await jarvisSay(err.message, 'doubting');
  }
}

document.getElementById('btnStartAssessment').addEventListener('click', () => {
  welcomeStage.classList.add('hidden');
  assessmentStage.classList.remove('hidden');
  state.stepIndex = 0;
  state.answers = {};
  renderAssessmentStep();
});

document.getElementById('btnSpeakAgain').addEventListener('click', () => {
  if (state.lastSpoken) jarvisSay(state.lastSpoken);
});

document.getElementById('btnTalkToJarvis').addEventListener('click', handleVoiceInteraction);

document.getElementById('btnToggleContrast').addEventListener('click', () => {
  document.body.classList.toggle('theme-light-contrast');
});

document.getElementById('btnFontUp').addEventListener('click', () => {
  state.fontScaleOffset = (state.fontScaleOffset + 2) % 8;
  const base = state.profile ? state.profile.adaptive_config.font_size_px : 20;
  document.documentElement.style.setProperty('--base-font-size', `${base + state.fontScaleOffset}px`);
});

document.getElementById('btnToggleMute').addEventListener('click', (e) => {
  const nextMuted = !voice.muted;
  voice.setConfig({ muted: nextMuted });
  if (nextMuted) voice.stop();
  e.currentTarget.textContent = nextMuted ? '🔇 Voz: OFF' : '🔊 Voz: ON';
});

const elevenModal = document.getElementById('elevenModal');
document.getElementById('btnElevenLabsConfig').addEventListener('click', () => elevenModal.showModal());
document.getElementById('btnCloseEleven').addEventListener('click', () => elevenModal.close());
document.getElementById('btnSaveEleven').addEventListener('click', () => {
  const key = document.getElementById('elevenKeyInput').value;
  voice.setConfig({ apiKey: key });
  elevenModal.close();
  jarvisSay(key ? 'Voz ElevenLabs activada para esta sesión.' : 'Usando la voz estándar del dispositivo.');
});

document.getElementById('btnExportJson').addEventListener('click', () => {
  const payload = {
    exported_at: new Date().toISOString(),
    profile: state.profile,
    topic: state.topic.id,
    samples: vision.getCounts(),
    trained: state.trained,
    corrections: state.corrections,
  };
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = `abuelia_session_${Date.now()}.json`;
  a.click();
});
