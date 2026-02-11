import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Instagram, Linkedin, Github, Mail } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface NavbarProps {
  onOpenBooking?: () => void;
}

export function Navbar({ onOpenBooking }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled
        ? 'bg-black/80 backdrop-blur-xl border-b border-white/5'
        : 'bg-transparent'
        }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-[72px]">
          {/* Logo */}
          <motion.a
            href="#"
            className="flex items-center gap-2"
            whileHover={{ scale: 1.02 }}
            transition={{ duration: 0.2 }}
          >
            <img
              src="/logo.jpg"
              alt="Debugged Solutions Logo"
              className="w-10 h-10 rounded-lg object-cover"
            />
            <span className="text-xl font-bold text-white tracking-tight">
              Debugged Solutions
            </span>
          </motion.a>

          {/* Social Icons */}
          <div className="hidden sm:flex items-center gap-4">
            <motion.a
              href="https://www.instagram.com/thed.ebuggedlife/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/60 hover:text-white transition-colors"
              whileHover={{ scale: 1.1 }}
              transition={{ duration: 0.2 }}
            >
              <Instagram className="w-5 h-5" />
            </motion.a>
            <motion.a
              href="https://www.linkedin.com/feed/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/60 hover:text-white transition-colors"
              whileHover={{ scale: 1.1 }}
              transition={{ duration: 0.2 }}
            >
              <Linkedin className="w-5 h-5" />
            </motion.a>
            <motion.a
              href="#"
              className="text-white/60 hover:text-white transition-colors"
              whileHover={{ scale: 1.1 }}
              transition={{ duration: 0.2 }}
            >
              <Github className="w-5 h-5" />
            </motion.a>
            <motion.a
              href="mailto:aymandehalvi63@gmail.com"
              className="text-white/60 hover:text-white transition-colors"
              whileHover={{ scale: 1.1 }}
              transition={{ duration: 0.2 }}
            >
              <Mail className="w-5 h-5" />
            </motion.a>
          </div>

          {/* CTA Button */}
          <motion.div whileHover={{ scale: 1.02 }} transition={{ duration: 0.2 }}>
            <Button
              onClick={onOpenBooking}
              className="rounded-full bg-white text-black hover:bg-white/90 px-5 py-2 text-sm font-medium"
            >
              Let's Build!
            </Button>
          </motion.div>
        </div>
      </div>
    </motion.nav>
  );
}
