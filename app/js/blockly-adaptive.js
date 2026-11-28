/**
 * Motor Blockly Adaptativo ("Bloques AbueliA")
 * - Modo `tap_to_snap` para 80-100 años o escolaridad inicial (sin arrastre fino).
 * - Modo `guided_drag` para 60-80 años con mayor familiaridad.
 */

export const EVERYDAY_TOPICS = [
  { id: 'llaves_gafas', title: '🔑 Llaves vs. 👓 Gafas', groupA: 'Mis Llaves', groupB: 'Mis Gafas' },
  { id: 'pastillas', title: '☀️ Pastilla Mañana vs. 🌙 Pastilla Noche', groupA: 'Pastilla Mañana', groupB: 'Pastilla Noche' },
  { id: 'taza_cuchara', title: '☕ Taza vs. 🥄 Cuchara', groupA: 'Mi Taza', groupB: 'Mi Cuchara' },
  { id: 'planta', title: '🌿 Hoja Sana vs. 🍂 Hoja Seca', groupA: 'Hoja Sana', groupB: 'Hoja Seca' },
];

export function renderBlocklyWorkspace({
  container,
  profile,
  topic,
  counts,
  trained,
  lastPrediction,
  onSelectTopic,
  onStartCamera,
  onCapture,
  onSimCapture,
  onTrain,
  onTest,
  onCorrect,
  onVoiceCommand,
}) {
  const isTapOnly = profile.adaptive_config.blockly_interaction_mode === 'tap_to_snap';
  const modeHint = isTapOnly
    ? 'Modo Un Toque activado: toca cada bloque de arriba hacia abajo.'
    : 'Modo Bloques Guiados: sigue los 4 bloques para enseñar a tu aprendiz.';

  container.innerHTML = `
    <p style="margin-top:0;color:var(--accent-cyan);font-weight:700;">🧩 ${modeHint}</p>
    <div class="blockly-stack">
      <!-- BLOQUE 1: ELEGIR OBJETO COTIDIANO -->
      <section class="block-piece" data-color="blue">
        <h3>1. 🧩 Elegir qué cosas cotidianas vas a enseñar</h3>
        <div class="options-grid">
          ${EVERYDAY_TOPICS.map(
            (t) => `
            <button class="btn ${t.id === topic.id ? 'btn-primary' : 'btn-outline'}" data-topic="${t.id}">
              ${t.title}
            </button>`
          ).join('')}
        </div>
      </section>

      <!-- BLOQUE 2: MOSTRAR CON CÁMARA O VOZ -->
      <section class="block-piece" data-color="green">
        <h3>2. 📷 Mostrar ejemplos con tu cámara o voz</h3>
        <div class="topbar-controls" style="margin-bottom:12px;">
          <button class="btn btn-cyan" id="btnEnableCamera">📷 Encender cámara</button>
          <button class="btn btn-outline" id="btnVoiceGuide">🎙️ Usar mi voz</button>
        </div>
        <div class="camera-stage">
          <div>
            <video id="cameraVideo" class="video-preview" autoplay playsinline muted></video>
          </div>
          <div style="display:flex;flex-direction:column;gap:10px;">
            <button class="btn btn-primary btn-block" id="btnCaptureA">
              📸 Mostrar "${topic.groupA}" (${counts.a} fotos)
            </button>
            <button class="btn btn-cyan btn-block" id="btnCaptureB">
              📸 Mostrar "${topic.groupB}" (${counts.b} fotos)
            </button>
            <button class="btn btn-outline btn-block" id="btnSimExamples">
              ✨ Sin cámara: cargar ejemplos de prueba
            </button>
          </div>
        </div>
      </section>

      <!-- BLOQUE 3: ENTRENAR AL APRENDIZ -->
      <section class="block-piece" data-color="amber">
        <h3>3. 🧠 Entrenar a tu aprendiz Jarvis</h3>
        <button class="btn btn-primary btn-block" id="btnTrainModel">
          ${trained ? '✅ Aprendiz entrenado (Volver a entrenar)' : '▶ Entrenar con mis ejemplos'}
        </button>
      </section>

      <!-- BLOQUE 4: PROBAR Y CORREGIR -->
      <section class="block-piece" data-color="purple">
        <h3>4. 🔎 Probar con algo nuevo y corregir si se equivoca</h3>
        <div class="topbar-controls">
          <button class="btn btn-green" id="btnTestCamera">🔎 ¿Qué ves en la cámara?</button>
          <button class="btn btn-outline" id="btnTestSim">🎲 Probar ejemplo de muestra</button>
        </div>
        ${
          lastPrediction
            ? `<div class="prediction-banner" style="margin-top:14px;">
                Creo que es: <strong>${lastPrediction.labelName}</strong> (${lastPrediction.confidence}% seguro).
                <div style="margin-top:10px;">
                  <button class="btn btn-outline" id="btnCorrectModel">✏️ Se equivocó, corregir al aprendiz</button>
                </div>
              </div>`
            : ''
        }
      </section>
    </div>
  `;

  container.querySelectorAll('[data-topic]').forEach((btn) => {
    btn.addEventListener('click', () => onSelectTopic(btn.getAttribute('data-topic')));
  });
  container.querySelector('#btnEnableCamera').addEventListener('click', onStartCamera);
  container.querySelector('#btnVoiceGuide').addEventListener('click', onVoiceCommand);
  container.querySelector('#btnCaptureA').addEventListener('click', () => onCapture('A'));
  container.querySelector('#btnCaptureB').addEventListener('click', () => onCapture('B'));
  container.querySelector('#btnSimExamples').addEventListener('click', onSimCapture);
  container.querySelector('#btnTrainModel').addEventListener('click', onTrain);
  container.querySelector('#btnTestCamera').addEventListener('click', () => onTest(true));
  container.querySelector('#btnTestSim').addEventListener('click', () => onTest(false));

  const correctBtn = container.querySelector('#btnCorrectModel');
  if (correctBtn) {
    correctBtn.addEventListener('click', onCorrect);
  }
}
