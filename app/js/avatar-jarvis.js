/**
 * Avatar Interactivo estilo Jarvis para AbueliA
 * - Renderiza un rostro expresivo de alto contraste rodeado de un anillo holográfico tipo Jarvis.
 * - Mueve la boca en tiempo real según `setMouthLevel(0..1)`.
 * - Cambia expresiones según el estado pedagógico.
 */
export class JarvisAvatarController {
  constructor(containerEl) {
    this.container = containerEl;
    this.state = 'idle';
    this.mouthLevel = 0;
    this.avatarName = 'AbueliA Jarvis';
    this.#render();
    this.#startBlinkLoop();
  }

  #render() {
    this.container.innerHTML = `
      <div class="jarvis-avatar-shell" data-state="idle">
        <svg class="jarvis-svg" viewBox="0 0 220 220" role="img" aria-label="Avatar interactivo de AbueliA">
          <defs>
            <radialGradient id="jarvisGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stop-color="#38BDF8" stop-opacity="0.32" />
              <stop offset="70%" stop-color="#0284C7" stop-opacity="0.12" />
              <stop offset="100%" stop-color="#050811" stop-opacity="0" />
            </radialGradient>
          </defs>

          <!-- Halo Jarvis -->
          <circle cx="110" cy="110" r="102" fill="url(#jarvisGlow)" />
          <circle class="jarvis-ring-outer" cx="110" cy="110" r="94" fill="none" stroke="#38BDF8" stroke-width="3" stroke-dasharray="18 8" />
          <circle class="jarvis-ring-inner" cx="110" cy="110" r="82" fill="none" stroke="#FBBF24" stroke-width="2" stroke-dasharray="6 10" />

          <!-- Cabeza de alto contraste -->
          <circle cx="110" cy="110" r="68" fill="#0F172A" stroke="#38BDF8" stroke-width="3.5" />

          <!-- Cejas -->
          <path id="browLeft" d="M76 82 Q86 76 96 82" fill="none" stroke="#FBBF24" stroke-width="4" stroke-linecap="round" />
          <path id="browRight" d="M124 82 Q134 76 144 82" fill="none" stroke="#FBBF24" stroke-width="4" stroke-linecap="round" />

          <!-- Ojos -->
          <g id="avatarEyes">
            <ellipse id="eyeLeft" cx="86" cy="96" rx="8" ry="9" fill="#FFFFFF" />
            <circle cx="86" cy="96" r="4" fill="#38BDF8" />
            <ellipse id="eyeRight" cx="134" cy="96" rx="8" ry="9" fill="#FFFFFF" />
            <circle cx="134" cy="96" r="4" fill="#38BDF8" />
          </g>

          <!-- Boca animada (lip-sync) -->
          <ellipse id="avatarMouthBg" cx="110" cy="134" rx="22" ry="4" fill="#FBBF24" />
          <path id="avatarSmile" d="M88 134 Q110 144 132 134" fill="none" stroke="#FBBF24" stroke-width="4.5" stroke-linecap="round" />
        </svg>

        <div class="avatar-meta">
          <span class="avatar-badge" id="avatarStateBadge">Listo para ayudarte</span>
        </div>
      </div>
    `;

    this.shell = this.container.querySelector('.jarvis-avatar-shell');
    this.mouthBg = this.container.querySelector('#avatarMouthBg');
    this.smilePath = this.container.querySelector('#avatarSmile');
    this.browLeft = this.container.querySelector('#browLeft');
    this.browRight = this.container.querySelector('#browRight');
    this.eyeLeft = this.container.querySelector('#eyeLeft');
    this.eyeRight = this.container.querySelector('#eyeRight');
    this.badge = this.container.querySelector('#avatarStateBadge');
  }

  setState(newState, customLabel) {
    this.state = newState;
    this.shell.setAttribute('data-state', newState);

    const labels = {
      idle: 'Listo para escucharte',
      listening: 'Escuchando tu voz...',
      speaking: 'Hablando contigo...',
      thinking: 'Aprendiendo...',
      celebrating: '¡Excelente trabajo!',
      doubting: 'Tengo una duda, ¿me ayudas?',
      learning: 'Corrigiendo y aprendiendo...',
    };

    this.badge.textContent = customLabel || labels[newState] || labels.idle;

    if (newState === 'celebrating') {
      this.browLeft.setAttribute('d', 'M76 78 Q86 70 96 78');
      this.browRight.setAttribute('d', 'M124 78 Q134 70 144 78');
      this.smilePath.setAttribute('d', 'M84 130 Q110 154 136 130');
    } else if (newState === 'doubting') {
      this.browLeft.setAttribute('d', 'M76 80 Q86 74 96 82');
      this.browRight.setAttribute('d', 'M124 85 Q134 83 144 85');
      this.smilePath.setAttribute('d', 'M92 138 Q110 132 128 138');
    } else {
      this.browLeft.setAttribute('d', 'M76 82 Q86 76 96 82');
      this.browRight.setAttribute('d', 'M124 82 Q134 76 144 82');
      this.smilePath.setAttribute('d', 'M88 134 Q110 144 132 134');
    }
  }

  /**
   * Actualiza la apertura de la boca entre 0 (cerrada) y 1 (abierta).
   */
  setMouthLevel(level) {
    const clamped = Math.max(0, Math.min(1, level));
    this.mouthLevel = clamped;
    const ry = 3 + clamped * 14;
    const rx = 16 + clamped * 8;
    this.mouthBg.setAttribute('ry', ry.toFixed(1));
    this.mouthBg.setAttribute('rx', rx.toFixed(1));
    this.mouthBg.setAttribute('fill', clamped > 0.08 ? '#FDE047' : '#FBBF24');
    this.smilePath.style.opacity = clamped > 0.15 ? '0.2' : '1';
  }

  #startBlinkLoop() {
    setInterval(() => {
      if (!this.eyeLeft || !this.eyeRight) return;
      this.eyeLeft.setAttribute('ry', '1.5');
      this.eyeRight.setAttribute('ry', '1.5');
      setTimeout(() => {
        if (!this.eyeLeft || !this.eyeRight) return;
        this.eyeLeft.setAttribute('ry', '9');
        this.eyeRight.setAttribute('ry', '9');
      }, 140);
    }, 4200);
  }
}
