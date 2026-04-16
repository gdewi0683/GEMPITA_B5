class MusicGenerator {
  private ctx: AudioContext | null = null;
  private gain: GainNode | null = null;
  private isPlaying: boolean = false;
  private beatCounter: number = 0;
  private timeoutId: number | null = null;

  private init() {
    if (this.ctx) return;
    this.ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
    this.gain = this.ctx.createGain();
    this.gain.gain.value = 0.3;
    this.gain.connect(this.ctx.destination);
  }

  private playPercussion(type: 'pop' | 'tick') {
    if (!this.ctx || !this.gain) return;
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.connect(g);
    g.connect(this.gain);

    if (type === 'pop') {
      osc.frequency.setValueAtTime(400, this.ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(100, this.ctx.currentTime + 0.1);
      g.gain.setValueAtTime(0.3, this.ctx.currentTime);
      g.gain.exponentialRampToValueAtTime(0.01, this.ctx.currentTime + 0.1);
      osc.start();
      osc.stop(this.ctx.currentTime + 0.1);
    } else if (type === 'tick') {
      osc.type = 'square';
      osc.frequency.setValueAtTime(1200, this.ctx.currentTime);
      g.gain.setValueAtTime(0.05, this.ctx.currentTime);
      g.gain.exponentialRampToValueAtTime(0.01, this.ctx.currentTime + 0.05);
      osc.start();
      osc.stop(this.ctx.currentTime + 0.05);
    }
  }

  private playMelody() {
    if (!this.isPlaying || !this.ctx || !this.gain) return;

    const notes = [261.63, 329.63, 392.00, 493.88, 523.25, 659.25, 783.99];
    const sequence = [0, 4, 2, 4, 0, 4, 2, 6, 0, 4, 2, 4, 1, 3, 5, 4];

    const playStep = () => {
      if (!this.isPlaying || !this.ctx || !this.gain) return;

      if (this.beatCounter % 4 === 0) this.playPercussion('pop');
      if (this.beatCounter % 2 !== 0) this.playPercussion('tick');

      const osc = this.ctx.createOscillator();
      const noteGain = this.ctx.createGain();

      osc.type = (this.beatCounter % 8 < 4) ? 'square' : 'triangle';
      osc.frequency.value = notes[sequence[this.beatCounter % sequence.length]];

      noteGain.gain.setValueAtTime(0.1, this.ctx.currentTime);
      noteGain.gain.exponentialRampToValueAtTime(0.01, this.ctx.currentTime + 0.1);

      osc.connect(noteGain);
      noteGain.connect(this.gain);

      osc.start();
      osc.stop(this.ctx.currentTime + 0.1);

      this.beatCounter++;
      this.timeoutId = window.setTimeout(() => playStep(), 200);
    };

    playStep();
  }

  public start() {
    this.init();
    if (this.ctx?.state === 'suspended') {
      this.ctx.resume();
    }
    if (this.isPlaying) return;
    this.isPlaying = true;
    this.playMelody();
  }

  public stop() {
    this.isPlaying = false;
    if (this.timeoutId) {
      clearTimeout(this.timeoutId);
      this.timeoutId = null;
    }
  }

  public setVolume(value: number) {
    this.init();
    if (this.gain) {
      this.gain.gain.value = value;
    }
  }
}

export const music = new MusicGenerator();
