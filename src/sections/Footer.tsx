import { motion } from 'framer-motion';

export function Footer() {
  return (
    <footer className="relative py-8 bg-black border-t border-[#27272A]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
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
              className="w-8 h-8 rounded-lg object-cover"
            />
            <span className="text-lg font-bold text-white tracking-tight">
              Debugged Solutions
            </span>
          </motion.a>

          {/* Copyright */}
          <p className="text-white/40 text-sm">
            &copy; {new Date().getFullYear()} Debugged Solutions. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
