import { motion } from 'framer-motion';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.3,
    },
  },
};

const wordVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: [0.16, 1, 0.3, 1] as const,
    },
  },
};

const imageVariants = {
  hidden: { opacity: 0, scale: 0.9, y: 40 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: {
      duration: 1,
      ease: [0.16, 1, 0.3, 1] as const,
      delay: 0.6,
    },
  },
};

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-black pt-[72px]">
      {/* Background Image with Smoke Waves */}
      <div className="absolute inset-0">
        <img
          src="/assets/hero_bg.png"
          alt=""
          className="absolute inset-0 w-full h-full object-cover opacity-40"
          style={{ objectPosition: 'center bottom' }}
        />
        {/* Subtle overlay for text area */}
        <div className="absolute inset-0 bg-gradient-to-b from-black via-black/30 to-transparent" />
      </div>

      {/* Background gradient effects */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-[600px] h-[600px] bg-white/[0.02] rounded-full blur-[120px]" />
        <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-white/[0.01] rounded-full blur-[100px]" />
        {/* Light streaks */}
        <div className="absolute top-0 left-0 w-full h-full">
          <div className="absolute top-[20%] left-[-10%] w-[50%] h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent transform rotate-[-15deg]" />
          <div className="absolute top-[30%] right-[-10%] w-[40%] h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent transform rotate-[10deg]" />
          <div className="absolute bottom-[40%] left-[-5%] w-[30%] h-[1px] bg-gradient-to-r from-transparent via-white/5 to-transparent transform rotate-[5deg]" />
        </div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Headline */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="mb-12"
        >
          <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-extrabold text-white leading-[1.2] tracking-tight drop-shadow-2xl">
            <motion.span variants={wordVariants} className="inline-block">
              Build&nbsp;
            </motion.span>
            <motion.span variants={wordVariants} className="inline-block relative">
              <span className="relative z-20 bg-gradient-to-r from-white via-white to-gray-300 bg-clip-text text-transparent">premium</span>
            </motion.span>
            <motion.span variants={wordVariants} className="inline-block bg-gradient-to-r from-white to-gray-200 bg-clip-text text-transparent">
              &nbsp;AI Websites
            </motion.span>
            <br className="hidden sm:block" />
            <span className="block mt-4 sm:mt-6">
              <motion.span variants={wordVariants} className="inline-block">
                that print&nbsp;
              </motion.span>
              <motion.span variants={wordVariants} className="inline-block relative">
                <span className="relative z-20 bg-gradient-to-r from-white via-gray-100 to-white bg-clip-text text-transparent">money</span>
              </motion.span>
              <motion.span variants={wordVariants} className="inline-block text-white">
                .
              </motion.span>
            </span>
          </h1>
        </motion.div>

        {/* Phone Mockups */}
        <motion.div
          variants={imageVariants}
          initial="hidden"
          animate="visible"
          className="relative mt-12"
        >
          <motion.div
            animate={{ y: [0, -15, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          >
            <img
              src="/assets/website_mockups.png"
              alt="Website showcase"
              className="w-full max-w-3xl mx-auto"
            />
          </motion.div>
        </motion.div>
      </div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-black to-transparent pointer-events-none" />
    </section>
  );
}
