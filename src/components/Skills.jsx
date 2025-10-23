// src/components/Skills.jsx
import { motion } from 'framer-motion';
import { useState, useMemo } from 'react';

// Note: Make sure you have the Devicon CDN in index.html head:
// <link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/devicon.min.css">

const CATEGORIES = [
  {
    title: 'Frontend',
    skills: [
      { name: 'React', icon: 'devicon-react-original colored' },
      { name: 'Next.js', icon: 'devicon-nextjs-original' }, // monochrome
      { name: 'JavaScript', icon: 'devicon-javascript-plain colored' },
      { name: 'TypeScript', icon: 'devicon-typescript-plain colored' },
      { name: 'HTML5', icon: 'devicon-html5-plain colored' },
      { name: 'CSS3', icon: 'devicon-css3-plain colored' },
      { name: 'Tailwind', icon: 'devicon-tailwindcss-plain colored' },
    ],
  },
  {
    title: 'Backend',
    skills: [
      { name: 'Node.js', icon: 'devicon-nodejs-plain colored' },
      { name: 'Express', icon: 'devicon-express-original' }, // monochrome
      { name: 'MongoDB', icon: 'devicon-mongodb-plain colored' },
      { name: 'PostgreSQL', icon: 'devicon-postgresql-plain colored' },
      // Use Postman for REST APIs to ensure a valid, visible badge
      { name: 'REST APIs', icon: 'devicon-postman-plain colored' },
      { name: 'GraphQL', icon: 'devicon-graphql-plain colored' },
    ],
  },
  {
    title: 'Tools & Others',
    skills: [
      { name: 'Git', icon: 'devicon-git-plain colored' },
      { name: 'GitHub', icon: 'devicon-github-original' }, // monochrome
      { name: 'Docker', icon: 'devicon-docker-plain colored' },
      { name: 'AWS', icon: 'devicon-amazonwebservices-original colored' },
      { name: 'Jest', icon: 'devicon-jest-plain colored' },
      { name: 'Figma', icon: 'devicon-figma-plain colored' },
    ],
  },
];

const container = {
  hidden: { opacity: 0, y: 20 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, staggerChildren: 0.05, ease: [0.22, 1, 0.36, 1] },
  },
};

const item = {
  hidden: { opacity: 0, y: 18, scale: 0.96 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
  },
};

const Badge = ({ name, icon }) => {
  // If the icon class doesn't include "colored", it’s a monochrome glyph (like Next.js, Express, GitHub).
  // Force text-white so it’s visible on dark backgrounds and add a subtle glow on hover.
  const needsWhite = !icon.includes('colored');

  return (
    <motion.div
      variants={item}
      whileHover={{ y: -4, scale: 1.03 }}
      whileTap={{ scale: 0.98 }}
      className="group relative"
      style={{ transformStyle: 'preserve-3d' }}
      aria-label={name}
      title={name}
    >
      {/* Outer glow ring */}
      <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-accent/30 to-accent-light/30 opacity-0 blur-md group-hover:opacity-100 transition duration-300" />

      {/* Card */}
      <div className="relative rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm p-4 flex flex-col items-center justify-center gap-3 transition-all duration-300 group-hover:border-accent/40">
        <div className="relative flex items-center justify-center">
          <i
            className={`${icon} ${needsWhite ? 'text-white drop-shadow-[0_0_8px_rgba(255,255,255,0.35)]' : ''} text-5xl md:text-6xl transition-transform duration-300 group-hover:scale-110`}
            aria-hidden="true"
          />
          {/* Accent glow dot */}
          <span className="absolute -right-1 -top-1 h-2.5 w-2.5 rounded-full bg-accent shadow-[0_0_12px_rgba(0,212,255,0.8)] opacity-0 group-hover:opacity-100 transition-opacity" />
        </div>

        <div className="text-sm md:text-base font-semibold text-white/90 tracking-wide">
          {name}
        </div>

        {/* Underline accent on hover */}
        <span className="absolute bottom-2 left-1/2 -translate-x-1/2 h-px w-0 bg-gradient-to-r from-accent to-accent-light transition-all duration-300 group-hover:w-2/3" />
      </div>

      {/* Tooltip */}
      <div className="pointer-events-none absolute -bottom-8 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-md bg-black/70 px-2 py-1 text-xs text-white opacity-0 backdrop-blur-sm transition group-hover:opacity-100">
        {name}
      </div>
    </motion.div>
  );
};

const Category = ({ title, skills }) => {
  return (
    <motion.div
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.2 }}
      variants={container}
      className="rounded-2xl bg-primary/60 border border-white/10 p-6 md:p-8"
    >
      <div className="mb-6 flex items-center justify-between">
        <h3 className="text-xl md:text-2xl font-bold text-white">
          {title}
        </h3>
        <div className="h-1 w-24 bg-gradient-to-r from-accent to-accent-light rounded-full" />
      </div>

      <div className="grid grid-cols-3 sm:grid-cols-4 xl:grid-cols-6 gap-4 md:gap-6">
        {skills.map((s) => (
          <Badge key={`${s.name}-${s.icon}`} name={s.name} icon={s.icon} />
        ))}
      </div>
    </motion.div>
  );
};

const Skills = () => {
  const [active, setActive] = useState('All');

  // Build labels consistently from the same source.
  const labels = useMemo(() => ['All', ...CATEGORIES.map((c) => c.title)], []);

  // Compute current category safely every render without stale references.
  // Force a key change when switching categories to ensure proper re-rendering
  const activeCategory = useMemo(() => {
    if (active === 'All') {
      return { 
        title: 'All', 
        skills: CATEGORIES.flatMap((c) => c.skills),
        key: 'all-skills' 
      };
    }
    const found = CATEGORIES.find((c) => c.title === active);
    return found ? 
      { ...found, key: `category-${found.title}` } : 
      { title: active, skills: [], key: `empty-${active}` };
  }, [active]);

  return (
    <section id="skills" className="py-20 bg-secondary relative overflow-hidden">
      {/* Ambient blobs */}
      <div className="pointer-events-none absolute -top-16 -left-16 h-72 w-72 rounded-full bg-accent/10 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-20 -right-20 h-96 w-96 rounded-full bg-accent-light/10 blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="text-center mb-10 md:mb-14"
        >
          <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-4">
            Tech Stack
          </h2>
          <p className="text-lg md:text-xl text-gray-300 max-w-2xl mx-auto">
            A toolkit of frameworks, languages, and platforms used to build fast, modern products.
          </p>
        </motion.div>

        {/* Filters */}
        <div className="mb-8 flex flex-wrap items-center justify-center gap-3">
          {labels.map((label) => {
            const isActive = active === label;
            return (
              <button
                key={label}
                onClick={() => setActive(label)}
                className={`rounded-full px-4 py-2 text-sm font-semibold transition-all duration-300 border ${
                  isActive
                    ? 'bg-accent text-white border-accent shadow-[0_0_18px_rgba(0,212,255,0.5)]'
                    : 'bg-white/5 text-gray-200 border-white/10 hover:bg-white/10 hover:border-accent/40'
                }`}
                aria-pressed={isActive}
              >
                {label}
              </button>
            );
          })}
        </div>

        {/* Active Category Grid */}
        <Category 
          key={activeCategory.key} 
          title={activeCategory.title} 
          skills={activeCategory.skills} 
        />
      </div>
    </section>
  );
};

export default Skills;
