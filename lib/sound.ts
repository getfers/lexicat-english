let context: AudioContext | undefined;
export function tone(success = true) {
  if (!window.AudioContext) return;
  context ??= new AudioContext();
  if (context.state === "suspended") void context.resume();
  const start = context.currentTime;
  const gain = context.createGain();
  gain.gain.setValueAtTime(0.034, start);
  gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.32);
  gain.connect(context.destination);
  const oscillator = context.createOscillator();
  oscillator.type = "triangle";
  oscillator.frequency.setValueAtTime(success ? 660 : 240, start);
  oscillator.frequency.setValueAtTime(success ? 988 : 155, start + 0.08);
  oscillator.connect(gain);
  oscillator.start(start);
  oscillator.stop(start + 0.32);
}
