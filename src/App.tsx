import { useState } from 'react';
import { Navbar } from '@/sections/Navbar';
import { HeroSection } from '@/sections/HeroSection';
import { ServicesSection } from '@/sections/ServicesSection';
import { FlowSection } from '@/sections/FlowSection';
import { TestimonialsSection } from '@/sections/TestimonialsSection';
import { ProjectsSection } from '@/sections/ProjectsSection';
import { CTASection } from '@/sections/CTASection';
import { Footer } from '@/sections/Footer';
import { BookingModal } from '@/components/BookingModal';

function App() {
  const [isBookingOpen, setIsBookingOpen] = useState(false);

  return (
    <div className="min-h-screen bg-black text-white">
      <Navbar onOpenBooking={() => setIsBookingOpen(true)} />
      <main>
        <HeroSection />
        <ServicesSection />
        <FlowSection />
        <TestimonialsSection />
        <ProjectsSection />
        <CTASection onOpenBooking={() => setIsBookingOpen(true)} />
      </main>
      <Footer />
      <BookingModal isOpen={isBookingOpen} onClose={() => setIsBookingOpen(false)} />
    </div>
  );
}

export default App;
