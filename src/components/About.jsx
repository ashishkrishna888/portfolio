// src/components/About.jsx
import { motion, useScroll, useTransform } from 'framer-motion';
import { Code, Palette, Rocket, Users } from 'lucide-react';
import { useRef } from 'react';

const About = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });

  // Background parallax
  const y1 = useTransform(scrollYProgress, [0, 1], [0, -100]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, 100]);

  // Text parallax
  const headingY = useTransform(scrollYProgress, [0, 1], [0, -60]);
  const subtextY = useTransform(scrollYProgress, [0, 1], [0, -30]);

  // Image subtle parallax
  const imageY = useTransform(scrollYProgress, [0, 1], [0, -40]);

  const highlights = [
    {
      icon: Code,
      title: 'Clean Code',
      description: 'Writing maintainable, scalable, and efficient code following best practices'
    },
    {
      icon: Palette,
      title: 'UI/UX Focus',
      description: 'Creating intuitive and beautiful user interfaces that enhance user experience'
    },
    {
      icon: Rocket,
      title: 'Performance',
      description: 'Optimizing applications for speed, SEO, and exceptional user performance'
    },
    {
      icon: Users,
      title: 'Collaboration',
      description: 'Working effectively in teams using Agile methodologies and modern workflows'
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2, delayChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 50, scale: 0.9 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { type: "spring", damping: 12, stiffness: 200 }
    }
  };

  return (
    <section
      ref={ref}
      id="about"
      className="py-20 bg-gradient-to-br from-primary to-secondary relative overflow-hidden"
    >
      {/* Background blobs */}
      <motion.div
        style={{ y: y1 }}
        className="absolute top-10 right-10 w-96 h-96 bg-accent/5 rounded-full blur-3xl"
      />
      <motion.div
        style={{ y: y2 }}
        className="absolute bottom-10 left-10 w-80 h-80 bg-accent-light/5 rounded-full blur-3xl"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={containerVariants}
          className="text-center mb-16 relative z-10"
        >
          <motion.h2
            style={{ y: headingY }}
            variants={itemVariants}
            className="text-4xl md:text-5xl font-bold text-white mb-4"
          >
            About Me
          </motion.h2>
          <motion.p
            style={{ y: subtextY }}
            variants={itemVariants}
            className="text-xl text-gray-300 max-w-2xl mx-auto"
          >
            Passionate software engineer with expertise in full-stack development
          </motion.p>
        </motion.div>

        {/* Main Grid */}
        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* LEFT SIDE - IMAGE + CONTENT */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={containerVariants}
            className="space-y-10"
          >

            {/* Profile Image */}
            <motion.div
              style={{ y: imageY }}
              variants={itemVariants}
              className="flex justify-center lg:justify-start"
            >
              <div className="relative group">
                {/* Glow effect */}
                <div className="absolute -inset-1 bg-gradient-to-r from-accent to-accent-light rounded-2xl blur opacity-40 group-hover:opacity-70 transition duration-500"></div>

                <motion.img
                  src="/profile1.jpeg"
                  alt="Profile"
                  whileHover={{ scale: 1.05 }}
                  transition={{ type: "spring", stiffness: 200 }}
                  className="relative w-64 h-64 object-cover rounded-2xl shadow-2xl border border-white/10"
                />
              </div>
            </motion.div>

            {/* Text Content */}
            <motion.div variants={itemVariants} className="space-y-6">
              <p className="text-gray-300 leading-relaxed">
                I'm a dedicated <span className="text-accent font-semibold">Software Engineer</span> with
                a passion for creating exceptional digital experiences. My journey in development has led
                me to master the art of building scalable, efficient, and user-centric applications.
              </p>

              <p className="text-gray-300 leading-relaxed">
                With expertise spanning from frontend user interfaces to backend architectures, I bring
                ideas to life using modern technologies and frameworks.
                I'm committed to writing clean, maintainable code and staying ahead of industry trends.
              </p>

              <p className="text-gray-300 leading-relaxed">
                When I'm not coding, you'll find me exploring new technologies, contributing to open-source
                projects, or sharing knowledge with the developer community.
              </p>
            </motion.div>

            {/* Badges */}
            <motion.div variants={itemVariants} className="flex flex-wrap gap-4">
              <motion.div whileHover={{ scale: 1.05 }} className="bg-accent/20 px-4 py-2 rounded-full">
                <span className="text-accent font-medium">2+ Years Experience</span>
              </motion.div>
              <motion.div whileHover={{ scale: 1.05 }} className="bg-accent/20 px-4 py-2 rounded-full">
                <span className="text-accent font-medium">20+ Projects Completed</span>
              </motion.div>
              <motion.div whileHover={{ scale: 1.05 }} className="bg-accent/20 px-4 py-2 rounded-full">
                <span className="text-accent font-medium">Available for Freelance</span>
              </motion.div>
            </motion.div>
          </motion.div>

          {/* RIGHT SIDE - HIGHLIGHTS */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={containerVariants}
            className="grid grid-cols-2 gap-6"
          >
            {highlights.map((highlight) => (
              <motion.div
                key={highlight.title}
                variants={itemVariants}
                whileHover={{
                  scale: 1.05,
                  rotateY: 5,
                  transition: { type: "spring", stiffness: 300 }
                }}
                className="bg-secondary/50 backdrop-blur-sm p-6 rounded-lg hover:bg-secondary/70 transition-all duration-300 group cursor-pointer"
              >
                <motion.div
                  className="text-accent mb-4 group-hover:scale-110 transition-transform duration-300"
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.6 }}
                >
                  <highlight.icon size={40} />
                </motion.div>
                <h3 className="text-white font-semibold mb-2">{highlight.title}</h3>
                <p className="text-gray-300 text-sm">{highlight.description}</p>
              </motion.div>
            ))}
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default About;
