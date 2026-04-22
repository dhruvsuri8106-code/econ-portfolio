import { personal } from '@/lib/data';

function BasketballSVG() {
  return (
    <svg viewBox="0 0 100 100" width="180" height="180" aria-hidden="true">
      <circle cx="50" cy="50" r="47" fill="#fb923c" />
      <circle cx="50" cy="50" r="47" fill="none" stroke="#c2410c" strokeWidth="2" />
      <path d="M3 50 Q50 33 97 50" fill="none" stroke="#c2410c" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M3 50 Q50 67 97 50" fill="none" stroke="#c2410c" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M50 3 Q33 50 50 97" fill="none" stroke="#c2410c" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M50 3 Q67 50 50 97" fill="none" stroke="#c2410c" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
}

function SoccerBallSVG() {
  return (
    <svg viewBox="0 0 100 100" width="110" height="110" aria-hidden="true">
      <circle cx="50" cy="50" r="47" fill="white" stroke="#374151" strokeWidth="2.5" />
      <polygon points="50,20 63,30 58,46 42,46 37,30" fill="#1f2937" />
      <polygon points="50,4 65,14 63,20 50,20 37,20 35,14" fill="#374151" opacity="0.55" />
      <polygon points="18,68 34,60 42,46 30,38 14,46" fill="#374151" opacity="0.65" />
      <polygon points="82,68 66,60 58,46 70,38 86,46" fill="#374151" opacity="0.65" />
      <polygon points="30,90 42,70 42,46 58,46 58,70 70,90 50,97" fill="#374151" opacity="0.55" />
    </svg>
  );
}

const marqueeItems = [
  'Economics',
  'Data Science',
  'Sports Analytics',
  'Strategic Thinker',
  'Machine Learning',
  'Team Player',
  'Northeastern University',
  'Continuous Learner',
  'Critical Thinking',
  'Problem Solver',
];

export function Hero() {
  const marqueeText = marqueeItems.map((item) => `${item} ·`).join('  ');

  return (
    <section id="about" className="min-h-screen flex flex-col justify-center pt-16 overflow-hidden">
      <div className="max-w-7xl mx-auto px-8 py-16 w-full relative">

        {/* Sports clipart — decorative background elements */}
        <div className="absolute top-4 right-4 md:right-16 opacity-25 dark:opacity-10 pointer-events-none select-none">
          <BasketballSVG />
        </div>
        <div className="absolute bottom-8 left-4 md:left-8 opacity-20 dark:opacity-10 pointer-events-none select-none">
          <SoccerBallSVG />
        </div>

        {/* Eyebrow */}
        <p className="text-xs font-semibold uppercase tracking-[0.35em] text-sky-500 dark:text-sky-400 mb-6">
          {personal.university}
        </p>

        {/* Name — large display */}
        <h1 className="font-display font-bold uppercase leading-none text-sky-950 dark:text-sky-50">
          <span className="block text-[clamp(4rem,12vw,9rem)] tracking-tight">Dhruv</span>
          <span className="block text-[clamp(4rem,12vw,9rem)] tracking-tight text-sky-500">Suri</span>
        </h1>

        {/* Divider */}
        <div className="mt-8 mb-0 h-px bg-sky-200 dark:bg-sky-800 w-full" />
      </div>

      {/* Marquee strip */}
      <div className="bg-sky-800 dark:bg-sky-900 py-4 overflow-hidden w-full">
        <div className="animate-marquee whitespace-nowrap">
          {[marqueeText, marqueeText].map((chunk, i) => (
            <span
              key={i}
              className="inline-block font-display font-semibold uppercase tracking-[0.25em] text-sky-100 text-sm px-8"
            >
              {chunk}
            </span>
          ))}
        </div>
      </div>

      {/* Bio + CTAs */}
      <div className="max-w-7xl mx-auto px-8 py-16 w-full grid md:grid-cols-2 gap-12 items-start">
        <p className="text-sky-700 dark:text-sky-300 leading-relaxed text-base md:text-lg">
          {personal.bio}
        </p>
        <div className="flex flex-col sm:flex-row md:flex-col lg:flex-row gap-4 items-start">
          <a
            href="#projects"
            className="px-8 py-4 bg-sky-600 hover:bg-sky-700 text-white font-display font-semibold uppercase tracking-widest text-sm transition-colors"
          >
            View Projects
          </a>
          <a
            href="#contact"
            className="px-8 py-4 border-2 border-sky-600 text-sky-700 dark:text-sky-300 hover:bg-sky-50 dark:hover:bg-sky-900 font-display font-semibold uppercase tracking-widest text-sm transition-colors"
          >
            Get in Touch
          </a>
        </div>
      </div>
    </section>
  );
}
