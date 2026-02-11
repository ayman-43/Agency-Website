import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';

interface CTASectionProps {
  onOpenBooking?: () => void;
}

export function CTASection({ onOpenBooking }: CTASectionProps) {
  return (
    <section className="relative py-24 sm:py-40 bg-black overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-white/[0.02] rounded-full blur-[150px]" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Headline */}
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold text-white/[0.08] tracking-tighter mb-6"
        >
          BUILD WITH US
        </motion.h2>

        {/* Subheadline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="text-xl sm:text-2xl md:text-3xl font-semibold text-white mb-4"
        >
          Have a website idea that should be making you money?
        </motion.p>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="text-white/60 text-base sm:text-lg max-w-2xl mx-auto mb-10"
        >
          Tell Debugged about your idea, target users, and revenue goal — and get a
          clear build plan with timeline and budget.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
            <Button
              onClick={onOpenBooking}
              className="rounded-full bg-white text-black hover:bg-white/90 px-8 py-3 text-sm font-medium"
            >
              Let&apos;s Build!
            </Button>
          </motion.div>
        </motion.div>

        {/* Secondary CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-4 text-sm"
        >
          <span className="text-white/40">See how you can provide us value</span>
          <motion.button
            className="text-white/60 hover:text-white underline underline-offset-4 transition-colors"
            whileHover={{ scale: 1.02 }}
          >
            Let&apos;s Connect!
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}
