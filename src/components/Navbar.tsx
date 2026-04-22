import { ThemeToggle } from './ThemeToggle';

const navLinks = [
  { href: '#about', label: 'About' },
  { href: '#projects', label: 'Projects' },
  { href: '#research', label: 'Research' },
  { href: '#skills', label: 'Skills' },
  { href: '#contact', label: 'Contact' },
];

export function Navbar() {
  return (
    <header className="fixed top-0 w-full z-50 bg-white/90 dark:bg-sky-950/90 backdrop-blur-sm border-b border-sky-100 dark:border-sky-900">
      <div className="max-w-7xl mx-auto px-8 h-16 flex items-center justify-between">
        <a
          href="#about"
          className="font-display text-xl font-bold tracking-widest uppercase text-sky-700 dark:text-sky-300 hover:text-sky-500 transition-colors"
        >
          DS
        </a>
        <nav className="flex items-center gap-0.5">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="px-4 py-2 text-xs font-semibold uppercase tracking-widest text-sky-700 dark:text-sky-400 hover:text-sky-500 dark:hover:text-sky-200 transition-colors"
            >
              {link.label}
            </a>
          ))}
          <div className="ml-3">
            <ThemeToggle />
          </div>
        </nav>
      </div>
    </header>
  );
}
