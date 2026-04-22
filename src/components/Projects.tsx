import { projects } from '@/lib/data';

const cardGradients = [
  'from-sky-100 to-sky-200 dark:from-sky-900 dark:to-sky-800',
  'from-sky-200 to-sky-300 dark:from-sky-800 dark:to-sky-700',
  'from-sky-300 to-sky-400 dark:from-sky-700 dark:to-sky-600',
];

function GithubIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
    </svg>
  );
}

function ExternalLinkIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
      <polyline points="15 3 21 3 21 9" />
      <line x1="10" y1="14" x2="21" y2="3" />
    </svg>
  );
}

export function Projects() {
  return (
    <section id="projects" className="py-24 border-t border-sky-100 dark:border-sky-900">
      <div className="max-w-7xl mx-auto px-8">

        {/* Section heading */}
        <div className="mb-16">
          <h2 className="font-display font-bold uppercase text-[clamp(2.5rem,6vw,5rem)] tracking-tight leading-none text-sky-950 dark:text-sky-50">
            Projects
          </h2>
          <div className="mt-4 h-px bg-sky-200 dark:bg-sky-800" />
        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-3 gap-6">
          {projects.map((project, i) => (
            <div
              key={project.id}
              className={`group relative rounded-3xl bg-gradient-to-br ${cardGradients[i % cardGradients.length]} overflow-hidden flex flex-col min-h-[340px] transition-transform duration-300 hover:-translate-y-1`}
            >
              {/* Card number */}
              <div className="p-8 pb-0">
                <span className="font-display font-bold text-5xl text-sky-950/20 dark:text-sky-50/20 leading-none select-none">
                  {String(i + 1).padStart(2, '0')}
                </span>
              </div>

              {/* Content */}
              <div className="flex flex-col flex-1 p-8 pt-4">
                <h3 className="font-display font-semibold uppercase text-lg tracking-wide text-sky-950 dark:text-sky-50 leading-snug">
                  {project.title}
                </h3>

                {/* Description — hidden until hover on desktop */}
                <p className="mt-3 text-sm text-sky-900/70 dark:text-sky-100/70 leading-relaxed opacity-0 max-h-0 group-hover:opacity-100 group-hover:max-h-40 overflow-hidden transition-all duration-300">
                  {project.description}
                </p>

                {/* Tags */}
                <div className="mt-auto pt-6 flex flex-wrap gap-1.5">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-1 text-xs rounded-full bg-white/50 dark:bg-sky-950/30 text-sky-800 dark:text-sky-200 font-medium"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Links */}
                <div className="mt-4 flex items-center gap-4 pt-4 border-t border-sky-300/50 dark:border-sky-600/50">
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-sky-800 dark:text-sky-200 hover:text-sky-600 dark:hover:text-white transition-colors"
                    >
                      <GithubIcon />
                      GitHub
                    </a>
                  )}
                  {project.demo && (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-sky-800 dark:text-sky-200 hover:text-sky-600 dark:hover:text-white transition-colors"
                    >
                      <ExternalLinkIcon />
                      Demo
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
