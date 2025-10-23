// src/components/Hero.jsx
import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, Github, Linkedin, Mail } from 'lucide-react';

const Hero = () => {
  const [videoLoaded, setVideoLoaded] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  // Social links
  const socialLinks = [
    { icon: Github, href: 'https://github.com/ashishkrishna888', label: 'GitHub' },
    { icon: Linkedin, href: 'https://linkedin.com/in/ashish888', label: 'LinkedIn' },
    { icon: Mail, href: 'mailto:ashishkrishnams@gmail.com', label: 'Email' },
  ];

  // Smooth scroll function
  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  // Responsive check for mobile
  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 1024);
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center relative overflow-hidden"
    >
      {/* === Framer Gradient Background === */}
      <iframe
        src="https://honest-road-428855.framer.app/"
        className="absolute inset-0 w-full h-full border-0"
        style={{ pointerEvents: "none" }}
        title="Framer Gradient"
      ></iframe>

      {/* Overlay for text readability */}
      <div className="absolute inset-0 bg-black/40" />

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <motion.h1
            className="text-4xl md:text-6xl lg:text-7xl font-black text-white mb-6"
            style={{
              textShadow: `
                0 0 8px rgba(0,0,0,0.9), 
                0 0 15px rgba(0,0,0,0.8),
                0 0 25px rgba(0,0,0,0.6),
                0 4px 8px rgba(0,0,0,0.7)
              `,
              filter: 'brightness(1.2) contrast(1.1)'
            }}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            Software <span 
              className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-accent-light inline"
              style={{
                textShadow: '0 0 20px rgba(0, 212, 255, 0.8)',
                filter: 'brightness(1.3) saturate(1.2)'
              }}
            >Engineer</span>
          </motion.h1>

          <motion.p
            className="text-xl md:text-2xl text-white mb-8 max-w-3xl mx-auto font-medium"
            style={{
              textShadow: `
                0 2px 8px rgba(0,0,0,0.9),
                0 0 12px rgba(0,0,0,0.7)
              `,
              filter: 'brightness(1.1)'
            }}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            I craft exceptional digital experiences with a focus on full-stack development.
            Let's build something amazing together.
          </motion.p>

          <motion.div
            className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            <motion.button
              onClick={() => scrollToSection('projects')}
              className="bg-accent hover:bg-accent-light text-white px-8 py-3 rounded-lg font-bold transition-all duration-300 transform"
              style={{
                boxShadow: `
                  0 0 15px rgba(0, 212, 255, 0.6),
                  0 4px 15px rgba(0, 0, 0, 0.3)
                `,
                textShadow: '0 2px 4px rgba(0,0,0,0.5)'
              }}
              whileHover={{ 
                scale: 1.05,
                boxShadow: `
                  0 0 25px rgba(0, 212, 255, 0.9),
                  0 6px 20px rgba(0, 0, 0, 0.4)
                `
              }}
              whileTap={{ scale: 0.95 }}
            >
              View My Work
            </motion.button>
            <motion.a
              href="/Ashish_CV.pdf"
              download="Ashish_Resume.pdf"
              className="border-2 border-accent text-white hover:bg-accent hover:text-white px-8 py-3 rounded-lg font-bold transition-all duration-300 bg-black/30 backdrop-blur-sm inline-flex items-center justify-center"
              style={{
                boxShadow: `
                  0 0 10px rgba(0, 212, 255, 0.4),
                  0 4px 15px rgba(0, 0, 0, 0.3)
                `,
                textShadow: '0 2px 4px rgba(0,0,0,0.8)'
              }}
              whileHover={{ 
                scale: 1.05,
                boxShadow: `
                  0 0 20px rgba(0, 212, 255, 0.7),
                  0 6px 20px rgba(0, 0, 0, 0.4)
                `
              }}
              whileTap={{ scale: 0.95 }}
            >
              Download CV
            </motion.a>
          </motion.div>

          <motion.div
            className="flex justify-center space-x-6 mb-16"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
          >
            {socialLinks.map(({ icon: Icon, href, label }) => (
              <motion.a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-white transition-colors duration-300 p-3 rounded-full bg-black/20 backdrop-blur-sm border border-white/20"
                style={{
                  filter: 'drop-shadow(0 0 8px rgba(0, 212, 255, 0.6))',
                  textShadow: '0 2px 4px rgba(0,0,0,0.8)'
                }}
                whileHover={{ 
                  scale: 1.2,
                  filter: 'drop-shadow(0 0 15px rgba(0, 212, 255, 1))',
                  color: '#00d4ff'
                }}
                whileTap={{ scale: 0.9 }}
                aria-label={label}
              >
                <Icon size={24} />
              </motion.a>
            ))}
          </motion.div>
        </motion.div>

        {/* Down Arrow */}
        <motion.div
          className="absolute bottom-2 left-1/2 transform -translate-x-1/2"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1 }}
        >
          <motion.button
            onClick={() => scrollToSection('about')}
            className="block bg-transparent border-none cursor-pointer"
            whileHover={{ y: -5 }}
            whileTap={{ scale: 0.9 }}
            transition={{ type: "spring", stiffness: 400, damping: 10 }}
          >
            <ArrowDown 
              className="text-white hover:text-accent-light animate-bounce transition-colors duration-300" 
              size={24} 
              style={{
                filter: 'drop-shadow(0 0 8px rgba(0, 212, 255, 0.6))',
                textShadow: '0 2px 4px rgba(0,0,0,0.8)'
              }}
            />
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
