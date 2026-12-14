// Keep both speakers British when possible, and distinguish them by pitch
// when the operating system supplies only one English voice.
export function voiceLine(text: string, rate: number, guest = false) {
  const synth = window.speechSynthesis;
  if (!synth || !window.SpeechSynthesisUtterance) return null;
  const line = new SpeechSynthesisUtterance(text);
  const voices = synth.getVoices();
  const british = voices.filter((v) => /^en[-_]GB/i.test(v.lang));
  const pool = british.length
    ? british
    : voices.filter((v) => /^en[-_]/i.test(v.lang));
  line.lang = "en-GB";
  line.voice = pool[guest ? 1 : 0] ?? pool[0] ?? null;
  line.pitch = guest ? 0.88 : 1.09;
  line.rate = rate;
  return line;
}
