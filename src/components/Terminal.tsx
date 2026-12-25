import { useEffect, useRef, useState, type FormEvent } from 'react';
import { TERMINAL_COMMANDS } from '../data/content';

interface HistoryEntry {
  command: string;
  output: string[];
}

const INITIAL_HISTORY: HistoryEntry[] = [
  { command: 'whoami', output: ['ethical_security_learner'] },
  {
    command: 'mission --show',
    output: [
      '→ Apprendre de manière responsable',
      '→ Tester avec autorisation explicite',
      '→ Protéger les personnes et les systèmes',
    ],
  },
];

const INITIAL_TYPED = 'echo "Security starts with knowledge."';

export function Terminal() {
  const [typedPreview, setTypedPreview] = useState('');
  const [history, setHistory] = useState<HistoryEntry[]>(INITIAL_HISTORY);
  const [input, setInput] = useState('');
  const [hasInteracted, setHasInteracted] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (reduced) {
      setTypedPreview(INITIAL_TYPED);
      return;
    }

    let index = 0;
    const timer = window.setInterval(() => {
      index += 1;
      setTypedPreview(INITIAL_TYPED.slice(0, index));
      if (index >= INITIAL_TYPED.length) {
        window.clearInterval(timer);
      }
    }, 55);

    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [history]);

  const handleRun = (e: FormEvent) => {
    e.preventDefault();
    const raw = input.trim();
    if (!raw) return;

    setHasInteracted(true);
    const cmd = raw.toLowerCase();

    if (cmd === 'clear') {
      setHistory([]);
      setInput('');
      return;
    }

    if (cmd === 'date') {
      setHistory((prev) => [
        ...prev,
        {
          command: raw,
          output: [new Date().toLocaleString('fr-FR')],
        },
      ]);
      setInput('');
      return;
    }

    if (cmd.startsWith('echo ')) {
      setHistory((prev) => [
        ...prev,
        { command: raw, output: [raw.slice(5).replace(/^["']|["']$/g, '')] },
      ]);
      setInput('');
      return;
    }

    const response = TERMINAL_COMMANDS[cmd];
    setHistory((prev) => [
      ...prev,
      {
        command: raw,
        output: response ?? [
          `Commande inconnue : « ${raw} ». Tapez help pour voir les commandes disponibles.`,
        ],
      },
    ]);
    setInput('');
  };

  return (
    <div
      className="overflow-hidden rounded-2xl border shadow-lg"
      style={{
        backgroundColor: 'var(--term-bg)',
        borderColor: 'var(--line)',
      }}
      onClick={() => inputRef.current?.focus()}
    >
      <div
        className="flex items-center justify-between border-b px-4 py-3"
        style={{ borderColor: 'rgba(0, 255, 102, 0.16)' }}
      >
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-[#ff4769]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#fbbf24]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#00ff66]" />
        </div>
        <span
          className="font-mono-tech text-[11px]"
          style={{ color: 'var(--term-muted)' }}
        >
          drlnx-lab — bash
        </span>
      </div>

      <div
        ref={scrollRef}
        className="font-mono-tech max-h-[300px] min-h-[240px] space-y-3 overflow-y-auto p-5 text-xs leading-6 sm:text-[13px]"
        style={{ color: 'var(--term-text)' }}
      >
        {history.map((entry, idx) => (
          <div key={`${entry.command}-${idx}`}>
            <div>
              <span style={{ color: 'var(--term-muted)' }}>
                guest@drlnx:~$
              </span>{' '}
              <span>{entry.command}</span>
            </div>
            {entry.output.map((line, lineIdx) => (
              <div key={lineIdx} className="whitespace-pre-wrap pl-0.5 opacity-90">
                {line}
              </div>
            ))}
          </div>
        ))}

        {!hasInteracted && (
          <div>
            <span style={{ color: 'var(--term-muted)' }}>guest@drlnx:~$</span>{' '}
            <span>{typedPreview}</span>
          </div>
        )}

        <form onSubmit={handleRun} className="flex items-center gap-2 pt-1">
          <label
            htmlFor="drlnx-terminal-input"
            className="shrink-0"
            style={{ color: 'var(--term-muted)' }}
          >
            guest@drlnx:~$
          </label>
          <input
            ref={inputRef}
            id="drlnx-terminal-input"
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="tapez help..."
            autoComplete="off"
            spellCheck={false}
            className="w-full bg-transparent text-xs outline-none placeholder:opacity-45 sm:text-[13px]"
            style={{ color: 'var(--term-text)' }}
          />
        </form>
      </div>
    </div>
  );
}
