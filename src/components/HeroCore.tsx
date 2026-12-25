import { ShieldCheck } from 'lucide-react';

export function HeroCore() {
  return (
    <div className="relative flex min-h-[300px] items-center justify-center lg:min-h-[420px]">
      <div
        className="drlnx-float relative grid aspect-square w-[min(340px,78vw)] place-items-center rounded-full border"
        style={{
          borderColor: 'var(--line)',
          background:
            'radial-gradient(circle, var(--green-soft) 0%, transparent 70%)',
          boxShadow: 'inset 0 0 50px var(--green-soft), var(--shadow)',
        }}
      >
        <div
          aria-hidden="true"
          className="drlnx-orbit absolute inset-[9%] rounded-full border border-dashed"
          style={{ borderColor: 'rgba(56, 189, 248, 0.45)' }}
        />
        <div
          aria-hidden="true"
          className="drlnx-orbit-reverse absolute inset-[21%] rounded-full border border-dashed"
          style={{ borderColor: 'rgba(255, 71, 105, 0.45)' }}
        />

        <div className="relative z-10 flex flex-col items-center gap-3 text-center">
          <div
            className="grid h-20 w-20 place-items-center rounded-2xl border"
            style={{
              backgroundColor: 'var(--panel)',
              borderColor: 'var(--line)',
              color: 'var(--green)',
              boxShadow: '0 0 28px var(--green-soft)',
            }}
          >
            <ShieldCheck className="h-10 w-10" strokeWidth={1.6} aria-hidden="true" />
          </div>
          <span className="font-mono-tech text-[11px] tracking-[0.22em] text-[var(--muted)]">
            DEFEND · LEARN · SECURE
          </span>
        </div>

        <div
          className="font-mono-tech absolute right-0 top-[10%] rounded-md border px-3 py-1.5 text-[11px] shadow-sm"
          style={{
            backgroundColor: 'var(--panel)',
            borderColor: 'var(--line)',
            color: 'var(--blue)',
          }}
        >
          Chiffrement : TLS 1.3
        </div>
        <div
          className="font-mono-tech absolute bottom-[12%] left-0 rounded-md border px-3 py-1.5 text-[11px] shadow-sm"
          style={{
            backgroundColor: 'var(--panel)',
            borderColor: 'rgba(255, 71, 105, 0.35)',
            color: 'var(--red)',
          }}
        >
          Cadre : Autorisé
        </div>
      </div>
    </div>
  );
}
