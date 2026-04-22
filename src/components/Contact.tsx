import { personal } from '@/lib/data';

function EmailIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
      <polyline points="22,6 12,13 2,6" />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

function GithubIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
    </svg>
  );
}

const contacts = [
  { icon: <EmailIcon />, label: 'Email', display: personal.email, href: `mailto:${personal.email}` },
  { icon: <LinkedInIcon />, label: 'LinkedIn', display: 'linkedin.com/in/dhruvsuri', href: personal.linkedin },
  { icon: <GithubIcon />, label: 'GitHub', display: 'github.com/dhruvsuri8106-code', href: personal.github },
];

export function Contact() {
  return (
    <section id="contact" className="py-24 border-t border-sky-100 dark:border-sky-900">
      <div className="max-w-7xl mx-auto px-8">

        {/* Section heading */}
        <div className="mb-16">
          <h2 className="font-display font-bold uppercase text-[clamp(2.5rem,6vw,5rem)] tracking-tight leading-none text-sky-950 dark:text-sky-50">
            Contact
          </h2>
          <div className="mt-4 h-px bg-sky-200 dark:bg-sky-800" />
        </div>

        <div className="grid md:grid-cols-2 gap-16 items-start">
          <p className="text-sky-700 dark:text-sky-300 text-lg leading-relaxed">
            I&apos;m always open to new opportunities, collaborations, and conversations.
            Whether you have a question or just want to say hi, feel free to reach out.
          </p>

          <div className="flex flex-col gap-3">
            {contacts.map((item) => (
              <a
                key={item.label}
                href={item.href}
                target={item.label !== 'Email' ? '_blank' : undefined}
                rel={item.label !== 'Email' ? 'noopener noreferrer' : undefined}
                className="group flex items-center gap-5 p-5 border border-sky-200 dark:border-sky-800 hover:bg-sky-600 hover:border-sky-600 transition-all"
              >
                <span className="text-sky-500 group-hover:text-white transition-colors flex-shrink-0">
                  {item.icon}
                </span>
                <div>
                  <p className="text-xs font-display font-semibold uppercase tracking-[0.2em] text-sky-400 dark:text-sky-500 group-hover:text-sky-100 transition-colors">
                    {item.label}
                  </p>
                  <p className="text-sm font-medium text-sky-800 dark:text-sky-200 group-hover:text-white transition-colors">
                    {item.display}
                  </p>
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
