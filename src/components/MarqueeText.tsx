import { motion } from 'framer-motion';

interface MarqueeTextProps {
  text: string;
  direction?: 'left' | 'right';
  className?: string;
}

export function MarqueeText({ text, direction = 'left', className = '' }: MarqueeTextProps) {
  const repeatedText = `${text} `.repeat(10);

  return (
    <div className={`overflow-hidden whitespace-nowrap ${className}`}>
      <motion.div
        className="inline-flex"
        animate={{
          x: direction === 'left' ? ['0%', '-50%'] : ['-50%', '0%'],
        }}
        transition={{
          x: {
            duration: 30,
            repeat: Infinity,
            ease: 'linear',
          },
        }}
      >
        <span className="text-[80px] sm:text-[100px] md:text-[120px] font-extrabold text-white/[0.08] tracking-tighter select-none">
          {repeatedText}
        </span>
        <span className="text-[80px] sm:text-[100px] md:text-[120px] font-extrabold text-white/[0.08] tracking-tighter select-none">
          {repeatedText}
        </span>
      </motion.div>
    </div>
  );
}
