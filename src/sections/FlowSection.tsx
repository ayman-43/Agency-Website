import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Video, Handshake, Rocket } from 'lucide-react';
import { MarqueeText } from '@/components/MarqueeText';

const steps = [
  {
    id: 'kickoff',
    label: 'Kickoff',
    icon: <Video className="w-16 h-16 sm:w-24 sm:h-24 text-purple-400 drop-shadow-[0_0_15px_rgba(168,85,247,0.5)]" strokeWidth={1} />,
    image: null,
    description:
      "We'll hop on a kick-off call to discuss the project and other intricacies such as purpose, use cases, dev-stack, budget & timeline.",
  },
  {
    id: 'advance',
    label: 'Advance transfer',
    icon: null,
    image: '/assets/flow_advance.png',
    description:
      "According to the revised proposals a contract will be signed by Debugged Solutions and the client, with an invoice for the advance amount. Immediately after the advance payment, the project will start.",
  },
  {
    id: 'design',
    label: 'UX design',
    icon: null,
    image: '/assets/dashboard_mockup.png',
    description:
      "We craft intuitive, pixel-perfect designs that delight users and drive conversions.",
  },
  {
    id: 'development',
    label: 'Development',
    icon: null,
    image: '/assets/flow_development.png',
    description:
      "Clean, scalable code built with modern technologies. Regular updates keep you in the loop.",
  },
  {
    id: 'deployment',
    label: 'Deployment & Maintenance',
    icon: <Rocket className="w-16 h-16 sm:w-24 sm:h-24 text-purple-400 drop-shadow-[0_0_15px_rgba(168,85,247,0.5)]" strokeWidth={1} />,
    image: null,
    description:
      "We launch your product and provide ongoing support to ensure smooth operations.",
  },
  {
    id: 'handoff',
    label: 'Final payment & handoff',
    icon: <Handshake className="w-16 h-16 sm:w-24 sm:h-24 text-purple-400 drop-shadow-[0_0_15px_rgba(168,85,247,0.5)]" strokeWidth={1} />,
    image: null,
    description:
      "Complete ownership transfer with documentation and source code delivery.",
  },
];

export function FlowSection() {
  const [activeStep, setActiveStep] = useState('kickoff');
  const currentStep = steps.find((s) => s.id === activeStep) || steps[0];

  return (
    <section className="relative py-20 sm:py-32 bg-black overflow-hidden">
      {/* Marquee Header */}
      <div className="mb-16">
        <MarqueeText text="FLOW" direction="right" />
      </div>

      {/* Content */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Step Tabs */}
        <div className="flex flex-wrap justify-center gap-2 sm:gap-3 mb-12 sm:mb-16">
          {steps.map((step) => (
            <motion.button
              key={step.id}
              onClick={() => setActiveStep(step.id)}
              className={`px-3 sm:px-5 py-2 sm:py-2.5 rounded-full text-xs sm:text-sm font-medium transition-all duration-300 ${activeStep === step.id
                ? 'bg-white text-black'
                : 'bg-transparent text-white/60 border border-[#27272A] hover:text-white hover:border-[#3F3F46]'
                }`}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              {step.label}
            </motion.button>
          ))}
        </div>

        {/* Step Content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeStep}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col lg:flex-row items-center justify-center gap-8 lg:gap-16"
          >
            {/* Image or Icon */}
            <motion.div
              className="flex-shrink-0"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              {currentStep.image ? (
                <img
                  src={currentStep.image}
                  alt={currentStep.label}
                  className="w-[280px] sm:w-[350px] lg:w-[400px] h-auto object-contain"
                />
              ) : (
                <div className="text-white/20">
                  {currentStep.icon}
                </div>
              )}
            </motion.div>

            {/* Description */}
            <motion.p
              className="text-xl sm:text-2xl lg:text-3xl text-white font-medium max-w-xl text-center lg:text-left leading-relaxed"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              {currentStep.description}
            </motion.p>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
