// src/components/Education.jsx
import { motion, useScroll, useTransform } from "framer-motion";
import { GraduationCap, Calendar, MapPin, BookOpen } from "lucide-react";
import { useRef } from "react";

const Education = () => {
  const ref = useRef(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const y1 = useTransform(scrollYProgress, [0, 1], [0, -80]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, 80]);

  const educationData = [
    {
      degree: "Bachelor of Technology in Computer Science",
      institution: "Lovely Professional University",
      location: "Punjab, India",
      duration: "2023 – 2027",
      description:
        "Focused on software engineering, data structures, algorithms, and full-stack development. Actively building real-world projects and exploring AI-powered systems.",
    },
    {
      degree: "Higher Secondary Education",
      institution: "St Sebastian's HSS Koodaranhi",
      location: "Kerala, India",
      duration: "2020 – 2022",
      description:
        "Specialized in Science stream with strong foundation in Mathematics and Computer Science.",
    },
  ];

  return (
    <section
      ref={ref}
      id="education"
      className="py-20 bg-gradient-to-br from-secondary to-primary relative overflow-hidden"
    >
      {/* Background Blobs */}
      <motion.div
        style={{ y: y1 }}
        className="absolute top-10 left-10 w-96 h-96 bg-accent/5 rounded-full blur-3xl"
      />
      <motion.div
        style={{ y: y2 }}
        className="absolute bottom-10 right-10 w-80 h-80 bg-accent-light/5 rounded-full blur-3xl"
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
            Education
          </h2>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            My academic journey that built the foundation of my technical expertise
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative border-l border-white/10">
          {educationData.map((edu, index) => (
            <motion.div
              key={edu.degree}
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              viewport={{ once: true }}
              className="mb-12 ml-8 relative"
            >
              {/* Timeline Dot */}
              <div className="absolute -left-[34px] top-2 w-6 h-6 bg-accent rounded-full flex items-center justify-center shadow-lg">
                <GraduationCap size={14} className="text-white" />
              </div>

              {/* Card */}
              <div className="bg-secondary/50 backdrop-blur-md p-6 rounded-xl border border-white/10 hover:border-accent/40 transition-all duration-300 hover:scale-[1.02]">
                <h3 className="text-xl font-semibold text-white mb-2">
                  {edu.degree}
                </h3>

                <div className="flex flex-wrap items-center gap-4 text-sm text-gray-400 mb-4">
                  <div className="flex items-center gap-1">
                    <BookOpen size={14} />
                    {edu.institution}
                  </div>

                  <div className="flex items-center gap-1">
                    <MapPin size={14} />
                    {edu.location}
                  </div>

                  <div className="flex items-center gap-1">
                    <Calendar size={14} />
                    {edu.duration}
                  </div>
                </div>

                <p className="text-gray-300 leading-relaxed">
                  {edu.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;
