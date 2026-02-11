import { motion } from 'framer-motion';

interface Project {
  id: string;
  name: string;
  description: string;
  image: string;
  link?: string;
  techStack?: string[];
}

interface ProjectCardProps {
  project: Project;
  featured?: boolean;
}

export function ProjectCard({ project, featured = false }: ProjectCardProps) {
  if (featured) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="group relative bg-[#111111] border border-[#27272A] rounded-2xl overflow-hidden"
      >
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">
          {/* Image */}
          <div className="relative overflow-hidden aspect-video lg:aspect-auto">
            <motion.img
              src={project.image}
              alt={project.name}
              className="w-full h-full object-cover"
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.5 }}
            />
          </div>

          {/* Content */}
          <div className="p-8 sm:p-10 flex flex-col justify-center">
            <h3 className="text-3xl sm:text-4xl font-bold text-white mb-4">
              {project.name}
            </h3>
            <p className="text-white/60 text-base sm:text-lg leading-relaxed mb-6">
              {project.description}
            </p>

            {/* Tech Stack */}
            {project.techStack && (
              <div className="flex flex-wrap gap-2 mb-6">
                {project.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="px-4 py-1.5 text-sm font-medium text-white/70 bg-white/5 rounded-full border border-[#27272A]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            )}

            {/* CTA */}
            <motion.a
              href={project.link || '#'}
              target="_blank"
              rel="noopener noreferrer"
              className="self-start px-6 py-3 text-base font-medium text-white border border-[#27272A] rounded-full hover:border-[#3F3F46] hover:bg-white/5 transition-all duration-300"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              View Live Project
            </motion.a>
          </div>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      className="group relative bg-[#111111] border border-[#27272A] rounded-xl overflow-hidden cursor-pointer flex-shrink-0 w-[280px] sm:w-[320px]"
      whileHover={{ borderColor: 'rgba(63, 63, 70, 1)' }}
      transition={{ duration: 0.2 }}
    >
      {/* Image */}
      <div className="relative overflow-hidden aspect-[4/3]">
        <motion.img
          src={project.image}
          alt={project.name}
          className="w-full h-full object-cover"
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.5 }}
        />
      </div>

      {/* Content */}
      <div className="p-4">
        <h4 className="text-lg font-semibold text-white mb-1">{project.name}</h4>
        <p className="text-white/50 text-sm line-clamp-2">{project.description}</p>
      </div>
    </motion.div>
  );
}
