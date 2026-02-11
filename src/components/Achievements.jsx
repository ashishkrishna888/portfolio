// src/components/Achievements.jsx
import { motion, useScroll, useTransform } from "framer-motion";
import { Award, Code2, Trophy, BookOpen } from "lucide-react";
import { useRef } from "react";

const Achievements = () => {
  const ref = useRef(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const y1 = useTransform(scrollYProgress, [0, 1], [0, -80]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, 80]);

  const items = [
    {
      icon: Code2,
      title: "Built 5+ Full Stack Applications",
      description:
        "Designed and developed production-level web applications using React, PHP, TypeScript, Tailwind CSS, and modern backend architectures.",
    },
    {
      icon: Trophy,
      title: "DSA & Problem Solving",
      description:
        "Actively practicing Data Structures & Algorithms with strong focus on problem-solving and interview-level preparation.",
    },
    {
      icon: Award,
      title: "GSoC 2026 Preparation",
      description:
        "Deeply exploring open-source contribution workflows, Git, and large-scale codebases in preparation for Google Summer of Code.",
    },
    {
      icon: BookOpen,
      title: "Continuous Learning Mindset",
      description:
        "Constantly upgrading skills in MERN stack, system design fundamentals, and scalable architecture patterns.",
    },
  ];

  return (
    <section
      ref={ref}
      id="achievements"
      className="py-20 bg-gradient-to-br from-primary to-secondary relative overflow-hidden"
    >
      {/* Background Effects */}
      <motion.div
        style={{ y: y1 }}
        className="absolute top-10 right-10 w-96 h-96 bg-accent/5 rounded-full blur-3xl"
      />
      <motion.div
        style={{ y: y2 }}
        className="absolute bottom-10 left-10 w-80 h-80 bg-accent-light/5 rounded-full blur-3xl"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Certifications & Achievements
          </h2>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Milestones that reflect my dedication to growth and technical excellence
          </p>
        </motion.div>

        {/* Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {items.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.03 }}
              className="bg-secondary/50 backdrop-blur-md p-6 rounded-xl border border-white/10 hover:border-accent/40 transition-all duration-300 group"
            >
              <div className="text-accent mb-4 group-hover:scale-110 transition-transform duration-300">
                <item.icon size={36} />
              </div>

              <h3 className="text-xl font-semibold text-white mb-2">
                {item.title}
              </h3>

              <p className="text-gray-300 leading-relaxed">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Achievements;
