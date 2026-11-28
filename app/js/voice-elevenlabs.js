/**
 * Motor de Voz estilo Jarvis para AbueliA
 * - Soporta ElevenLabs API (voz humana cálida en español) cuando el usuario/facilitador ingresa su API key en sesión.
 * - Respaldo automático y gratuito con Web Speech API (speechSynthesis) para funcionar sin API key ni backend.
 * - Emite nivel de apertura de boca (0..1) en tiempo real para animar el lip-sync del Avatar.
 */
export class JarvisVoiceEngine {
  constructor() {
    this.apiKey = sessionStorage.getItem('abuelia_elevenlabs_key') || '';
    this.voiceId = sessionStorage.getItem('abuelia_elevenlabs_voice') || 'EXAVITQu4vr4xnSDxMaL'; // Bella/Sarah cálida multilingüe
    this.rate = 0.9;
    this.muted = false;
    this.audioCtx = null;
    this.currentAudio = null;
    this.speechTimer = null;
    this.onMouthLevel = () => {};
    this.onStateChange = () => {};
  }

  setConfig({ apiKey, voiceId, rate, muted }) {
    if (typeof apiKey === 'string') {
      this.apiKey = apiKey.trim();
      if (this.apiKey) {
        sessionStorage.setItem('abuelia_elevenlabs_key', this.apiKey);
      } else {
        sessionStorage.removeItem('abuelia_elevenlabs_key');
      }
    }
    if (voiceId) {
      this.voiceId = voiceId;
      sessionStorage.setItem('abuelia_elevenlabs_voice', voiceId);
    }
    if (typeof rate === 'number') this.rate = rate;
    if (typeof muted === 'boolean') this.muted = muted;
  }

  stop() {
    if (this.currentAudio) {
      this.currentAudio.pause();
      this.currentAudio = null;
    }
    if (window.speechSynthesis) {
      window.speechSynthesis.cancel();
    }
    if (this.speechTimer) {
      clearInterval(this.speechTimer);
      this.speechTimer = null;
    }
    this.onMouthLevel(0);
  }

  async speak(text) {
    if (!text || this.muted) {
      this.onMouthLevel(0);
      return;
    }
    this.stop();
    this.onStateChange('speaking');

    if (this.apiKey) {
      try {
        await this.#speakElevenLabs(text);
        return;
      } catch (err) {
        console.warn('ElevenLabs no disponible, usando voz del navegador:', err.message);
      }
    }
    await this.#speakWebSpeech(text);
  }

  async #speakElevenLabs(text) {
    const response = await fetch(
      `https://api.elevenlabs.io/v1/text-to-speech/${encodeURIComponent(this.voiceId)}`,
      {
        method: 'POST',
        headers: {
          'xi-api-key': this.apiKey,
          'Content-Type': 'application/json',
          Accept: 'audio/mpeg',
        },
        body: JSON.stringify({
          text,
          model_id: 'eleven_multilingual_v2',
          voice_settings: {
            stability: 0.65,
            similarity_boost: 0.78,
            style: 0.2,
            use_speaker_boost: true,
          },
        }),
      }
    );

    if (!response.ok) {
      throw new Error(`ElevenLabs HTTP ${response.status}`);
    }

    const blob = await response.blob();
    const url = URL.createObjectURL(blob);
    const audio = new Audio(url);
    audio.playbackRate = Math.max(0.75, Math.min(1.15, this.rate + 0.05));
    this.currentAudio = audio;

    // Analizador de amplitud real para mover la boca al ritmo exacto de la voz
    if (!this.audioCtx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      this.audioCtx = new AudioCtx();
    }
    if (this.audioCtx.state === 'suspended') {
      await this.audioCtx.resume();
    }

    const source = this.audioCtx.createMediaElementSource(audio);
    const analyser = this.audioCtx.createAnalyser();
    analyser.fftSize = 256;
    source.connect(analyser);
    analyser.connect(this.audioCtx.destination);
    const data = new Uint8Array(analyser.frequencyBinCount);

    await new Promise((resolve) => {
      let rafId = null;
      const updateMouth = () => {
        if (!this.currentAudio || audio.paused || audio.ended) return;
        analyser.getByteTimeDomainData(data);
        let sum = 0;
        for (let i = 0; i < data.length; i++) {
          const val = (data[i] - 128) / 128;
          sum += val * val;
        }
        const rms = Math.sqrt(sum / data.length);
        const level = Math.min(1, Math.max(0.08, rms * 5.5));
        this.onMouthLevel(level);
        rafId = requestAnimationFrame(updateMouth);
      };

      audio.onplay = () => {
        rafId = requestAnimationFrame(updateMouth);
      };
      audio.onended = () => {
        if (rafId) cancelAnimationFrame(rafId);
        URL.revokeObjectURL(url);
        this.onMouthLevel(0);
        this.onStateChange('idle');
        resolve();
      };
      audio.onerror = () => {
        if (rafId) cancelAnimationFrame(rafId);
        URL.revokeObjectURL(url);
        this.onMouthLevel(0);
        this.onStateChange('idle');
        resolve();
      };
      audio.play().catch(() => resolve());
    });
  }

  #speakWebSpeech(text) {
    return new Promise((resolve) => {
      if (!('speechSynthesis' in window)) {
        this.onStateChange('idle');
        resolve();
        return;
      }

      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'es-CO';
      utterance.rate = this.rate;
      utterance.pitch = 1.02;

      const voices = window.speechSynthesis.getVoices();
      const preferred =
        voices.find((v) => v.lang.startsWith('es-CO')) ||
        voices.find((v) => v.lang.startsWith('es-MX')) ||
        voices.find((v) => v.lang.startsWith('es'));
      if (preferred) utterance.voice = preferred;

      let phase = 0;
      const startCadence = () => {
        if (this.speechTimer) clearInterval(this.speechTimer);
        this.speechTimer = setInterval(() => {
          phase += 0.55;
          const level = 0.25 + 0.65 * Math.abs(Math.sin(phase));
          this.onMouthLevel(level);
        }, 90);
      };

      utterance.onstart = startCadence;
      utterance.onboundary = () => {
        this.onMouthLevel(0.95);
      };
      utterance.onend = () => {
        if (this.speechTimer) clearInterval(this.speechTimer);
        this.speechTimer = null;
        this.onMouthLevel(0);
        this.onStateChange('idle');
        resolve();
      };
      utterance.onerror = () => {
        if (this.speechTimer) clearInterval(this.speechTimer);
        this.speechTimer = null;
        this.onMouthLevel(0);
        this.onStateChange('idle');
        resolve();
      };

      window.speechSynthesis.speak(utterance);
    });
  }

  isRecognitionSupported() {
    return Boolean(window.SpeechRecognition || window.webkitSpeechRecognition);
  }

  listenOnce({ onInterim } = {}) {
    return new Promise((resolve, reject) => {
      const Recognition = window.SpeechRecognition || window.webkitSpeechRecognition;
      if (!Recognition) {
        reject(new Error('Tu navegador no soporta dictado por voz.'));
        return;
      }

      this.stop();
      const rec = new Recognition();
      rec.lang = 'es-CO';
      rec.interimResults = true;
      rec.maxAlternatives = 1;

      this.onStateChange('listening');
      let finalTranscript = '';

      rec.onresult = (event) => {
        let interim = '';
        for (let i = event.resultIndex; i < event.results.length; i++) {
          const chunk = event.results[i][0].transcript;
          if (event.results[i].isFinal) {
            finalTranscript += chunk + ' ';
          } else {
            interim += chunk;
          }
        }
        if (onInterim) onInterim((finalTranscript + interim).trim());
      };

      rec.onerror = (event) => {
        this.onStateChange('idle');
        reject(new Error(event.error || 'No pude escucharte bien.'));
      };

      rec.onend = () => {
        this.onStateChange('idle');
        resolve(finalTranscript.trim());
      };

      rec.start();
    });
  }
}
