/**
 * Text-to-speech helpers for the voice assistant, built on the browser's
 * speechSynthesis API: pick the most natural voice available, fix how tech
 * names are pronounced, and speak sentence by sentence.
 */

// Higher in this list = sounds more natural. Matched against the voice name.
const preferredVoices = [
  /natural|neural/i, // Edge: "Microsoft Aria Online (Natural)" and friends
  /google (us|uk) english/i, // Chrome
  /\b(samantha|ava|allison|serena|karen|daniel|moira|tessa)\b.*(enhanced|premium)/i, // Apple, high quality
  /\b(samantha|ava|allison|serena|karen|daniel|moira|tessa)\b/i, // Apple
  /\b(aria|jenny|guy|zira|libby|sonia|ryan)\b/i, // Windows
];

let cachedVoice: SpeechSynthesisVoice | null | undefined;

function pickVoice(): SpeechSynthesisVoice | null {
  if (cachedVoice !== undefined) return cachedVoice;
  const voices = window.speechSynthesis.getVoices().filter((v) => v.lang.toLowerCase().startsWith("en"));
  if (voices.length === 0) return null; // Not loaded yet; try again next time.

  for (const pattern of preferredVoices) {
    const match =
      voices.find((v) => pattern.test(v.name) && v.lang === "en-US") ??
      voices.find((v) => pattern.test(v.name));
    if (match) return (cachedVoice = match);
  }
  return (cachedVoice = voices.find((v) => v.lang === "en-US") ?? voices[0]);
}

/** Call once on the client so voices are ready before the first reply. */
export function preloadVoices() {
  if (!("speechSynthesis" in window)) return;
  window.speechSynthesis.getVoices();
  window.speechSynthesis.addEventListener("voiceschanged", () => {
    cachedVoice = undefined;
    pickVoice();
  });
}

// Spoken forms for names that text-to-speech voices tend to mangle.
const pronunciations: [RegExp, string][] = [
  [/\bVue\.js\b/g, "Vue"],
  [/\bD3\.js\b/g, "D3"],
  [/\bExpress\.js\b/g, "Express"],
  [/\b(\w+)\.js\b/g, "$1 JS"], // Node.js, Next.js, Chart.js, Three.js…
  [/\bshadcn\/ui\b/gi, "shad CN UI"],
  [/\bn8n\b/gi, "n eight n"],
  [/\bMongoDB\b/g, "Mongo DB"],
  [/\bSurveyJS\b/g, "Survey JS"],
  [/\bDaisyUI\b/g, "Daisy UI"],
  [/\bRTK\b/g, "R T K"],
  [/\bLLMs\b/g, "L L Ms"],
  [/\bLLM\b/g, "L L M"],
  [/\be\.g\.,?/gi, "for example,"],
  [/\bi\.e\.,?/gi, "that is,"],
  [/&/g, " and "],
  [/[*_`#>]/g, ""], // stray markdown
];

export function toSpeech(text: string) {
  let out = text;
  for (const [pattern, replacement] of pronunciations) out = out.replace(pattern, replacement);
  return out.replace(/\s+/g, " ").trim();
}

/** Speaks text one sentence at a time, replacing anything already being said. */
export function speakNaturally(text: string) {
  if (!("speechSynthesis" in window)) return;
  const synth = window.speechSynthesis;
  synth.cancel();

  const voice = pickVoice();
  // Split after sentence-ending punctuation followed by a space, so "4.5" stays whole.
  const sentences = toSpeech(text).split(/(?<=[.!?])\s+/);
  for (const sentence of sentences) {
    const part = sentence.trim();
    if (!part) continue;
    const utterance = new SpeechSynthesisUtterance(part);
    if (voice) {
      utterance.voice = voice;
      utterance.lang = voice.lang;
    }
    // Neural voices already sound natural at normal speed; older ones are
    // easier to follow slightly slower.
    utterance.rate = voice && /natural|neural|google/i.test(voice.name) ? 1 : 0.95;
    utterance.pitch = 1;
    synth.speak(utterance);
  }
}

export function stopSpeaking() {
  if ("speechSynthesis" in window) window.speechSynthesis.cancel();
}
