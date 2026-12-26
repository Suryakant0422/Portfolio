"use client";

import { AudioLines, LoaderCircle, Mic, MicOff, Send, Volume2, VolumeX, X } from "lucide-react";
import { useTheme } from "next-themes";
import { useCallback, useEffect, useRef, useState, useSyncExternalStore, type FormEvent } from "react";
import { assistant, site } from "@/data/site";
import { preloadVoices, speakNaturally, stopSpeaking } from "@/lib/speech";
import { matchCommand } from "@/lib/voiceCommands";

/**
 * Floating voice assistant. Uses the browser's built-in Web Speech API to hear
 * visitors and read answers aloud (no key, no cost). Simple commands ("show
 * projects", "dark mode") run locally; other questions go to /api/assistant.
 * Browsers without speech recognition (e.g. Firefox) can type instead.
 */

// Minimal typings: the Web Speech recognition API isn't in every TS DOM lib.
interface SpeechRecognitionLike {
  lang: string;
  interimResults: boolean;
  continuous: boolean;
  start(): void;
  abort(): void;
  onresult:
    ((e: { results: ArrayLike<ArrayLike<{ transcript: string }> & { isFinal: boolean }> }) => void) | null;
  onerror: ((e: { error: string }) => void) | null;
  onend: (() => void) | null;
}
type RecognitionCtor = new () => SpeechRecognitionLike;

type Turn = { role: "user" | "assistant"; content: string };
type Status = "idle" | "listening" | "thinking";

const noopSubscribe = () => () => {};

function getRecognition(): RecognitionCtor | null {
  if (typeof window === "undefined") return null;
  const w = window as unknown as {
    SpeechRecognition?: RecognitionCtor;
    webkitSpeechRecognition?: RecognitionCtor;
  };
  return w.SpeechRecognition ?? w.webkitSpeechRecognition ?? null;
}

export function VoiceAssistant() {
  const { setTheme } = useTheme();
  const [open, setOpen] = useState(false);
  const [status, setStatus] = useState<Status>("idle");
  const [turns, setTurns] = useState<Turn[]>([]);
  const [interim, setInterim] = useState("");
  const [input, setInput] = useState("");
  const [muted, setMuted] = useState(false);
  // False during server render, then whether this browser supports speech recognition.
  const canListen = useSyncExternalStore(
    noopSubscribe,
    () => getRecognition() !== null,
    () => false,
  );
  const recognitionRef = useRef<SpeechRecognitionLike | null>(null);
  const logRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    logRef.current?.scrollTo({ top: logRef.current.scrollHeight });
  }, [turns, interim, status]);

  useEffect(() => preloadVoices(), []);

  const speak = useCallback(
    (text: string) => {
      if (!muted) speakNaturally(text);
    },
    [muted],
  );

  const reply = useCallback(
    (text: string) => {
      setTurns((t) => [...t, { role: "assistant", content: text }]);
      speak(text);
    },
    [speak],
  );

  const handle = useCallback(
    async (said: string, history: Turn[]) => {
      const text = said.trim();
      if (!text) return;
      setTurns((t) => [...t, { role: "user", content: text }]);

      const command = matchCommand(text);
      if (command) {
        switch (command.type) {
          case "stop":
            stopSpeaking();
            return;
          case "help":
            reply(command.reply);
            return;
          case "theme":
            setTheme(command.theme);
            reply(command.reply);
            return;
          case "resume":
            window.open(site.resumeUrl, "_blank", "noopener");
            reply(command.reply);
            return;
          case "navigate": {
            const section = command.target === "top" ? null : document.getElementById(command.target);
            if (command.target === "top") window.scrollTo({ top: 0 });
            else if (section) section.scrollIntoView({ block: "start" });
            // A hidden section (e.g. Projects with no real projects yet): let the AI answer.
            if (command.target === "top" || section) {
              reply(command.reply);
              return;
            }
            break;
          }
        }
      }

      setStatus("thinking");
      try {
        const res = await fetch("/api/assistant", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ question: text, history }),
        });
        const data = (await res.json().catch(() => ({}))) as { answer?: string; error?: string };
        reply(data.answer ?? data.error ?? "Sorry, something went wrong. Please try again.");
      } catch {
        reply("I couldn't reach the server. Please check your connection and try again.");
      } finally {
        setStatus("idle");
      }
    },
    [reply, setTheme],
  );

  const startListening = () => {
    const Recognition = getRecognition();
    if (!Recognition) return;
    stopSpeaking();
    const recognition = new Recognition();
    recognition.lang = "en-US";
    recognition.interimResults = true;
    recognition.continuous = false;
    let finalText = "";

    recognition.onresult = (e) => {
      let partial = "";
      for (let i = 0; i < e.results.length; i++) {
        const result = e.results[i];
        if (result.isFinal) finalText += result[0].transcript;
        else partial += result[0].transcript;
      }
      setInterim(partial);
    };
    recognition.onerror = (e) => {
      if (e.error === "not-allowed" || e.error === "service-not-allowed") {
        reply("I need microphone access to hear you. You can also type your question below.");
      }
    };
    recognition.onend = () => {
      recognitionRef.current = null;
      setInterim("");
      setStatus("idle");
      if (finalText) void handle(finalText, turns);
    };

    recognitionRef.current = recognition;
    setStatus("listening");
    recognition.start();
  };

  const stopListening = () => {
    recognitionRef.current?.abort();
    recognitionRef.current = null;
    setStatus("idle");
    setInterim("");
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const text = input;
    setInput("");
    void handle(text, turns);
  };

  // Close with Escape; stop audio and listening when the panel closes.
  useEffect(() => {
    if (!open) {
      recognitionRef.current?.abort();
      stopSpeaking();
      return;
    }
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const busy = status !== "idle";

  return (
    <div className="fixed right-4 bottom-4 z-40 flex flex-col items-end gap-3 sm:right-6 sm:bottom-6">
      {open && (
        <section
          aria-label="Voice assistant"
          className="flex max-h-[min(70vh,32rem)] w-[min(calc(100vw-2rem),22rem)] flex-col overflow-hidden rounded-2xl border border-border bg-surface shadow-2xl"
        >
          <header className="flex items-center justify-between border-b border-border px-4 py-3">
            <div className="flex items-center gap-2">
              <AudioLines className="size-4 text-accent" aria-hidden="true" />
              <h2 className="text-sm font-semibold">Ask about {site.shortName}</h2>
            </div>
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => {
                  if (!muted) stopSpeaking();
                  setMuted((m) => !m);
                }}
                className="inline-flex size-8 items-center justify-center rounded-full text-muted hover:bg-accent-soft hover:text-foreground"
                aria-label={muted ? "Turn voice replies on" : "Turn voice replies off"}
                aria-pressed={muted}
              >
                {muted ? (
                  <VolumeX className="size-4" aria-hidden="true" />
                ) : (
                  <Volume2 className="size-4" aria-hidden="true" />
                )}
              </button>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="inline-flex size-8 items-center justify-center rounded-full text-muted hover:bg-accent-soft hover:text-foreground"
                aria-label="Close voice assistant"
              >
                <X className="size-4" aria-hidden="true" />
              </button>
            </div>
          </header>

          <div ref={logRef} className="flex-1 space-y-3 overflow-y-auto px-4 py-3 text-sm" aria-live="polite">
            {turns.length === 0 && (
              <div className="space-y-3">
                <p className="w-fit max-w-[85%] rounded-2xl rounded-bl-sm border border-border bg-background px-3 py-2">
                  {assistant.greeting}
                </p>
                <ul className="flex flex-wrap gap-2" aria-label="Suggested questions">
                  {assistant.suggestions.map((suggestion) => (
                    <li key={suggestion}>
                      <button
                        type="button"
                        onClick={() => void handle(suggestion, turns)}
                        disabled={busy}
                        className="rounded-full border border-accent/40 px-3 py-1.5 text-left text-xs text-accent transition-colors hover:bg-accent hover:text-accent-foreground disabled:opacity-50"
                      >
                        {suggestion}
                      </button>
                    </li>
                  ))}
                </ul>
                <p className="text-xs text-muted">
                  {canListen ? "Tip: tap the mic and just talk. " : ""}
                  Try &ldquo;dark mode&rdquo; or &ldquo;open resume&rdquo; too.
                </p>
              </div>
            )}
            {turns.map((turn, i) => (
              <p
                key={i}
                className={
                  turn.role === "user"
                    ? "ml-auto w-fit max-w-[85%] rounded-2xl rounded-br-sm bg-accent px-3 py-2 text-accent-foreground"
                    : "w-fit max-w-[85%] rounded-2xl rounded-bl-sm border border-border bg-background px-3 py-2"
                }
              >
                {turn.content}
              </p>
            ))}
            {interim && <p className="ml-auto w-fit max-w-[85%] text-muted italic">{interim}…</p>}
            {status === "thinking" && (
              <p className="flex items-center gap-2 text-muted">
                <LoaderCircle className="size-4 animate-spin" aria-hidden="true" /> Thinking…
              </p>
            )}
          </div>

          <form onSubmit={onSubmit} className="flex items-center gap-2 border-t border-border p-3">
            {canListen && (
              <button
                type="button"
                onClick={status === "listening" ? stopListening : startListening}
                disabled={status === "thinking"}
                className={`inline-flex size-10 shrink-0 items-center justify-center rounded-full transition-colors disabled:opacity-50 ${
                  status === "listening"
                    ? "animate-pulse bg-accent text-accent-foreground"
                    : "bg-accent-soft text-accent hover:bg-accent hover:text-accent-foreground"
                }`}
                aria-label={status === "listening" ? "Stop listening" : "Start listening"}
              >
                {status === "listening" ? (
                  <MicOff className="size-4" aria-hidden="true" />
                ) : (
                  <Mic className="size-4" aria-hidden="true" />
                )}
              </button>
            )}
            <label htmlFor="assistant-input" className="sr-only">
              Your question
            </label>
            <input
              id="assistant-input"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              maxLength={300}
              placeholder={status === "listening" ? "Listening…" : "Ask a question…"}
              className="min-w-0 flex-1 rounded-full border border-border bg-background px-4 py-2 text-sm placeholder:text-muted/70 focus:border-accent focus:outline-none"
              disabled={busy}
            />
            <button
              type="submit"
              disabled={busy || !input.trim()}
              className="inline-flex size-10 shrink-0 items-center justify-center rounded-full text-muted hover:text-accent disabled:opacity-40"
              aria-label="Send question"
            >
              <Send className="size-4" aria-hidden="true" />
            </button>
          </form>
        </section>
      )}

      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="inline-flex size-14 items-center justify-center rounded-full bg-accent text-accent-foreground shadow-lg transition-transform hover:scale-105"
        aria-label={open ? "Close voice assistant" : "Open voice assistant"}
        aria-expanded={open}
      >
        {open ? <X className="size-5" aria-hidden="true" /> : <Mic className="size-5" aria-hidden="true" />}
      </button>
    </div>
  );
}
