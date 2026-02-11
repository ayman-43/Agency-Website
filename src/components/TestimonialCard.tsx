import { motion } from 'framer-motion';

interface TestimonialCardProps {
  quote: string;
  author: string;
  role?: string;
  flag?: string;
}

export function TestimonialCard({ quote, author, role, flag }: TestimonialCardProps) {
  return (
    <motion.div
      className="flex-shrink-0 w-[320px] sm:w-[380px] bg-[#111111] border border-[#27272A] rounded-2xl p-6"
      whileHover={{ borderColor: 'rgba(63, 63, 70, 1)' }}
      transition={{ duration: 0.2 }}
    >
      {/* Quote */}
      <p className="text-white/80 text-sm sm:text-base leading-relaxed mb-6">
        &ldquo;{quote}&rdquo;
      </p>

      {/* Author */}
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-sm font-medium text-white">
          {author.charAt(0)}
        </div>
        <div>
          <p className="text-white font-medium text-sm">
            {author} {flag && <span>{flag}</span>}
          </p>
          {role && (
            <p className="text-white/50 text-xs">{role}</p>
          )}
        </div>
      </div>
    </motion.div>
  );
}
