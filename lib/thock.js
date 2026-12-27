// A tiny synthesized key sound: a filtered noise click over a low thump.
let ctx;

export function thock() {
  ctx ||= new (window.AudioContext || window.webkitAudioContext)();
  ctx.resume();
  const t = ctx.currentTime;

  const buffer = ctx.createBuffer(1, ctx.sampleRate * 0.04, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < data.length; i++) {
    data[i] = (Math.random() * 2 - 1) * (1 - i / data.length) ** 3;
  }
  const noise = ctx.createBufferSource();
  noise.buffer = buffer;
  const filter = ctx.createBiquadFilter();
  filter.type = "bandpass";
  filter.frequency.value = 1500 + Math.random() * 500;
  const noiseGain = ctx.createGain();
  noiseGain.gain.value = 0.35;
  noise.connect(filter).connect(noiseGain).connect(ctx.destination);
  noise.start(t);

  const thump = ctx.createOscillator();
  const thumpGain = ctx.createGain();
  thump.frequency.setValueAtTime(170, t);
  thump.frequency.exponentialRampToValueAtTime(70, t + 0.07);
  thumpGain.gain.setValueAtTime(0.25, t);
  thumpGain.gain.exponentialRampToValueAtTime(0.001, t + 0.09);
  thump.connect(thumpGain).connect(ctx.destination);
  thump.start(t);
  thump.stop(t + 0.1);
}
