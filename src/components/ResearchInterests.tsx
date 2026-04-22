import { research } from '@/lib/data';

function PenIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 20h9" />
      <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" />
    </svg>
  );
}

export function ResearchInterests() {
  return (
    <section id="research" className="py-24 bg-sky-50 dark:bg-sky-900/20 border-t border-sky-100 dark:border-sky-900">
      <div className="max-w-7xl mx-auto px-8">

        {/* Section heading */}
        <div className="mb-16">
          <h2 className="font-display font-bold uppercase text-[clamp(2.5rem,6vw,5rem)] tracking-tight leading-none text-sky-950 dark:text-sky-50">
            Research
          </h2>
          <div className="mt-4 h-px bg-sky-200 dark:bg-sky-800" />
        </div>

        <div className="grid lg:grid-cols-3 gap-12">

          {/* ECONPress */}
          <div className="lg:col-span-1">
            <p className="font-display font-semibold uppercase text-xs tracking-[0.3em] text-sky-400 dark:text-sky-500 mb-4">
              Writing
            </p>
            <h3 className="font-display font-bold uppercase text-xl tracking-wide text-sky-950 dark:text-sky-50 mb-1">
              {research.econpress.org}
            </h3>
            <p className="text-sm text-sky-500 dark:text-sky-400 mb-6">
              {research.econpress.role} · {research.econpress.period}
            </p>
            <div className="flex flex-col gap-4">
              {research.econpress.articles.map((article) => (
                <div
                  key={article.title}
                  className="p-4 border border-sky-200 dark:border-sky-800 bg-white dark:bg-sky-950/50"
                >
                  <div className="flex items-start gap-3">
                    <span className="text-sky-400 mt-0.5 flex-shrink-0">
                      <PenIcon />
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-sky-900 dark:text-sky-100 leading-snug">
                        &ldquo;{article.title}&rdquo;
                      </p>
                      <p className="mt-1 text-xs text-sky-500 dark:text-sky-400 uppercase tracking-wider">
                        {article.topic}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Coursework */}
          <div className="lg:col-span-1">
            <p className="font-display font-semibold uppercase text-xs tracking-[0.3em] text-sky-400 dark:text-sky-500 mb-4">
              Coursework & Methods
            </p>
            <div className="flex flex-col gap-5">
              {research.coursework.map((course) => (
                <div key={course.name}>
                  <p className="font-semibold text-sm text-sky-900 dark:text-sky-100 mb-2">
                    {course.name}
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {course.methods.map((method) => (
                      <span
                        key={method}
                        className="px-2.5 py-1 text-xs bg-sky-100 dark:bg-sky-900 border border-sky-200 dark:border-sky-800 text-sky-700 dark:text-sky-300"
                      >
                        {method}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* What I'm Working On */}
          <div className="lg:col-span-1">
            <p className="font-display font-semibold uppercase text-xs tracking-[0.3em] text-sky-400 dark:text-sky-500 mb-4">
              What I&apos;m Working On
            </p>
            <div className="p-6 border-l-4 border-sky-500 bg-white dark:bg-sky-950/50 border border-sky-200 dark:border-sky-800">
              <p className="text-sky-800 dark:text-sky-200 leading-relaxed text-sm">
                {research.currentWork}
              </p>
            </div>

            <div className="mt-8">
              <p className="font-display font-semibold uppercase text-xs tracking-[0.3em] text-sky-400 dark:text-sky-500 mb-4">
                Economic Interests
              </p>
              <div className="flex flex-wrap gap-2">
                {[
                  'Sports Economics',
                  'Fiscal Policy',
                  'International Economics',
                  'Causal Inference',
                  'Labor Economics',
                  'Industry Disruption',
                  'Market Structure',
                ].map((interest) => (
                  <span
                    key={interest}
                    className="px-3 py-1.5 text-xs font-medium bg-white dark:bg-sky-950 border border-sky-200 dark:border-sky-800 text-sky-700 dark:text-sky-300 hover:bg-sky-600 hover:text-white hover:border-sky-600 transition-colors cursor-default"
                  >
                    {interest}
                  </span>
                ))}
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
