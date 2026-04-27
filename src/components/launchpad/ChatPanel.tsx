import { useEffect, useRef, useState } from 'react';

export type ChatEvent =
  | { type: 'version'; version: number; label?: string }
  | { type: 'user'; text: string; ts: string }
  | { type: 'receipt'; text: string; ts: string }
  | { type: 'assistant'; text: string; ts: string };

export interface Suggestion {
  label: string;
  // Becomes the user's message when clicked.
  prompt: string;
}

// Chat panel per /docs/skills/chat-edits.md.
// - Action receipts are past-tense, prefixed with ✓.
// - One short assistant message after the receipts.
// - Suggestion chips below scroll, above input.
// - Version pills mark the version that resulted from the message above them.
export function ChatPanel({
  events,
  suggestions,
  onSubmit,
  busy,
}: {
  events: ChatEvent[];
  suggestions: Suggestion[];
  onSubmit: (prompt: string) => void;
  busy: boolean;
}) {
  const [draft, setDraft] = useState('');
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' });
  }, [events.length, busy]);

  function send(text: string) {
    if (!text.trim() || busy) return;
    onSubmit(text.trim());
    setDraft('');
  }

  return (
    <div className="flex h-full flex-col bg-paper">
      <header className="flex items-center justify-between border-b border-ink/10 px-5 py-4">
        <p className="lp-display text-base">Chat</p>
        <p className="lp-edition text-ink/60">edits this page</p>
      </header>

      {/* Scroll */}
      <div ref={scrollRef} className="flex-1 overflow-y-auto px-5 py-5">
        <div className="space-y-4">
          {events.map((e, i) => (
            <ChatEventRow key={i} event={e} />
          ))}
          {busy && (
            <div className="flex items-center gap-2 text-xs text-ink/60">
              <Dot /> <Dot delay={120} /> <Dot delay={240} />
              <span className="lp-edition">Editing</span>
            </div>
          )}
        </div>
      </div>

      {/* Suggestion chips */}
      {suggestions.length > 0 && (
        <div className="border-t border-ink/10 px-5 py-3">
          <div className="flex flex-wrap gap-2">
            {suggestions.map((s) => (
              <button
                key={s.label}
                onClick={() => send(s.prompt)}
                disabled={busy}
                className="border border-ink/20 px-3 py-1.5 text-xs hover:border-ink disabled:opacity-50"
              >
                {s.label}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Input */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          send(draft);
        }}
        className="flex items-center gap-2 border-t border-ink/10 px-5 py-4"
      >
        <input
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          placeholder="Edit this page…  e.g., make the hero shorter"
          className="flex-1 bg-transparent text-sm outline-none"
          disabled={busy}
        />
        <button
          type="submit"
          disabled={busy || !draft.trim()}
          className="lp-edition text-ink disabled:opacity-30"
        >
          Send
        </button>
      </form>
    </div>
  );
}

function ChatEventRow({ event }: { event: ChatEvent }) {
  if (event.type === 'version') {
    return (
      <div className="flex items-center justify-center gap-3 py-3">
        <div className="h-px flex-1 bg-ink/10" />
        <span className="lp-edition rounded-full bg-bone px-3 py-1 text-ink/70">
          v{event.version}
          {event.label ? ` · ${event.label}` : ''}
        </span>
        <div className="h-px flex-1 bg-ink/10" />
      </div>
    );
  }
  if (event.type === 'user') {
    return (
      <div className="flex flex-col items-end gap-1">
        <p className="max-w-[85%] bg-ink px-3 py-2 text-sm leading-snug text-bone">
          {event.text}
        </p>
        <span className="lp-caption text-ink/40">{event.ts}</span>
      </div>
    );
  }
  if (event.type === 'receipt') {
    return (
      <p className="text-sm leading-snug text-ink/85">
        <span className="text-ink">✓</span> {event.text}
      </p>
    );
  }
  return (
    <p className="text-sm leading-snug text-ink/85">
      <em className="lp-italic">{event.text}</em>
    </p>
  );
}

function Dot({ delay = 0 }: { delay?: number }) {
  return (
    <span
      className="inline-block h-1.5 w-1.5 rounded-full bg-ink/40"
      style={{
        animation: `lpdot 1s ease-in-out ${delay}ms infinite`,
      }}
    />
  );
}
