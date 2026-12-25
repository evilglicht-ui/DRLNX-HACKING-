import { useEffect, useState, type FormEvent } from 'react';
import { CheckCircle2, HelpCircle, RotateCcw, X } from 'lucide-react';
import { LAB_CHALLENGES, type LabChallenge } from '../data/content';

interface LabsSectionProps {
  onNotify: (message: string) => void;
}

const STORAGE_KEY = 'drlnx_solved_labs_v1';

export function LabsSection({ onNotify }: LabsSectionProps) {
  const [solvedIds, setSolvedIds] = useState<string[]>(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed)
        ? parsed.filter((id): id is string => typeof id === 'string')
        : [];
    } catch {
      return [];
    }
  });

  const [activeLab, setActiveLab] = useState<LabChallenge | null>(null);
  const [answerInput, setAnswerInput] = useState('');
  const [showHint, setShowHint] = useState(false);
  const [feedback, setFeedback] = useState<{
    type: 'error' | 'success';
    text: string;
  } | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(solvedIds));
    } catch {
      // Ignore storage errors in restricted environments
    }
  }, [solvedIds]);

  useEffect(() => {
    if (!activeLab) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveLab(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeLab]);

  const openLab = (lab: LabChallenge) => {
    setActiveLab(lab);
    setAnswerInput('');
    setShowHint(false);
    setFeedback(
      solvedIds.includes(lab.id)
        ? { type: 'success', text: lab.explanation }
        : null
    );
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!activeLab) return;

    const normalized = answerInput.trim().toUpperCase();
    if (!normalized) {
      setFeedback({ type: 'error', text: 'Veuillez saisir une réponse.' });
      return;
    }

    if (normalized === activeLab.answer.toUpperCase()) {
      if (!solvedIds.includes(activeLab.id)) {
        setSolvedIds((prev) => [...prev, activeLab.id]);
      }
      setFeedback({ type: 'success', text: activeLab.explanation });
      onNotify(`${activeLab.code} validé avec succès.`);
    } else {
      setFeedback({
        type: 'error',
        text: "Ce n'est pas la bonne réponse. Essayez à nouveau ou affichez l'indice.",
      });
    }
  };

  const resetProgress = () => {
    setSolvedIds([]);
    onNotify('Progression des labs réinitialisée.');
  };

  return (
    <section id="labs" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <div className="drlnx-reveal mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p
              className="mb-3 flex items-center gap-3 text-xs font-medium tracking-[0.18em] uppercase"
              style={{ color: 'var(--green)' }}
            >
              <span
                aria-hidden="true"
                className="inline-block h-px w-6"
                style={{ backgroundColor: 'var(--green)' }}
              />
              Environnement d&apos;entraînement
            </p>
            <h2 className="text-3xl font-bold tracking-tight sm:text-5xl">
              Cyber <span style={{ color: 'var(--green)' }}>Labs / CTF</span>
            </h2>
          </div>

          <div className="flex flex-col items-start gap-2 md:items-end">
            <p className="max-w-md text-sm leading-relaxed text-[var(--muted)] md:text-right">
              Trois mini-défis locaux exécutés dans votre navigateur. Ils ne
              ciblent aucun système réel.
            </p>
            <div className="flex items-center gap-4 text-xs font-medium tabular-nums text-[var(--muted)]">
              <span>
                Progression :{' '}
                <strong style={{ color: 'var(--green)' }}>
                  {solvedIds.length} / {LAB_CHALLENGES.length}
                </strong>{' '}
                validés
              </span>
              {solvedIds.length > 0 && (
                <button
                  type="button"
                  onClick={resetProgress}
                  className="inline-flex items-center gap-1.5 text-xs underline underline-offset-4 transition-colors hover:text-[var(--green)]"
                >
                  <RotateCcw className="h-3 w-3" aria-hidden="true" />
                  Réinitialiser
                </button>
              )}
            </div>
          </div>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {LAB_CHALLENGES.map((lab) => {
            const solved = solvedIds.includes(lab.id);
            return (
              <article
                key={lab.id}
                className="drlnx-reveal flex flex-col overflow-hidden rounded-xl border transition-all duration-200 hover:-translate-y-1 hover:border-[var(--blue)]"
                style={{
                  backgroundColor: 'var(--panel)',
                  borderColor: solved ? 'var(--green)' : 'var(--line)',
                }}
              >
                <div
                  className="flex items-center justify-between border-b px-5 py-3.5 text-xs text-[var(--muted)]"
                  style={{
                    backgroundColor: 'var(--green-soft)',
                    borderColor: 'var(--line)',
                  }}
                >
                  <span className="font-mono-tech">
                    {lab.code} · {lab.category}
                  </span>
                  <span className="font-medium">
                    {solved ? (
                      <span
                        className="inline-flex items-center gap-1"
                        style={{ color: 'var(--green)' }}
                      >
                        <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                        Validé
                      </span>
                    ) : (
                      lab.difficulty
                    )}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <h3 className="text-lg font-semibold text-[var(--text)]">
                    {lab.title}
                  </h3>
                  <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[var(--muted)]">
                    {lab.description}
                  </p>

                  <div
                    className="font-mono-tech mt-5 overflow-x-auto rounded-lg border px-3.5 py-2.5 text-xs"
                    style={{
                      backgroundColor: 'var(--bg)',
                      borderColor: 'var(--line)',
                      color: 'var(--blue)',
                    }}
                  >
                    {lab.artifact}
                  </div>

                  <button
                    type="button"
                    onClick={() => openLab(lab)}
                    className="mt-5 w-full rounded-lg border px-4 py-2.5 text-sm font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--green)]"
                    style={
                      solved
                        ? {
                            borderColor: 'var(--green)',
                            backgroundColor: 'var(--green-soft)',
                            color: 'var(--green)',
                          }
                        : {
                            borderColor: 'var(--blue)',
                            color: 'var(--blue)',
                            backgroundColor: 'transparent',
                          }
                    }
                  >
                    {solved ? 'Revoir l’explication' : 'Soumettre une réponse'}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {activeLab && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="lab-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4 backdrop-blur-sm"
          onClick={(e) => {
            if (e.target === e.currentTarget) setActiveLab(null);
          }}
        >
          <div
            className="w-full max-w-lg rounded-2xl border p-6 shadow-2xl sm:p-7"
            style={{
              backgroundColor: 'var(--panel)',
              borderColor: 'var(--line)',
              color: 'var(--text)',
            }}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="font-mono-tech text-xs text-[var(--muted)]">
                  {activeLab.code} · {activeLab.category} · {activeLab.difficulty}
                </p>
                <h3
                  id="lab-modal-title"
                  className="mt-1.5 text-xl font-bold text-[var(--text)]"
                >
                  {activeLab.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveLab(null)}
                aria-label="Fermer la fenêtre"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border text-[var(--muted)] transition-colors hover:border-[var(--green)] hover:text-[var(--green)]"
                style={{ borderColor: 'var(--line)' }}
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-[var(--muted)]">
              {activeLab.description}
            </p>

            <div
              className="font-mono-tech mt-4 overflow-x-auto rounded-lg border px-4 py-3 text-sm"
              style={{
                backgroundColor: 'var(--bg)',
                borderColor: 'var(--line)',
                color: 'var(--blue)',
              }}
            >
              {activeLab.artifact}
            </div>

            <form onSubmit={handleSubmit} className="mt-5 space-y-4">
              <div>
                <label
                  htmlFor="lab-answer-input"
                  className="mb-1.5 block text-xs font-medium text-[var(--muted)]"
                >
                  Votre réponse
                </label>
                <input
                  id="lab-answer-input"
                  type="text"
                  autoFocus
                  value={answerInput}
                  onChange={(e) => setAnswerInput(e.target.value)}
                  placeholder={activeLab.placeholder}
                  className="font-mono-tech w-full rounded-lg border px-3.5 py-2.5 text-sm outline-none transition-colors focus:border-[var(--green)]"
                  style={{
                    backgroundColor: 'var(--bg)',
                    borderColor: 'var(--line)',
                    color: 'var(--text)',
                  }}
                />
              </div>

              {showHint && (
                <div
                  className="rounded-lg border p-3.5 text-xs leading-relaxed text-[var(--muted)]"
                  style={{
                    backgroundColor: 'var(--bg)',
                    borderColor: 'var(--line)',
                  }}
                >
                  <strong className="text-[var(--text)]">Indice :</strong>{' '}
                  {activeLab.hint}
                </div>
              )}

              {feedback && (
                <div
                  role="status"
                  className="rounded-lg border p-3.5 text-sm leading-relaxed"
                  style={
                    feedback.type === 'success'
                      ? {
                          borderColor: 'var(--green)',
                          backgroundColor: 'var(--green-soft)',
                          color: 'var(--green)',
                        }
                      : {
                          borderColor: 'var(--red)',
                          backgroundColor: 'rgba(255, 71, 105, 0.08)',
                          color: 'var(--red)',
                        }
                  }
                >
                  {feedback.text}
                </div>
              )}

              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => setShowHint((prev) => !prev)}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--muted)] transition-colors hover:text-[var(--text)]"
                >
                  <HelpCircle className="h-3.5 w-3.5" aria-hidden="true" />
                  {showHint ? "Masquer l'indice" : "Afficher l'indice"}
                </button>

                <div className="flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => setActiveLab(null)}
                    className="rounded-lg border px-4 py-2 text-sm font-medium text-[var(--muted)] transition-colors hover:text-[var(--text)]"
                    style={{ borderColor: 'var(--line)' }}
                  >
                    Fermer
                  </button>
                  <button
                    type="submit"
                    className="rounded-lg px-4 py-2 text-sm font-semibold transition-opacity hover:opacity-90"
                    style={{
                      backgroundColor: 'var(--green)',
                      color: '#03150b',
                    }}
                  >
                    Vérifier
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      )}
    </section>
  );
}
