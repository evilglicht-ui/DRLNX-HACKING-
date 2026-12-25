import { useState } from 'react';
import { Menu, Moon, Sun, X } from 'lucide-react';

interface NavbarProps {
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
}

const NAV_LINKS = [
  { href: '#home', label: 'Accueil' },
  { href: '#services', label: 'Services' },
  { href: '#labs', label: 'Labs' },
  { href: '#about', label: 'À propos' },
  { href: '#contact', label: 'Contact' },
];

export function Navbar({ theme, onToggleTheme }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header
      className="fixed inset-x-0 top-0 z-30 border-b backdrop-blur-md transition-colors duration-200"
      style={{
        backgroundColor:
          theme === 'dark'
            ? 'rgba(5, 10, 8, 0.82)'
            : 'rgba(244, 251, 247, 0.88)',
        borderColor: 'var(--line)',
      }}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-8 px-6 py-4">
        <a
          href="#home"
          className="font-mono-tech shrink-0 whitespace-nowrap text-base font-bold tracking-[0.14em] transition-opacity hover:opacity-85 sm:text-lg"
          style={{ color: 'var(--green)' }}
        >
          DRLNX<span style={{ color: 'var(--red)' }}>_</span>SECURITY
        </a>

        <nav
          aria-label="Navigation principale"
          className="hidden items-center gap-7 md:flex"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="shrink-0 whitespace-nowrap text-sm font-medium text-[var(--muted)] transition-colors duration-150 hover:text-[var(--green)]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-2.5">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={
              theme === 'dark'
                ? 'Passer au thème clair'
                : 'Passer au thème sombre'
            }
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border transition-colors duration-150 hover:border-[var(--green)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--green)]"
            style={{
              backgroundColor: 'var(--panel)',
              borderColor: 'var(--line)',
              color: 'var(--green)',
            }}
          >
            {theme === 'dark' ? (
              <Sun className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Moon className="h-4 w-4" aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
            aria-expanded={menuOpen}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border transition-colors duration-150 hover:border-[var(--green)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--green)] md:hidden"
            style={{
              backgroundColor: 'var(--panel)',
              borderColor: 'var(--line)',
              color: 'var(--green)',
            }}
          >
            {menuOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          aria-label="Navigation mobile"
          className="mx-4 mb-4 flex flex-col gap-1 rounded-xl border p-3 shadow-lg md:hidden"
          style={{
            backgroundColor: 'var(--panel)',
            borderColor: 'var(--line)',
          }}
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="rounded-lg px-4 py-3 text-sm font-medium text-[var(--text)] transition-colors hover:bg-[var(--green-soft)] hover:text-[var(--green)]"
            >
              {link.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
