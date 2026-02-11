import { Smartphone, Layout, Server, Brain } from 'lucide-react';
import { MarqueeText } from '@/components/MarqueeText';
import { ServiceCard } from '@/components/ServiceCard';

const services = [
  {
    title: 'Cross-platform apps that earn on day one',
    icon: <Smartphone className="w-10 h-10" strokeWidth={1.5} />,
  },
  {
    title: 'Landing pages that sell your app',
    icon: <Layout className="w-10 h-10" strokeWidth={1.5} />,
  },
  {
    title: 'Deployment & maintenance that protect your MRR',
    icon: <Server className="w-10 h-10" strokeWidth={1.5} />,
  },
  {
    title: 'AI brains that power your product',
    icon: <Brain className="w-10 h-10" strokeWidth={1.5} />,
  },
];

export function ServicesSection() {
  return (
    <section className="relative py-20 sm:py-32 bg-black overflow-hidden">
      {/* Marquee Header */}
      <div className="mb-16">
        <MarqueeText text="SERVICES" direction="left" />
      </div>

      {/* Services Grid */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          {services.map((service, index) => (
            <ServiceCard
              key={service.title}
              title={service.title}
              icon={service.icon}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
