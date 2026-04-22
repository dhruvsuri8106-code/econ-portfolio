import { skillCategories } from '@/lib/data';

export function Skills() {
  return (
    <section id="skills" className="py-24 bg-sky-50 dark:bg-sky-900/20 border-t border-sky-100 dark:border-sky-900">
      <div className="max-w-7xl mx-auto px-8">

        {/* Section heading */}
        <div className="mb-16">
          <h2 className="font-display font-bold uppercase text-[clamp(2.5rem,6vw,5rem)] tracking-tight leading-none text-sky-950 dark:text-sky-50">
            Skills
          </h2>
          <div className="mt-4 h-px bg-sky-200 dark:bg-sky-800" />
        </div>

        <div className="grid md:grid-cols-3 gap-12">
          {skillCategories.map((category) => (
            <div key={category.name}>
              <h3 className="font-display font-semibold uppercase text-xs tracking-[0.3em] text-sky-400 dark:text-sky-500 mb-6">
                {category.name}
              </h3>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-4 py-2 text-sm font-medium bg-white dark:bg-sky-950 border border-sky-200 dark:border-sky-800 text-sky-800 dark:text-sky-200 hover:bg-sky-600 hover:text-white hover:border-sky-600 dark:hover:bg-sky-600 dark:hover:border-sky-600 transition-colors cursor-default"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
