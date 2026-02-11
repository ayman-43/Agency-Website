import { motion } from 'framer-motion';
import type { ReactNode } from 'react';

interface ServiceCardProps {
  title: string;
  icon: ReactNode;
  index: number;
  backgroundImage?: string;
}

const backgroundImages = [
  '/assets/service_1.png',
  '/assets/service_2.png',
  '/assets/service_3.png',
  '/assets/service_4.png',
];

export function ServiceCard({ title, icon, index }: ServiceCardProps) {
  const bgImage = backgroundImages[index % backgroundImages.length];

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{
        duration: 0.6,
        delay: index * 0.1,
        ease: [0.16, 1, 0.3, 1] as const,
      }}
      whileHover={{ y: -6, borderColor: 'rgba(63, 63, 70, 1)' }}
      className="group relative bg-[#0a0a0a] border border-[#1a1a1a] rounded-3xl p-8 sm:p-10 lg:p-12 min-h-[280px] sm:min-h-[320px] overflow-hidden transition-all duration-300 cursor-pointer"
    >
      {/* Background Image */}
      <div
        className="absolute inset-0 opacity-30 group-hover:opacity-40 transition-opacity duration-500"
        style={{
          backgroundImage: `url(${bgImage})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      />

      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-transparent via-transparent to-black/50 pointer-events-none" />

      {/* Content */}
      <div className="relative z-10 flex flex-col h-full">
        {/* Title at top */}
        <h3 className="text-2xl sm:text-3xl lg:text-4xl font-semibold text-white leading-tight tracking-tight">
          {title}
        </h3>

        {/* Icon at bottom right - hidden but keeping for potential future use */}
        <div className="mt-auto pt-8 text-white/20 group-hover:text-white/30 transition-colors duration-300 self-end hidden">
          {icon}
        </div>
      </div>

      {/* Subtle border glow on hover */}
      <div className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
        style={{
          boxShadow: 'inset 0 0 30px rgba(255,255,255,0.03)',
        }}
      />
    </motion.div>
  );
}
