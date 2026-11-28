/**
 * Motor de Visión por Computadora con Objetos Cotidianos (100% en el navegador)
 * - Captura frames desde la cámara web (`getUserMedia`).
 * - Extrae un vector de características espaciales RGB 4x4 (48 dimensiones normalizadas).
 * - Clasifica usando KNN (distancia coseno) con ejemplos reales mostrados por el adulto mayor.
 */
export class EverydayVisionClassifier {
  constructor() {
    this.samples = []; // { label: 'A'|'B', vector: number[] }
    this.trained = false;
    this.canvas = document.createElement('canvas');
    this.canvas.width = 4;
    this.canvas.height = 4;
    this.ctx = this.canvas.getContext('2d', { willReadFrequently: true });
  }

  reset() {
    this.samples = [];
    this.trained = false;
  }

  extractVectorFromVideo(videoEl) {
    this.ctx.drawImage(videoEl, 0, 0, 4, 4);
    const { data } = this.ctx.getImageData(0, 0, 4, 4);
    const vec = [];
    let norm = 0;
    for (let i = 0; i < data.length; i += 4) {
      const r = data[i] / 255;
      const g = data[i + 1] / 255;
      const b = data[i + 2] / 255;
      vec.push(r, g, b);
      norm += r * r + g * g + b * b;
    }
    const mag = Math.sqrt(norm) || 1;
    return vec.map((v) => v / mag);
  }

  addSampleFromVideo(videoEl, label) {
    const vector = this.extractVectorFromVideo(videoEl);
    this.samples.push({ label, vector });
    return this.getCounts();
  }

  /**
   * Respaldo sintético para probar cuando no hay cámara disponible en el dispositivo.
   */
  addSimulatedSample(label) {
    const base = label === 'A' ? [0.85, 0.55, 0.25] : [0.22, 0.58, 0.86];
    const vec = [];
    let norm = 0;
    for (let i = 0; i < 16; i++) {
      const r = Math.max(0.05, base[0] + (Math.random() - 0.5) * 0.14);
      const g = Math.max(0.05, base[1] + (Math.random() - 0.5) * 0.14);
      const b = Math.max(0.05, base[2] + (Math.random() - 0.5) * 0.14);
      vec.push(r, g, b);
      norm += r * r + g * g + b * b;
    }
    const mag = Math.sqrt(norm) || 1;
    this.samples.push({ label, vector: vec.map((v) => v / mag) });
    return this.getCounts();
  }

  getCounts() {
    const a = this.samples.filter((s) => s.label === 'A').length;
    const b = this.samples.filter((s) => s.label === 'B').length;
    return { a, b, total: this.samples.length };
  }

  train() {
    const { a, b } = this.getCounts();
    if (a < 1 || b < 1) {
      throw new Error('Necesitas al menos 1 ejemplo de cada objeto para entrenar.');
    }
    this.trained = true;
    return { a, b };
  }

  predictFromVector(queryVec) {
    if (!this.trained || this.samples.length === 0) {
      throw new Error('Primero entrena al aprendiz.');
    }

    const scored = this.samples.map((sample) => {
      let dot = 0;
      for (let i = 0; i < queryVec.length; i++) {
        dot += queryVec[i] * sample.vector[i];
      }
      return { label: sample.label, sim: dot };
    });

    scored.sort((x, y) => y.sim - x.sim);
    const k = Math.min(3, scored.length);
    const topK = scored.slice(0, k);

    let scoreA = 0;
    let scoreB = 0;
    for (const item of topK) {
      if (item.label === 'A') scoreA += Math.max(0, item.sim);
      else scoreB += Math.max(0, item.sim);
    }

    const total = scoreA + scoreB || 1;
    const predicted = scoreA >= scoreB ? 'A' : 'B';
    const confidence = Math.round((Math.max(scoreA, scoreB) / total) * 100);
    return { predicted, confidence };
  }

  predictFromVideo(videoEl) {
    const vec = this.extractVectorFromVideo(videoEl);
    return this.predictFromVector(vec);
  }
}
