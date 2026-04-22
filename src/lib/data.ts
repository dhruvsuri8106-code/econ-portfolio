export const personal = {
  name: 'Dhruv Suri',
  university: 'Northeastern University · Economics & Business Administration',
  tagline: 'Data Science · Analytics · Strategy',
  bio: "I've always had a strong passion for sports, which has shaped my approach to strategy, teamwork, and relationship-building. I'm a team player looking to take on challenges, excel in communication, and remain committed to continuous learning and improvement. I'm fascinated by the intersections of industries, and how data and critical thinking can coexist with creativity and problem-solving.",
  email: 'suri.dh@northeastern.edu',
  linkedin: 'https://www.linkedin.com/in/dhruvsuriprofile/',
  github: 'https://github.com/dhruvsuri8106-code',
};

export const projects: {
  id: number;
  title: string;
  description: string;
  tags: string[];
  github: string;
  demo: string | null;
}[] = [
  {
    id: 1,
    title: 'Clustering World Economies with K-Means & PCA',
    description:
      'Applied unsupervised learning to classify ~160 countries using World Bank development indicators. Tested K-Means across K=2–10 and selected K=3 — higher values like K=5 produced overlapping clusters that were difficult to interpret, while K=3 yielded well-separated, distinct groupings that aligned with World Bank income classifications.',
    tags: ['Python', 'scikit-learn', 'PCA', 'K-Means', 'wbgapi'],
    github: 'https://github.com/dhruvsuri8106-code/ECON-3916---Statistical-and-Machine-Learning/tree/main/Lab%2022%20',
    demo: null,
  },
  {
    id: 2,
    title: 'FedSpeak: NLP Analysis of FOMC Meeting Minutes',
    description:
      'Used NLP to quantify shifts in tone and uncertainty in Federal Reserve meeting minutes. Combined TF-IDF text representation, Loughran-McDonald sentiment scoring, and K-Means clustering to show that central bank communication is not only qualitatively important but quantitatively measurable — providing a structured view of how Fed language evolves across time and policy regimes.',
    tags: ['Python', 'NLP', 'TF-IDF', 'scikit-learn', 'PCA'],
    github: 'https://github.com/dhruvsuri8106-code/ECON-3916---Statistical-and-Machine-Learning/tree/main/Lab%2023%20',
    demo: null,
  },
  {
    id: 3,
    title: 'Causal ML: 401(k) Eligibility & Household Wealth',
    description:
      "Estimated the causal effect of 401(k) eligibility on household net financial assets using Double Machine Learning. Demonstrated how naive LASSO regression downward-biases treatment effects through regularization, then applied DoubleML's Partially Linear Regression with Random Forest and 5-fold cross-fitting — finding positive ATE concentrated in higher income quartiles.",
    tags: ['Python', 'DoubleML', 'Random Forest', 'Causal Inference', 'LASSO'],
    github: 'https://github.com/dhruvsuri8106-code/ECON-3916---Statistical-and-Machine-Learning/tree/main/Lab%2024%20',
    demo: null,
  },
];

export const skillCategories = [
  {
    name: 'Programming & Data',
    skills: ['Python', 'Stata', 'SQL', 'Git'],
  },
  {
    name: 'Libraries & Tools',
    skills: ['pandas', 'scikit-learn', 'Plotly', 'NumPy', 'Matplotlib', 'Excel'],
  },
  {
    name: 'Methods & Analytics',
    skills: [
      'Machine Learning',
      'Causal Inference',
      'Statistical Analysis',
      'Econometrics',
      'NLP',
      'Data Visualization',
      'LLM Prompting & Fine-tuning',
    ],
  },
];

export const research = {
  econpress: {
    role: 'Staff Writer',
    org: 'Northeastern ECONPress',
    period: 'Sept 2025 – Dec 2025',
    articles: [
      {
        title: 'The Thailand-Cambodia Conflict & Impending Economic Crises',
        topic: 'International Economics & Geopolitics',
      },
      {
        title: 'How the Legalization of Sports Betting Helps American Governors',
        topic: 'Sports Economics & Fiscal Policy',
      },
    ],
  },
  coursework: [
    {
      name: 'Applied Econometrics',
      methods: ['OLS Regression', 'Instrumental Variables', 'Panel Data', 'Difference-in-Differences'],
    },
    {
      name: 'Statistical & Machine Learning',
      methods: ['K-Means Clustering', 'PCA', 'Random Forest', 'LASSO', 'Double ML', 'NLP'],
    },
    {
      name: 'Data Science',
      methods: ['Python', 'pandas', 'scikit-learn', 'Data Visualization'],
    },
    {
      name: 'Marketing Strategies for Startups',
      methods: ['Market Analysis', 'User Research', 'Growth Strategy'],
    },
    {
      name: 'Industry Disruption & Corporate Transformation',
      methods: ['Innovation Frameworks', 'Strategic Analysis', 'Case Studies'],
    },
  ],
  currentWork:
    "Currently writing for Northeastern's ECONPress, exploring how economic forces shape policy decisions — from international geopolitical conflict to domestic sports legislation. In parallel, I'm applying machine learning and causal inference methods to economic datasets, working toward research that sits at the intersection of quantitative rigor and real-world economic storytelling.",
};
