import { Hero } from '@/components/Hero';
import { Projects } from '@/components/Projects';
import { ResearchInterests } from '@/components/ResearchInterests';
import { Skills } from '@/components/Skills';
import { Contact } from '@/components/Contact';

export default function Home() {
  return (
    <main>
      <Hero />
      <Projects />
      <ResearchInterests />
      <Skills />
      <Contact />
      <footer className="py-8 border-t border-sky-100 dark:border-sky-900 bg-sky-50 dark:bg-sky-950">
        <div className="max-w-7xl mx-auto px-8 flex items-center justify-between">
          <p className="font-display text-xs uppercase tracking-widest text-sky-400">© 2025 Dhruv Suri</p>
          <p className="font-display text-xs uppercase tracking-widest text-sky-400">Next.js · Tailwind CSS</p>
        </div>
      </footer>
    </main>
  );
}
