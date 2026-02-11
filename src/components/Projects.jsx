// src/components/Projects.jsx
import { motion } from 'framer-motion';
import { ExternalLink, Github } from 'lucide-react';

const Projects = () => {
  const projects = [
    {
      title: 'AI Bargain Hunter',
      description:
        'An AI-powered shopping assistant that helps users find the best deals on electronics in India. Features include smart search with price filters, stunning glassmorphism UI, real-time deal fetching using PHP and Python, and a dynamic chat interface.',
      image: '/projects/ai-bargain-hunter.png', // Replace with actual image path if available
      technologies: ['HTML', 'PHP', 'Python', 'JavaScript', 'CSS', 'AI', 'Chat UI'],
      liveUrl: 'https://your-aibargainhunter.com', // Replace with actual live URL
      githubUrl: 'https://github.com/ashishkrishna888/AI-Bargain-Hunter' // Replace with actual GitHub URL
    },

    {
      title: 'Compost Service',
      description:
        'A multi-role online service platform built with HTML, CSS, JavaScript, and PHP. Designed to streamline compost-related services with dedicated interfaces for admin, service providers, and users. Includes service booking, provider management, and responsive design.',
      image: '/projects/compost-service.png', // Replace with actual screenshot if available
      technologies: ['HTML', 'CSS', 'JavaScript', 'PHP', 'MySQL'],
      liveUrl: 'https://your-compostservice.com', // Replace with actual live URL
      githubUrl: 'https://github.com/ashishkrishna888/compost-service'
    },
    {
      title: 'Airlytics AQI Monitor',
      description:
        'A real-time air quality monitoring app built with Vite, TypeScript, and React. It features location-based AQI tracking, pollutant breakdowns, weather conditions, and personalized health recommendations. Designed with shadcn-ui and Tailwind CSS for a sleek, responsive interface.',
      image: '/projects/airlytics.png', // Replace with actual screenshot if available
      technologies: [
        'Vite',
        'TypeScript',
        'React',
        'shadcn-ui',
        'Tailwind CSS',
        'React Query',
        'OpenWeatherMap API'
      ],
      liveUrl: 'https://your-airlytics.com', // Replace with actual live URL
      githubUrl: 'https://github.com/ashishkrishna888/airlytics'
    }
  ];

  return (
    <section id="projects" className="py-20 bg-primary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Featured Projects
          </h2>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Showcasing my ability to create full-stack applications that solve real-world problems
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 xl:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              className="bg-secondary rounded-lg overflow-hidden hover:transform hover:scale-105 transition-all duration-300 group"
            >
              <div className="relative overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center space-x-4">
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-accent hover:bg-accent-light text-white p-2 rounded-full transition-colors"
                  >
                    <ExternalLink size={20} />
                  </a>
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-accent hover:bg-accent-light text-white p-2 rounded-full transition-colors"
                  >
                    <Github size={20} />
                  </a>
                </div>
              </div>

              <div className="p-6">
                <h3 className="text-xl font-semibold text-white mb-3">
                  {project.title}
                </h3>
                <p className="text-gray-300 mb-4">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 bg-accent/20 text-accent text-sm rounded-full"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
