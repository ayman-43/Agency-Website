import { useRef, useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';
import { MarqueeText } from '@/components/MarqueeText';
import { TestimonialCard } from '@/components/TestimonialCard';
import { Button } from '@/components/ui/button';

const testimonials = [
  {
    quote: "Great experience! Fixed all bugs quickly and gave the app a clean, modern design. Very professional and responsive. Highly recommend!",
    author: "Tanya Singh",
    flag: "🇮🇳",
  },
  {
    quote: "We had a great experience working with Debugged on our platform. All interactions were professional, responsive, and they understood our vision quickly.",
    author: "Meenakshi Reddy",
    flag: "🇮🇳",
    role: "Client",
  },
  {
    quote: "We had a mobile app developed and are extremely satisfied with the result. The app is not only highly functional but also beautifully designed. Highly recommended!",
    author: "Aria",
    flag: "🇳🇱",
    role: "Client",
  },
  {
    quote: "Excellent job, in time with the right price! We are going to have many more projects!",
    author: "@lighthousesolar",
    flag: "🇬🇷",
    role: "Client",
  },
  {
    quote: "Looks promising! Great work.",
    author: "Anurag Sharma",
    flag: "🇬🇧",
    role: "Marketing manager",
  },
  {
    quote: "Great experience, always great to work with professionals. Highly recommend!",
    author: "Maria Zenvi",
    flag: "🇧🇾",
    role: "Client",
  },
  {
    quote: "Best budding developer to hire!",
    author: "@premnaren",
    flag: "🇦🇺",
    role: "Client",
  },
];

export function TestimonialsSection() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    const scrollContainer = scrollRef.current;
    if (!scrollContainer || isPaused) return;

    let animationId: number;
    let scrollPosition = 0;
    const scrollSpeed = 0.5;

    const animate = () => {
      scrollPosition += scrollSpeed;
      if (scrollPosition >= scrollContainer.scrollWidth / 2) {
        scrollPosition = 0;
      }
      scrollContainer.scrollLeft = scrollPosition;
      animationId = requestAnimationFrame(animate);
    };

    animationId = requestAnimationFrame(animate);

    return () => cancelAnimationFrame(animationId);
  }, [isPaused]);

  // Double the testimonials for seamless loop
  const doubledTestimonials = [...testimonials, ...testimonials];

  return (
    <section className="relative py-20 sm:py-32 bg-black overflow-hidden">
      {/* Marquee Header */}
      <div className="mb-12">
        <MarqueeText text="TESTIMONIALS" direction="left" />
      </div>

      {/* Leave Review Button */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mb-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <Button
            variant="outline"
            className="rounded-full border-[#27272A] text-white/60 hover:text-white hover:border-[#3F3F46] bg-transparent text-xs"
          >
            <ExternalLink className="w-3 h-3 mr-2" />
            Leave a Review
          </Button>
        </motion.div>
      </div>

      {/* Testimonials Carousel */}
      <div
        ref={scrollRef}
        className="flex gap-4 sm:gap-6 overflow-x-auto hide-scrollbar px-4 sm:px-6 lg:px-8"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        {doubledTestimonials.map((testimonial, index) => (
          <TestimonialCard
            key={`${testimonial.author}-${index}`}
            quote={testimonial.quote}
            author={testimonial.author}
            role={testimonial.role}
            flag={testimonial.flag}
          />
        ))}
      </div>
    </section>
  );
}
